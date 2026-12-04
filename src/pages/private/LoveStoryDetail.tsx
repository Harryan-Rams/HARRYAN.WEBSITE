import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, CalendarHeart, Heart, MapPin, Quote, Sparkles } from 'lucide-react'
import { usePageMeta } from '@/hooks/usePageMeta'
import { useCollection } from '@/hooks/useCollection'
import { Reveal } from '@/components/ui/Reveal'
import { EmptyState, Spinner } from '@/components/ui/EmptyState'
import { Thumb } from '@/components/ui/Thumb'
import { cn, formatDate } from '@/lib/utils'

const ACCENT_BORDER: Record<string, string> = {
  wine: 'border-wine/50',
  gold: 'border-gold/50',
  blush: 'border-blush/50',
}

/**
 * Lightweight story renderer. Splits the owner's text into blocks (blank-line
 * separated) and renders:
 *   - a single short line with no ending punctuation  -> section heading
 *   - a block whose every line starts with "- "       -> bulleted list
 *   - anything else                                    -> paragraph
 * Keeps the content plain and editable from the admin — no markdown required.
 */
function StoryText({ text }: { text: string }) {
  const blocks = text.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean)

  return (
    <div className="mt-6 space-y-5 leading-relaxed text-white/80">
      {blocks.map((block, i) => {
        const lines = block.split('\n')
        const isList = lines.every((l) => l.trim().startsWith('- '))
        if (isList) {
          return (
            <ul key={i} className="list-inside list-disc space-y-1.5 pl-1 text-white/80 marker:text-blush">
              {lines.map((l, j) => (
                <li key={j}>{l.trim().replace(/^- /, '')}</li>
              ))}
            </ul>
          )
        }
        const isHeading =
          lines.length === 1 &&
          lines[0].length <= 70 &&
          !/[.!?…]$/.test(lines[0].trim())
        if (isHeading) {
          return (
            <h3 key={i} className="font-display text-xl text-gold-light">
              {lines[0]}
            </h3>
          )
        }
        return (
          <p key={i} className="whitespace-pre-line">
            {block}
          </p>
        )
      })}
    </div>
  )
}

/**
 * Private area: a single love story with its own photographs, memories,
 * special dates and timeline. Guarded by <ProtectedRoute>.
 */
