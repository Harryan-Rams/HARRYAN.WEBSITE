import { Link } from 'react-router-dom'
import { ArrowRight, Compass, Heart, Laptop, Music, Palette, Sparkles, Users } from 'lucide-react'
import { usePageMeta } from '@/hooks/usePageMeta'
import { useContent } from '@/context/ContentContext'
import { useCollection } from '@/hooks/useCollection'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Thumb } from '@/components/ui/Thumb'

const PILLARS = [
  { icon: Music, title: 'Music', text: 'The chapter where sound and creativity first entered the story.' },
  { icon: Laptop, title: 'Technology', text: 'Stepping into the world of computers, code and building things.' },
  { icon: Palette, title: 'Design', text: 'Learning to create with intention, colour and detail.' },
  { icon: Users, title: 'Friendship', text: 'The people who shaped the journey and helped it grow.' },
  { icon: Compass, title: 'Purpose', text: 'Work built to serve real people in the community.' },
  { icon: Heart, title: 'Compassion', text: 'Projects driven by care, warmth and helping others.' },
]

export function About() {
  usePageMeta('About Me', 'Get to know Harryan Rams — a young Kenyan creator in technology, design and media.')
  const { profile } = useContent()
  const { items: chapters } = useCollection('story_chapters')
  const { items: projects } = useCollection('projects')
  const { items: achievements } = useCollection('achievements')

  return (
    <>
      <section className="section">
        <div className="container-x grid gap-14 lg:grid-cols-[1.1fr,0.9fr] lg:items-center">
          <Reveal>
            <span className="eyebrow">
              <Sparkles className="h-3.5 w-3.5" /> About Me
            </span>
            <h1 className="heading-xl mt-5">
              Hello — I'm <span className="text-gradient-gold">{profile?.full_name ?? 'Harryan Rams'}</span>
            </h1>
            <p className="mt-6 text-lg text-white/75">{profile?.headline}</p>
            <p className="mt-5 whitespace-pre-line leading-relaxed text-muted">
              {profile?.bio_long ?? profile?.bio_short}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/story" className="btn-gold">
                Read my life story <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/contact" className="btn-ghost">
                Get in touch
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <Thumb
              src={profile?.avatar_url}
              alt={profile?.full_name ?? 'Harryan Rams'}
              className="aspect-[4/5] w-full"
              icon={<Sparkles className="h-10 w-10" />}
            />
          </Reveal>
        </div>
      </section>

      <section className="section bg-ink/40">
        <div className="container-x">
          <SectionHeading
            eyebrow="What shapes me"
            title="The threads of my story"
            description="Six themes that run through everything I do."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PILLARS.map((pillar, index) => (
              <Reveal key={pillar.title} delay={index * 0.06}>
                <div className="card card-hover flex h-full flex-col gap-3 p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold/30 bg-gold/10 text-gold-light">
                    <pillar.icon className="h-5 w-5" />
                  </span>
                  <h3 className="text-lg font-semibold text-white">{pillar.title}</h3>
                  <p className="text-sm text-muted">{pillar.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <div className="grid gap-6 sm:grid-cols-3">
            {[
              { value: chapters.length || 12, label: 'Chapters of my story' },
              { value: projects.length, label: 'Projects built' },
              { value: achievements.length, label: 'Milestones reached' },
            ].map((stat, index) => (
              <Reveal key={stat.label} delay={index * 0.08}>
                <div className="card p-8 text-center">
                  <p className="font-display text-5xl text-gradient-gold">{stat.value}</p>
                  <p className="mt-3 text-xs uppercase tracking-[0.25em] text-white/50">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
