// A backend-free stand-in for the Supabase client. Two flavours are built on it:
//  - demo  : pre-seeded, ephemeral (resets on reload) — for previews.
//  - local : persisted to localStorage — a real, no-account personal backend.
// It implements just the query surface that store.tsx / AuthContext use.
import { addDays, todayISO, currentMonthKey } from './dates'

type Row = Record<string, any>
type DB = Record<string, Row[]>

const uuid = () =>
  typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : 'id-' + Math.floor(performance.now() * 1000).toString(36) + Math.floor(performance.now())

/** Realistic starter data for a given user id. */
export function seedData(uid: string): DB {
  const today = todayISO()
  const habitDefs = [
    ['Méditation 10 min', 0],
    ['Étirements du soir', 1],
    ['Coucher avant 23h', 2],
    ['Lecture 20 min', 3],
    ['Journal du soir', 4],
  ] as const
  const habits = habitDefs.map(([name, sort]) => ({ id: uuid(), user_id: uid, name, sort }))
  const logs: Row[] = []
  for (let i = 1; i <= 20; i++) {
    const day = addDays(today, -i)
    logs.push({ user_id: uid, habit_id: habits[0].id, day, done: true })
    if (i % 7 !== 0) logs.push({ user_id: uid, habit_id: habits[1].id, day, done: true })
    if (i % 3 !== 0) logs.push({ user_id: uid, habit_id: habits[2].id, day, done: true })
    if (i % 2 === 0) logs.push({ user_id: uid, habit_id: habits[3].id, day, done: true })
  }
  logs.push({ user_id: uid, habit_id: habits[0].id, day: today, done: true })
  logs.push({ user_id: uid, habit_id: habits[1].id, day: today, done: true })

  const nowMs = Date.now()
  const iso = (minAgo: number) => new Date(nowMs - minAgo * 60000).toISOString()
  const notes = [
    ['Réserver le créneau piscine de jeudi avant mercredi midi', 120],
    ['Idée cadeau pour Camille : un cours de céramique à deux', 1440],
    ['Vérifier la pression des pneus avant la sortie longue de samedi', 1800],
    ['Demander à Karim son retour client sur la carto Valmy', 2880],
  ].map(([text, m]) => ({ id: uuid(), user_id: uid, text, created_at: iso(m as number) }))

  const ev = (d: number, time: string, title: string, subtitle: string, tag: string, done = false) => ({
    id: uuid(), user_id: uid, day: addDays(today, d), time, title, subtitle, tag, done, created_at: iso(0),
  })
  const events = [
    ev(0, '06:45', 'Nage technique · 2,4 km', 'Piscine Georges-Vallerey · 1h00', 'nage', true),
    ev(0, '10:00', 'Cadrage mission Nexterra', 'Visio avec l’équipe audit · 1h00', 'pro'),
    ev(0, '19:30', 'Routine du soir', 'Étirements, journal, coucher tôt', 'habit'),
    ev(1, '12:15', 'Course : seuil 3×8 min', 'Bois de Vincennes · 45 min', 'course'),
    ev(1, '18:00', 'Livrable : cartographie des risques Valmy', 'Relecture finale puis envoi client', 'pro'),
    ev(2, '18:00', 'Vélo : endurance Z2', 'Home trainer · 1h30', 'velo'),
    ev(3, '06:45', 'Nage : 10×200 m allure', 'Piscine Georges-Vallerey · 1h00', 'nage'),
    ev(3, '14:00', 'COPIL Cap Horn Retail', 'Sur site, La Défense · 1h30', 'pro'),
    ev(4, '07:00', 'Course : côtes 8×45 s', 'Parc de Saint-Cloud · 1h00', 'course'),
    ev(5, '09:00', 'Vélo : sortie longue vallonnée', 'Vallée de Chevreuse · 3h00', 'velo'),
    ev(6, '09:30', 'Brick : vélo 1h30 + course 30 min', 'Enchaînement spécifique course', 'course'),
  ]

  const projects = [
    ['Cartographie des risques', 'Maison Valmy', 'Ateliers terminés, synthèse en relecture. Envoi client demain soir.', 'Échéance : dans 1 jour', 90, 'cours', 0],
    ['Audit contrôle interne', 'Nexterra', 'Phase de tests en cours sur le cycle achats. Restitution intermédiaire à venir.', 'Échéance : dans 11 jours', 55, 'cours', 1],
    ['Refonte process achats', 'Cap Horn Retail', 'En attente de la validation du sponsor sur le périmètre. Relance faite au COPIL.', 'Échéance : dans 18 jours', 35, 'bloque', 2],
    ['Diagnostic CSRD', 'Alba Énergie', 'Rapport final livré et présenté. Clôture administrative faite.', 'Livré', 100, 'fini', 3],
  ].map(([title, client, description, deadline, pct, status, sort]) => ({
    id: uuid(), user_id: uid, title, client, description, deadline, pct, status, sort,
  }))

  const categories = [
    ['Logement', 950, 950, '#826752', 0],
    ['Courses', 210, 450, '#B08A3E', 1],
    ['Restos et cafés', 145, 250, '#BA5F41', 2],
    ['Sport et triathlon', 85, 150, '#4E948B', 3],
    ['Transport', 60, 120, '#71875F', 4],
    ['Loisirs', 30, 180, '#C57F76', 5],
  ].map(([label, spent, cap, color, sort]) => ({ id: uuid(), user_id: uid, label, spent, cap, color, sort }))

  return {
    settings: [{ user_id: uid, unite_glycemie: 'mmol/L', dexcom_connecte: false, vue_par_defaut: 'semaine' }],
    habits,
    habit_logs: logs,
    notes,
    events,
    projects,
    budgets: [{ id: uuid(), user_id: uid, month: currentMonthKey(), total: 3200 }],
    finance_categories: categories,
  }
}

