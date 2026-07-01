import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Button } from '@/components/ui/Button'
import { DocumentCard } from '@/components/ui/DocumentCard'
import { transparencyDocuments } from '@/content/transparency'

export function TransparencyPreviewSection() {
  const featured = transparencyDocuments.slice(0, 2)

  return (
    <Section tone="river">
      <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHeading
          eyebrow="Transparencia"
          title="Nuestra gestión, a la vista de todos"
          description="Publicamos los documentos legales que respaldan a la Federación."
          tone="light"
        />
        <Button href="/transparencia" variant="ghost" className="border-white/30 text-white hover:bg-white/10">
          Ver toda la transparencia
        </Button>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {featured.map((doc) => (
          <DocumentCard key={doc.title} {...doc} />
        ))}
      </div>
    </Section>
  )
}
