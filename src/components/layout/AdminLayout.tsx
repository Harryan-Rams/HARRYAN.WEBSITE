import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  Award,
  BookOpen,
  Camera,
  ExternalLink,
  Film,
  FolderKanban,
  Heart,
  Home,
  LayoutDashboard,
  Lock,
  LogOut,
  MessageSquare,
  Settings,
  Share2,
  User,
} from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { useContent } from '@/context/ContentContext'
import { cn } from '@/lib/utils'
import { LocalModeBanner } from './LocalModeBanner'

const adminNav = [
  { label: 'Overview', to: '/admin', icon: LayoutDashboard, end: true },
  { label: 'Profile & About', to: '/admin/profile', icon: User },
  { label: 'Story Chapters', to: '/admin/story', icon: BookOpen },
  { label: 'Projects', to: '/admin/projects', icon: FolderKanban },
  { label: 'Media', to: '/admin/media', icon: Film },
  { label: 'Gallery', to: '/admin/gallery', icon: Camera },
  { label: 'Achievements', to: '/admin/achievements', icon: Award },
  { label: 'Blog', to: '/admin/blog', icon: BookOpen },
  { label: 'Social Links', to: '/admin/social', icon: Share2 },
  { label: 'Messages', to: '/admin/messages', icon: MessageSquare },
  { label: 'Private Memories', to: '/admin/memories', icon: Lock },
  { label: 'Love Stories', to: '/admin/love-stories', icon: Heart },
]

export function AdminLayout() {
  const { user, signOut, isLocalMode } = useAuth()
  const { profile } = useContent()
  const navigate = useNavigate()

  return (
    <div className="min-h-dvh bg-noir">
      <div className="flex min-h-dvh flex-col lg:flex-row">
        {/* Sidebar */}
        <aside className="border-b border-white/10 bg-ink/70 lg:w-72 lg:shrink-0 lg:border-b-0 lg:border-r">
          <div className="flex items-center justify-between gap-3 p-5">
            <Link to="/admin" className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-gold/50 font-display text-xs font-bold text-gold-light">
                HR
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-sm text-white">Dashboard</span>
                <span className="text-[10px] uppercase tracking-[0.25em] text-gold/80">Owner only</span>
              </span>
            </Link>
          </div>

          <nav className="flex gap-1 overflow-x-auto px-3 pb-4 lg:flex-col lg:overflow-visible lg:px-3">
            {adminNav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  cn(
                    'flex shrink-0 items-center gap-3 whitespace-nowrap rounded-xl px-4 py-2.5 text-sm font-medium transition',
                    isActive
                      ? 'bg-wine/25 text-gold-light'
                      : 'text-white/65 hover:bg-white/5 hover:text-white',
                  )
                }
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden border-t border-white/10 p-4 lg:block">
            <Link to="/" className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm text-white/65 transition hover:bg-white/5 hover:text-white">
              <Home className="h-4 w-4" /> View website
              <ExternalLink className="ml-auto h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={async () => {
                await signOut()
                navigate('/')
              }}
              className="mt-1 flex w-full items-center gap-2 rounded-xl px-4 py-2.5 text-sm text-white/65 transition hover:bg-white/5 hover:text-white"
            >
              <LogOut className="h-4 w-4" /> Sign out
            </button>
          </div>
        </aside>

        {/* Content */}
        <div className="flex-1">
          <header className="sticky top-0 z-30 border-b border-white/10 bg-noir/85 backdrop-blur-lg">
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
              <div>
                <p className="text-xs uppercase tracking-widest text-white/45">Signed in as</p>
                <p className="text-sm font-medium text-white">{user?.email}</p>
              </div>
              <div className="flex items-center gap-2">
                <Link to="/" className="btn-ghost px-4 py-2 text-xs lg:hidden">
                  <Home className="h-4 w-4" /> Site
                </Link>
                <button
                  type="button"
                  onClick={async () => {
                    await signOut()
                    navigate('/')
                  }}
                  className="btn-ghost px-4 py-2 text-xs lg:hidden"
                >
                  <LogOut className="h-4 w-4" /> Out
                </button>
                <span className="hidden items-center gap-2 text-xs text-white/50 sm:flex">
                  <Settings className="h-3.5 w-3.5" />
                  {profile?.full_name ?? 'Harryan Rams'}
                </span>
              </div>
            </div>
          </header>

          <div className="space-y-6 p-5 sm:p-8">
            {isLocalMode && <LocalModeBanner />}
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  )
}
