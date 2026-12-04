import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen } from 'lucide-react'
import { usePageMeta } from '@/hooks/usePageMeta'
import { useCollection } from '@/hooks/useCollection'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { EmptyState, Spinner } from '@/components/ui/EmptyState'
import { Thumb } from '@/components/ui/Thumb'
import { formatDate, truncate } from '@/lib/utils'

export function Blog() {
  usePageMeta('My Blog', 'Notes, stories and thoughts from Harryan Rams.')
  const { items: posts, loading } = useCollection('blog_posts', { orderBy: 'published_at', ascending: false })
  const published = posts.filter((post) => post.status === 'published')

  return (
    <>
      <section className="section">
        <div className="container-x">
          <SectionHeading
            eyebrow="My Blog"
            title="Notes from my world"
            description="Thoughts, updates and stories written as the journey continues."
          />
        </div>
      </section>

      <section className="pb-24">
        <div className="container-x">
          {loading ? (
            <Spinner label="Loading posts…" />
          ) : published.length === 0 ? (
            <EmptyState
              title="No posts yet"
              description="Published posts will appear here."
              icon={<BookOpen className="h-7 w-7" />}
            />
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {published.map((post, index) => (
                <Reveal key={post.id} delay={index * 0.06}>
                  <Link
                    to={`/blog/${post.slug}`}
                    className="card card-hover group flex h-full flex-col overflow-hidden"
                  >
                    <Thumb
                      src={post.cover_url}
                      alt={post.title}
                      className="h-44 rounded-none border-0"
                      icon={<BookOpen className="h-8 w-8" />}
                    />
                    <div className="flex flex-1 flex-col gap-3 p-6">
                      <span className="text-xs uppercase tracking-widest text-gold/70">
                        {formatDate(post.published_at)}
                      </span>
                      <h2 className="text-lg font-semibold text-white">{post.title}</h2>
                      <p className="text-sm text-muted">{truncate(post.excerpt, 130)}</p>
                      {post.tags.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {post.tags.slice(0, 3).map((tag) => (
                            <span key={tag} className="chip">
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                      <span className="mt-auto flex items-center gap-1 text-xs font-semibold uppercase tracking-widest text-gold/80">
                        Read post <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
