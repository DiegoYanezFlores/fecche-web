import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import { footerNav } from '@/lib/navigation'
import { legalFacts } from '@/content/institutional'
import { Container } from '@/components/ui/Container'
import { PlaceholderNote } from '@/components/ui/PlaceholderNote'

export function Footer() {
  return (
    <footer className="bg-forest-950 text-white/80">
      <Container className="grid gap-10 py-16 lg:grid-cols-4">
        <div>
          <p className="font-serif text-xl font-semibold text-white">FECCHE</p>
          <p className="mt-3 text-sm leading-relaxed">
            {legalFacts.fullName} — F.E.C.CH.E. Organización de la nacionalidad Chachi
            con personería jurídica otorgada mediante Acuerdo CODENPE No.{' '}
            {legalFacts.legalAgreementNumber}.
          </p>
        </div>

        <nav aria-label="Mapa del sitio">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-white">
            Navegación
          </p>
          <ul className="space-y-2 text-sm">
            {footerNav.map((link) => (
              <li key={link.href}>
                {link.href.startsWith('/#') ? (
                  <a href={link.href} className="hover:text-white">
                    {link.label}
                  </a>
                ) : (
                  <Link to={link.href} className="hover:text-white">
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-white">
            Contacto
          </p>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <MapPin aria-hidden="true" size={16} className="mt-0.5 shrink-0" />
              <span>
                Cantón y provincia de Esmeraldas, Ecuador
              </span>
            </li>
            <li className="flex items-center gap-2">
              <Mail aria-hidden="true" size={16} className="shrink-0" />
              <span>
                contacto@fecche.org
                <PlaceholderNote />
              </span>
            </li>
            <li className="flex items-center gap-2">
              <Phone aria-hidden="true" size={16} className="shrink-0" />
              <span>
                +593 00 000 0000
                <PlaceholderNote />
              </span>
            </li>
          </ul>
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-white">
            Legal
          </p>
          <p className="text-sm leading-relaxed">
            Personería jurídica: Acuerdo CODENPE No. {legalFacts.legalAgreementNumber},
            8 de enero de 2010.
          </p>
          <a
            href="/documents/acuerdo-personeria-juridica-1681.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block text-sm font-semibold text-achiote-500 hover:text-achiote-400"
          >
            Ver documento oficial (PDF)
          </a>
        </div>
      </Container>

      <div className="border-t border-white/10 py-6">
        <Container className="flex flex-col items-center justify-between gap-2 text-xs text-white/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Federación de Centros Chachi de Esmeraldas.
          </p>
          <p>Sitio institucional oficial — F.E.C.CH.E</p>
        </Container>
      </div>
    </footer>
  )
}
