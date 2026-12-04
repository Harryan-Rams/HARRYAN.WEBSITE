import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Award,
  BookOpen,
  Camera,
  Film,
  FolderKanban,
  Heart,
  Mail,
  MapPin,
  Quote,
  Sparkles,
} from 'lucide-react'
import { usePageMeta } from '@/hooks/usePageMeta'
import { useContent } from '@/context/ContentContext'
import { useCollection } from '@/hooks/useCollection'
import { Reveal, StaggerGroup, StaggerItem } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Thumb } from '@/components/ui/Thumb'
import { formatDate, truncate } from '@/lib/utils'

const HERO_IMAGE =
  '/api/ide/v1/tool_text_to_image?prompt=' +
  encodeURIComponent(
    'elegant dark luxury abstract background, deep black and burgundy wine tones, soft pink glow, fine gold light particles, romantic premium cinematic atmosphere, minimal, no text',
  ) +
  '&image_size=landscape_16_9'

/** Branded gradient used as the hero fallback when no photo is marked for it. */
const HERO_GRADIENT =
  'radial-gradient(120% 80% at 70% 20%, rgba(132,27,57,0.55) 0%, rgba(88,13,36,0.35) 35%, rgba(9,9,9,0.95) 75%)'

/** Seconds each hero photo stays on screen before crossfading to the next. */
const HERO_INTERVAL_MS = 5000

const QUICK_LINKS = [
  { label: 'My Life Story', to: '/story', icon: BookOpen, text: '12 chapters, from 2009 to today.' },
  { label: 'My Projects', to: '/projects', icon: FolderKanban, text: 'H-BANK, Compassion projects and more.' },
  { label: 'Media Portfolio', to: '/media', icon: Film, text: 'Video, audio and design work.' },
  { label: 'My Gallery', to: '/gallery', icon: Camera, text: 'Moments captured along the way.' },
]

