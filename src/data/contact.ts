// Coordonnées officielles issues de `assets/Textes site vitrine.pdf`.

export const contactEmail = 'hello@racineeyewear.com'

/** Éditeur du site : informations communiquées par la marque. */
export const publisher = {
  name: 'RACINE',
  address: ['8 rue de la Sablière', '42380 Saint-Bonnet-le-Château', 'France'],
  vatNumber: 'FR11994611648',
  phone: { label: '07 77 79 61 94', href: 'tel:+33777796194' },
} as const

/** Hébergeur : coordonnées publiées sur vercel.com/legal/dmca-policy. */
export const host = {
  name: 'Vercel Inc.',
  address: ['440 N Barranca Ave #4133', 'Covina, CA 91723', 'États-Unis'],
  phone: { label: '+1 559 288 7060', href: 'tel:+15592887060' },
} as const

export type SocialId = 'instagram' | 'tiktok' | 'facebook' | 'linkedin'

export type SocialLink = {
  id: SocialId
  name: string
  /** Nom accessible du lien. */
  label: string
  /** Identifiant affiché sur la page Contact, quand il est connu. */
  handle?: string
  url: string
}

// TikTok et Facebook : liens fournis par la marque, sans leurs paramètres de suivi.
export const socialLinks: readonly SocialLink[] = [
  {
    id: 'instagram',
    name: 'Instagram',
    label: 'Instagram RACINE',
    handle: '@racineeyewear',
    url: 'https://www.instagram.com/racineeyewear/',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    label: 'TikTok RACINE',
    handle: '@racineeyewear',
    url: 'https://www.tiktok.com/@racineeyewear',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    label: 'Facebook RACINE',
    url: 'https://www.facebook.com/share/14uqZaUr4uq/',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    label: 'LinkedIn RACINE',
    handle: 'Carine Beyssac',
    url: 'https://www.linkedin.com/in/carine-beyssac-a87362146/',
  },
]

/** Photographes et vidéastes des images du site. */
export const mediaCredits = ['@jaydelinspiration', '@nthfly'] as const

/** Pages légales. Le site n'utilisant aucun cookie, il n'a pas de page dédiée. */
export const legalLinks = [
  { label: 'Mentions légales', to: '/mentions-legales' },
  {
    label: 'Politique de confidentialité',
    to: '/politique-de-confidentialite',
  },
] as const
