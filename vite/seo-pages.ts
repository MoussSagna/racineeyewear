import { createServer, type Plugin } from 'vite'

type Head = { tag: string; attributes: Record<string, string> }[]
type Page = { path: string; title: string }

/** Ce que le build utilise de `src/data/seo.ts`. */
type SeoModule = {
  siteUrl: string
  pages: Page[]
  notFoundSeo: { title: string }
  getHeadTags: (page: Page | undefined) => Head
}

const escapeHtml = (text: string) =>
  text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')

/** `src/data/seo.ts` importe des images : Vite le charge, pas Node seul. */
async function loadSeo(root: string): Promise<SeoModule> {
  const server = await createServer({
    root,
    configFile: false,
    logLevel: 'error',
    appType: 'custom',
    optimizeDeps: { noDiscovery: true },
    server: { middlewareMode: true, hmr: false, ws: false, watch: null },
  })
  try {
    return (await server.ssrLoadModule('/src/data/seo.ts')) as SeoModule
  } finally {
    await server.close()
  }
}

/**
 * Écrit au build un fichier HTML par page, avec son titre et ses balises, plus
 * `404.html`, `sitemap.xml` et `robots.txt`. Les robots des réseaux sociaux
 * n'exécutent pas le JavaScript : ils ne lisent que ce HTML.
 */
export function seoPages(): Plugin {
  let root = ''

  return {
    name: 'racine-seo-pages',
    apply: 'build',
    enforce: 'post',
    configResolved(config) {
      root = config.root
    },
    async generateBundle(_options, bundle) {
      const index = bundle['index.html']
      if (index?.type !== 'asset') this.error('index.html absent du build')
      const template = String(index.source)
      const { pages, notFoundSeo, getHeadTags, siteUrl } = await loadSeo(root)

      const render = (title: string, tags: Head) => {
        const head = [
          `<title>${escapeHtml(title)}</title>`,
          ...tags.map(({ tag, attributes }) => {
            const list = Object.entries(attributes)
              .map(([name, value]) => `${name}="${escapeHtml(value)}"`)
              .join(' ')
            return `<${tag} ${list} data-seo />`
          }),
        ].join('\n    ')
        const html = template.replace(/<title>.*?<\/title>/s, () => head)
        if (html === template) this.error('Balise <title> absente d’index.html')
        return html
      }

      for (const page of pages) {
        const html = render(page.title, getHeadTags(page))
        if (page.path === '/') index.source = html
        else {
          this.emitFile({
            type: 'asset',
            fileName: `${page.path.slice(1)}.html`,
            source: html,
          })
        }
      }
      this.emitFile({
        type: 'asset',
        fileName: '404.html',
        source: render(notFoundSeo.title, getHeadTags(undefined)),
      })
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          ...pages.map(
            ({ path }) =>
              `  <url><loc>${escapeHtml(siteUrl + path)}</loc></url>`,
          ),
          '</urlset>',
          '',
        ].join('\n'),
      })
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
      })
    },
  }
}