export function Home() {
  usePageMeta('Home', 'The personal world of Harryan Rams — story, projects, media and more.')
  const { profile } = useContent()
  const { items: chapters } = useCollection('story_chapters')
  const { items: projects } = useCollection('projects')
  const { items: posts } = useCollection('blog_posts', { orderBy: 'published_at', ascending: false })
  const { items: achievements } = useCollection('achievements')
  const { items: gallery } = useCollection('gallery_images')

  // Hero slideshow: photos the owner flagged for the homepage rotate as a
  // slideshow. If none are flagged, fall back to the profile hero image set in
  // Profile & About, then to the branded default so the hero never breaks.
  const heroPhotos = gallery.filter((image) => image.hero && image.image_url)
  const heroSources =
    heroPhotos.length > 0
      ? heroPhotos.map((p) => p.image_url)
      : profile?.hero_url
        ? [profile.hero_url]
        : [HERO_IMAGE]

  const [heroIndex, setHeroIndex] = useState(0)
  useEffect(() => {
    if (heroSources.length <= 1) return
    const timer = setInterval(() => {
      setHeroIndex((i) => (i + 1) % heroSources.length)
    }, HERO_INTERVAL_MS)
    return () => clearInterval(timer)
  }, [heroSources])

  const featuredChapters = chapters.slice(0, 4)
  const featuredProjects = projects.filter((project) => project.featured).slice(0, 4)
  const publishedPosts = posts.filter((post) => post.status === 'published').slice(0, 3)
  const topAchievements = achievements.slice(0, 3)

  return (
    <>
      {/* ============================== HERO ============================== */}
      <section className="relative grain overflow-hidden">
        <div
          className="absolute inset-0 -z-20"
          style={{ background: HERO_GRADIENT }}
          aria-hidden
        />

        <AnimatePresence initial={false}>
          <motion.img
            key={heroSources[heroIndex]}
            src={heroSources[heroIndex]}
            alt=""
            aria-hidden
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
            className="absolute inset-0 -z-10 h-full w-full object-cover"
          />
        </AnimatePresence>

        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-noir/60 via-noir/80 to-noir" aria-hidden />

        <div
          className={`container-x grid min-h-[88vh] items-center gap-12 py-24 ${
            profile?.avatar_url ? 'lg:grid-cols-[1.15fr,0.85fr]' : ''
          }`}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <span className="eyebrow">
              <Sparkles className="h-3.5 w-3.5" /> {profile?.tagline ?? 'My Personal World'}
            </span>

            <h1 className="mt-6 font-display text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">
              <span className="text-gradient-gold">{profile?.full_name ?? 'Harryan Rams'}</span>
              <span className="mt-3 block text-2xl italic text-white/70 sm:text-3xl">
                {profile?.headline ?? 'Creator, developer and storyteller.'}
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-base text-white/70 sm:text-lg">
              {profile?.bio_short ??
                'A young Kenyan creator working across technology, design and media.'}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link to="/story" className="btn-gold">
                Explore my story <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/projects" className="btn-ghost">
                View my projects
              </Link>
              <Link to="/contact" className="btn-ghost">
                <Mail className="h-4 w-4" /> Contact me
              </Link>
            </div>

            {profile?.location && (
              <p className="mt-8 flex items-center gap-2 text-sm text-white/50">
                <MapPin className="h-4 w-4 text-gold/70" /> {profile.location}
              </p>
            )}
          </motion.div>

          {profile?.avatar_url && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
              className="mx-auto w-full max-w-xs sm:max-w-sm lg:max-w-none"
            >
              <div className="relative">
                <div
                  className="absolute -inset-3 rounded-[2rem] border border-gold/20"
                  aria-hidden
                />
                <img
                  src={profile.avatar_url}
                  alt={profile.full_name ?? 'Portrait'}
                  className="aspect-[4/5] w-full rounded-[1.75rem] border border-gold/40 object-cover shadow-glow"
                />
              </div>
            </motion.div>
          )}
        </div>

        {heroSources.length > 1 && (
          <div className="absolute inset-x-0 bottom-6 z-10 flex justify-center gap-2">
            {heroSources.map((_, index) => (
              <button
                key={index}
                type="button"
                aria-label={`Show photo ${index + 1}`}
                onClick={() => setHeroIndex(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === heroIndex
                    ? 'w-6 bg-gold'
                    : 'w-2 bg-white/40 hover:bg-white/70'
                }`}
              />
            ))}
          </div>
        )}

        <div className="absolute inset-x-0 bottom-0 h-px bg-gold-line" />
      </section>

      {/* ============================ QUICK LINKS ========================= */}
      <section className="section">
        <div className="container-x">
          <StaggerGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {QUICK_LINKS.map((item) => (
              <StaggerItem key={item.to}>
                <Link to={item.to} className="card card-hover group flex h-full flex-col gap-3 p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold/30 bg-gold/10 text-gold-light">
                    <item.icon className="h-5 w-5" />
                  </span>
                  <h3 className="text-lg font-semibold text-white">{item.label}</h3>
                  <p className="text-sm text-muted">{item.text}</p>
                  <span className="mt-auto flex items-center gap-1 text-xs font-semibold uppercase tracking-widest text-gold/80">
                    Open <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ============================ STORY TEASER ======================== */}
      <section className="section pt-0">
        <div className="container-x">
          <SectionHeading
            eyebrow="Harryan's Story"
            title="Since born — a life told in twelve chapters"
            description="From Nairobi in 2009 to the work of today. Follow the journey, chapter by chapter."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredChapters.map((chapter, index) => (
              <Reveal key={chapter.id} delay={index * 0.08}>
                <Link to="/story" className="card card-hover flex h-full flex-col gap-4 p-6">
                  <span className="font-display text-3xl text-gold/30">{chapter.number}</span>
                  <h3 className="text-lg font-semibold text-white">{chapter.title}</h3>
                  <p className="text-sm text-muted">{truncate(chapter.summary, 110)}</p>
                  {chapter.period && <span className="chip-gold mt-auto w-fit">{chapter.period}</span>}
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 flex justify-center">
            <Link to="/story" className="btn-primary">
              Read the full story <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ============================ PROJECTS ============================ */}
      <section className="section bg-ink/40">
        <div className="container-x">
          <SectionHeading
            eyebrow="My Projects"
            title="Things I am building"
            description="Technology, compassion and media — projects made to serve real people."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {featuredProjects.map((project, index) => (
              <Reveal key={project.id} delay={index * 0.08}>
                <Link to="/projects" className="card card-hover group flex h-full flex-col overflow-hidden">
                  <Thumb src={project.image_url} alt={project.title} className="h-48 rounded-b-none border-0 border-b" icon={<FolderKanban className="h-8 w-8" />} />
                  <div className="flex flex-1 flex-col gap-3 p-6">
                    <span className="chip-gold w-fit">{project.category}</span>
                    <h3 className="heading-md text-xl">{project.title}</h3>
                    <p className="text-sm text-muted">{project.summary}</p>
                    <span className="mt-auto flex items-center gap-1 text-xs font-semibold uppercase tracking-widest text-gold/80">
                      Learn more <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========================== ACHIEVEMENTS ========================== */}
      {topAchievements.length > 0 && (
        <section className="section">
          <div className="container-x">
            <SectionHeading eyebrow="Achievements" title="Milestones along the way" />
            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {topAchievements.map((item, index) => (
                <Reveal key={item.id} delay={index * 0.08}>
                  <div className="card flex h-full flex-col gap-3 p-6">
                    <Award className="h-6 w-6 text-gold" />
                    <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                    <p className="text-sm text-muted">{item.description}</p>
                    <span className="mt-auto text-xs uppercase tracking-widest text-gold/70">
                      {formatDate(item.date)}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============================== BLOG ============================== */}
      {publishedPosts.length > 0 && (
        <section className="section bg-ink/40">
          <div className="container-x">
            <SectionHeading eyebrow="My Blog" title="Latest notes" />
            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {publishedPosts.map((post, index) => (
                <Reveal key={post.id} delay={index * 0.08}>
                  <Link to={`/blog/${post.slug}`} className="card card-hover flex h-full flex-col gap-3 p-6">
                    <span className="text-xs uppercase tracking-widest text-gold/70">
                      {formatDate(post.published_at)}
                    </span>
                    <h3 className="text-lg font-semibold text-white">{post.title}</h3>
                    <p className="text-sm text-muted">{truncate(post.excerpt, 120)}</p>
                    <span className="mt-auto flex items-center gap-1 text-xs font-semibold uppercase tracking-widest text-gold/80">
                      Read <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ============================= QUOTE ============================== */}
      <section className="section">
        <div className="container-x">
          <Reveal className="mx-auto max-w-3xl text-center">
            <Quote className="mx-auto h-8 w-8 text-gold/60" />
            <p className="mt-6 font-display text-2xl italic leading-relaxed text-white/85 sm:text-3xl">
              "The best chapters are yet to come."
            </p>
            <p className="mt-4 text-sm uppercase tracking-[0.3em] text-gold/70">Chapter Twelve</p>
          </Reveal>
        </div>
      </section>

      {/* ============================== CTA =============================== */}
      <section className="section pt-0">
        <div className="container-x">
          <Reveal className="card surface-gradient relative overflow-hidden p-10 text-center sm:p-16">
            <Heart className="mx-auto h-7 w-7 text-wine" />
            <h2 className="heading-lg mt-5">Let's connect</h2>
            <p className="mx-auto mt-4 max-w-xl text-muted">
              Whether it's a project, a collaboration or just a hello — my inbox is always open.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/contact" className="btn-gold">
                <Mail className="h-4 w-4" /> Contact me
              </Link>
              <Link to="/gallery" className="btn-ghost">
                <Camera className="h-4 w-4" /> See my gallery
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
