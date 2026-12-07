import { Info } from 'lucide-react'
import { isLocalMode } from '@/lib/db'
import { missingSupabaseEnv } from '@/lib/supabase'

/**
 * A small, honest notice shown only inside owner-only screens. It explains that
 * the app is running on the local preview store and how to connect Supabase.
 */
export function LocalModeBanner() {
  if (!isLocalMode) return null
  return (
    <div className="flex items-start gap-3 rounded-xl border border-gold/25 bg-gold/[0.07] p-4 text-sm">
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
      <div className="text-white/75">
        <p className="font-semibold text-gold-light">Local preview mode</p>
        <p className="mt-1">
          Data is saved in this browser only. To use the real database, authentication and image
          storage, set{' '}
          {missingSupabaseEnv.length > 0 ? (
            missingSupabaseEnv.map((name) => (
              <code key={name} className="mr-1 rounded bg-white/10 px-1">
                {name}
              </code>
            ))
          ) : (
            <>
              <code className="rounded bg-white/10 px-1">VITE_SUPABASE_URL</code> and{' '}
              <code className="rounded bg-white/10 px-1">VITE_SUPABASE_ANON_KEY</code>
            </>
          )}
          in a local <code className="rounded bg-white/10 px-1">.env</code> file (then restart the
          dev server), or in your host&rsquo;s environment variables (e.g. Vercel &rarr; Project
          Settings &rarr; Environment Variables) and redeploy.
        </p>
      </div>
    </div>
  )
}
