/**
 * Todo contenido editorial que aún no proviene del estatuto oficial u otra
 * fuente verificada de FE.C.CH.E debe marcarse isPlaceholder: true.
 * Antes de publicar, auditar con: grep -r "isPlaceholder: true" src/content
 */
export interface Placeholder {
  isPlaceholder: boolean
  source?: string
}

export interface Authority extends Placeholder {
  name: string
  role: string
  photoUrl?: string
}

export interface TimelineEvent extends Placeholder {
  year: string
  title: string
  description: string
}

export interface Project extends Placeholder {
  slug: string
  title: string
  summary: string
  category: string
  imageUrl?: string
}

export interface Community extends Placeholder {
  name: string
  river: string
  description?: string
}

export interface Stat extends Placeholder {
  label: string
  value: number
  suffix?: string
}

export interface FaqItem extends Placeholder {
  question: string
  answer: string
}

export interface TransparencyDocument extends Placeholder {
  title: string
  description: string
  fileUrl: string
  fileSize?: string
  date?: string
}
