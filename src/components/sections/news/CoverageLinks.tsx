import { ArrowUpRight, Headphones, Newspaper } from 'lucide-react'
import type { ArticleLink } from '../../../data/articles'
import { cn } from '../../../lib/utils'
import { SocialIcon } from '../../ui/SocialIcon'

type CoverageLinksProps = {
  /** Le premier lien est l'action principale, les suivants sont secondaires. */
  links: ArticleLink[]
  className?: string
}

function LinkIcon({ icon }: Pick<ArticleLink, 'icon'>) {
  if (icon === 'listen') {
    return <Headphones aria-hidden="true" size={18} strokeWidth={1.4} />
  }
  if (icon === 'read') {
    return <Newspaper aria-hidden="true" size={18} strokeWidth={1.4} />
  }
  return <SocialIcon id={icon} size={18} />
}

function LinkLabel({ label }: Pick<ArticleLink, 'label'>) {
  return (
    <span>
      {label} <span className="visually-hidden">(nouvel onglet)</span>
    </span>
  )
}

/**
 * Liens vers le contenu d'un média (émission, article, publications), ouverts
 * dans un nouvel onglet : un bouton principal, puis des liens discrets.
 * Partagés par la une de la page Actualités et la fiche média de l'article.
 */
export function CoverageLinks({ links, className }: CoverageLinksProps) {
  const [primary, ...others] = links
  if (!primary) return null

  return (
    <div className={cn('coverage-links', className)}>
      <a
        className="arrow-link arrow-link--pill coverage-links__primary"
        href={primary.url}
        rel="noopener noreferrer"
        target="_blank"
      >
        <LinkIcon icon={primary.icon} />
        <LinkLabel label={primary.label} />
        <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.5} />
      </a>
      {others.length > 0 && (
        <ul className="coverage-links__list">
          {others.map((link) => (
            <li key={link.url}>
              <a
                className="coverage-links__link"
                href={link.url}
                rel="noopener noreferrer"
                target="_blank"
              >
                <LinkIcon icon={link.icon} />
                <LinkLabel label={link.label} />
                <ArrowUpRight
                  aria-hidden="true"
                  className="coverage-links__arrow"
                  size={16}
                  strokeWidth={1.5}
                />
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
