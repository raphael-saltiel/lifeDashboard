import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import { demoClient } from './demo'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

/** Backend-free preview mode (in-memory data). Enable with VITE_DEMO=1. */
export const isDemo = import.meta.env.VITE_DEMO === '1'

/** True when the app can talk to a store (real Supabase creds, or demo mode). */
export const isSupabaseConfigured = isDemo || Boolean(url && anonKey)

/**
 * A single shared client. When credentials are missing we still export a
 * client built from harmless placeholders so imports never crash — the UI
 * gates on `isSupabaseConfigured` and shows a setup screen instead.
 */
export const supabase: SupabaseClient = isDemo
  ? (demoClient as SupabaseClient)
  : createClient(url ?? 'http://localhost:54321', anonKey ?? 'public-anon-key-placeholder', {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
    })
