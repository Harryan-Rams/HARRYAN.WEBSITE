import type { ReactNode } from 'react'
import { ImageIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ThumbProps {
  src?: string | null
  alt: string
  className?: string
  icon?: ReactNode
  /** Rendered inside the frame, below the image (e.g. captions). */
  children?: ReactNode
}

/**
 * Image frame with an elegant branded fallback. Content that has no uploaded
 * photo yet shows a wine/gold gradient panel rather than a broken image.
 */
export function Thumb({ src, alt, className, icon, children }: ThumbProps) {
  return (
    <div className={cn('relative overflow-hidden rounded-2xl border border-white/10', className)}>
      {src ? (
        <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover" />
      ) : (
        <div className="flex h-full w-full items-center justify-center surface-gradient">
          <div className="flex flex-col items-center gap-2 text-gold/50">
            {icon ?? <ImageIcon className="h-8 w-8" />}
            <span className="text-[10px] uppercase tracking-[0.3em]">No image yet</span>
          </div>
        </div>
      )}
      {children}
    </div>
  )
}
