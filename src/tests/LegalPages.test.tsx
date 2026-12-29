import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import {
  createMemoryRouter,
  matchRoutes,
  RouterProvider,
} from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { routes } from '../app/router'

function renderRoute(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  return render(<RouterProvider router={router} />)
}

function getSection(name: string | RegExp) {
  return screen.getByRole('region', { name })
}

beforeEach(() => {
  // ScrollRestoration appelle `scrollTo`, absent de jsdom.
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
})

afterEach(cleanup)

describe('Mentions légales', () => {
  it('affiche le titre, le sous-titre et les sections attendues', () => {
    renderRoute('/mentions-legales')

    expect(
      screen.getByRole('heading', { level: 1, name: /mentions\s*légales/i }),
    ).toBeInTheDocument()
    expect(
      screen.getByText('Les informations de RACINE EYEWEAR'),
    ).toBeInTheDocument()
    expect(
      screen
        .getAllByRole('heading', { level: 2 })
        .map((heading) => heading.textContent),
    ).toEqual([
      'Éditeur du site',
      'Contact',
      'Hébergement',
      'Propriété intellectuelle',
      'Crédits',
      'Responsabilité',
      'Données personnelles',
    ])
  })

  it('donne les coordonnées de l’hébergeur', () => {
    renderRoute('/mentions-legales')

    const hosting = getSection('Hébergement')
    expect(hosting).toHaveTextContent('Vercel Inc.')
    expect(hosting).toHaveTextContent(
      '440 N Barranca Ave #4133Covina, CA 91723États-Unis',
    )
    expect(
      within(hosting).getByRole('link', { name: '+1 559 288 7060' }),
    ).toHaveAttribute('href', 'tel:+15592887060')
  })

  it('identifie l’éditeur du site', () => {
    renderRoute('/mentions-legales')

    const publisher = getSection('Éditeur du site')
    for (const value of [
      'RACINE',
      'SASU',
      '500 €',
      '99461164800019',
      'Saint-Etienne',
      'FR11994611648',
      'Carine BEYSSAC',
      'www.racineeyewear.fr',
    ]) {
      expect(within(publisher).getByText(value)).toBeInTheDocument()
    }
    expect(publisher).toHaveTextContent(
      '8 rue de la Sablière42380 Saint-Bonnet-le-ChâteauFrance',
    )
    expect(
      within(publisher).getByRole('link', { name: '07 77 79 61 94' }),
    ).toHaveAttribute('href', 'tel:+33777796194')
  })

  it('crédite les photographes et vidéastes', () => {
    renderRoute('/mentions-legales')

    const credits = getSection('Crédits')
    expect(within(credits).getByText('@jaydelinspiration')).toBeInTheDocument()
    expect(within(credits).getByText('@nthfly')).toBeInTheDocument()
  })

  it('donne l’email de contact, cliquable', () => {
    renderRoute('/mentions-legales')

    expect(
      within(getSection('Contact')).getByRole('link', {
        name: 'hello@racineeyewear.com',
      }),
    ).toHaveAttribute('href', 'mailto:hello@racineeyewear.com')
  })

  it('renvoie vers la Politique de confidentialité', async () => {
    const user = userEvent.setup()
    renderRoute('/mentions-legales')

    const pager = screen.getByRole('navigation', { name: 'Pages légales' })
    await user.click(
      within(pager).getByRole('link', { name: 'Politique de confidentialité' }),
    )
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /politique\s*de confidentialité/i,
      }),
    ).toBeInTheDocument()
  })
})

