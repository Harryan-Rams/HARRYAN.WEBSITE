import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowLeft, KeyRound, Loader2, Lock, Mail } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { usePageMeta } from '@/hooks/usePageMeta'
import { useToast } from '@/components/ui/Toast'
import { LocalModeBanner } from '@/components/layout/LocalModeBanner'
import { OWNER_EMAIL } from '@/lib/supabase'

export function Login() {
  usePageMeta('Owner Login', 'Private owner access to the Harryan Rams dashboard.')
  const { signIn, isOwner } = useAuth()
  const { success, error } = useToast()
  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as { from?: string } | null)?.from ?? '/admin'

  const [email, setEmail] = useState(OWNER_EMAIL)
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    if (isOwner) navigate(from, { replace: true })
  }, [isOwner, from, navigate])

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!email.trim() || password.length < 4) {
      error('Please enter the owner email and a password of at least 4 characters.')
      return
    }
    setBusy(true)
    try {
      await signIn(email.trim(), password)
      success('Welcome back.')
      navigate(from, { replace: true })
    } catch (err) {
      error(err instanceof Error ? err.message : 'Sign-in failed.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <section className="section">
      <div className="container-x flex max-w-md flex-col gap-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-white/50 transition hover:text-gold-light"
        >
          <ArrowLeft className="h-4 w-4" /> Back to website
        </Link>

        <div className="card p-8">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-gold/40 bg-gold/10 text-gold-light">
            <Lock className="h-5 w-5" />
          </span>
          <h1 className="heading-lg mt-6">Owner access</h1>
          <p className="mt-3 text-sm text-muted">
            This dashboard is private. Sign in with the owner account to manage the website.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label className="label" htmlFor="email">
                Owner email
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
                <input
                  id="email"
                  type="email"
                  className="field pl-10"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  autoComplete="username"
                />
              </div>
            </div>

            <div>
              <label className="label" htmlFor="password">
                Password
              </label>
              <div className="relative">
                <KeyRound className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
                <input
                  id="password"
                  type="password"
                  className="field pl-10"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete="current-password"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button type="submit" className="btn-gold w-full" disabled={busy}>
              {busy && <Loader2 className="h-4 w-4 animate-spin" />} Sign in
            </button>
          </form>
        </div>

        <LocalModeBanner />
      </div>
    </section>
  )
}
