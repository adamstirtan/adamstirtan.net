import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import App from './App.vue'
import { legacyRedirects, makeRouter, routes } from './router'
import { escapeHtml, htmlPath, pageHead, siteOrigin } from './seo'

const dist = 'dist'
const template = await readFile(join(dist, 'index.html'), 'utf8')
const paths = new Set<string>()
const urls: string[] = []

for (const route of routes) {
  if (!route.meta?.seo) continue
  if (!/^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*)?$/.test(route.path) || paths.has(route.path)) {
    throw new Error(`Invalid or duplicate prerender route: ${route.path}`)
  }
  if (legacyRedirects.some(({ path }) => path === route.path)) {
    throw new Error(`Prerender route conflicts with a redirect: ${route.path}`)
  }
  paths.add(route.path)
  await writePage(route.path, join(dist, htmlPath(route.path)))
  const loc = escapeHtml(new URL(route.path, siteOrigin).href)
  urls.push(`  <url><loc>${loc}</loc></url>`)
}

await writePage('/404.html', join(dist, '404.html'))
await writeFile(join(dist, 'sitemap.xml'), [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls,
  '</urlset>',
  '',
].join('\n'))
await writeFile(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${siteOrigin}/sitemap.xml\n`)

const configPath = join(dist, 'staticwebapp.config.json')
const config = JSON.parse(await readFile(configPath, 'utf8'))
config.routes = [
  ...legacyRedirects.flatMap(({ path, destination }) => [path, `${path}/`].map((path) => ({
    route: path, redirect: destination, statusCode: 301,
  }))),
  // Keep page files separate from public URLs so a missing route never
  // resolves to an intermediate directory in the rendered output.
  ...[...paths].filter((path) => path !== '/').flatMap((path) => [
    { route: path, rewrite: htmlPath(path) },
    { route: `${path}/`, redirect: path, statusCode: 301 },
  ]),
  ...(config.routes ?? []),
]
const configJson = `${JSON.stringify(config)}\n`
if (Buffer.byteLength(configJson) > 20_000) {
  throw new Error('Generated Azure Static Web Apps config exceeds its 20 KB limit')
}
await writeFile(configPath, configJson)
console.log(`Prerendered ${paths.size} canonical pages and a 404 page`)

async function writePage(path: string, file: string) {
  const router = makeRouter(true)
  const app = createSSRApp(App).use(router)
  await router.push(path)
  await router.isReady()
  const route = router.currentRoute.value
  const matched = route.matched.at(-1)
  if (matched?.path !== path && !(path === '/404.html' && matched?.name === 'not-found')) {
    throw new Error(`Prerender route did not resolve as expected: ${path}`)
  }
  const markup = await renderToString(app)
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, template
    .replace('<!--page-head-->', () => pageHead(route))
    .replace('<div id="app"></div>', () => `<div id="app" data-prerendered="${escapeHtml(path)}">${markup}</div>`))
}
