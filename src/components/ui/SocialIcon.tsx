import type { LucideProps } from 'lucide-react'
import {
  AtSign,
  Facebook,
  Github,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  Send,
  Twitter,
  Youtube,
} from 'lucide-react'

const registry: Record<string, React.ComponentType<LucideProps>> = {
  Instagram,
  Facebook,
  Youtube,
  Twitter,
  Linkedin,
  Github,
  Mail,
  Phone,
  Send,
  Globe,
  AtSign,
}

/** Renders a Lucide icon by name, with a safe fallback for unknown names. */
export function SocialIcon({ name, ...props }: { name: string } & LucideProps) {
  const Icon = registry[name] ?? registry[name?.toLowerCase()] ?? Globe
  return <Icon {...props} />
}

export const socialIconNames = Object.keys(registry)
