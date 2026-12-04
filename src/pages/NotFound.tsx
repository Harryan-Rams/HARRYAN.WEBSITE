import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'
import { usePageMeta } from '@/hooks/usePageMeta'

export function NotFound() {
  usePageMeta('Page not found')
  return (
    <section className="section">
      <div className="container-x flex min-h-[50vh] flex-col items-center justify-center text-center">
        <Compass className="h-10 w-10 text-gold/60" />
        <p className="mt-6 font-display text-6xl text-gradient-gold">404</p>
        <h1 className="heading-md mt-4">This page could not be found</h1>
        <p className="mt-3 max-w-md text-muted">
          The page you are looking for may have moved, or it never existed.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn-gold">
            Back home
          </Link>
          <Link to="/contact" className="btn-ghost">
            Contact me
          </Link>
        </div>
      </div>
    </section>
  )
}
