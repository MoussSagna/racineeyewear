import type { ArticleCoverage as ArticleCoverageData } from '../../../data/articles'
import { ScrollReveal } from '../../ui/ScrollReveal'
import { CoverageLinks } from './CoverageLinks'

type ArticleCoverageProps = {
  coverage: ArticleCoverageData
}

/**
 * Passage de RACINE dans un média : la fiche (média, émission, date…) et les
 * liens vers le contenu d'origine, ouverts dans un nouvel onglet.
 */
export function ArticleCoverage({ coverage }: ArticleCoverageProps) {
  return (
    <section
      aria-labelledby="article-coverage-title"
      className="article-coverage"
    >
      <ScrollReveal className="article-coverage__heading">
        <h2 className="news-kicker" id="article-coverage-title">
          {coverage.title}
        </h2>
      </ScrollReveal>

      <ScrollReveal delay={0.08}>
        <dl className="article-coverage__facts">
          {coverage.facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </ScrollReveal>

      <ScrollReveal className="article-coverage__actions" delay={0.16}>
        <CoverageLinks links={coverage.links} />
      </ScrollReveal>
    </section>
  )
}
