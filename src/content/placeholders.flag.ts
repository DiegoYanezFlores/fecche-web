/**
 * Punto único de auditoría: reúne todo el contenido con isPlaceholder para
 * poder listar en consola qué falta validar antes de publicar el sitio.
 * Uso: import { getPendingPlaceholders } from '@/content/placeholders.flag'
 */
import { missionVision, principles, workAreas } from './institutional'
import { authorities } from './authorities'
import { timeline } from './timeline'
import { projects } from './projects'
import { communities } from './communities'
import { stats } from './stats'
import { faqItems } from './faq'
import { transparencyDocuments } from './transparency'

export function getPendingPlaceholders(): string[] {
  const pending: string[] = []

  const check = (label: string, items: { isPlaceholder: boolean }[]) => {
    items.forEach((item, index) => {
      if (item.isPlaceholder) pending.push(`${label}[${index}]`)
    })
  }

  if (missionVision.isPlaceholder) pending.push('institutional.missionVision')
  check('institutional.principles', principles)
  check('institutional.workAreas', workAreas)
  check('authorities', authorities)
  check('timeline', timeline)
  check('projects', projects)
  check('communities', communities)
  check('stats', stats)
  check('faq', faqItems)
  check('transparencyDocuments', transparencyDocuments)

  return pending
}
