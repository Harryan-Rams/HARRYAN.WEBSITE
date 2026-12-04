import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BookOpen, ChevronDown, Quote, Sparkles } from 'lucide-react'
import { usePageMeta } from '@/hooks/usePageMeta'
import { useCollection } from '@/hooks/useCollection'
import { Reveal } from '@/components/ui/Reveal'
import { Spinner, EmptyState } from '@/components/ui/EmptyState'
import { Thumb } from '@/components/ui/Thumb'
import { cn } from '@/lib/utils'

export function LifeStory() {
  usePageMeta("My Life Story", "Harryan's Story — Since Born. Twelve chapters from 2009 to today.")
  const { items: chapters, loading } = useCollection('story_chapters')
  const [openId, setOpenId] = useState<string | null>(null)

  const activeChapter = useMemo(() => chapters.find((chapter) => chapter.id === openId) ?? null, [chapters, openId])

  return (
    <>
      {/* ============================== HEADER ============================= */}
      <section className="relative grain overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 -z-10 bg-wine-radial opacity-70" aria-hidden />
        <div className="container-x py-20 text-center sm:py-28">
          <Reveal>
            <span className="eyebrow justify-center">
              <BookOpen className="h-3.5 w-3.5" /> Interactive Biography
            </span>
            <h1 className="heading-xl mx-auto mt-6 max-w-4xl">
              Harryan's Story — <span className="text-gradient-gold">Since Born</span>
            </h1>
            <div className="gold-rule mx-auto mt-6" />
            <p className="mx-auto mt-6 max-w-2xl text-muted">
              Twelve chapters, from Nairobi in 2009 to today. Select a chapter to open it, or follow
              the journey from the beginning.
            </p>
          </Reveal>
        </div>
      </section>

      {loading ? (
        <Spinner label="Loading the story…" />
      ) : chapters.length === 0 ? (
        <div className="container-x py-20">
          <EmptyState
            title="The story is being written"
            description="Chapters will appear here as soon as they are added."
            icon={<Sparkles className="h-7 w-7" />}
          />
        </div>
      ) : (
        <section className="section">
          <div className="container-x grid gap-10 lg:grid-cols-[260px,1fr] lg:gap-14">
            {/* ---------------------- Chapter navigation ---------------------- */}
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <p className="eyebrow mb-4">
                <span className="h-px w-6 bg-gold/70" /> Chapters
              </p>
              <ol className="no-scrollbar flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0">
                {chapters.map((chapter) => (
                  <li key={chapter.id} className="shrink-0 lg:shrink">
                    <button
                      type="button"
                      onClick={() => {
                        setOpenId(chapter.id)
                        document
                          .getElementById(`chapter-${chapter.id}`)
                          ?.scrollIntoView({ behavior: 'smooth', block: 'center' })
                      }}
                      className={cn(
                        'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition',
                        openId === chapter.id
                          ? 'bg-wine/25 text-gold-light'
                          : 'text-white/60 hover:bg-white/5 hover:text-white',
                      )}
                    >
                      <span className="font-display text-base text-gold/50">{chapter.number}</span>
                      <span className="hidden max-w-[170px] truncate lg:block">{chapter.title}</span>
                      <span className="lg:hidden">{chapter.number}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </aside>

            {/* ------------------------- Timeline ---------------------------- */}
            <div className="relative">
              <div
                className="absolute left-[19px] top-2 hidden h-[calc(100%-1rem)] w-px bg-gradient-to-b from-gold/60 via-wine/50 to-transparent sm:block"
                aria-hidden
              />

              <div className="space-y-5">
                {chapters.map((chapter, index) => {
                  const isOpen = openId === chapter.id
                  return (
                    <Reveal key={chapter.id} delay={index * 0.04}>
                      <article id={`chapter-${chapter.id}`} className="relative sm:pl-14">
                        <span
                          className={cn(
                            'absolute left-0 top-5 hidden h-10 w-10 items-center justify-center rounded-full border font-display text-sm transition sm:flex',
                            isOpen
                              ? 'border-gold/70 bg-gold/15 text-gold-light'
                              : 'border-white/15 bg-charcoal text-white/60',
                          )}
                        >
                          {chapter.number}
                        </span>

                        <div
                          className={cn(
                            'card overflow-hidden transition',
                            isOpen ? 'border-gold/40 shadow-wine' : 'hover:border-gold/25',
                          )}
                        >
                          <button
                            type="button"
                            onClick={() => setOpenId(isOpen ? null : chapter.id)}
                            className="flex w-full items-start gap-4 p-5 text-left sm:p-6"
                            aria-expanded={isOpen}
                          >
                            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] font-display text-sm text-gold/70 sm:hidden">
                              {chapter.number}
                            </span>
                            <span className="flex-1">
                              <span className="flex flex-wrap items-center gap-3">
                                <h2 className="heading-md text-xl sm:text-2xl">{chapter.title}</h2>
                                {chapter.period && <span className="chip-gold">{chapter.period}</span>}
                              </span>
                              <span className="mt-2 block text-sm text-muted">{chapter.summary}</span>
                            </span>
                            <ChevronDown
                              className={cn(
                                'mt-1 h-5 w-5 shrink-0 text-white/50 transition-transform duration-300',
                                isOpen && 'rotate-180 text-gold',
                              )}
                            />
                          </button>

                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                                className="overflow-hidden"
                              >
                                <div className="grid gap-6 border-t border-white/10 p-5 sm:p-6 md:grid-cols-[1fr,260px]">
                                  <p className="whitespace-pre-line leading-relaxed text-white/80">
                                    {chapter.body}
                                  </p>
                                  <Thumb
                                    src={chapter.image_url}
                                    alt={chapter.title}
                                    className="aspect-[4/3] w-full"
                                    icon={<BookOpen className="h-7 w-7" />}
                                  />
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </article>
                    </Reveal>
                  )
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {activeChapter && (
        <section className="pb-24">
          <div className="container-x">
            <Reveal className="card surface-gradient p-10 text-center sm:p-14">
              <Quote className="mx-auto h-7 w-7 text-gold/70" />
              <p className="mt-5 font-display text-2xl italic text-white/90">
                {activeChapter.title}
              </p>
              <p className="mt-3 text-sm uppercase tracking-[0.3em] text-gold/70">
                Chapter {activeChapter.number}
              </p>
            </Reveal>
          </div>
        </section>
      )}
    </>
  )
}
