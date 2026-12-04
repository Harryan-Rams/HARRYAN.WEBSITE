import type { LucideIcon } from 'lucide-react'
import {
  Award,
  BookOpen,
  Camera,
  Film,
  FolderKanban,
  Home,
  Heart,
  Lock,
  Mail,
  User,
} from 'lucide-react'

export interface NavItem {
  label: string
  to: string
  icon: LucideIcon
  /** Only visible to the signed-in owner. */
  private?: boolean
}

export const publicNav: NavItem[] = [
  { label: 'Home', to: '/', icon: Home },
  { label: 'About Me', to: '/about', icon: User },
  { label: 'My Life Story', to: '/story', icon: BookOpen },
  { label: 'My Projects', to: '/projects', icon: FolderKanban },
  { label: 'Media Portfolio', to: '/media', icon: Film },
  { label: 'My Gallery', to: '/gallery', icon: Camera },
  { label: 'Achievements', to: '/achievements', icon: Award },
  { label: 'My Blog', to: '/blog', icon: BookOpen },
  { label: 'Our Story', to: '/our-story', icon: Heart },
  { label: 'Contact Me', to: '/contact', icon: Mail },
]

export const privateNav: NavItem[] = [
  { label: 'Personal Memories', to: '/private/memories', icon: Lock, private: true },
  { label: 'Love Stories', to: '/private/love-stories', icon: Heart, private: true },
]
