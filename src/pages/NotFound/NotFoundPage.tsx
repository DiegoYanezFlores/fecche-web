import { useSeo } from '@/hooks/useSeo'
import { Section } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'

export function NotFoundPage() {
  useSeo({ title: 'Página no encontrada', path: '/404' })

  return (
    <Section tone="bone" className="flex min-h-[70vh] items-center pt-40 text-center">
      <div className="mx-auto">
        <p className="font-serif text-6xl font-semibold text-forest-900">404</p>
        <p className="mt-4 text-lg text-jagua-900/70">
          No encontramos la página que buscas.
        </p>
        <Button href="/" className="mt-8">
          Volver al inicio
        </Button>
      </div>
    </Section>
  )
}
