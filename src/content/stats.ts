import type { Stat } from '@/types/content'

export const stats: Stat[] = [
  { label: 'Centros afiliados', value: 0, isPlaceholder: true },
  { label: 'Familias representadas', value: 0, isPlaceholder: true },
  {
    label: 'Años de personería jurídica',
    value: new Date().getFullYear() - 2010,
    isPlaceholder: false,
    source: 'Calculado desde el Acuerdo CODENPE No. 1681 (2010).',
  },
  { label: 'Ríos del territorio Chachi', value: 3, suffix: '+', isPlaceholder: true },
]
