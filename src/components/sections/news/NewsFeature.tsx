import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Article } from '../../../data/articles'
import { cn } from '../../../lib/utils'
import { ScrollReveal } from '../../ui/ScrollReveal'
import { CoverageLinks } from './CoverageLinks'
import { NewsMeta } from './NewsMeta'
import { PressClipping } from './PressClipping'

type NewsFeatureProps = {
  articles: Article[]
}

type FeatureStoryProps = {
  article: Article
  /** Une sur deux : la photographie passe à droite. */
  reversed: boolean
}

/**
 * Un article à la une : grande photographie et texte côte à côte. Le titre
 * mène à l'article ; les liens d'un passage média (écouter, lire, voir…)
 * sont posés au-dessus et mènent directement au contenu d'origine.
 */
function FeatureStory({ article, reversed }: FeatureStoryProps) {
  const titleId = `news-feature-${article.slug}`
  const links = article.coverage?.links ?? []

  return (
    <article
      aria-labelledby={titleId}
      className={cn(
        'news-feature__card',
        reversed && 'news-feature__card--reversed',
      )}
    >
      {article.image.kind === 'press' ? (
        <div className="news-feature__media">
          <PressClipping image={article.image} showCaption={false} />
        </div>
      ) : (
        <ScrollReveal className="news-feature__photo" variant="unveil">
          <img
            alt={article.image.alt}
            decoding="async"
            height={article.image.height}
            loading="lazy"
            src={article.image.src}
            style={
              article.image.focus
                ? { objectPosition: article.image.focus }
                : undefined
            }
            width={article.image.width}
          />
        </ScrollReveal>
      )}

      <div className="news-feature__copy">
        <ScrollReveal>
          <NewsMeta article={article} />
        </ScrollReveal>
        <ScrollReveal delay={0.08}>
          <h3 className="news-feature__title" id={titleId}>
            <Link to={`/actualites/${article.slug}`}>{article.title}</Link>
          </h3>
        </ScrollReveal>
        {article.subtitle && (
          <ScrollReveal delay={0.12}>
            <p className="news-feature__subtitle">{article.subtitle}</p>
          </ScrollReveal>
        )}
        <ScrollReveal delay={0.16}>
          <p className="news-feature__excerpt">{article.excerpt}</p>
        </ScrollReveal>
        {links.length > 0 && (
          <ScrollReveal delay={0.2}>
            <CoverageLinks className="news-feature__links" links={links} />
          </ScrollReveal>
        )}
        <ScrollReveal delay={0.24}>
          <p aria-hidden="true" className="news-feature__cta">
            {article.cardCta ?? 'Lire l’article'}
            <ArrowRight size={16} strokeWidth={1.5} />
          </p>
        </ScrollReveal>
      </div>
    </article>
  )
}

/** Les articles à la une, l'un sous l'autre, photographie à gauche puis à droite. */
export function NewsFeature({ articles }: NewsFeatureProps) {
  if (articles.length === 0) return null

  return (
    <section aria-labelledby="news-feature-title" className="news-feature">
      <ScrollReveal className="news-feature__heading" variant="fade">
        <h2 className="news-kicker" id="news-feature-title">
          À la une
        </h2>
      </ScrollReveal>

      <div className="news-feature__stories">
        {articles.map((article, index) => (
          <FeatureStory
            article={article}
            key={article.slug}
            reversed={index % 2 === 1}
          />
        ))}
      </div>
    </section>
  )
}
