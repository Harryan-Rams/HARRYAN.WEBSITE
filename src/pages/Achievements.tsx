import { Award, Star } from 'lucide-react'
import { usePageMeta } from '@/hooks/usePageMeta'
import { useCollection } from '@/hooks/useCollection'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { EmptyState, Spinner } from '@/components/ui/EmptyState'
import { SocialIcon } from '@/components/ui/SocialIcon'
import { formatDate } from '@/lib/utils'

export function Achievements() {
  usePageMeta('My Achievements', 'Milestones and achievements of Harryan Rams.')
  const { items: achievements, loading } = useCollection('achievements')

  return (
    <>
      <section className="section">
        <div className="container-x">
          <SectionHeading
            eyebrow="My Achievements"
            title="Milestones along the way"
            description="Every milestone is a marker of growth — a record of what has been built and learned."
          />
        </div>
      </section>

      <section className="pb-24">
        <div className="container-x">
          {loading ? (
            <Spinner label="Loading achievements…" />
          ) : achievements.length === 0 ? (
            <EmptyState
              title="No achievements yet"
              description="Achievements added from the dashboard will appear here."
              icon={<Award className="h-7 w-7" />}
            />
          ) : (
            <div className="relative mx-auto max-w-3xl">
              <div
                className="absolute left-[22px] top-2 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-gold/60 via-wine/50 to-transparent"
                aria-hidden
              />
              <div className="space-y-6">
                {achievements.map((item, index) => (
                  <Reveal key={item.id} delay={index * 0.06}>
                    <div className="relative pl-16">
                      <span className="absolute left-0 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 bg-charcoal text-gold">
                        <SocialIcon name={item.icon ?? 'Star'} className="h-5 w-5" />
                      </span>
                      <div className="card card-hover p-6">
                        <div className="flex flex-wrap items-center gap-3">
                          <h3 className="heading-md text-xl">{item.title}</h3>
                          {item.category && <span className="chip-gold">{item.category}</span>}
                        </div>
                        <p className="mt-3 text-sm text-muted">{item.description}</p>
                        {item.date && (
                          <p className="mt-4 flex items-center gap-2 text-xs uppercase tracking-widest text-gold/70">
                            <Star className="h-3.5 w-3.5" /> {formatDate(item.date)}
                          </p>
                        )}
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
