// Firebase (Firestore + Auth) adapter exposing the same tiny query surface the
// app already uses (from().select().eq()..., insert, upsert, update, delete, rpc,
// and auth). This lets store.tsx / AuthContext stay backend-agnostic.
//
// Data model: each user's rows live under users/{uid}/{table}. That scoping —
// plus the Firestore security rules in firestore.rules — is the equivalent of
// Supabase's row-level security. Filtering/sorting is done client-side (personal
// data volumes are tiny), which keeps us free of composite-index setup.
import { initializeApp, getApps, type FirebaseApp } from 'firebase/app'
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  type Auth,
  type User,
} from 'firebase/auth'
import {
  getFirestore,
  collection,
  doc,
  getDocs,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  writeBatch,
  type Firestore,
} from 'firebase/firestore'
import { seedData } from './memoryClient'

export interface FirebaseConfig {
  apiKey: string
  authDomain: string
  projectId: string
  appId: string
}

type Row = Record<string, any>
const cmp = (a: any, b: any) => (a < b ? -1 : a > b ? 1 : 0)

function frMessage(code: string): string {
  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'E-mail ou mot de passe incorrect.'
    case 'auth/email-already-in-use':
      return 'Un compte existe déjà avec cet e-mail.'
    case 'auth/weak-password':
      return 'Mot de passe trop court (6 caractères minimum).'
    case 'auth/invalid-email':
      return 'Adresse e-mail invalide.'
    default:
      return 'Une erreur est survenue. Réessaie.'
  }
}

const mapUser = (u: User | null) =>
  u ? { user: { id: u.uid, email: u.email }, access_token: 'firebase' } : null

class QB {
  private op: 'select' | 'insert' | 'update' | 'delete' | 'upsert' = 'select'
  private filters: [string, string, any][] = []
  private orders: [string, number][] = []
  private wantSingle = false
  private wantMaybe = false
  private ret = false
  private payload: any = null
  private conflict: string | null = null
  constructor(private db: Firestore, private uid: string, private table: string) {}

  private col() {
    return collection(this.db, 'users', this.uid, this.table)
  }

  select() { if (this.op !== 'select') this.ret = true; return this }
  insert(p: any) { this.op = 'insert'; this.payload = p; return this }
  upsert(p: any, opts?: { onConflict?: string }) { this.op = 'upsert'; this.payload = p; this.conflict = opts?.onConflict ?? null; return this }
  update(p: any) { this.op = 'update'; this.payload = p; return this }
  delete() { this.op = 'delete'; return this }
  eq(c: string, v: any) { this.filters.push(['eq', c, v]); return this }
  gte(c: string, v: any) { this.filters.push(['gte', c, v]); return this }
  order(c: string, opts?: { ascending?: boolean }) { this.orders.push([c, opts?.ascending === false ? -1 : 1]); return this }
  maybeSingle() { this.wantMaybe = true; return this }
  single() { this.wantSingle = true; return this }

  private async fetchAll(): Promise<Row[]> {
    const snap = await getDocs(this.col())
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
  }

  private apply(rows: Row[]): Row[] {
    let out = rows
    for (const [t, c, v] of this.filters) out = out.filter((r) => (t === 'eq' ? r[c] === v : r[c] >= v))
    for (const [c, dir] of this.orders) out = [...out].sort((a, b) => cmp(a[c], b[c]) * dir)
    return out
  }

  private async run() {
    const col = this.col()
    if (this.op === 'select') {
      const rows = this.apply(await this.fetchAll())
      if (this.wantMaybe || this.wantSingle) return { data: rows[0] ?? null, error: null }
      return { data: rows, error: null }
    }
    if (this.op === 'insert') {
      const row = { created_at: new Date().toISOString(), ...this.payload }
      const ref = await addDoc(col, row)
      return { data: this.ret ? { id: ref.id, ...row } : null, error: null }
    }
    if (this.op === 'upsert') {
      const keys = (this.conflict ?? 'id').split(',')
      const rows = await this.fetchAll()
      const match = rows.find((r) => keys.every((k) => r[k] === this.payload[k]))
      if (match) {
        await setDoc(doc(col, match.id), this.payload, { merge: true })
        return { data: this.ret ? { ...match, ...this.payload } : null, error: null }
      }
      const row = { created_at: new Date().toISOString(), ...this.payload }
      const ref = await addDoc(col, row)
      return { data: this.ret ? { id: ref.id, ...row } : null, error: null }
    }
    if (this.op === 'update') {
      const rows = this.apply(await this.fetchAll())
      await Promise.all(rows.map((r) => updateDoc(doc(col, r.id), this.payload)))
      return { data: null, error: null }
    }
    if (this.op === 'delete') {
      const rows = this.apply(await this.fetchAll())
      await Promise.all(rows.map((r) => deleteDoc(doc(col, r.id))))
      return { data: null, error: null }
    }
    return { data: null, error: null }
  }

  then(onfulfilled?: ((v: { data: any; error: null }) => any) | null, onrejected?: ((e: any) => any) | null) {
    return this.run().then(onfulfilled ?? undefined, onrejected ?? undefined)
  }
}

export function createFirebaseClient(config: FirebaseConfig): any {
  const app: FirebaseApp = getApps()[0] ?? initializeApp(config)
  const db: Firestore = getFirestore(app)
  const auth: Auth = getAuth(app)

  const currentUid = () => auth.currentUser?.uid ?? 'anonymous'

  return {
    from: (table: string) => new QB(db, currentUid(), table),

    rpc: async (fn: string) => {
      if (fn === 'seed_demo_data') {
        const uid = currentUid()
        const existing = await getDocs(collection(db, 'users', uid, 'habits'))
        if (existing.empty) {
          const data = seedData(uid)
          const batch = writeBatch(db)
          for (const [table, rows] of Object.entries(data)) {
            for (const row of rows as Row[]) {
              const { id: _drop, ...rest } = row
              void _drop
              batch.set(doc(collection(db, 'users', uid, table)), rest)
            }
          }
          await batch.commit()
        }
      }
      return { data: null, error: null }
    },

    auth: {
      // Resolve after Firebase has restored the persisted session (avoids a
      // login-screen flash on reload).
      getSession: () =>
        new Promise((resolve) => {
          const unsub = onAuthStateChanged(auth, (u) => {
            unsub()
            resolve({ data: { session: mapUser(u) } })
          })
        }),
      onAuthStateChange: (cb: (event: string, session: any) => void) => {
        const unsub = onAuthStateChanged(auth, (u) => cb('CHANGE', mapUser(u)))
        return { data: { subscription: { unsubscribe: unsub } } }
      },
      signInWithPassword: async ({ email, password }: { email: string; password: string }) => {
        try {
          await signInWithEmailAndPassword(auth, email, password)
          return { error: null }
        } catch (e: any) {
          return { error: { message: frMessage(e?.code ?? '') } }
        }
      },
      signUp: async ({ email, password }: { email: string; password: string }) => {
        try {
          const cred = await createUserWithEmailAndPassword(auth, email, password)
          return { data: { session: mapUser(cred.user) }, error: null }
        } catch (e: any) {
          return { data: { session: null }, error: { message: frMessage(e?.code ?? '') } }
        }
      },
      signOut: async () => {
        await signOut(auth)
      },
    },
  }
}
