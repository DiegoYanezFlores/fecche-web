import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Timeline } from '@/components/ui/Timeline'
import { timeline } from '@/content/timeline'

export function TimelineSection() {
  return (
    <Section tone="sand">
      <SectionHeading
        eyebrow="Nuestra historia"
        title="Línea de tiempo institucional"
        description="Hitos legales y organizativos de la Federación de Centros Chachi de Esmeraldas."
      />
      <div className="mt-12">
        <Timeline events={timeline} />
      </div>
    </Section>
  )
}
