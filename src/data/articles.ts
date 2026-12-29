import pressClipping from '../assets/images/actualites/presse-carine-beyssac-lance-racine.jpg'
import radioStudio from '../assets/images/actualites/racine-ici-saint-etienne-loire-studio.jpg'
import artinovPoster from '../assets/images/actualites/racine-artinov-poster.jpg'
import tl7Workshop from '../assets/images/actualites/racine-tl7-atelier.jpg'
import artinovFilm from '../assets/video/racine-artinov.mp4'
import type { SocialId } from './contact'

export const articleCategories = {
  presse: 'Presse',
  evenement: 'Événement',
  collaboration: 'Collaboration',
  coulisses: 'Coulisses',
  portrait: 'Portrait',
  interview: 'Interview',
  marque: 'La marque',
  radio: 'Radio',
  television: 'Télévision',
} as const

export type ArticleCategory = keyof typeof articleCategories

export type ArticleQuote = {
  text: string
  author: string
}

export type ArticleSection = {
  id: string
  title: string
  paragraphs: string[]
  quote?: ArticleQuote
}

export type ArticleImage = {
  src: string
  alt: string
  width: number
  height: number
  caption?: string
  /** Publication d'origine, affichée sous le crédit. */
  publication?: string
  /** `press` : coupure de journal, montrée entière comme une archive. */
  kind: 'press' | 'photo'
  /**
   * Point d'intérêt (`object-position`) quand la photo est recadrée, à la une
   * par exemple : `50% 38%` garde un visage placé haut dans le cadre.
   */
  focus?: string
}

export type ArticleVideo = {
  src: string
  poster: string
  /** Dimensions natives : le lecteur garde ce ratio, quel qu'il soit. */
  width: number
  height: number
  label: string
  caption: string
}

/** Lien vers le contenu d'un média, ouvert dans un nouvel onglet. */
export type ArticleLink = {
  /** Texte du lien, explicite : « Écouter l’émission », « Voir sur TikTok »… */
  label: string
  url: string
  icon: 'listen' | 'read' | Exclude<SocialId, 'linkedin'>
}

/** Passage de RACINE dans un média : radio, télévision… */
export type ArticleCoverage = {
  /** Nom du média, affiché sur les cartes et en tête d'article. */
  media: string
  /** Titre du bloc dans l'article : « L’émission », « Le reportage »… */
  title: string
  /** Fiche affichée dans l'article : média, émission, date… */
  facts: { label: string; value: string }[]
  /** Le premier lien est l'action principale. */
  links: ArticleLink[]
}

export type Article = {
  slug: string
  category: ArticleCategory
  /**
   * Date ISO (`2026-10-15`, ou `2026-10` si le jour n'est pas connu), sert au
   * tri : les plus récents d'abord. Absente si elle n'est pas connue.
   */
  date?: string
  /** Date affichée sur la carte de la page Actualités. */
  dateLabel?: string
  year?: string
  title: string
  subtitle?: string
  excerpt: string
  seoDescription: string
  /**
   * Aperçu du lien partagé (WhatsApp, LinkedIn…) : image 1200 × 630 placée dans
   * `public/partage`. Par défaut, l'image de l'accueil.
   */
  shareImage?: string
  /** Image de couverture : en tête d'article, sauf si une vidéo en tient lieu. */
  image: ArticleImage
  intro: string
  /** Paragraphes courants à la suite de l'introduction. */
  body?: string[]
  sections: ArticleSection[]
  /** Média principal de l'article, à la place de l'image. */
  video?: ArticleVideo
  /** Mention de source affichée en fin d'article. */
  source?: string
  /** Passage dans un média : sa fiche et les liens pour l'écouter ou le voir. */
  coverage?: ArticleCoverage
  /** Texte de l'invitation sur les cartes. Par défaut : « Lire l’article ». */
  cardCta?: string
}

