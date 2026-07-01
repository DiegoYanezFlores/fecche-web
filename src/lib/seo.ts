export const SITE_NAME = 'FE.C.CH.E — Federación de Centros Chachi de Esmeraldas'
export const SITE_URL = 'https://www.fecche.org'
export const SITE_DESCRIPTION =
  'Federación de Centros Chachi de Esmeraldas (F.E.C.CH.E). Representamos, defendemos y fortalecemos los derechos territoriales, culturales y colectivos de la nacionalidad Chachi en Ecuador.'

export interface SeoConfig {
  title: string
  description?: string
  path?: string
  image?: string
}

export function buildTitle(title: string): string {
  return title === SITE_NAME ? title : `${title} · FE.C.CH.E`
}
