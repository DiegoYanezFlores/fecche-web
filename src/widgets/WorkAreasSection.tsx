import { motion } from 'framer-motion'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Card } from '@/components/ui/Card'
import { PlaceholderNote } from '@/components/ui/PlaceholderNote'
import { workAreas } from '@/content/institutional'

export function WorkAreasSection() {
  return (
    <Section id="que-hacemos" tone="bone">
      <SectionHeading
        eyebrow="Qué hacemos"
        title="Ejes de trabajo de la Federación"
        description="Las líneas en las que FECCHE acompaña a los Centros Chachi de Esmeraldas."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {workAreas.map((area, index) => (
          <motion.div
            key={area.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: index * 0.06 }}
          >
            <Card className="flex items-start gap-4">
              <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-achiote-600" />
              <div>
                <h3 className="font-semibold text-jagua-900">
                  {area.title}
                  {area.isPlaceholder && <PlaceholderNote />}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-jagua-900/70">
                  {area.description}
                </p>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
