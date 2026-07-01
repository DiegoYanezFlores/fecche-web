export interface NavLink {
  label: string
  href: string
}

export const mainNav: NavLink[] = [
  { label: 'Inicio', href: '/' },
  { label: 'Quiénes somos', href: '/#quienes-somos' },
  { label: 'Nacionalidad Chachi', href: '/#nacionalidad-chachi' },
  { label: 'Qué hacemos', href: '/#que-hacemos' },
  { label: 'Comunidades', href: '/#comunidades' },
  { label: 'Transparencia', href: '/transparencia' },
  { label: 'Contacto', href: '/contacto' },
]

export const footerNav: NavLink[] = [
  ...mainNav,
  { label: 'Noticias', href: '/noticias' },
  { label: 'Preguntas frecuentes', href: '/#faq' },
]
