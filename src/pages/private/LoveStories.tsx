import { Link } from 'react-router-dom'
import { ArrowRight, CalendarHeart, Heart, Lock, MapPin } from 'lucide-react'
import { usePageMeta } from '@/hooks/usePageMeta'
import { useCollection } from '@/hooks/useCollection'
import { Reveal, StaggerGroup, StaggerItem } from '@/components/ui/Reveal'
import { EmptyState, Spinner } from '@/components/ui/EmptyState'
import { Thumb } from '@/components/ui/Thumb'
import { formatDate } from '@/lib/utils'

/**
 * Private area: love stories index.
 * Guarded by <ProtectedRoute>. These records stay private and never appear on
 * public pages without explicit permission.
 */
export function LoveStories() {
  usePageMeta('Love Stories', 'Private love stories kept by Harryan Rams.')
  const { items: stories, loading } = useCollection('love_stories')

  return (
    <>
      <section className="relative grain overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 -z-10 bg-wine-radial opacity-60" aria-hidden />
        <div className="container-x py-20 text-center sm:py-24">
          <Reveal>
            <span className="eyebrow justify-center">
              <Lock className="h-3.5 w-3.5" /> Private · Owner only
            </span>
            <h1 className="heading-xl mx-auto mt-6 max-w-3xl">
              My Love <span className="text-gradient-gold">Stories</span>
            </h1>
            <div className="gold-rule mx-auto mt-6" />
            <p className="mx-auto mt-6 max-w-2xl text-muted">
              A private record of the people and moments that matter to me. Each story keeps its own
              photographs, memories and timeline.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          {loading ? (
            <Spinner label="Loading your stories…" />
          ) : stories.length === 0 ? (
            <EmptyState
              icon={<Heart className="h-7 w-7" />}
              title="No stories yet"
              description="Add your story profiles from the Admin Dashboard and they will appear here."
            />
          ) : (
            <StaggerGroup className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {stories.map((story) => (
                <StaggerItem key={story.id}>
                  <Link
                    to={`/private/love-stories/${story.id}`}
                    className="card card-hover group flex h-full flex-col overflow-hidden"
                  >
                    <Thumb
                      src={story.portrait_url}
                      alt={story.name}
                      className="h-64 rounded-b-none border-0 border-b"
                      icon={<Heart className="h-7 w-7" />}
                    />
                    <div className="flex flex-1 flex-col gap-3 p-6">
                      {story.relationship_label && (
                        <span className="chip-gold w-fit">{story.relationship_label}</span>
                      )}
                      <h2 className="heading-md text-xl">{story.name}</h2>
                      {story.nickname && (
                        <p className="text-sm italic text-white/50">&ldquo;{story.nickname}&rdquo;</p>
                      )}
                      <div className="mt-1 space-y-1.5 text-xs text-white/60">
                        {story.first_met && (
                          <p className="flex items-center gap-2">
                            <CalendarHeart className="h-3.5 w-3.5 text-gold/70" />
                            First met {formatDate(story.first_met)}
                          </p>
                        )}
                        {story.met_where && (
                          <p className="flex items-center gap-2">
                            <MapPin className="h-3.5 w-3.5 text-gold/70" />
                            {story.met_where}
                          </p>
                        )}
                      </div>
                      <span className="mt-auto flex items-center gap-1 text-xs font-semibold uppercase tracking-widest text-gold/80">
                        Open story{' '}
                        <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerGroup>
          )}
        </div>
      </section>
    </>
  )
}
