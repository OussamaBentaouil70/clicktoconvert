// After `vite build` (client) and `vite build --ssr` (server), writes one static
// HTML file per route with its own <title>, description and Open Graph tags,
// plus 404.html, sitemap.xml and robots.txt. Cloudflare Pages serves
// /path/ from dist/path/index.html and unknown paths from dist/404.html.
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const DIST = 'dist'
const SITE_URL = 'https://clictoconvert.com'

const template = await readFile(path.join(DIST, 'index.html'), 'utf8')
const { render, routes, notFound } = await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href)

function page(url) {
  const { html, head } = render(url)
  return template.replace('<!--app-head-->', head).replace('<!--app-html-->', html)
}

for (const route of routes) {
  const file = route.path === '/' ? path.join(DIST, 'index.html') : path.join(DIST, route.path, 'index.html')
  await mkdir(path.dirname(file), { recursive: true })
  await writeFile(file, page(route.path))
}
await writeFile(path.join(DIST, '404.html'), page(notFound.path))

const today = new Date().toISOString().slice(0, 10)
const urls = routes
  .filter((r) => !r.noindex)
  .map((r) => `  <url>\n    <loc>${SITE_URL}${r.path}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`)
await writeFile(
  path.join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
)
await writeFile(path.join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)

await rm('dist-ssr', { recursive: true, force: true })
console.log(`prerendered ${routes.length} pages + 404.html, sitemap.xml (${urls.length} urls), robots.txt`)
