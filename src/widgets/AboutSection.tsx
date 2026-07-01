import { motion } from 'framer-motion'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { legalFacts, missionVision } from '@/content/institutional'
import { PlaceholderNote } from '@/components/ui/PlaceholderNote'

export function AboutSection() {
  return (
    <Section id="quienes-somos" tone="bone">
      <SectionHeading
        eyebrow="Quiénes somos"
        title={`${legalFacts.fullName} (${legalFacts.legalName})`}
        description="Una federación de segundo grado que articula a los Centros de la nacionalidad Chachi asentados en el territorio de Esmeraldas."
      />

      <div className="mt-14 grid gap-10 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl bg-forest-50 p-8"
        >
          <h3 className="font-serif text-xl font-semibold text-forest-900">
            Misión
            {missionVision.isPlaceholder && <PlaceholderNote />}
          </h3>
          <p className="mt-3 leading-relaxed text-jagua-900/80">
            {missionVision.mission}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="rounded-2xl bg-river-100 p-8"
        >
          <h3 className="font-serif text-xl font-semibold text-river-900">
            Visión
            {missionVision.isPlaceholder && <PlaceholderNote />}
          </h3>
          <p className="mt-3 leading-relaxed text-jagua-900/80">
            {missionVision.vision}
          </p>
        </motion.div>
      </div>
    </Section>
  )
}