/**
 * Pour publier un article : ajouter une entrée ici. La page Actualités met les
 * deux plus récents à la une et liste les autres ; `/actualites/<slug>` en
 * découle. Un passage média (`coverage`) affiche ses liens dès la une.
 */
const allArticles: Article[] = [
  {
    // Titre fourni par Carine. Titre, date et auteur de l'article vérifiés sur
    // tl7.fr. Pas de résumé du reportage : l'introduction s'en tient au fait.
    slug: 'racine-sur-tl7',
    shareImage: '/partage/racine-sur-tl7.jpg',
    category: 'television',
    date: '2026-10-30',
    dateLabel: '30 octobre 2026',
    year: '2026',
    title: 'RACINE sur TL7, la chaîne TV locale de Saint-Etienne',
    excerpt:
      'RACINE a fait l’objet d’un reportage sur TL7, la chaîne de télévision locale de Saint-Étienne.',
    seoDescription:
      'RACINE a fait l’objet d’un reportage sur TL7, la chaîne de télévision locale de Saint-Étienne : l’article et les vidéos de la chaîne.',
    image: {
      // Photo fournie par Carine (`assets/MODIF SITE/TL7.jpeg`).
      src: tl7Workshop,
      alt: 'Carine Beyssac, créatrice de RACINE, souriante, lunettes sur le nez, à son établi dans son atelier, entourée d’une machine de fabrication, d’un ordinateur affichant le dessin d’une monture, d’un présentoir de lunettes et du trophée ARTINOV',
      width: 1146,
      height: 845,
      kind: 'photo',
      // Recadrée en 5:4 à la une : Carine et le trophée restent dans le cadre.
      focus: '35% 50%',
    },
    intro:
      'RACINE a fait l’objet d’un reportage sur TL7, la chaîne de télévision locale de Saint-Étienne.',
    sections: [],
    coverage: {
      media: 'TL7',
      title: 'Le reportage',
      facts: [
        { label: 'Média', value: 'TL7, la chaîne TV locale de Saint-Étienne' },
        {
          label: 'Article',
          value:
            '« Saint-Bonnet-le-Château : Elle reçoit un prix pour ses lunettes plus inclusive »',
        },
        { label: 'Publication', value: '30 octobre 2026' },
      ],
      links: [
        {
          label: 'Lire l’article',
          url: 'https://www.tl7.fr/actualites-loire/actualite/actualite_1/saint-bonnet-le-chateau-elle-recoit-un-prix-pour-ses-lunettes-plus-inclusive_15297.html',
          icon: 'read',
        },
        {
          label: 'Voir sur Facebook',
          url: 'https://www.facebook.com/share/v/1JDFvvr87d/',
          icon: 'facebook',
        },
        {
          label: 'Voir sur TikTok',
          url: 'https://vm.tiktok.com/ZGdXUqrke/',
          icon: 'tiktok',
        },
        {
          label: 'Voir sur Instagram',
          url: 'https://www.instagram.com/reel/DfIIUtXg3J7/',
          icon: 'instagram',
        },
      ],
    },
    cardCta: 'Découvrir le reportage',
    source:
      'D’après l’article de Thibault Rivière, journaliste, publié sur tl7.fr le 30 octobre 2026.',
  },
  {
    // Texte fourni par Carine, repris tel quel. Épisode vérifié sur ici.fr.
    slug: 'racine-sur-ici-saint-etienne-loire',
    shareImage: '/partage/racine-sur-ici-saint-etienne-loire.jpg',
    category: 'radio',
    date: '2026-10-15',
    dateLabel: '15 octobre 2026',
    year: '2026',
    title: 'RACINE à l’honneur sur ICI Saint-Étienne Loire',
    subtitle:
      'Ici ça marche — « Une épicerie solidaire pour les étudiants et des lunettes repensées pour toutes les morphologies »',
    excerpt:
      'RACINE à l’honneur sur ici Saint-Etienne Loire dans l’émission Ici ça marche, qui met en lumière les projets et initiatives du département.',
    seoDescription:
      'RACINE à l’honneur sur ICI Saint-Étienne Loire dans l’émission Ici ça marche, qui met en lumière les projets et initiatives du département.',
    image: {
      // Version optimisée de `assets/MODIF SITE/radio.jpeg`, recadrée sans le sol.
      src: radioStudio,
      alt: 'Carine Beyssac, créatrice de RACINE, souriante et lunettes sur le nez, assise au micro dans le studio d’ICI Saint-Étienne Loire, devant un mur aux logos « ici »',
      width: 1800,
      height: 1440,
      kind: 'photo',
    },
    intro:
      'RACINE à l’honneur sur ici Saint-Etienne Loire dans l’émission Ici ça marche, qui met en lumière les projets et initiatives du département.',
    sections: [],
    coverage: {
      media: 'ICI Saint-Étienne Loire',
      title: 'L’émission',
      facts: [
        { label: 'Média', value: 'ICI Saint-Étienne Loire' },
        { label: 'Émission', value: 'Ici ça marche' },
        {
          label: 'Épisode',
          value:
            '« Une épicerie solidaire pour les étudiants et des lunettes repensées pour toutes les morphologies »',
        },
        { label: 'Diffusion', value: '15 octobre 2026' },
      ],
      links: [
        {
          label: 'Écouter l’émission',
          url: 'https://www.ici.fr/emissions/l-eco-d-ici/saint-etienne-loire?page=2',
          icon: 'listen',
        },
      ],
    },
    cardCta: 'Découvrir l’émission',
  },
  {
    // Contenu repris de la coupure de presse `assets/article.jpeg`.
    slug: 'carine-beyssac-lance-racine',
    shareImage: '/partage/carine-beyssac-lance-racine.jpg',
    category: 'presse',
    // Jour de parution inconnu : le mois seul.
    date: '2026-10',
    dateLabel: 'Octobre 2026',
    year: '2026',
    title: 'Carine Beyssac lance RACINE, sa marque de lunettes',
    subtitle:
      'Une nouvelle maison de lunettes née à Saint-Bonnet-le-Château, entre création, fabrication française et diversité des morphologies.',
    excerpt:
      'Carine Beyssac lance RACINE depuis son atelier de création à Saint-Bonnet-le-Château, avec l’ambition de proposer des montures uniques adaptées aux différentes morphologies de visage.',
    seoDescription:
      'Découvrez l’histoire du lancement de RACINE par Carine Beyssac, entre création, fabrication française et diversité des morphologies.',
    image: {
      src: pressClipping,
      alt: 'Coupure de presse titrée « Carine Beyssac lance RACINE, sa marque de lunettes », datée de Saint-Bonnet-le-Château, avec un portrait de Carine Beyssac souriante portant une monture RACINE',
      width: 1800,
      height: 1800,
      caption: 'Archive de presse — Texte et photo Ève Robert',
      publication: 'le Progrès - Forez',
      kind: 'press',
    },
    intro:
      'En créant son atelier de création RACINE, Carine Beyssac offre de l’inédit : des montures de lunettes en modèle unique, adaptées à la morphologie des visages.',
    sections: [
      {
        id: 'saint-bonnet-le-chateau',
        title: 'Une marque née à Saint-Bonnet-le-Château',
        paragraphs: [
          'Carine Beyssac vient d’installer son atelier de création de montures de lunettes à Saint-Bonnet-le-Château, en créant sa marque RACINE. Une anagramme de son prénom, qui évoque aussi ses origines familiales.',
          'Opticienne diplômée en première formation, elle s’est ensuite orientée vers un Bachelor lunetier créateur à Paris, en effectuant plusieurs stages chez des créateurs parisiens.',
        ],
      },
      {
        id: 'morphologies',
        title: 'Des montures pensées pour les morphologies',
        paragraphs: [
          'En choisissant la création, Carine s’est tout spécialement penchée sur la diversité morphologique des visages.',
        ],
        quote: {
          text: 'L’ensemble des marques sont adaptées sans tenir compte de l’importance d’un nez par exemple. Voire aussi des fronts plus larges.',
          author: 'Carine Beyssac',
        },
      },
      {
        id: 'un-nom-pour-chaque-monture',
        title: 'Un nom pour chaque monture',
        paragraphs: [
          'La jeune créatrice travaille en modèle unique, en ajoutant une touche originale : donner un nom ou un prénom à chaque monture. Une nomination qui conte sa petite histoire.',
        ],
      },
      {
        id: 'fabrication-francaise',
        title: 'Une fabrication française',
        paragraphs: [
          'Son matériel de fabrication est 100 % français. L’acétate, en fil de coton et pulpe de bois, est commandé à Oyonnax, dans l’Ain. Des choix qui visent la grande qualité, présentés en modèle solaire mais bien sûr également ajustables à la vue.',
          'L’assemblage s’effectue en numérique et en manuel. « Le numérique permet un gain de temps sur la fabrication », précise la créatrice.',
        ],
      },
      {
        id: 'la-suite',
        title: 'La suite de l’aventure',
        paragraphs: [
          'Avant de se lancer dans cette aventure de création à son propre compte, Carine Beyssac a participé au projet « Initiative Loire » et obtenu le prix d’honneur. « C’est ce qui m’a vraiment motivée pour me lancer, ce prix étant accompagné d’aides. »',
          'Dans un premier temps, les montures sont présentées Au coin des lunettes, rue Chevalier. Dans un deuxième temps, Carine profitera des chutes de ses plaques d’acétate pour créer des accessoires pour lunettes.',
        ],
      },
    ],
    source:
      'D’après l’article de presse d’Ève Robert, correspondante, consacré au lancement de RACINE.',
  },
  {
    // Texte fourni par Carine, repris tel quel. Pas de date connue.
    slug: 'racine-se-raconte',
    shareImage: '/partage/racine-se-raconte.jpg',
    category: 'interview',
    title: 'RACINE se raconte.',
    excerpt:
      'Quelques minutes pour raconter l’histoire derrière la marque, mon parcours d’opticienne-lunetière, mais aussi ce qui m’a poussée à créer mes propres montures.',
    seoDescription:
      'Quelques minutes pour raconter l’histoire derrière la marque, mon parcours d’opticienne-lunetière, mais aussi ce qui m’a poussée à créer mes propres montures.',
    image: {
      src: artinovPoster,
      alt: 'Carine Beyssac, souriante, lunettes RACINE sur le nez, filmée dans son atelier devant ses outils et des affiches RACINE',
      width: 1600,
      height: 900,
      kind: 'photo',
    },
    intro:
      'Lauréate du concours Artinov pour Innovation de savoir-faire, j’ai eu l’occasion de parler de RACINE à travers une interview réalisée avec la Chambre des Métiers et de l’Artisanat.',
    body: [
      'Quelques minutes pour raconter l’histoire derrière la marque, mon parcours d’opticienne-lunetière, mais aussi ce qui m’a poussée à créer mes propres montures.',
    ],
    sections: [],
    video: {
      src: artinovFilm,
      poster: artinovPoster,
      width: 1920,
      height: 1080,
      label:
        'Film de présentation de RACINE par Carine Beyssac, sous-titré en français',
      caption:
        'Carine Beyssac présente RACINE dans son atelier. Film réalisé pour ARTINOV, le concours de l’innovation artisanale de la CMA Auvergne-Rhône-Alpes. Sous-titré en français.',
    },
  },
]

// Les articles sans date suivent les articles datés, dans l'ordre de saisie.
export const articles = [...allArticles].sort((a, b) =>
  (b.date ?? '').localeCompare(a.date ?? ''),
)

export function getArticle(slug: string | undefined) {
  return articles.find((article) => article.slug === slug)
}
