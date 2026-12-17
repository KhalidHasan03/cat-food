import { useEffect } from 'react'
import { SITE } from '@/lib/constants'

type SEOOptions = {
  title?: string
  description?: string
  path?: string
}

export function useSEO({ title, description, path }: SEOOptions = {}) {
  useEffect(() => {
    const base = SITE.name
    document.title = title ? `${title} · ${base}` : base
    if (description) {
      let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
      if (!meta) {
        meta = document.createElement('meta')
        meta.name = 'description'
        document.head.appendChild(meta)
      }
      meta.content = description
    }
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (path) {
      const url = `https://meadowandpaw.com${path}`
      if (!canonical) {
        canonical = document.createElement('link')
        canonical.rel = 'canonical'
        document.head.appendChild(canonical)
      }
      canonical.href = url
    }
  }, [title, description, path])
}