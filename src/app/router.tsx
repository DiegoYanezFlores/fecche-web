import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import { PageLayout } from '@/components/layout/PageLayout'
import { ScrollToTop } from './ScrollToTop'
import { HomePage } from '@/pages/Home/HomePage'

const TransparencyPage = lazy(() =>
  import('@/pages/Transparency/TransparencyPage').then((m) => ({
    default: m.TransparencyPage,
  })),
)
const ContactPage = lazy(() =>
  import('@/pages/Contact/ContactPage').then((m) => ({ default: m.ContactPage })),
)
const NewsPage = lazy(() =>
  import('@/pages/News/NewsPage').then((m) => ({ default: m.NewsPage })),
)
const NotFoundPage = lazy(() =>
  import('@/pages/NotFound/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
)

export function AppRouter() {
  return (
    <>
      <ScrollToTop />
      <PageLayout>
        <Suspense fallback={<div className="min-h-[60vh]" />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/transparencia" element={<TransparencyPage />} />
            <Route path="/contacto" element={<ContactPage />} />
            <Route path="/noticias" element={<NewsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </PageLayout>
    </>
  )
}
