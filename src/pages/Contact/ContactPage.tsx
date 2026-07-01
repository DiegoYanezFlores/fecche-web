import { Mail, MapPin, Phone } from 'lucide-react'
import { useSeo } from '@/hooks/useSeo'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { PlaceholderNote } from '@/components/ui/PlaceholderNote'
import { ContactForm } from '@/features/ContactForm/ContactForm'

export function ContactPage() {
  useSeo({
    title: 'Contacto',
    description: 'Escríbenos a la Federación de Centros Chachi de Esmeraldas (F.E.C.CH.E).',
    path: '/contacto',
  })

  return (
    <Section tone="bone" className="pt-40">
      <div className="grid gap-16 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Contacto"
            title="Escríbenos"
            description="Responderemos tu mensaje a la brevedad. Este formulario está listo para conectarse a un servicio de envío de correo."
          />

          <ul className="mt-10 space-y-5 text-sm text-jagua-900/80">
            <li className="flex items-start gap-3">
              <MapPin aria-hidden="true" size={18} className="mt-0.5 text-forest-700" />
              Cantón y provincia de Esmeraldas, Ecuador
            </li>
            <li className="flex items-center gap-3">
              <Mail aria-hidden="true" size={18} className="text-forest-700" />
              contacto@fecche.org
              <PlaceholderNote />
            </li>
            <li className="flex items-center gap-3">
              <Phone aria-hidden="true" size={18} className="text-forest-700" />
              +593 00 000 0000
              <PlaceholderNote />
            </li>
          </ul>
        </div>

        <ContactForm />
      </div>
    </Section>
  )
}
