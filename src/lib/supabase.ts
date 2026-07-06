import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import { createMemoryClient, seedData } from './memoryClient'
import { createFirebaseClient, type FirebaseConfig } from './firebaseClient'

const env = import.meta.env

const supaUrl = env.VITE_SUPABASE_URL as string | undefined
const supaKey = env.VITE_SUPABASE_ANON_KEY as string | undefined
const demo = env.VITE_DEMO === '1'

const firebaseConfig: FirebaseConfig = {
  apiKey: (env.VITE_FIREBASE_API_KEY as string) ?? '',
  projectId: (env.VITE_FIREBASE_PROJECT_ID as string) ?? '',
  appId: (env.VITE_FIREBASE_APP_ID as string) ?? '',
  authDomain:
    (env.VITE_FIREBASE_AUTH_DOMAIN as string) ??
    (env.VITE_FIREBASE_PROJECT_ID ? `${env.VITE_FIREBASE_PROJECT_ID}.firebaseapp.com` : ''),
}

const hasFirebase = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId)
const hasSupabase = Boolean(supaUrl && supaKey)

export type BackendMode = 'firebase' | 'supabase' | 'local' | 'demo'

/**
 * How data is stored (first match wins):
 *  - 'demo'     : in-memory, pre-seeded, resets on reload (VITE_DEMO=1)
 *  - 'firebase' : Firestore + Firebase Auth — accounts + cross-device sync
 *  - 'supabase' : Postgres + Supabase Auth — accounts + cross-device sync
 *  - 'local'    : this browser's localStorage — default zero-setup fallback
 */
export const backendMode: BackendMode = demo
  ? 'demo'
  : hasFirebase
    ? 'firebase'
    : hasSupabase
      ? 'supabase'
      : 'local'

export const isDemo = backendMode === 'demo'
export const isLocal = backendMode === 'local'
/** Backends with real user accounts / sign-in (cross-device sync). */
export const usesAccounts = backendMode === 'firebase' || backendMode === 'supabase'

/** Kept for API compatibility — there is always a working backend now. */
export const isSupabaseConfigured = true

export const LOCAL_STORAGE_KEY = 'cadence.local.v1'

function makeClient(): SupabaseClient {
  switch (backendMode) {
    case 'firebase':
      return createFirebaseClient(firebaseConfig) as SupabaseClient
    case 'supabase':
      return createClient(supaUrl!, supaKey!, {
        auth: { persistSession: true, autoRefreshToken: true },
      })
    case 'demo':
      return createMemoryClient({
        uid: 'demo-user',
        email: 'demo@cadence.app',
        initial: seedData('demo-user'),
      }) as SupabaseClient
    default:
      return createMemoryClient({
        uid: 'local-user',
        email: 'toi@cadence.local',
        storageKey: LOCAL_STORAGE_KEY,
        initial: {},
      }) as SupabaseClient
  }
}

export const supabase: SupabaseClient = makeClient()
