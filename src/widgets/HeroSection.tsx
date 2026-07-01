import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { Container } from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'
import { legalFacts } from '@/content/institutional'

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-forest-950 pt-24">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--color-forest-700)_0%,_transparent_55%),radial-gradient(ellipse_at_bottom_left,_var(--color-river-800)_0%,_transparent_55%)]"
      />
      <svg
        aria-hidden="true"
        className="absolute inset-0 h-full w-full opacity-[0.07]"
        preserveAspectRatio="xMidYMid slice"
      >
        <pattern id="weave" width="40" height="40" patternUnits="userSpaceOnUse">
          <path
            d="M0 20 L20 0 L40 20 L20 40 Z"
            fill="none"
            stroke="white"
            strokeWidth="1"
          />
        </pattern>
        <rect width="100%" height="100%" fill="url(#weave)" />
      </svg>

      <Container className="relative">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-sm font-semibold uppercase tracking-[0.2em] text-achiote-500"
        >
          Nacionalidad Chachi · Esmeraldas, Ecuador
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-5 max-w-3xl text-4xl leading-[1.1] text-white sm:text-5xl lg:text-6xl"
        >
          Río, territorio y raíz: la voz de los Centros Chachi de Esmeraldas
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 max-w-xl text-lg leading-relaxed text-white/80"
        >
          Somos la {legalFacts.fullName}, organización con personería jurídica que
          representa y defiende los derechos colectivos, territoriales y culturales
          de la nacionalidad Chachi.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <Button href="#quienes-somos" size="lg">
            Conócenos
          </Button>
          <Button href="/transparencia" size="lg" variant="ghost" className="border-white/30 text-white hover:bg-white/10">
            Ver transparencia
          </Button>
        </motion.div>
      </Container>

      <motion.a
        href="#quienes-somos"
        aria-label="Bajar a la siguiente sección"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 hover:text-white"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      >
        <ArrowDown aria-hidden="true" />
      </motion.a>
    </section>
  )
}
