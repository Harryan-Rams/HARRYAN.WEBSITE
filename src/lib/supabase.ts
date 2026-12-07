import { createClient, type SupabaseClient } from '@supabase/supabase-js'

/**
 * Supabase client.
 *
 * SECURITY: only the *public* anon key is used here. It is safe to ship in the
 * browser because Row Level Security (see supabase/migrations) restricts what it
 * can read and write. The service-role / secret key is NEVER referenced in the
 * frontend.
 */

const rawUrl = import.meta.env.VITE_SUPABASE_URL?.trim()
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim()

// Normalise the project URL: accept values that were copied from the API
// settings with a trailing `/rest/v1/` or slash. supabase-js appends the REST
// and auth paths itself, so only the base project URL should remain.
const url = rawUrl
  ? rawUrl.replace(/\/rest\/v1\/?$/, '').replace(/\/+$/, '')
  : undefined

function looksReal(value?: string) {
  return Boolean(value && !/YOUR-|YOUR_|xxxx/i.test(value))
}

/**
 * Names of the environment variables that are missing or still placeholders.
 * Empty when the client is fully configured. Used for clear diagnostics.
 */
export const missingSupabaseEnv: string[] = []
if (!looksReal(url)) missingSupabaseEnv.push('VITE_SUPABASE_URL')
if (!looksReal(anonKey)) missingSupabaseEnv.push('VITE_SUPABASE_ANON_KEY')

export const isSupabaseConfigured = missingSupabaseEnv.length === 0

if (!isSupabaseConfigured) {
  // One clear, actionable note in the console — the app still works offline via
  // the local preview store, but this explains exactly what is missing.
  console.warn(
    `[supabase] Running in local preview mode. Missing or invalid: ${missingSupabaseEnv.join(
      ', ',
    )}. Set these in a local ".env" file, or in your host's environment variables ` +
      '(e.g. Vercel → Project Settings → Environment Variables), then rebuild.',
  )
}

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(url as string, anonKey as string, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null

export const OWNER_EMAIL = import.meta.env.VITE_OWNER_EMAIL?.trim() || 'harryanrams2007@gmail.com'

/** Public storage bucket that holds all uploaded images. */
export const STORAGE_BUCKET = 'media'

/** Name of the local-storage key used when Supabase is not configured. */
export const LOCAL_DB_KEY = 'harryan_world_db_v1'
export const LOCAL_AUTH_KEY = 'harryan_world_auth_v1'
