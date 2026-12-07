import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useContent } from '@/context/ContentContext'
import {
  DEFAULT_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
  setCanonical,
  setJsonLd,
  setMeta,
} from '@/lib/seo'

/** Owner-only paths that must never be indexed. */
const PRIVATE_PREFIXES = ['/admin', '/private', '/login']

/** True for social URLs that are still the bare placeholder domains. */
function isPlaceholderSocial(url: string) {
  return /^https?:\/\/(www\.)?(instagram|youtube|x|twitter|facebook|tiktok|github|linkedin)\.com\/?$/i.test(
    url,
  )
}

/**
 * Site-wide SEO wiring: canonical URL, Open Graph defaults and JSON-LD
 * structured data (schema.org Person + WebSite) built from the owner's profile
 * and social links. Runs on every route change.
 */
export function Seo() {
  const { pathname } = useLocation()
  const { profile, socialLinks } = useContent()

  useEffect(() => {
    const canonical = absoluteUrl(pathname === '/' ? '/' : pathname)
    setCanonical(canonical)
    setMeta('property', 'og:url', canonical)

    const noindex = PRIVATE_PREFIXES.some((p) => pathname.startsWith(p))
    setMeta('name', 'robots', noindex ? 'noindex,nofollow' : 'index,follow')

    const image = profile?.avatar_url || absoluteUrl('/pwa-512.png')
    setMeta('property', 'og:image', image)
    setMeta('name', 'twitter:image', image)
  }, [pathname, profile?.avatar_url])

  useEffect(() => {
    const sameAs = socialLinks
      .map((link) => link.url?.trim())
      .filter((url): url is string => Boolean(url && /^https?:\/\//i.test(url)))
      .filter((url) => !isPlaceholderSocial(url))

    const person = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: profile?.full_name || SITE_NAME,
      alternateName: SITE_NAME,
      url: `${SITE_URL}/`,
      image: profile?.avatar_url || absoluteUrl('/pwa-512.png'),
      description: profile?.bio_short || DEFAULT_DESCRIPTION,
      ...(profile?.headline ? { jobTitle: profile.headline } : {}),
      ...(profile?.location ? { homeLocation: { '@type': 'Place', name: profile.location } } : {}),
      ...(profile?.email ? { email: profile.email } : {}),
      ...(sameAs.length ? { sameAs } : {}),
    }

    const website = {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      description: DEFAULT_DESCRIPTION,
      inLanguage: 'en',
    }

    setJsonLd('ld-person', person)
    setJsonLd('ld-website', website)
  }, [profile, socialLinks])

  return null
}
