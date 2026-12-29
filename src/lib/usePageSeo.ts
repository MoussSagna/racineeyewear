import { useEffect } from 'react'
import { getHeadTags, getPageSeo, notFoundSeo } from '../data/seo'

/**
 * Met à jour le titre et les balises du document à chaque changement de page.
 * Au premier chargement, le build les a déjà écrites dans le HTML
 * (`vite/seo-pages.ts`) : elles portent `data-seo` et sont remplacées ici.
 */
export function usePageSeo(pathname: string) {
  useEffect(() => {
    const page = getPageSeo(pathname)
    document.title = (page ?? notFoundSeo).title

    document.head
      .querySelectorAll('[data-seo]')
      .forEach((element) => element.remove())
    for (const { tag, attributes } of getHeadTags(page)) {
      const element = document.createElement(tag)
      for (const [name, value] of Object.entries(attributes)) {
        element.setAttribute(name, value)
      }
      element.setAttribute('data-seo', '')
      document.head.append(element)
    }
  }, [pathname])
}