export function LoveStoryDetail() {
  const { id = '' } = useParams<{ id: string }>()
  const { items: stories, loading } = useCollection('love_stories')
  const { items: events } = useCollection('love_story_events', { eq: { story_id: id } })
  const { items: memories } = useCollection('love_story_memories', { eq: { story_id: id } })

  const story = useMemo(() => stories.find((item) => item.id === id) ?? null, [stories, id])
  usePageMeta(story ? story.name : 'Love Story', 'A private love story kept by Harryan Rams.')

  if (loading) return <Spinner label="Opening the story…" />

  if (!story) {
    return (
      <section className="section">
        <div className="container-x">
          <EmptyState
            icon={<Heart className="h-7 w-7" />}
            title="Story not found"
            description="This story may have been removed. Return to your love stories to continue."
            action={
              <Link to="/private/love-stories" className="btn-gold mt-2">
                <ArrowLeft className="h-4 w-4" /> All love stories
              </Link>
            }
          />
        </div>
      </section>
    )
  }

  return (
    <>
      {/* ============================== HEADER ============================= */}
      <section className="relative grain overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 -z-10 bg-wine-radial opacity-60" aria-hidden />
        <div className="container-x py-16 sm:py-20">
          <Link
            to="/private/love-stories"
            className="inline-flex items-center gap-2 text-sm text-white/50 transition hover:text-gold-light"
          >
            <ArrowLeft className="h-4 w-4" /> All love stories
          </Link>

          <div className="mt-8 grid items-center gap-8 md:grid-cols-[280px,1fr] md:gap-12">
            <Reveal>
              <Thumb
                src={story.portrait_url}
                alt={story.name}
                className={cn('aspect-[3/4] w-full', ACCENT_BORDER[story.accent] ?? 'border-white/10')}
                icon={<Heart className="h-9 w-9" />}
              />
            </Reveal>

            <Reveal delay={0.1}>
              {story.relationship_label && <span className="eyebrow">{story.relationship_label}</span>}
              <h1 className="heading-xl mt-4">{story.name}</h1>
              {story.nickname && (
                <p className="mt-2 font-display text-xl italic text-white/60">
                  &ldquo;{story.nickname}&rdquo;
                </p>
              )}
              <div className="gold-rule mt-5" />

              <dl className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
                {story.first_met && (
                  <div className="flex items-center gap-2 text-white/75">
                    <CalendarHeart className="h-4 w-4 text-gold/70" />
                    <span>First met — {formatDate(story.first_met)}</span>
                  </div>
                )}
                {story.official_date && (
                  <div className="flex items-center gap-2 text-white/75">
                    <Sparkles className="h-4 w-4 text-gold/70" />
                    <span>Official date — {formatDate(story.official_date)}</span>
                  </div>
                )}
                {story.met_where && (
                  <div className="flex items-center gap-2 text-white/75 sm:col-span-2">
                    <MapPin className="h-4 w-4 text-gold/70" />
                    <span>{story.met_where}</span>
                  </div>
                )}
              </dl>

              {story.story && <StoryText text={story.story} />}
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============================== TIMELINE =========================== */}
      {events.length > 0 && (
        <section className="section">
          <div className="container-x">
            <Reveal>
              <p className="eyebrow">
                <span className="h-px w-6 bg-gold/70" /> Our timeline
              </p>
              <h2 className="heading-lg mt-4">Special moments</h2>
            </Reveal>

            <div className="relative mt-10">
              <div
                className="absolute left-[19px] top-2 hidden h-[calc(100%-1rem)] w-px bg-gradient-to-b from-gold/60 via-wine/50 to-transparent sm:block"
                aria-hidden
              />
              <ol className="space-y-5">
                {events.map((event, index) => (
                  <Reveal key={event.id} delay={index * 0.05} as="li">
                    <div className="relative sm:pl-14">
                      <span className="absolute left-0 top-5 hidden h-10 w-10 items-center justify-center rounded-full border border-gold/50 bg-charcoal text-gold sm:flex">
                        <Heart className="h-4 w-4" />
                      </span>
                      <div className="card grid gap-5 p-5 sm:p-6 md:grid-cols-[1fr,220px]">
                        <div>
                          <div className="flex flex-wrap items-center gap-3">
                            <h3 className="heading-md text-lg">{event.title}</h3>
                            {event.date && <span className="chip-gold">{formatDate(event.date)}</span>}
                          </div>
                          {event.description && (
                            <p className="mt-2 whitespace-pre-line text-sm text-muted">
                              {event.description}
                            </p>
                          )}
                        </div>
                        <Thumb
                          src={event.image_url}
                          alt={event.title}
                          className="aspect-[4/3] w-full"
                          icon={<Heart className="h-6 w-6" />}
                        />
                      </div>
                    </div>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>
        </section>
      )}

      {/* ============================== MEMORIES =========================== */}
      {memories.length > 0 && (
        <section className="section bg-ink/40">
          <div className="container-x">
            <Reveal>
              <p className="eyebrow">
                <span className="h-px w-6 bg-gold/70" /> Memories
              </p>
              <h2 className="heading-lg mt-4">Notes I keep</h2>
            </Reveal>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {memories.map((memory, index) => (
                <Reveal key={memory.id} delay={index * 0.05}>
                  <article className="card flex h-full flex-col overflow-hidden">
                    {memory.image_url && (
                      <Thumb
                        src={memory.image_url}
                        alt={memory.title}
                        className="h-56 rounded-b-none border-0 border-b"
                        icon={<Heart className="h-7 w-7" />}
                      />
                    )}
                    <div className="flex flex-1 flex-col gap-3 p-6">
                      <Quote className="h-5 w-5 text-gold/60" />
                      <h3 className="heading-md text-lg">{memory.title}</h3>
                      <p className="whitespace-pre-line text-sm text-muted">{memory.content}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {(events.length === 0 && memories.length === 0) && (
        <section className="section">
          <div className="container-x">
            <EmptyState
              icon={<Sparkles className="h-7 w-7" />}
              title="No moments recorded yet"
              description="Add timeline events and memories for this story from the Admin Dashboard."
            />
          </div>
        </section>
      )}
    </>
  )
}
