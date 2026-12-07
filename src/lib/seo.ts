/* ============================================================================
   HARRYAN RAMS :: SEO helpers

   Central place for the site's public identity so search engines (Google,
   Bing, …) can build a knowledge panel for "Harryan Rams".

   The canonical site URL comes from `VITE_SITE_URL`; when it is not set we
   fall back to the production URL below. Set `VITE_SITE_URL` locally (in .env)
   and in Vercel's Environment Variables to your real domain.
   ========================================================================== */

const FALLBACK_SITE_URL = 'https://harryan-website.vercel.app'

const rawSiteUrl = import.meta.env.VITE_SITE_URL?.trim()

export const SITE_URL =
  rawSiteUrl && /^https?:\/\//i.test(rawSiteUrl)
    ? rawSiteUrl.replace(/\/+$/, '')
    : FALLBACK_SITE_URL

export const SITE_NAME = 'Harryan Rams'

export const DEFAULT_TITLE = 'Harryan Rams — My Personal World'

export const DEFAULT_DESCRIPTION =
  'The official website of Harryan Rams: biography, life story, projects, media, gallery, achievements and blog.'

/** Turn any path into an absolute URL on the canonical domain. */
export function absoluteUrl(path = '/'): string {
  if (/^https?:\/\//i.test(path)) return path
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
}

type MetaKind = 'name' | 'property'

/**
 * Create or update a <meta> tag. Used for Open Graph / Twitter cards so the
 * per-page title and description stay in sync with the document title.
 */
export function setMeta(kind: MetaKind, key: string, content: string) {
  if (typeof document === 'undefined') return
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${kind}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(kind, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

/** Create or update the <link rel="canonical"> tag. */
export function setCanonical(href: string) {
  if (typeof document === 'undefined') return
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', 'canonical')
    document.head.appendChild(link)
  }
  link.setAttribute('href', href)
}

/** Add or replace a JSON-LD structured-data block by id. */
export function setJsonLd(id: string, data: unknown) {
  if (typeof document === 'undefined') return
  let script = document.getElementById(id) as HTMLScriptElement | null
  if (!script) {
    script = document.createElement('script')
    script.id = id
    script.type = 'application/ld+json'
    document.head.appendChild(script)
  }
  script.textContent = JSON.stringify(data)
}
