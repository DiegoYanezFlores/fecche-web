import { useEffect } from 'react'
import { buildTitle, SITE_NAME, SITE_URL, SITE_DESCRIPTION } from '@/lib/seo'
import type { SeoConfig } from '@/lib/seo'

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function setLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

export function useSeo({ title, description, path = '', image }: SeoConfig) {
  useEffect(() => {
    const finalTitle = buildTitle(title)
    const finalDescription = description ?? SITE_DESCRIPTION
    const url = `${SITE_URL}${path}`
    const finalImage = image ?? `${SITE_URL}/og-image.jpg`

    document.title = finalTitle

    setMeta('name', 'description', finalDescription)
    setLink('canonical', url)

    setMeta('property', 'og:type', 'website')
    setMeta('property', 'og:site_name', SITE_NAME)
    setMeta('property', 'og:title', finalTitle)
    setMeta('property', 'og:description', finalDescription)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:image', finalImage)
    setMeta('property', 'og:locale', 'es_EC')

    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', finalTitle)
    setMeta('name', 'twitter:description', finalDescription)
    setMeta('name', 'twitter:image', finalImage)
  }, [title, description, path, image])
}
