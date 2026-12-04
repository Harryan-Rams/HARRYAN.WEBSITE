import { Link } from 'react-router-dom'
import {
  Award,
  BookOpen,
  Camera,
  Eye,
  Film,
  FolderKanban,
  Heart,
  Lock,
  Mail,
  MessageSquare,
  Share2,
  User,
} from 'lucide-react'
import { usePageMeta } from '@/hooks/usePageMeta'
import { useCollection } from '@/hooks/useCollection'
import { useContent } from '@/context/ContentContext'
import { Reveal } from '@/components/ui/Reveal'

interface StatDef {
  label: string
  count: number
  to: string
  icon: typeof BookOpen
  hint: string
}

export function Dashboard() {
  usePageMeta('Dashboard', 'Owner dashboard for the Harryan Rams website.')
  const { profile } = useContent()

  const { items: chapters } = useCollection('story_chapters')
  const { items: projects } = useCollection('projects')
  const { items: media } = useCollection('media_items')
  const { items: gallery } = useCollection('gallery_images')
  const { items: achievements } = useCollection('achievements')
  const { items: posts } = useCollection('blog_posts')
  const { items: messages } = useCollection('contact_messages', {
    orderBy: 'created_at',
    ascending: false,
  })
  const { items: memories } = useCollection('memories')
  const { items: loveStories } = useCollection('love_stories')

  const unread = messages.filter((message) => !message.read).length
  const publishedPosts = posts.filter((post) => post.status === 'published').length

  const stats: StatDef[] = [
    { label: 'Story chapters', count: chapters.length, to: '/admin/story', icon: BookOpen, hint: '12-chapter biography' },
    { label: 'Projects', count: projects.length, to: '/admin/projects', icon: FolderKanban, hint: 'Portfolio projects' },
    { label: 'Media items', count: media.length, to: '/admin/media', icon: Film, hint: 'Video, audio, design' },
    { label: 'Gallery images', count: gallery.length, to: '/admin/gallery', icon: Camera, hint: 'Photo albums' },
    { label: 'Achievements', count: achievements.length, to: '/admin/achievements', icon: Award, hint: 'Milestones' },
    { label: 'Blog posts', count: posts.length, to: '/admin/blog', icon: BookOpen, hint: `${publishedPosts} published` },
    { label: 'Messages', count: messages.length, to: '/admin/messages', icon: MessageSquare, hint: `${unread} unread` },
    { label: 'Private memories', count: memories.length, to: '/admin/memories', icon: Lock, hint: 'Owner only' },
    { label: 'Love stories', count: loveStories.length, to: '/admin/love-stories', icon: Heart, hint: 'Private profiles' },
  ]

  const quickLinks = [
    { label: 'Edit profile & about', to: '/admin/profile', icon: User },
    { label: 'Manage social links', to: '/admin/social', icon: Share2 },
    { label: 'View the website', to: '/', icon: Eye },
    { label: 'Private memories', to: '/private/memories', icon: Lock },
  ]

  return (
    <div className="space-y-8">
      <Reveal className="card surface-gradient p-8">
        <p className="eyebrow">
          <span className="h-px w-6 bg-gold/70" /> Welcome back
        </p>
        <h1 className="heading-lg mt-4">
          {profile?.full_name ?? 'Harryan Rams'}&rsquo;s Dashboard
        </h1>
        <p className="mt-3 max-w-2xl text-sm text-muted">
          Everything on your website is managed from here. Create, edit and delete content — all
          changes go live immediately.
        </p>
      </Reveal>

      <div>
        <h2 className="heading-md">Overview</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat, index) => (
            <Reveal key={stat.to} delay={index * 0.04}>
              <Link to={stat.to} className="card card-hover flex items-center gap-4 p-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-gold/30 bg-gold/10 text-gold-light">
                  <stat.icon className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-3xl text-white">{stat.count}</span>
                  <span className="block text-sm font-medium text-white/85">{stat.label}</span>
                  <span className="block text-xs text-white/45">{stat.hint}</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>

      <div>
        <h2 className="heading-md">Quick actions</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {quickLinks.map((link) => (
            <Link key={link.to} to={link.to} className="btn-ghost justify-center">
              <link.icon className="h-4 w-4" /> {link.label}
            </Link>
          ))}
        </div>
      </div>

      {unread > 0 && (
        <Reveal className="card flex flex-wrap items-center gap-4 border-gold/30 p-6">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold/40 bg-gold/10 text-gold-light">
            <Mail className="h-5 w-5" />
          </span>
          <div className="flex-1">
            <p className="font-medium text-white">
              You have {unread} unread {unread === 1 ? 'message' : 'messages'}.
            </p>
            <p className="text-sm text-muted">Someone reached out through your contact form.</p>
          </div>
          <Link to="/admin/messages" className="btn-gold">
            Read messages
          </Link>
        </Reveal>
      )}
    </div>
  )
}