describe('Politique de confidentialité', () => {
  it('affiche le titre, le sous-titre et les sections attendues', () => {
    renderRoute('/politique-de-confidentialite')

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /politique\s*de confidentialité/i,
      }),
    ).toBeInTheDocument()
    expect(screen.getByText('Vos données, votre regard.')).toBeInTheDocument()
    expect(
      screen
        .getAllByRole('heading', { level: 2 })
        .map((heading) => heading.textContent),
    ).toEqual([
      'Responsable du traitement',
      'Données collectées',
      'Finalités',
      'Base légale',
      'Destinataires',
      'Durée de conservation',
      'Vos droits',
      'Cookies et traceurs',
      'Services tiers',
      'Mise à jour',
    ])
  })

  it('ne décrit que les emails reçus, sans formulaire ni prestataire d’envoi', () => {
    const { container } = renderRoute('/politique-de-confidentialite')

    const data = getSection('Données collectées')
    expect(data).toHaveTextContent(
      /ce site ne collecte aucune donnée personnelle/i,
    )
    expect(
      within(data)
        .getAllByRole('listitem')
        .map((item) => item.textContent),
    ).toEqual([
      'votre adresse email ;',
      'le contenu de votre message ;',
      'les informations que vous choisissez d’y faire figurer.',
    ])
    expect(data).not.toHaveTextContent(/téléphone|adresse postale|naissance/i)

    const page = container.querySelector('.legal-page')
    expect(page).not.toHaveTextContent(/resend/i)
    expect(page).not.toHaveTextContent(/prestataire d’envoi/i)
    expect(page).not.toHaveTextContent(
      /via le formulaire|depuis le formulaire/i,
    )
  })

  it('précise responsable, base légale, hébergeur, conservation et date', () => {
    renderRoute('/politique-de-confidentialite')

    expect(getSection('Responsable du traitement')).toHaveTextContent(
      /RACINE.*8 rue de la Sablière42380 Saint-Bonnet-le-ChâteauFrance/,
    )
    expect(getSection('Base légale')).toHaveTextContent(/intérêt légitime/)
    const recipients = getSection('Destinataires')
    expect(recipients).toHaveTextContent(/Vercel Inc\..*États-Unis/)
    expect(within(recipients).queryAllByRole('link')).toHaveLength(0)
    expect(getSection('Durée de conservation')).toHaveTextContent(
      /trois ans au maximum à compter de votre dernier message/,
    )
    expect(getSection('Mise à jour')).toHaveTextContent(
      'Dernière mise à jour : 29 décembre 2026',
    )
  })

  it('présente les six droits et l’adresse pour les exercer', () => {
    renderRoute('/politique-de-confidentialite')

    const rights = getSection('Vos droits')
    const items = within(rights)
      .getAllByRole('listitem')
      .map((item) => item.textContent)
    expect(items).toHaveLength(6)
    for (const [index, word] of [
      'accès',
      'rectification',
      'effacement',
      'opposition',
      'limitation',
      'portabilité',
    ].entries()) {
      expect(items[index]).toContain(word)
    }
    expect(
      within(rights).getByRole('link', { name: 'hello@racineeyewear.com' }),
    ).toHaveAttribute('href', 'mailto:hello@racineeyewear.com')
  })

  it('décrit l’état réel du site : aucun cookie, aucun outil de mesure ou de publicité', () => {
    renderRoute('/politique-de-confidentialite')

    expect(getSection('Cookies et traceurs')).toHaveTextContent(
      /ne dépose aucun cookie et n’utilise aucun outil de mesure\s*d’audience ni de publicité/i,
    )
    expect(getSection('Services tiers')).toHaveTextContent(/google\s*fonts/i)
  })

  it('renvoie vers les Mentions légales', async () => {
    const user = userEvent.setup()
    renderRoute('/politique-de-confidentialite')

    const pager = screen.getByRole('navigation', { name: 'Pages légales' })
    await user.click(
      within(pager).getByRole('link', { name: 'Mentions légales' }),
    )
    expect(
      screen.getByRole('heading', { level: 1, name: /mentions\s*légales/i }),
    ).toBeInTheDocument()
  })
})

describe('Accès aux pages légales', () => {
  it.each(['/mentions-legales', '/politique-de-confidentialite'])(
    'n’affiche plus de mention en attente sur %s',
    (path) => {
      const { container } = renderRoute(path)
      expect(container).not.toHaveTextContent(/À COMPLÉTER|À VALIDER/)
    },
  )

  it.each([
    ['Mentions légales', '/mentions-legales', /mentions\s*légales/i],
    [
      'Politique de confidentialité',
      '/politique-de-confidentialite',
      /politique\s*de confidentialité/i,
    ],
  ])('mène du footer à « %s »', async (name, path, title) => {
    const user = userEvent.setup()
    renderRoute('/')

    const link = within(
      screen.getByRole('navigation', { name: 'Informations légales' }),
    ).getByRole('link', { name })
    expect(link).toHaveAttribute('href', path)

    await user.click(link)
    expect(
      screen.getByRole('heading', { level: 1, name: title }),
    ).toBeInTheDocument()
    expect(screen.getByRole('banner')).not.toHaveClass('site-header--overlay')
  })

  it('n’expose ni route ni lien Cookies', () => {
    // Seule la page 404 répond.
    expect(matchRoutes(routes, '/cookies')?.at(-1)?.route.path).toBe('*')
    expect(matchRoutes(routes, '/mentions-legales')).not.toBeNull()
    expect(matchRoutes(routes, '/politique-de-confidentialite')).not.toBeNull()

    renderRoute('/')
    expect(screen.queryByRole('link', { name: /cookies/i })).toBeNull()
  })
})
