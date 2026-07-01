import { motion } from 'framer-motion'
import { Compass, Languages, Users, ShieldCheck } from 'lucide-react'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Card } from '@/components/ui/Card'
import { PlaceholderNote } from '@/components/ui/PlaceholderNote'
import { principles } from '@/content/institutional'

const icons = [Compass, Languages, Users, ShieldCheck]

export function PrinciplesSection() {
  return (
    <Section id="nacionalidad-chachi" tone="sand">
      <SectionHeading
        eyebrow="Nuestros principios"
        title="Lo que guía a la Federación"
        description="Cuatro ejes que sostienen el trabajo de FECCHE con los Centros Chachi de Esmeraldas."
      />

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {principles.map((principle, index) => {
          const Icon = icons[index % icons.length]
          return (
            <motion.div
              key={principle.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
            >
              <Card className="h-full bg-white/80">
                <span className="inline-flex rounded-xl bg-forest-900 p-3 text-white">
                  <Icon aria-hidden="true" size={20} />
                </span>
                <h3 className="mt-4 font-semibold text-jagua-900">
                  {principle.title}
                  {principle.isPlaceholder && <PlaceholderNote />}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-jagua-900/70">
                  {principle.description}
                </p>
              </Card>
            </motion.div>
          )
        })}
      </div>
    </Section>
  )
}
