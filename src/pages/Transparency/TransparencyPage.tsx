import { useSeo } from '@/hooks/useSeo'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { DocumentCard } from '@/components/ui/DocumentCard'
import { transparencyDocuments } from '@/content/transparency'
import { legalFacts } from '@/content/institutional'

export function TransparencyPage() {
  useSeo({
    title: 'Transparencia',
    description:
      'Documentos legales y de rendición de cuentas de la Federación de Centros Chachi de Esmeraldas (F.E.C.CH.E).',
    path: '/transparencia',
  })

  return (
    <>
      <Section tone="forest" className="pt-40">
        <SectionHeading
          eyebrow="Transparencia"
          title="Documentación legal e institucional"
          description={`La ${legalFacts.fullName} cuenta con personería jurídica otorgada mediante el Acuerdo CODENPE No. ${legalFacts.legalAgreementNumber}, de libre acceso público.`}
          tone="light"
        />
      </Section>

      <Section tone="bone">
        <div className="grid gap-6 sm:grid-cols-2">
          {transparencyDocuments.map((doc) => (
            <DocumentCard key={doc.title} {...doc} />
          ))}
        </div>
      </Section>
    </>
  )
}
