import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CalendarHeart, Heart, MapPin, Sparkles } from 'lucide-react'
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
 * Renders a story as sections. Blocks are separated by blank lines:
 *   - a block whose every line starts with "- "  -> bulleted list
 *   - a block whose first line is a short heading -> eyebrow + paragraph
 *   - otherwise                                   -> paragraph
 */
function StoryProse({ text }: { text: string }) {
  const blocks = text
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean)

  return (
    <div className="mt-6 space-y-5">
      {blocks.map((block, index) => {
        const lines = block.split('\n')
        const isList = lines.every((l) => l.trim().startsWith('- '))
        if (isList) {
          return (
            <ul
              key={index}
              className="list-inside list-disc space-y-1.5 pl-1 text-white/80 marker:text-blush"
            >
              {lines.map((l, j) => (
                <li key={j}>{l.trim().replace(/^- /, '')}</li>
              ))}
            </ul>
          )
        }

        const [first, ...rest] = lines
        const body = rest.join('\n').trim()

        if (body) {
          return (
            <div key={index}>
              <p className="eyebrow">{first.trim()}</p>
              <p className="mt-2 whitespace-pre-line leading-relaxed text-white/80">{body}</p>
            </div>
          )
        }

        return (
          <p key={index} className="whitespace-pre-line leading-relaxed text-white/80">
            {block}
          </p>
        )
      })}
    </div>
  )
}

/**
 * Public "Our Story" page — a read-only view of the love stories Harryan has
 * chosen to share. Only stories flagged `is_public` are ever loaded (the
 * database itself returns nothing else), and there are no editing controls.
 */
export function OurStory() {
  usePageMeta('Our Story', 'The love story Harryan Rams has chosen to share.')
  const { items: stories, loading } = useCollection('love_stories')
  const { items: events } = useCollection('love_story_events')

  const publicStories = useMemo(() => stories.filter((story) => story.is_public), [stories])

  return (
    <>
      <section className="relative grain overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 -z-10 bg-wine-radial opacity-60" aria-hidden />
        <div className="container-x py-20 text-center sm:py-24">
          <Reveal>
            <p className="eyebrow justify-center">
              <span className="h-px w-6 bg-gold/70" /> Our Story <span className="h-px w-6 bg-gold/70" />
            </p>
            <h1 className="heading-xl mx-auto mt-5 max-w-3xl">
              Some chapters are written <span className="text-gradient-wine">together</span>.
            </h1>
            <div className="gold-rule mx-auto mt-6" />
            <p className="mx-auto mt-6 max-w-2xl text-muted">
              A story I am grateful to share — the person, the moment it began, and the days that
              followed.
            </p>
          </Reveal>
        </div>
      </section>

      {loading ? (
        <section className="section">
          <div className="container-x">
            <Spinner label="Opening the story…" />
          </div>
        </section>
      ) : publicStories.length === 0 ? (
        <section className="section">
          <div className="container-x">
            <EmptyState
              icon={<Heart className="h-7 w-7" />}
              title="Story coming soon"
              description="A love story will appear here when it is shared."
            />
          </div>
        </section>
      ) : (
        publicStories.map((story) => {
          const storyEvents = events.filter((event) => event.story_id === story.id)
          return (
            <section key={story.id} className="section">
              <div className="container-x">
                <div className="grid items-center gap-8 md:grid-cols-[300px,1fr] md:gap-14">
                  <Reveal>
                    <Thumb
                      src={story.portrait_url}
                      alt={story.name}
                      className={cn(
                        'aspect-[3/4] w-full',
                        ACCENT_BORDER[story.accent] ?? 'border-white/10',
                      )}
                      icon={<Heart className="h-9 w-9" />}
                    />
                  </Reveal>

                  <Reveal delay={0.1}>
                    {story.relationship_label && (
                      <span className="eyebrow">{story.relationship_label}</span>
                    )}
                    <h2 className="heading-lg mt-4">{story.name}</h2>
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

                    {story.story && <StoryProse text={story.story} />}
                  </Reveal>
                </div>

                {storyEvents.length > 0 && (
                  <div className="mt-16">
                    <Reveal>
                      <p className="eyebrow">
                        <span className="h-px w-6 bg-gold/70" /> Our timeline
                      </p>
                      <h3 className="heading-md mt-4">Special moments</h3>
                    </Reveal>

                    <div className="relative mt-10">
                      <div
                        className="absolute left-[19px] top-2 hidden h-[calc(100%-1rem)] w-px bg-gradient-to-b from-gold/60 via-wine/50 to-transparent sm:block"
                        aria-hidden
                      />
                      <ol className="space-y-5">
                        {storyEvents.map((event, index) => (
                          <Reveal key={event.id} delay={index * 0.05} as="li">
                            <div className="relative sm:pl-14">
                              <span className="absolute left-0 top-5 hidden h-10 w-10 items-center justify-center rounded-full border border-gold/50 bg-charcoal text-gold sm:flex">
                                <Heart className="h-4 w-4" />
                              </span>
                              <div className="card grid gap-5 p-5 sm:p-6 md:grid-cols-[1fr,220px]">
                                <div>
                                  <div className="flex flex-wrap items-center gap-3">
                                    <h4 className="heading-md text-lg">{event.title}</h4>
                                    {event.date && (
                                      <span className="chip-gold">{formatDate(event.date)}</span>
                                    )}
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
                )}
              </div>
            </section>
          )
        })
      )}

      <section className="pb-24">
        <div className="container-x">
          <Reveal>
            <div className="card flex flex-col items-center gap-5 p-10 text-center">
              <Heart className="h-8 w-8 text-gold" />
              <p className="max-w-xl font-display text-xl italic text-white/80">
                Every love story is beautiful — but ours is my favourite.
              </p>
              <Link to="/story" className="btn-gold">
                Read my life story <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
