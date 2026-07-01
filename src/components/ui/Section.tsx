import type { ReactNode } from 'react'
import { Container } from './Container'
import { cn } from '@/lib/utils'

interface SectionProps {
  id?: string
  children: ReactNode
  className?: string
  containerClassName?: string
  tone?: 'bone' | 'forest' | 'sand' | 'river'
}

const toneClasses: Record<NonNullable<SectionProps['tone']>, string> = {
  bone: 'bg-bone-50',
  forest: 'bg-forest-900 text-white',
  sand: 'bg-sand-100',
  river: 'bg-river-900 text-white',
}

export function Section({
  id,
  children,
  className,
  containerClassName,
  tone = 'bone',
}: SectionProps) {
  return (
    <section id={id} className={cn('py-20 lg:py-28 scroll-mt-24', toneClasses[tone], className)}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  )
}
