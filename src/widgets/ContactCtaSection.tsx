import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Button } from '@/components/ui/Button'

export function ContactCtaSection() {
  return (
    <Section tone="forest">
      <div className="flex flex-col items-center gap-6 text-center">
        <SectionHeading
          title="Hablemos"
          description="¿Eres parte de un Centro Chachi, una organización aliada o quieres conocer más sobre nuestro trabajo? Escríbenos."
          align="center"
          tone="light"
        />
        <Button href="/contacto" size="lg">
          Ir al formulario de contacto
        </Button>
      </div>
    </Section>
  )
}
