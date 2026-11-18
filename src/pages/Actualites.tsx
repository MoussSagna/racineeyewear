import { NewsFeature } from '../components/sections/news/NewsFeature'
import { NewsHero } from '../components/sections/news/NewsHero'
import { NewsList } from '../components/sections/news/NewsList'
import { articles } from '../data/articles'
import { usePageDescription } from '../lib/usePageDescription'
import '../styles/news.css'

/** Nombre d'articles à la une : les plus récents, en grand format. */
const FEATURED_COUNT = 2

export function Actualites() {
  const featured = articles.slice(0, FEATURED_COUNT)
  const others = articles.slice(FEATURED_COUNT)
  usePageDescription(
    'Découvrez les actualités, rencontres, collaborations et histoires qui font vivre RACINE.',
  )

  return (
    <div className="news-page">
      <title>Actualités — RACINE</title>
      <NewsHero />
      <NewsFeature articles={featured} />
      <NewsList articles={others} />
    </div>
  )
}
