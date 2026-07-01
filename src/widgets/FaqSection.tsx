import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Accordion } from '@/components/ui/Accordion'
import { faqItems } from '@/content/faq'

export function FaqSection() {
  return (
    <Section id="faq" tone="sand">
      <SectionHeading
        eyebrow="Preguntas frecuentes"
        title="Resolvemos tus dudas"
        align="center"
      />
      <div className="mx-auto mt-12 max-w-2xl">
        <Accordion items={faqItems} />
      </div>
    </Section>
  )
}
