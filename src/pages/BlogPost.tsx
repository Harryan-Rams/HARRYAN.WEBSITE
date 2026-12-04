import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, BookOpen, Calendar } from 'lucide-react'
import { usePageMeta } from '@/hooks/usePageMeta'
import { useCollection } from '@/hooks/useCollection'
import { Spinner, EmptyState } from '@/components/ui/EmptyState'
import { Thumb } from '@/components/ui/Thumb'
import { formatDate } from '@/lib/utils'

export function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>()
  const { items: posts, loading } = useCollection('blog_posts', { orderBy: 'published_at', ascending: false })
  const post = posts.find((item) => item.slug === slug && item.status === 'published')

  usePageMeta(post?.title ?? 'Post not found', post?.excerpt)

  if (loading) return <Spinner label="Loading post…" />

  if (!post) {
    return (
      <div className="container-x py-24">
        <EmptyState
          title="Post not found"
          description="This post may have been removed or is not published."
          icon={<BookOpen className="h-7 w-7" />}
          action={
            <Link to="/blog" className="btn-gold mt-2">
              Back to blog
            </Link>
          }
        />
      </div>
    )
  }

  return (
    <article className="section">
      <div className="container-x max-w-3xl">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-sm text-white/50 transition hover:text-gold-light"
        >
          <ArrowLeft className="h-4 w-4" /> All posts
        </Link>

        <header className="mt-8">
          <span className="flex items-center gap-2 text-xs uppercase tracking-widest text-gold/70">
            <Calendar className="h-3.5 w-3.5" /> {formatDate(post.published_at)}
          </span>
          <h1 className="heading-xl mt-4">{post.title}</h1>
          <div className="gold-rule mt-6" />
          {post.tags.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span key={tag} className="chip-gold">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </header>

        {post.cover_url && (
          <Thumb src={post.cover_url} alt={post.title} className="mt-10 h-72 w-full" />
        )}

        <div className="mt-10 space-y-5 leading-relaxed text-white/80">
          {post.content.split('\n').filter(Boolean).map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </div>
    </article>
  )
}
