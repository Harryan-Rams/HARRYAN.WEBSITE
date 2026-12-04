import { useEffect, useState } from 'react'
import { Loader2, Save, User } from 'lucide-react'
import { saveProfile } from '@/lib/db'
import { useContent } from '@/context/ContentContext'
import { usePageMeta } from '@/hooks/usePageMeta'
import { useToast } from '@/components/ui/Toast'
import { ImageUploader } from '@/components/ui/ImageUploader'
import { Spinner } from '@/components/ui/EmptyState'
import type { SiteProfile } from '@/lib/types'

/**
 * Profile / About editor. Reads and writes the single `site_profile` row and
 * refreshes the site-wide content context so the public pages update at once.
 */
export function ProfileAdmin() {
  usePageMeta('Profile & About', 'Edit your name, headline, biography and contact details.')
  const { profile, refresh } = useContent()
  const { success, error } = useToast()

  const [form, setForm] = useState<SiteProfile | null>(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (profile) setForm((prev) => prev ?? profile)
  }, [profile])

  const set = <K extends keyof SiteProfile>(key: K, value: SiteProfile[K]) =>
    setForm((prev) => (prev ? { ...prev, [key]: value } : prev))

  const handleSave = async () => {
    if (!form) return
    if (!form.full_name.trim()) {
      error('Full name is required.')
      return
    }
    setSaving(true)
    try {
      await saveProfile({
        full_name: form.full_name,
        tagline: form.tagline,
        headline: form.headline,
        bio_short: form.bio_short,
        bio_long: form.bio_long,
        location: form.location,
        email: form.email,
        phone: form.phone,
        avatar_url: form.avatar_url,
        hero_url: form.hero_url,
        favicon_url: form.favicon_url,
      })
      await refresh()
      success('Profile saved.')
    } catch (err) {
      error(err instanceof Error ? err.message : 'Could not save the profile.')
    } finally {
      setSaving(false)
    }
  }

  if (!form) return <Spinner label="Loading your profile…" />

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="heading-lg">Profile &amp; About</h1>
          <p className="mt-2 max-w-2xl text-sm text-muted">
            These details appear across the website — on the homepage, the About page and the footer.
          </p>
        </div>
        <button type="button" className="btn-gold shrink-0" onClick={handleSave} disabled={saving}>
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Save changes
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr,320px]">
        <div className="card space-y-5 p-6">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="full_name">
                Full name <span className="ml-1 text-gold">*</span>
              </label>
              <input
                id="full_name"
                className="field"
                value={form.full_name}
                onChange={(event) => set('full_name', event.target.value)}
              />
            </div>
            <div>
              <label className="label" htmlFor="tagline">
                Tagline
              </label>
              <input
                id="tagline"
                className="field"
                value={form.tagline}
                onChange={(event) => set('tagline', event.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="label" htmlFor="headline">
              Headline
            </label>
            <input
              id="headline"
              className="field"
              value={form.headline}
              onChange={(event) => set('headline', event.target.value)}
            />
          </div>

          <div>
            <label className="label" htmlFor="bio_short">
              Short biography
            </label>
            <textarea
              id="bio_short"
              className="field min-h-[96px] resize-y"
              rows={3}
              value={form.bio_short}
              onChange={(event) => set('bio_short', event.target.value)}
            />
          </div>

          <div>
            <label className="label" htmlFor="bio_long">
              Full biography
            </label>
            <textarea
              id="bio_long"
              className="field min-h-[200px] resize-y leading-relaxed"
              rows={8}
              value={form.bio_long}
              onChange={(event) => set('bio_long', event.target.value)}
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            <div>
              <label className="label" htmlFor="location">
                Location
              </label>
              <input
                id="location"
                className="field"
                value={form.location}
                onChange={(event) => set('location', event.target.value)}
              />
            </div>
            <div>
              <label className="label" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                type="email"
                className="field"
                value={form.email}
                onChange={(event) => set('email', event.target.value)}
              />
            </div>
            <div>
              <label className="label" htmlFor="phone">
                Phone
              </label>
              <input
                id="phone"
                className="field"
                value={form.phone}
                onChange={(event) => set('phone', event.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="card space-y-6 p-6">
          <div className="flex items-center gap-2 text-sm font-medium text-white/80">
            <User className="h-4 w-4 text-gold/70" /> Photos
          </div>
          <ImageUploader
            label="Profile photo (avatar)"
            value={form.avatar_url}
            onChange={(url) => set('avatar_url', url)}
            folder="profile"
            aspect="square"
          />
          <ImageUploader
            label="Hero background image"
            value={form.hero_url}
            onChange={(url) => set('hero_url', url)}
            folder="profile"
            aspect="wide"
          />
          <ImageUploader
            label="Site favicon (browser tab icon)"
            value={form.favicon_url}
            onChange={(url) => set('favicon_url', url)}
            folder="profile"
            aspect="square"
          />
        </div>
      </div>

      <div className="flex justify-end">
        <button type="button" className="btn-gold" onClick={handleSave} disabled={saving}>
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Save changes
        </button>
      </div>
    </div>
  )
}
