import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { getProfile, isLocalMode, listRows } from '@/lib/db'
import type { SiteProfile, SocialLink } from '@/lib/types'
import { useFavicon } from '@/hooks/useFavicon'

interface ContentContextValue {
  profile: SiteProfile | null
  socialLinks: SocialLink[]
  loading: boolean
  isLocalMode: boolean
  refresh: () => Promise<void>
}

const ContentContext = createContext<ContentContextValue | undefined>(undefined)

export function ContentProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<SiteProfile | null>(null)
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>([])
  const [loading, setLoading] = useState(true)

  // Keep the browser tab icon in sync with the admin-uploaded favicon.
  useFavicon(profile?.favicon_url ?? null)

  const refresh = useCallback(async () => {
    try {
      const [nextProfile, nextSocials] = await Promise.all([
        getProfile(),
        listRows('social_links'),
      ])
      setProfile(nextProfile)
      setSocialLinks(nextSocials)
    } catch (error) {
      console.error('[content] Failed to load site content.', error)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void refresh()
  }, [refresh])

  const value = useMemo<ContentContextValue>(
    () => ({ profile, socialLinks, loading, isLocalMode, refresh }),
    [profile, socialLinks, loading, refresh],
  )

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>
}

export function useContent() {
  const context = useContext(ContentContext)
  if (!context) throw new Error('useContent must be used within a ContentProvider')
  return context
}
