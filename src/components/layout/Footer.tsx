import { Link } from 'react-router-dom'
import { Heart, Mail, MapPin } from 'lucide-react'
import { publicNav } from '@/config/nav'
import { useContent } from '@/context/ContentContext'
import { SocialIcon } from '@/components/ui/SocialIcon'

export function Footer() {
  const { profile, socialLinks } = useContent()
  const year = new Date().getFullYear()

  return (
    <footer className="relative mt-24 border-t border-white/10 bg-ink/60">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <Link to="/" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-gold/50 font-display text-sm font-bold text-gold-light">
              HR
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-base text-white">HARRYAN RAMS</span>
              <span className="text-[10px] uppercase tracking-[0.3em] text-gold/80">
                My Personal World
              </span>
            </span>
          </Link>
          <p className="mt-5 max-w-xs text-sm text-muted">
            {profile?.bio_short ?? 'The story, projects and world of Harryan Rams.'}
          </p>
          {socialLinks.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={link.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/70 transition hover:-translate-y-0.5 hover:border-gold/50 hover:text-gold-light"
                >
                  <SocialIcon name={link.icon} className="h-4 w-4" />
                </a>
              ))}
            </div>
          )}
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest text-white/80">Explore</h3>
          <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {publicNav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-sm text-muted transition hover:text-gold-light">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest text-white/80">Reach out</h3>
          <ul className="mt-5 space-y-3 text-sm text-muted">
            {profile?.email && (
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-gold/70" />
                <a href={`mailto:${profile.email}`} className="transition hover:text-gold-light">
                  {profile.email}
                </a>
              </li>
            )}
            {profile?.location && (
              <li className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-gold/70" />
                {profile.location}
              </li>
            )}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest text-white/80">Owner</h3>
          <p className="mt-5 text-sm text-muted">
            This is a private world. Content is managed only by Harryan.
          </p>
          <Link to="/login" className="btn-ghost mt-4 w-full px-4 py-2 text-xs sm:w-auto">
            Owner Login
          </Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/45 sm:flex-row">
          <p>© {year} Harryan Rams. All rights reserved.</p>
          <p className="flex items-center gap-2">
            Built with <Heart className="h-3.5 w-3.5 text-wine" /> in Nairobi, Kenya.
          </p>
        </div>
      </div>
    </footer>
  )
}
