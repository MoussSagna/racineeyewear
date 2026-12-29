/// <reference types="node" />
import { existsSync } from 'node:fs'
import { act, cleanup, render, screen } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { routes } from '../app/router'
import { pages } from '../data/seo'

function renderRoute(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  render(<RouterProvider router={router} />)
  return router
}

const attribute = (selector: string, name: string) =>
  document.head.querySelector(selector)?.getAttribute(name)

beforeEach(() => {
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
})
afterEach(cleanup)

describe('Référencement', () => {
  it('décrit chaque route du site', () => {
    const paths = routes[0].children!.map((route) => route.path)
    for (const path of paths) {
      if (path === '*' || path?.includes(':')) continue
      expect(pages.map((page) => page.path)).toContain(path)
    }
  })

  it('donne un titre et une description uniques à chaque page', () => {
    expect(new Set(pages.map((page) => page.title)).size).toBe(pages.length)
    expect(new Set(pages.map((page) => page.description)).size).toBe(
      pages.length,
    )
  })

  it.each(pages.map((page) => [page.path, page.image]))(
    '%s a une image de partage',
    (_path, image) => {
      expect(existsSync(`public${image}`)).toBe(true)
    },
  )

  it('met les balises à jour en naviguant, sans doublon', async () => {
    const router = renderRoute('/collection')
    expect(document.title).toBe('Collection ALL POWER — RACINE EYEWEAR')

    await act(() => router.navigate('/'))
    expect(document.title).toBe(pages[0].title)
    expect(attribute('link[rel="canonical"]', 'href')).toBe(
      'https://www.racineeyewear.fr/',
    )
    expect(
      document.head.querySelectorAll('[property="og:title"]'),
    ).toHaveLength(1)
  })

  it.each(['/page-inconnue', '/actualites/article-inexistant'])(
    'affiche la page 404 pour %s, sans l’indexer',
    async (path) => {
      const router = renderRoute(path)
      expect(
        screen.getByRole('heading', { level: 1, name: 'Page introuvable' }),
      ).toBeInTheDocument()
      expect(attribute('meta[name="robots"]', 'content')).toBe('noindex')

      await act(() => router.navigate('/contact'))
      expect(document.head.querySelector('meta[name="robots"]')).toBeNull()
    },
  )
})
