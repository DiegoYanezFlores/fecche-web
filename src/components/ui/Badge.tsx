import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface BadgeProps {
  children: ReactNode
  tone?: 'forest' | 'achiote' | 'river'
  className?: string
}

const toneClasses: Record<NonNullable<BadgeProps['tone']>, string> = {
  forest: 'bg-forest-100 text-forest-900',
  achiote: 'bg-achiote-100 text-achiote-700',
  river: 'bg-river-100 text-river-900',
}

export function Badge({ children, tone = 'forest', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide',
        toneClasses[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}
