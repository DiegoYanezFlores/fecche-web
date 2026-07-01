import { useEffect, useState } from 'react'
import { Link, NavLink as RouterNavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { mainNav } from '@/lib/navigation'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'

// Solo el Home tiene hero oscuro a pantalla completa; el resto de páginas
// arrancan con fondo claro, así que su navbar debe ser sólido desde el inicio.
const TRANSPARENT_HERO_ROUTES = ['/']

export function Navbar() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const hasTransparentHero = TRANSPARENT_HERO_ROUTES.includes(pathname)
  const isTransparent = hasTransparentHero && !scrolled && !mobileOpen

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-colors duration-300',
          isTransparent ? 'bg-transparent' : 'bg-bone-50/95 shadow-sm backdrop-blur',
        )}
      >
        <a href="#main-content" className="skip-link">
          Saltar al contenido principal
        </a>
        <nav
          aria-label="Navegación principal"
          className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-8"
        >
          <Link
            to="/"
            className={cn(
              'font-serif text-xl font-semibold',
              isTransparent ? 'text-white' : 'text-forest-900',
            )}
          >
            FECCHE
          </Link>

          <ul className="hidden items-center gap-7 lg:flex">
            {mainNav.map((link) => (
              <li key={link.href}>
                {link.href.startsWith('/#') ? (
                  <a
                    href={link.href}
                    className={cn(
                      'text-sm font-medium hover:text-achiote-500',
                      isTransparent ? 'text-white' : 'text-forest-900',
                    )}
                  >
                    {link.label}
                  </a>
                ) : (
                  <RouterNavLink
                    to={link.href}
                    className={({ isActive }) =>
                      cn(
                        'text-sm font-medium hover:text-achiote-500',
                        isActive
                          ? 'text-achiote-600'
                          : isTransparent
                            ? 'text-white'
                            : 'text-forest-900',
                      )
                    }
                  >
                    {link.label}
                  </RouterNavLink>
                )}
              </li>
            ))}
          </ul>

          <div className="hidden lg:block">
            <Button href="/transparencia" size="md">
              Nuestra transparencia
            </Button>
          </div>

          <button
            type="button"
            className={
              isTransparent ? 'text-white lg:hidden' : 'text-forest-900 lg:hidden'
            }
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 top-[64px] z-40 bg-bone-50 lg:hidden"
          >
            <motion.ul
              initial="closed"
              animate="open"
              variants={{
                open: { transition: { staggerChildren: 0.06 } },
                closed: {},
              }}
              className="flex flex-col gap-2 px-6 py-8"
            >
              {mainNav.map((link) => (
                <motion.li
                  key={link.href}
                  variants={{
                    open: { opacity: 1, y: 0 },
                    closed: { opacity: 0, y: 12 },
                  }}
                >
                  {link.href.startsWith('/#') ? (
                    <a
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="block py-3 text-lg font-medium text-forest-900"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <RouterNavLink
                      to={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="block py-3 text-lg font-medium text-forest-900"
                    >
                      {link.label}
                    </RouterNavLink>
                  )}
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
