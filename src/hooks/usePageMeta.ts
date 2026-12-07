import { useEffect } from 'react'
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, setMeta } from '@/lib/seo'

/** Sets the document title, description and social (Open Graph/Twitter) tags. */
export function usePageMeta(title: string, description?: string) {
  useEffect(() => {
    const fullTitle = title ? `${title} · Harryan Rams` : DEFAULT_TITLE
    const desc = description || DEFAULT_DESCRIPTION

    const previousTitle = document.title
    const meta = document.querySelector('meta[name="description"]')
    const previousDescription = meta?.getAttribute('content') ?? ''

    document.title = fullTitle
    setMeta('name', 'description', desc)
    setMeta('property', 'og:title', fullTitle)
    setMeta('property', 'og:description', desc)
    setMeta('name', 'twitter:title', fullTitle)
    setMeta('name', 'twitter:description', desc)

    return () => {
      document.title = previousTitle
      if (meta && previousDescription) meta.setAttribute('content', previousDescription)
    }
  }, [title, description])
}
