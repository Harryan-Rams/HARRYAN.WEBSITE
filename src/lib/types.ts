/* ============================================================================
   HARRYAN RAMS :: Domain types
   These interfaces mirror the PostgreSQL tables defined in
   `supabase/migrations/0001_init.sql`. When Supabase is connected, rows are
   returned with exactly these shapes.
   ========================================================================== */

export type ProjectStatus = 'active' | 'completed' | 'planned'
export type MediaType = 'video' | 'audio' | 'photo' | 'design'
export type PostStatus = 'draft' | 'published'

export interface SiteProfile {
  id: string
  full_name: string
  tagline: string
  headline: string
  bio_short: string
  bio_long: string
  location: string
  email: string
  phone: string
  avatar_url: string | null
  hero_url: string | null
  /** Admin-uploaded site favicon (overrides the bundled /favicon.png when set). */
  favicon_url: string | null
  updated_at?: string
}

export interface StoryChapter {
  id: string
  order_index: number
  number: string
  title: string
  period: string
  summary: string
  body: string
  image_url: string | null
  created_at?: string
  updated_at?: string
}

export interface Project {
  id: string
  title: string
  slug: string
  category: string
  summary: string
  description: string
  image_url: string | null
  tags: string[]
  link: string | null
  status: ProjectStatus
  featured: boolean
  order_index: number
  created_at?: string
  updated_at?: string
}

export interface MediaItem {
  id: string
  title: string
  type: MediaType
  description: string
  thumbnail_url: string | null
  media_url: string | null
  embed_url: string | null
  year: string
  order_index: number
  created_at?: string
}

export interface GalleryImage {
  id: string
  title: string
  caption: string
  image_url: string
  album: string
  order_index: number
  /** When true, this photo rotates through the homepage hero slideshow. */
  hero: boolean
  created_at?: string
}

export interface Achievement {
  id: string
  title: string
  description: string
  date: string
  category: string
  icon: string | null
  order_index: number
  created_at?: string
}

export interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  cover_url: string | null
  tags: string[]
  status: PostStatus
  published_at: string | null
  created_at?: string
  updated_at?: string
}

export interface ContactMessage {
  id: string
  name: string
  email: string
  subject: string
  message: string
  read: boolean
  created_at: string
}

/* --------------------------- PRIVATE AREA (owner only) --------------------- */

export interface Memory {
  id: string
  title: string
  content: string
  date: string
  image_url: string | null
  category: string
  order_index: number
  created_at?: string
}

export interface LoveStory {
  id: string
  name: string
  nickname: string
  relationship_label: string
  first_met: string
  official_date: string | null
  met_where: string
  story: string
  portrait_url: string | null
  accent: string
  order_index: number
  /** When true, this story is shown on the public "Our Story" page. */
  is_public: boolean
  created_at?: string
}

export interface LoveStoryEvent {
  id: string
  story_id: string
  title: string
  description: string
  date: string
  image_url: string | null
  order_index: number
}

export interface LoveStoryMemory {
  id: string
  story_id: string
  title: string
  content: string
  image_url: string | null
  created_at?: string
}

export interface SocialLink {
  id: string
  label: string
  url: string
  icon: string
  order_index: number
}

/* ------------------------------- utilities -------------------------------- */

export type TableName =
  | 'site_profile'
  | 'story_chapters'
  | 'projects'
  | 'media_items'
  | 'gallery_images'
  | 'achievements'
  | 'blog_posts'
  | 'contact_messages'
  | 'memories'
  | 'love_stories'
  | 'love_story_events'
  | 'love_story_memories'
  | 'social_links'

export interface Database {
  site_profile: SiteProfile
  story_chapters: StoryChapter
  projects: Project
  media_items: MediaItem
  gallery_images: GalleryImage
  achievements: Achievement
  blog_posts: BlogPost
  contact_messages: ContactMessage
  memories: Memory
  love_stories: LoveStory
  love_story_events: LoveStoryEvent
  love_story_memories: LoveStoryMemory
  social_links: SocialLink
}

export type RowOf<T extends TableName> = Database[T]
