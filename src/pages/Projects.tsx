import { useMemo, useState } from 'react'
import { ArrowUpRight, FolderKanban, Sparkles } from 'lucide-react'
import { usePageMeta } from '@/hooks/usePageMeta'
import { useCollection } from '@/hooks/useCollection'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { EmptyState, Spinner } from '@/components/ui/EmptyState'
import { Modal } from '@/components/ui/Modal'
import { Thumb } from '@/components/ui/Thumb'
import { cn } from '@/lib/utils'
import type { Project } from '@/lib/types'

const STATUS_LABEL: Record<Project['status'], string> = {
  active: 'In progress',
  completed: 'Completed',
  planned: 'Planned',
}

export function Projects() {
  usePageMeta('My Projects', 'H-BANK, Compassion Safe, Compassion-Peach and FGCK Lwanda CDC Media Group.')
  const { items: projects, loading } = useCollection('projects')
  const [category, setCategory] = useState('All')
  const [selected, setSelected] = useState<Project | null>(null)

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((project) => project.category).filter(Boolean)))
    return ['All', ...unique]
  }, [projects])

  const filtered = category === 'All' ? projects : projects.filter((p) => p.category === category)

  return (
    <>
      <section className="section">
        <div className="container-x">
          <SectionHeading
            eyebrow="My Projects"
            title="Work I have built and am building"
            description="Each project is a chapter of its own — created to serve people, solve problems and tell stories."
          />

          {projects.length > 0 && (
            <div className="mt-10 flex flex-wrap justify-center gap-2">
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  className={cn(
                    'rounded-full border px-4 py-2 text-xs font-semibold transition',
                    category === item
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
            <Spinner label="Loading projects…" />
          ) : filtered.length === 0 ? (
            <EmptyState
              title="No projects yet"
              description="Projects added from the dashboard will appear here."
              icon={<FolderKanban className="h-7 w-7" />}
            />
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {filtered.map((project, index) => (
                <Reveal key={project.id} delay={index * 0.06}>
                  <article className="card card-hover group flex h-full flex-col overflow-hidden">
                    <Thumb
                      src={project.image_url}
                      alt={project.title}
                      className="h-52 rounded-b-none border-0 border-b"
                      icon={<FolderKanban className="h-9 w-9" />}
                    />
                    <div className="flex flex-1 flex-col gap-4 p-6">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="chip-gold">{project.category}</span>
                        <span className="chip">{STATUS_LABEL[project.status]}</span>
                      </div>
                      <h3 className="heading-md text-2xl">{project.title}</h3>
                      <p className="text-sm text-muted">{project.summary}</p>

                      {project.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {project.tags.map((tag) => (
                            <span key={tag} className="chip">
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
                        <button
                          type="button"
                          className="btn-ghost px-4 py-2 text-xs"
                          onClick={() => setSelected(project)}
                        >
                          Read more
                        </button>
                        {project.link && (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="flex items-center gap-1 text-xs font-semibold uppercase tracking-widest text-gold/80 hover:text-gold-light"
                          >
                            Visit <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        size="lg"
        title={selected?.title ?? ''}
        description={selected?.category}
      >
        {selected && (
          <div className="space-y-6">
            <Thumb
              src={selected.image_url}
              alt={selected.title}
              className="h-64 w-full"
              icon={<Sparkles className="h-9 w-9" />}
            />
            <p className="whitespace-pre-line leading-relaxed text-white/80">
              {selected.description || selected.summary}
            </p>
            <div className="flex flex-wrap gap-2">
              {selected.tags.map((tag) => (
                <span key={tag} className="chip">
                  {tag}
                </span>
              ))}
            </div>
            {selected.link && (
              <a href={selected.link} target="_blank" rel="noreferrer noopener" className="btn-gold">
                Visit project <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        )}
      </Modal>
    </>
  )
}
