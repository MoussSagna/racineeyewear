import { ArrowLeft } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { ArticleCoverage } from '../components/sections/news/ArticleCoverage'
import { ArticleHero } from '../components/sections/news/ArticleHero'
import { ArticleSections } from '../components/sections/news/ArticleSections'
import { ScrollReveal } from '../components/ui/ScrollReveal'
import { getArticle } from '../data/articles'
import { NotFound } from './NotFound'
import '../styles/news.css'

export function Article() {
  const { slug } = useParams()
  const article = getArticle(slug)

  if (!article) return <NotFound />

  return (
    <article aria-labelledby="article-title" className="article-page">
      <ArticleHero article={article} />

      <div className="article-intro">
        <ScrollReveal>
          <p className="article-intro__lede">{article.intro}</p>
        </ScrollReveal>
        {article.body?.map((paragraph, index) => (
          <ScrollReveal delay={0.08 + index * 0.06} key={paragraph}>
            <p className="article-text">{paragraph}</p>
          </ScrollReveal>
        ))}
      </div>

      {article.coverage && <ArticleCoverage coverage={article.coverage} />}

      <ArticleSections sections={article.sections} startIndex={0} />

      <footer className="article-end">
        {article.source && (
          <ScrollReveal variant="fade">
            <p className="article-end__source">{article.source}</p>
          </ScrollReveal>
        )}
        <ScrollReveal delay={0.08} variant="fade">
          <Link className="article-end__back" to="/actualites">
            <ArrowLeft aria-hidden="true" size={16} strokeWidth={1.5} />
            Retour aux Actualités
          </Link>
        </ScrollReveal>
      </footer>
    </article>
  )
}
