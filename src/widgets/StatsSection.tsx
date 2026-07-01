import { Section } from '@/components/ui/Section'
import { StatCounter } from '@/components/ui/StatCounter'
import { stats } from '@/content/stats'

export function StatsSection() {
  return (
    <Section tone="forest">
      <div className="grid grid-cols-2 gap-10 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCounter key={stat.label} {...stat} />
        ))}
      </div>
    </Section>
  )
}
