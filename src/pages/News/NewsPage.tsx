import { Newspaper } from 'lucide-react'
import { useSeo } from '@/hooks/useSeo'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function NewsPage() {
  useSeo({
    title: 'Noticias',
    description: 'Noticias y comunicados de la Federación de Centros Chachi de Esmeraldas.',
    path: '/noticias',
  })

  return (
    <Section tone="bone" className="pt-40">
      <SectionHeading
        eyebrow="Noticias"
        title="Próximamente"
        description="Estamos preparando el espacio de noticias y comunicados de FECCHE. Vuelve pronto."
        align="center"
      />
      <div className="mt-12 flex justify-center">
        <span className="rounded-full bg-forest-100 p-6 text-forest-900">
          <Newspaper aria-hidden="true" size={32} />
        </span>
      </div>
    </Section>
  )
}
