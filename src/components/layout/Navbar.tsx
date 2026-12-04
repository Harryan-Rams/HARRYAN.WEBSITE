import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, LayoutDashboard, Lock, LogIn, Menu, X } from 'lucide-react'
import { publicNav } from '@/config/nav'
import { useAuth } from '@/context/AuthContext'
import { useContent } from '@/context/ContentContext'
import { cn } from '@/lib/utils'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { isOwner, signOut } = useAuth()
  const { profile } = useContent()
  const location = useLocation()

  // Prefer the admin-uploaded profile photo, then the site icon; if neither
  // exists fall back to the "HR" monogram.
  const brandImage = profile?.avatar_url || profile?.favicon_url || null

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled ? 'border-b border-white/10 bg-noir/85 backdrop-blur-lg' : 'bg-transparent',
      )}
    >
      <nav className="container-x flex h-16 items-center justify-between gap-4 sm:h-20">
        <Link to="/" className="group flex items-center gap-3" aria-label="Harryan Rams home">
          {brandImage ? (
            <img
              src={brandImage}
              alt="Harryan Rams"
              className="h-9 w-9 rounded-lg border border-gold/50 object-cover transition group-hover:shadow-glow"
            />
          ) : (
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-gold/50 font-display text-sm font-bold text-gold-light transition group-hover:shadow-glow">
              HR
            </span>
          )}
          <span className="hidden flex-col leading-none sm:flex">
            <span className="font-display text-sm tracking-wide text-white">HARRYAN RAMS</span>
            <span className="text-[10px] uppercase tracking-[0.3em] text-gold/80">
              My Personal World
            </span>
          </span>
        </Link>

        <ul className="hidden items-center gap-0.5 xl:flex">
          {publicNav.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'rounded-full px-3 py-2 text-[13px] font-medium transition',
                    isActive ? 'text-gold-light' : 'text-white/70 hover:text-white',
                  )
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 xl:flex">
          {isOwner ? (
            <>
              <Link to="/private/love-stories" className="btn-ghost px-4 py-2 text-xs">
                <Heart className="h-4 w-4" /> Private
              </Link>
              <Link to="/admin" className="btn-gold px-4 py-2 text-xs">
                <LayoutDashboard className="h-4 w-4" /> Dashboard
              </Link>
              <button
                type="button"
                onClick={() => void signOut()}
                className="text-xs font-medium text-white/50 transition hover:text-white"
              >
                Sign out
              </button>
            </>
          ) : (
            <Link to="/login" className="btn-ghost px-4 py-2 text-xs">
              <LogIn className="h-4 w-4" /> Owner Login
            </Link>
          )}
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-white xl:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-white/10 bg-noir/98 backdrop-blur-lg xl:hidden"
          >
            <div className="container-x flex max-h-[calc(100dvh-4rem)] flex-col gap-1 overflow-y-auto py-5">
              {publicNav.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition',
                      isActive
                        ? 'bg-wine/25 text-gold-light'
                        : 'text-white/75 hover:bg-white/5 hover:text-white',
                    )
                  }
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </NavLink>
              ))}

              <div className="my-3 h-px bg-white/10" />

              {isOwner ? (
                <>
                  <NavLink
                    to="/private/memories"
                    className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-white/75 hover:bg-white/5 hover:text-white"
                  >
                    <Lock className="h-4 w-4" /> Personal Memories
                  </NavLink>
                  <NavLink
                    to="/private/love-stories"
                    className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-white/75 hover:bg-white/5 hover:text-white"
                  >
                    <Heart className="h-4 w-4" /> Love Stories
                  </NavLink>
                  <Link to="/admin" className="btn-gold mt-2 w-full">
                    <LayoutDashboard className="h-4 w-4" /> Dashboard
                  </Link>
                  <button
                    type="button"
                    onClick={() => void signOut()}
                    className="btn-ghost mt-2 w-full"
                  >
                    Sign out
                  </button>
                </>
              ) : (
                <Link to="/login" className="btn-primary w-full">
                  <LogIn className="h-4 w-4" /> Owner Login
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
