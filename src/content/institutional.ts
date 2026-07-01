import type { Placeholder } from '@/types/content'

/**
 * Datos legales verificados — Acuerdo de Registro de Personería Jurídica
 * No. 1681, CODENPE, Quito, 8 de enero de 2010. Documento fuente en
 * /documents/acuerdo-personeria-juridica-1681.pdf
 */
export const legalFacts = {
  fullName: 'Federación de Centros Chachi de Esmeraldas',
  shortName: 'FECCHE',
  legalName: 'F.E.C.CH.E',
  nationality: 'Chachi',
  province: 'Esmeraldas',
  legalAgreementNumber: '1681',
  legalRegistrationDate: '2010-01-08',
  registeringBody: 'CODENPE — Consejo de Desarrollo de las Nacionalidades y Pueblos del Ecuador',
  priorRecognition: 'Ministerio de Bienestar Social (hoy MIES)',
  isPlaceholder: false,
}

interface MissionVision extends Placeholder {
  mission: string
  vision: string
}

export const missionVision: MissionVision = {
  mission:
    'Representar, defender y fortalecer los derechos colectivos, territoriales y culturales de los Centros Chachi de Esmeraldas, promoviendo el desarrollo de nuestras comunidades con identidad propia.',
  vision:
    'Ser la organización de referencia de la nacionalidad Chachi, reconocida por la defensa efectiva de su territorio, su lengua y su cultura, y por el bienestar de sus generaciones futuras.',
  isPlaceholder: true,
  source: 'Propuesta editorial basada en estructura típica de federaciones CODENPE — pendiente de validar con el estatuto completo de FECCHE.',
}

interface Principle extends Placeholder {
  title: string
  description: string
}

export const principles: Principle[] = [
  {
    title: 'Territorio y raíz',
    description:
      'El río y el bosque no son un recurso, son la casa. Defendemos la tierra ancestral Chachi frente a la tala ilegal, la minería y la colonización.',
    isPlaceholder: true,
  },
  {
    title: 'Identidad y lengua',
    description:
      'El Cha’palaa y las prácticas tradicionales se transmiten de generación en generación. Fortalecemos la educación intercultural bilingüe.',
    isPlaceholder: true,
  },
  {
    title: 'Organización propia',
    description:
      'Cada Centro Chachi mantiene su gobierno propio. La Federación articula, representa y defiende a todos ante el Estado y terceros.',
    isPlaceholder: true,
  },
  {
    title: 'Transparencia',
    description:
      'Rendimos cuentas de nuestra gestión legal, financiera y territorial a las comunidades que representamos y a nuestros aliados.',
    isPlaceholder: true,
  },
]

interface WorkArea extends Placeholder {
  title: string
  description: string
}

export const workAreas: WorkArea[] = [
  {
    title: 'Defensa territorial',
    description:
      'Acompañamiento legal y organizativo frente a amenazas sobre el territorio ancestral de los Centros Chachi.',
    isPlaceholder: true,
  },
  {
    title: 'Educación intercultural',
    description:
      'Promoción de una educación que fortalezca la lengua Cha’palaa y los saberes tradicionales junto al currículo nacional.',
    isPlaceholder: true,
  },
  {
    title: 'Salud comunitaria',
    description:
      'Gestión de acceso a servicios de salud pertinentes culturalmente para las comunidades ribereñas.',
    isPlaceholder: true,
  },
  {
    title: 'Desarrollo económico sostenible',
    description:
      'Apoyo a iniciativas productivas y artesanales de los Centros, en armonía con el bosque y el río.',
    isPlaceholder: true,
  },
]
