import { articles } from './articles'

/** Adresse principale du site : `racineeyewear.fr` y redirige. */
export const siteUrl = 'https://www.racineeyewear.fr'
export const siteName = 'RACINE EYEWEAR'

export type PageSeo = {
  path: string
  title: string
  description: string
  /** Image d'aperçu des liens partagés, 1200 × 630, dans `public/partage`. */
  image: string
  type: 'website' | 'article'
}

const defaultImage = '/partage/accueil.jpg'

// Les descriptions reprennent les textes de la marque présents dans les pages.
const sitePages: PageSeo[] = [
  {
    path: '/',
    title: 'RACINE EYEWEAR — Lunettes de fabrication française',
    description:
      'La culture dans chaque regard. Des lunettes de fabrication française, pensées pour les morphologies de visage trop longtemps ignorées par les standards.',
    image: defaultImage,
    type: 'website',
  },
  {
    path: '/la-marque',
    title: 'La marque — RACINE EYEWEAR',
    description:
      'RACINE, une marque pensée pour d’autres morphologies et inspirée par la culture. L’histoire, le parcours et le savoir-faire de sa créatrice, Carine Beyssac.',
    image: '/partage/la-marque.jpg',
    type: 'website',
  },
  {
    path: '/collection',
    title: 'Collection ALL POWER — RACINE EYEWEAR',
    description:
      'Une collection inspirée du Black Panther Party, pensée autour de l’identité, de la visibilité, de l’émancipation et de la puissance collective.',
    image: '/partage/collection.jpg',
    type: 'website',
  },
  {
    path: '/actualites',
    title: 'Actualités — RACINE',
    description:
      'Découvrez les actualités, rencontres, collaborations et histoires qui font vivre RACINE.',
    image: '/partage/actualites.jpg',
    type: 'website',
  },
  {
    path: '/contact',
    title: 'Contact — RACINE EYEWEAR',
    description:
      'Une question, une collaboration, une idée ou simplement l’envie d’échanger avec RACINE ? Écrivez-nous ou retrouvez la marque sur les réseaux sociaux.',
    image: '/partage/la-marque.jpg',
    type: 'website',
  },
  {
    path: '/mentions-legales',
    title: 'Mentions légales — RACINE EYEWEAR',
    description:
      'Éditeur, hébergement, propriété intellectuelle et crédits du site RACINE EYEWEAR.',
    image: defaultImage,
    type: 'website',
  },
  {
    path: '/politique-de-confidentialite',
    title: 'Politique de confidentialité — RACINE EYEWEAR',
    description:
      'Quelles données sont concernées par le site RACINE EYEWEAR, pourquoi elles sont utilisées et comment exercer vos droits.',
    image: defaultImage,
    type: 'website',
  },
]

/** Toutes les pages à référencer : la source du sitemap et des balises. */
export const pages: PageSeo[] = [
  ...sitePages,
  ...articles.map((article): PageSeo => ({
    path: `/actualites/${article.slug}`,
    title: `${article.title} — RACINE`,
    description: article.seoDescription,
    image: article.shareImage ?? defaultImage,
    type: 'article',
  })),
]

export const notFoundSeo = {
  title: 'Page introuvable — RACINE EYEWEAR',
  description: 'Cette page n’existe pas ou n’existe plus.',
}

export function getPageSeo(pathname: string) {
  const path = pathname.replace(/\/+$/, '') || '/'
  return pages.find((page) => page.path === path)
}

export type HeadTag = {
  tag: 'meta' | 'link'
  attributes: Record<string, string>
}

const meta = (key: 'name' | 'property', id: string, content: string) =>
  ({ tag: 'meta', attributes: { [key]: id, content } }) satisfies HeadTag

/** Balises d'une page ; sans page (404), une consigne de non-indexation. */
export function getHeadTags(page: PageSeo | undefined): HeadTag[] {
  if (!page) {
    return [
      meta('name', 'description', notFoundSeo.description),
      meta('name', 'robots', 'noindex'),
    ]
  }

  const url = `${siteUrl}${page.path}`
  return [
    meta('name', 'description', page.description),
    { tag: 'link', attributes: { rel: 'canonical', href: url } },
    meta('property', 'og:type', page.type),
    meta('property', 'og:site_name', siteName),
    meta('property', 'og:locale', 'fr_FR'),
    meta('property', 'og:url', url),
    meta('property', 'og:title', page.title),
    meta('property', 'og:description', page.description),
    meta('property', 'og:image', `${siteUrl}${page.image}`),
    meta('property', 'og:image:width', '1200'),
    meta('property', 'og:image:height', '630'),
    meta('name', 'twitter:card', 'summary_large_image'),
  ]
}
