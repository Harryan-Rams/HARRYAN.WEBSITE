import { useEffect } from 'react'

/** Default favicon shipped with the site (used when no custom one is set). */
const DEFAULT_FAVICON = '/favicon.png'

const EXT_TYPE: Record<string, string> = {
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  webp: 'image/webp',
  gif: 'image/gif',
  svg: 'image/svg+xml',
  ico: 'image/x-icon',
}

function typeForUrl(url: string): string {
  const match = url.match(/\.([a-z0-9]+)(?:[?#].*)?$/i)
  if (match) {
    const ext = match[1].toLowerCase()
    if (EXT_TYPE[ext]) return EXT_TYPE[ext]
  }
  return 'image/png'
}

/**
 * Syncs the site's favicon `<link>` elements with a (possibly admin-uploaded)
 * image URL. Pass `null` to restore the bundled default favicon.
 *
 * Runs app-wide from `ContentContext` so the icon updates everywhere as soon
 * as the owner saves a new one.
 */
export function useFavicon(url: string | null) {
  useEffect(() => {
    const href = url && url.trim() ? url : DEFAULT_FAVICON
    const type = typeForUrl(href)

    const iconLinks = Array.from(
      document.querySelectorAll<HTMLLinkElement>('link[rel~="icon"]'),
    )
    const appleLink = document.querySelector<HTMLLinkElement>('link[rel="apple-touch-icon"]')

    if (iconLinks.length === 0) {
      const link = document.createElement('link')
      link.rel = 'icon'
      link.type = type
      link.href = href
      document.head.appendChild(link)
    } else {
      iconLinks.forEach((link) => {
        link.href = href
        link.type = type
      })
    }

    if (appleLink) {
      appleLink.href = href
    } else {
      const link = document.createElement('link')
      link.rel = 'apple-touch-icon'
      link.href = href
      document.head.appendChild(link)
    }
  }, [url])
}
