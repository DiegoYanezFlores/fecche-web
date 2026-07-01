import { motion } from 'framer-motion'
import { Waves } from 'lucide-react'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Card } from '@/components/ui/Card'
import { PlaceholderNote } from '@/components/ui/PlaceholderNote'
import { communities } from '@/content/communities'

export function CommunitiesSection() {
  return (
    <Section id="comunidades" tone="bone">
      <SectionHeading
        eyebrow="Comunidades"
        title="Centros Chachi afiliados"
        description="Los Centros que conforman la Federación se distribuyen a lo largo de los ríos de Esmeraldas."
      />

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {communities.map((community, index) => (
          <motion.div
            key={`${community.name}-${index}`}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: index * 0.06 }}
          >
            <Card>
              <span className="inline-flex rounded-xl bg-river-100 p-3 text-river-900">
                <Waves aria-hidden="true" size={20} />
              </span>
              <h3 className="mt-4 font-semibold text-jagua-900">
                {community.name}
                {community.isPlaceholder && <PlaceholderNote />}
              </h3>
              <p className="mt-1 text-sm text-jagua-900/70">{community.river}</p>
            </Card>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
