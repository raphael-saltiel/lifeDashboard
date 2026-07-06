import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import { createMemoryClient, seedData } from './memoryClient'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined
const demo = import.meta.env.VITE_DEMO === '1'
const hasSupabase = Boolean(url && anonKey)

export type BackendMode = 'supabase' | 'local' | 'demo'

/**
 * How data is stored:
 *  - 'supabase' : real backend + accounts + multi-device (env vars present)
 *  - 'demo'     : in-memory, pre-seeded, resets on reload (VITE_DEMO=1)
 *  - 'local'    : persisted to this browser's localStorage — the default
 *                 fallback so the app works with zero setup.
 */
export const backendMode: BackendMode = demo ? 'demo' : hasSupabase ? 'supabase' : 'local'

export const isDemo = backendMode === 'demo'
export const isLocal = backendMode === 'local'
/** Only the real Supabase backend has user accounts / sign-in. */
export const usesAccounts = backendMode === 'supabase'

/** Kept for API compatibility — there is always a working backend now. */
export const isSupabaseConfigured = true

export const LOCAL_STORAGE_KEY = 'cadence.local.v1'

export const supabase: SupabaseClient =
  backendMode === 'supabase'
    ? createClient(url!, anonKey!, { auth: { persistSession: true, autoRefreshToken: true } })
    : backendMode === 'demo'
      ? (createMemoryClient({
          uid: 'demo-user',
          email: 'demo@cadence.app',
          initial: seedData('demo-user'),
        }) as SupabaseClient)
      : (createMemoryClient({
          uid: 'local-user',
          email: 'toi@cadence.local',
          storageKey: LOCAL_STORAGE_KEY,
          initial: {},
        }) as SupabaseClient)
