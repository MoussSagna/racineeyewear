import { ArrowLink } from '../components/ui/ArrowLink'
import '../styles/not-found.css'

export function NotFound() {
  return (
    <section aria-labelledby="not-found-title" className="not-found">
      <p className="not-found__label">Erreur 404</p>
      <h1 className="not-found__title" id="not-found-title">
        Page introuvable
      </h1>
      <p className="not-found__text">
        Cette page n’existe pas ou n’existe plus.
      </p>
      <div className="not-found__links">
        <ArrowLink to="/">Retour à l’accueil</ArrowLink>
        <ArrowLink to="/collection" variant="text">
          Voir la collection
        </ArrowLink>
      </div>
    </section>
  )
}
