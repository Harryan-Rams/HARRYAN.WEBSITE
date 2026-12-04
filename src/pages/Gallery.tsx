import { useMemo, useState } from 'react'
import { Camera, ChevronLeft, ChevronRight, X } from 'lucide-react'
import { usePageMeta } from '@/hooks/usePageMeta'
import { useCollection } from '@/hooks/useCollection'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { EmptyState, Spinner } from '@/components/ui/EmptyState'
import { cn } from '@/lib/utils'

export function Gallery() {
  usePageMeta('My Gallery', 'A gallery of photographs and moments from Harryan Rams.')
  const { items: images, loading } = useCollection('gallery_images')
  const [album, setAlbum] = useState('All')
  const [lightbox, setLightbox] = useState<number | null>(null)

  const valid = useMemo(() => images.filter((image) => Boolean(image.image_url)), [images])

  const albums = useMemo(() => {
    const unique = Array.from(new Set(valid.map((image) => image.album).filter(Boolean)))
    return ['All', ...unique]
  }, [valid])

  const filtered = album === 'All' ? valid : valid.filter((image) => image.album === album)

  const current = lightbox === null ? null : filtered[lightbox]
  const step = (delta: number) => {
    if (lightbox === null) return
    setLightbox((lightbox + delta + filtered.length) % filtered.length)
  }

  return (
    <>
      <section className="section">
        <div className="container-x">
          <SectionHeading
            eyebrow="My Gallery"
            title="Moments worth keeping"
            description="Photographs from the journey — work, people and the places in between."
          />

          {albums.length > 1 && (
            <div className="mt-10 flex flex-wrap justify-center gap-2">
              {albums.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    setAlbum(item)
                    setLightbox(null)
                  }}
                  className={cn(
                    'rounded-full border px-4 py-2 text-xs font-semibold transition',
                    album === item
                      ? 'border-gold/50 bg-gold/10 text-gold-light'
                      : 'border-white/10 text-white/60 hover:border-gold/30 hover:text-white',
                  )}
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="pb-24">
        <div className="container-x">
          {loading ? (
            <Spinner label="Loading gallery…" />
          ) : filtered.length === 0 ? (
            <EmptyState
              title="No photos yet"
              description="Upload photos from the dashboard and they will appear here."
              icon={<Camera className="h-7 w-7" />}
            />
          ) : (
            <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
              {filtered.map((image, index) => (
                <Reveal key={image.id} delay={(index % 6) * 0.05}>
                  <button
                    type="button"
                    onClick={() => setLightbox(index)}
                    className="group relative block w-full overflow-hidden rounded-2xl border border-white/10"
                  >
                    <img
                      src={image.image_url}
                      alt={image.title}
                      loading="lazy"
                      className="w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-noir/90 to-transparent p-4 text-left opacity-0 transition group-hover:opacity-100">
                      <span className="block text-sm font-semibold text-white">{image.title}</span>
                      {image.caption && (
                        <span className="mt-0.5 block text-xs text-white/70">{image.caption}</span>
                      )}
                    </span>
                  </button>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {current && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-noir/95 p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            className="absolute right-5 top-5 rounded-full border border-white/15 p-2 text-white/70 transition hover:text-white"
            onClick={() => setLightbox(null)}
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>

          {filtered.length > 1 && (
            <>
              <button
                type="button"
                className="absolute left-3 rounded-full border border-white/15 p-3 text-white/70 transition hover:text-white sm:left-6"
                onClick={(event) => {
                  event.stopPropagation()
                  step(-1)
                }}
                aria-label="Previous"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                className="absolute right-3 rounded-full border border-white/15 p-3 text-white/70 transition hover:text-white sm:right-6"
                onClick={(event) => {
                  event.stopPropagation()
                  step(1)
                }}
                aria-label="Next"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <figure className="max-h-[85vh] max-w-4xl" onClick={(event) => event.stopPropagation()}>
            <img
              src={current.image_url}
              alt={current.title}
              className="max-h-[75vh] w-full rounded-xl object-contain"
            />
            <figcaption className="mt-4 text-center">
              <p className="font-semibold text-white">{current.title}</p>
              {current.caption && <p className="mt-1 text-sm text-white/60">{current.caption}</p>}
            </figcaption>
          </figure>
        </div>
      )}
    </>
  )
}
