import { useMemo, useState } from 'react'
import { Film, Headphones, ImageIcon, Palette, PlayCircle } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { usePageMeta } from '@/hooks/usePageMeta'
import { useCollection } from '@/hooks/useCollection'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { EmptyState, Spinner } from '@/components/ui/EmptyState'
import { Thumb } from '@/components/ui/Thumb'
import { cn } from '@/lib/utils'
import type { MediaItem, MediaType } from '@/lib/types'

const TYPE_META: Record<MediaType, { label: string; icon: LucideIcon }> = {
  video: { label: 'Video', icon: Film },
  audio: { label: 'Audio', icon: Headphones },
  photo: { label: 'Photography', icon: ImageIcon },
  design: { label: 'Design', icon: Palette },
}

/** Convert a YouTube / Vimeo watch link into an embeddable URL. */
function toEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url)
    if (parsed.hostname.includes('youtube.com')) {
      const id = parsed.searchParams.get('v')
      return id ? `https://www.youtube.com/embed/${id}` : null
    }
    if (parsed.hostname.includes('youtu.be')) {
      return `https://www.youtube.com/embed/${parsed.pathname.slice(1)}`
    }
    if (parsed.hostname.includes('vimeo.com')) {
      const id = parsed.pathname.split('/').filter(Boolean)[0]
      return id ? `https://player.vimeo.com/video/${id}` : null
    }
    return url
  } catch {
    return null
  }
}

export function MediaPortfolio() {
  usePageMeta('Media Portfolio', 'Video, audio, photography and design work by Harryan Rams.')
  const { items: media, loading } = useCollection('media_items')
  const [filter, setFilter] = useState<'all' | MediaType>('all')
  const [playing, setPlaying] = useState<MediaItem | null>(null)

  const types = useMemo(() => {
    const unique = Array.from(new Set(media.map((item) => item.type)))
    return unique
  }, [media])

  const filtered = filter === 'all' ? media : media.filter((item) => item.type === filter)

  return (
    <>
      <section className="section">
        <div className="container-x">
          <SectionHeading
            eyebrow="Media Portfolio"
            title="Stories told in sound and picture"
            description="A collection of media work — from the FGCK Lwanda CDC Media Group and beyond."
          />

          {types.length > 0 && (
            <div className="mt-10 flex flex-wrap justify-center gap-2">
              <button
                type="button"
                onClick={() => setFilter('all')}
                className={cn(
                  'rounded-full border px-4 py-2 text-xs font-semibold transition',
                  filter === 'all'
                    ? 'border-gold/50 bg-gold/10 text-gold-light'
                    : 'border-white/10 text-white/60 hover:border-gold/30 hover:text-white',
                )}
              >
                All
              </button>
              {types.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setFilter(type)}
                  className={cn(
                    'flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition',
                    filter === type
                      ? 'border-gold/50 bg-gold/10 text-gold-light'
                      : 'border-white/10 text-white/60 hover:border-gold/30 hover:text-white',
                  )}
                >
                  {TYPE_META[type]?.label ?? type}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="pb-24">
        <div className="container-x">
          {loading ? (
            <Spinner label="Loading media…" />
          ) : filtered.length === 0 ? (
            <EmptyState
              title="No media yet"
              description="Media added from the dashboard will appear here."
              icon={<Film className="h-7 w-7" />}
            />
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((item, index) => {
                const meta = TYPE_META[item.type]
                const embed = item.embed_url ? toEmbedUrl(item.embed_url) : null
                const canPlay = Boolean(embed || item.media_url)
                return (
                  <Reveal key={item.id} delay={index * 0.05}>
                    <article className="card card-hover group flex h-full flex-col overflow-hidden">
                      <button
                        type="button"
                        onClick={() => canPlay && setPlaying(item)}
                        className={cn('relative text-left', !canPlay && 'cursor-default')}
                      >
                        <Thumb
                          src={item.thumbnail_url}
                          alt={item.title}
                          className="h-48 rounded-none border-0"
                          icon={meta ? <meta.icon className="h-8 w-8" /> : undefined}
                        />
                        {canPlay && (
                          <span className="absolute inset-0 flex items-center justify-center bg-noir/40 opacity-0 transition group-hover:opacity-100">
                            <PlayCircle className="h-12 w-12 text-gold-light" />
                          </span>
                        )}
                      </button>
                      <div className="flex flex-1 flex-col gap-3 p-5">
                        <div className="flex items-center gap-2">
                          <span className="chip-gold">{meta?.label ?? item.type}</span>
                          {item.year && <span className="chip">{item.year}</span>}
                        </div>
                        <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                        <p className="text-sm text-muted">{item.description}</p>
                      </div>
                    </article>
                  </Reveal>
                )
              })}
            </div>
          )}
        </div>
      </section>

      {playing && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-noir/90 p-4 backdrop-blur"
          onClick={() => setPlaying(null)}
        >
          <div
            className="w-full max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-charcoal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 p-4">
              <h3 className="font-semibold text-white">{playing.title}</h3>
              <button
                type="button"
                className="btn-ghost px-4 py-2 text-xs"
                onClick={() => setPlaying(null)}
              >
                Close
              </button>
            </div>
            <div className="aspect-video w-full bg-black">
              {playing.embed_url ? (
                <iframe
                  src={toEmbedUrl(playing.embed_url) ?? ''}
                  title={playing.title}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : playing.media_url ? (
                <video src={playing.media_url} controls className="h-full w-full" />
              ) : null}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