const cmp = (a: any, b: any) => (a < b ? -1 : a > b ? 1 : 0)

interface Store {
  db: DB
  persist: () => void
}

class QB {
  private op: 'select' | 'insert' | 'update' | 'delete' | 'upsert' = 'select'
  private filters: [string, string, any][] = []
  private orders: [string, number][] = []
  private wantSingle = false
  private wantMaybe = false
  private ret = false
  private payload: any = null
  private conflict: string | null = null
  constructor(private store: Store, private table: string) {}

  private get db() { return this.store.db }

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

  private rows() {
    let rows = this.db[this.table] ?? (this.db[this.table] = [])
    for (const [t, c, v] of this.filters) rows = rows.filter((r) => (t === 'eq' ? r[c] === v : r[c] >= v))
    for (const [c, dir] of this.orders) rows = [...rows].sort((a, b) => cmp(a[c], b[c]) * dir)
    return rows
  }

  private run() {
    const table = (this.db[this.table] = this.db[this.table] ?? [])
    if (this.op === 'select') {
      const rows = this.rows()
      if (this.wantMaybe || this.wantSingle) return { data: rows[0] ?? null, error: null }
      return { data: rows, error: null }
    }
    if (this.op === 'insert') {
      // Mirror the DB defaults real Supabase would apply.
      const row = { id: uuid(), created_at: new Date().toISOString(), ...this.payload }
      table.push(row)
      this.store.persist()
      return { data: this.ret ? row : null, error: null }
    }
    if (this.op === 'upsert') {
      const keys = (this.conflict ?? 'id').split(',')
      const idx = table.findIndex((r) => keys.every((k) => r[k] === this.payload[k]))
      let row: Row
      if (idx >= 0) { row = { ...table[idx], ...this.payload }; table[idx] = row }
      else { row = { id: uuid(), created_at: new Date().toISOString(), ...this.payload }; table.push(row) }
      this.store.persist()
      return { data: this.ret ? row : null, error: null }
    }
    if (this.op === 'update') {
      for (const r of this.rows()) Object.assign(r, this.payload)
      this.store.persist()
      return { data: null, error: null }
    }
    if (this.op === 'delete') {
      const doomed = new Set(this.rows())
      this.db[this.table] = table.filter((r) => !doomed.has(r))
      this.store.persist()
      return { data: null, error: null }
    }
    return { data: null, error: null }
  }

  then(onfulfilled?: ((v: { data: any; error: null }) => any) | null, onrejected?: ((e: any) => any) | null) {
    return Promise.resolve(this.run()).then(onfulfilled ?? undefined, onrejected ?? undefined)
  }
}

export function createMemoryClient(opts: {
  uid: string
  email: string
  storageKey?: string
  initial: DB
  onSignOut?: () => void
}): any {
  const { uid, email, storageKey, onSignOut } = opts

  const load = (): DB => {
    if (storageKey && typeof localStorage !== 'undefined') {
      const raw = localStorage.getItem(storageKey)
      if (raw) {
        try { return JSON.parse(raw) as DB } catch { /* fall through */ }
      }
    }
    return opts.initial
  }

  const store: Store = {
    db: load(),
    persist() {
      if (storageKey && typeof localStorage !== 'undefined') {
        localStorage.setItem(storageKey, JSON.stringify(this.db))
      }
    },
  }

  const session = { user: { id: uid, email }, access_token: 'local' }

  return {
    from: (table: string) => new QB(store, table),
    rpc: async (fn: string) => {
      if (fn === 'seed_demo_data' && (store.db.habits?.length ?? 0) === 0) {
        store.db = seedData(uid)
        store.persist()
      }
      return { data: null, error: null }
    },
    auth: {
      getSession: async () => ({ data: { session } }),
      onAuthStateChange: () => ({ data: { subscription: { unsubscribe() {} } } }),
      signInWithPassword: async () => ({ error: null }),
      signUp: async () => ({ data: { session }, error: null }),
      signOut: async () => { onSignOut?.() },
    },
  }
}
