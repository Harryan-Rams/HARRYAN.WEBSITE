/* ============================================================================
   HARRYAN RAMS :: Authentication
   ----------------------------------------------------------------------------
   Real Supabase Auth when configured, with a clearly-labelled local preview
   fallback otherwise. Only the owner email may access the Admin Dashboard.
   ========================================================================== */

import { isSupabaseConfigured, supabase, OWNER_EMAIL, LOCAL_AUTH_KEY } from './supabase'

export interface AuthUser {
  id: string
  email: string
}

export const isOwnerEmail = (email?: string | null) =>
  Boolean(email && email.trim().toLowerCase() === OWNER_EMAIL.toLowerCase())

/* ------------------------------- local mode ------------------------------- */

const LOCAL_AUTH_EVENT = 'harryan-auth-change'

function readLocalUser(): AuthUser | null {
  if (typeof localStorage === 'undefined') return null
  try {
    const raw = localStorage.getItem(LOCAL_AUTH_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as { user?: AuthUser; expiresAt?: number }
    if (!parsed.user) return null
    if (parsed.expiresAt && parsed.expiresAt < Date.now()) {
      localStorage.removeItem(LOCAL_AUTH_KEY)
      return null
    }
    return parsed.user
  } catch {
    return null
  }
}

function writeLocalUser(user: AuthUser | null) {
  if (user) {
    localStorage.setItem(
      LOCAL_AUTH_KEY,
      JSON.stringify({ user, expiresAt: Date.now() + 1000 * 60 * 60 * 12 }),
    )
  } else {
    localStorage.removeItem(LOCAL_AUTH_KEY)
  }
  window.dispatchEvent(new Event(LOCAL_AUTH_EVENT))
}

/* --------------------------------- public --------------------------------- */

export async function getCurrentUser(): Promise<AuthUser | null> {
  if (isSupabaseConfigured && supabase) {
    const { data } = await supabase.auth.getUser()
    if (!data.user) return null
    return { id: data.user.id, email: data.user.email ?? '' }
  }
  return readLocalUser()
}

export function onAuthChange(callback: (user: AuthUser | null) => void): () => void {
  if (isSupabaseConfigured && supabase) {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      const user = session?.user ? { id: session.user.id, email: session.user.email ?? '' } : null
      callback(user)
    })
    return () => data.subscription.unsubscribe()
  }

  const handler = () => callback(readLocalUser())
  window.addEventListener(LOCAL_AUTH_EVENT, handler)
  window.addEventListener('storage', handler)
  return () => {
    window.removeEventListener(LOCAL_AUTH_EVENT, handler)
    window.removeEventListener('storage', handler)
  }
}

export async function signIn(email: string, password: string): Promise<AuthUser> {
  if (!isOwnerEmail(email)) {
    throw new Error('This account is not authorised to access the dashboard.')
  }

  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw new Error(error.message)
    if (!data.user) throw new Error('Sign-in failed. Please try again.')
    return { id: data.user.id, email: data.user.email ?? email }
  }

  // Local preview fallback — no server to verify against.
  if (password.length < 4) {
    throw new Error('Password must be at least 4 characters long.')
  }
  const user: AuthUser = { id: 'local-owner', email }
  writeLocalUser(user)
  return user
}

export async function signOut(): Promise<void> {
  if (isSupabaseConfigured && supabase) {
    await supabase.auth.signOut()
    return
  }
  writeLocalUser(null)
}

export async function sendPasswordReset(email: string): Promise<void> {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.auth.resetPasswordForEmail(email)
    if (error) throw new Error(error.message)
    return
  }
  throw new Error('Password reset requires a connected Supabase project.')
}
