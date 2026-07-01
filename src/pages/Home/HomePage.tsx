import { useSeo } from '@/hooks/useSeo'
import { SITE_NAME } from '@/lib/seo'
import { HeroSection } from '@/widgets/HeroSection'
import { AboutSection } from '@/widgets/AboutSection'
import { PrinciplesSection } from '@/widgets/PrinciplesSection'
import { WorkAreasSection } from '@/widgets/WorkAreasSection'
import { StatsSection } from '@/widgets/StatsSection'
import { TimelineSection } from '@/widgets/TimelineSection'
import { CommunitiesSection } from '@/widgets/CommunitiesSection'
import { TransparencyPreviewSection } from '@/widgets/TransparencyPreviewSection'
import { FaqSection } from '@/widgets/FaqSection'
import { ContactCtaSection } from '@/widgets/ContactCtaSection'

export function HomePage() {
  useSeo({
    title: SITE_NAME,
    description:
      'Sitio institucional oficial de la Federación de Centros Chachi de Esmeraldas (F.E.C.CH.E). Conoce nuestra misión, transparencia y trabajo con la nacionalidad Chachi.',
    path: '/',
  })

  return (
    <>
      <HeroSection />
      <AboutSection />
      <PrinciplesSection />
      <WorkAreasSection />
      <StatsSection />
      <TimelineSection />
      <CommunitiesSection />
      <TransparencyPreviewSection />
      <FaqSection />
      <ContactCtaSection />
    </>
  )
}
