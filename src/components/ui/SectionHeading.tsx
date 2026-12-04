import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Reveal } from './Reveal'

interface SectionHeadingProps {
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  className,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        'flex flex-col gap-4',
        align === 'center' ? 'items-center text-center' : 'items-start text-left',
        className,
      )}
    >
      {eyebrow && (
        <span className="eyebrow">
          <span className="h-px w-6 bg-gold/70" />
          {eyebrow}
        </span>
      )}
      <h2 className="heading-lg">{title}</h2>
      <div className={cn('gold-rule', align === 'center' && 'mx-auto')} />
      {description && (
        <p className={cn('max-w-2xl text-muted', align === 'center' && 'mx-auto')}>{description}</p>
      )}
    </Reveal>
  )
}
