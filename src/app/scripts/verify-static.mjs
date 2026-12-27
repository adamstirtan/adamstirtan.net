import assert from 'node:assert/strict'
import { readFile, readdir } from 'node:fs/promises'

const dist = new URL('../dist/', import.meta.url)
const read = (path) => readFile(new URL(path, dist), 'utf8')
const site = 'https://www.adamstirtan.net'
const sitemap = await read('sitemap.xml')
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, loc]) => new URL(loc))
const config = JSON.parse(await read('staticwebapp.config.json'))
const titles = new Set()
const descriptions = new Set()
const articleLinks = new Set()
const articlePaths = new Set()
const paths = new Set(urls.map(({ pathname }) => pathname))

assert.equal(config.trailingSlash, 'never')
const azureRoutes = new Set()
for (const { route } of config.routes) {
  const normalized = route.replace(/\/+$/, '') || '/'
  assert(!azureRoutes.has(normalized), `Duplicate Azure route after trailing slash normalization: ${route}`)
  azureRoutes.add(normalized)
}

assert.equal(paths.size, urls.length, 'Sitemap has duplicate paths')
for (const path of ['/', '/portfolio', '/contact', '/blog']) assert(paths.has(path), path)

for (const { origin, pathname, search, hash, href } of urls) {
  assert.equal(origin, site)
  assert.equal(search + hash, '')
  const rewrite = config.routes.find(({ route }) => route === pathname)?.rewrite
  assert(pathname === '/' || rewrite, `No Azure rewrite for ${pathname}`)
  const html = await read(rewrite?.slice(1) ?? 'index.html')
  assert(html.includes(`<link data-seo rel="canonical" href="${href}">`), pathname)
  assert(html.includes(`<meta data-seo property="og:url" content="${href}">`), pathname)
  assert.match(html, /<main id="main">[\s\S]*<h1[ >]/)
  const title = html.match(/<title data-seo>([^<]+)<\/title>/)?.[1]
  const description = html.match(/<meta data-seo name="description" content="([^"]+)">/)?.[1]
  assert(title && !titles.has(title), `Missing or repeated title: ${pathname}`)
  assert(description && !descriptions.has(description), `Missing or repeated description: ${pathname}`)
  titles.add(title)
  descriptions.add(description)

  if (pathname === '/blog' || pathname.startsWith('/blog/page/')) {
    const next = pathname === '/blog' ? 2 : Number(pathname.split('/').at(-1)) + 1
    if (paths.has(`/blog/page/${next}`)) assert(html.includes(`href="/blog/page/${next}"`), pathname)
    for (const [, link] of html.matchAll(/href="(\/blog\/[a-z0-9-]+)"/g)) articleLinks.add(link)
  } else if (pathname.startsWith('/blog/')) {
    articlePaths.add(pathname)
    assert(html.includes('<meta data-seo property="og:type" content="article">'), pathname)
    assert.match(html, /<div class="blog-body"><(?:p|h[2-6]|ul|ol|table|div|blockquote|figure)[\s>]/)
    const data = JSON.parse(html.match(/<script data-seo type="application\/ld\+json">(.+?)<\/script>/)?.[1])
    assert.equal(data['@type'], 'BlogPosting')
    assert.equal(data.mainEntityOfPage, href)
    assert.equal(data.author.name, 'Adam Stirtan')
    assert.match(data.datePublished, /^\d{4}-\d{2}-\d{2}$/)
  }
}
assert.deepEqual(articleLinks, articlePaths, 'Archives must link to every sitemap article')

const posts = new URL('../src/blog/posts/', import.meta.url)
for (const filename of await readdir(posts)) {
  if (!filename.endsWith('.md')) continue
  const raw = await readFile(new URL(filename, posts), 'utf8')
  const frontmatter = raw.split(/^---$/m)[1]
  const slug = frontmatter.match(/^slug:\s*"?([a-z0-9-]+)"?\s*$/m)?.[1]
  assert(slug, filename)
  const published = !/^status:/m.test(frontmatter) || /^status:\s*"?Published"?\s*$/m.test(frontmatter)
  assert.equal(articlePaths.has(`/blog/${slug}`), published, filename)
}

for (const [route, redirect] of Object.entries({
  '/about': '/#about',
  '/services': '/portfolio',
  '/support': '/#contact',
})) {
  assert.deepEqual(config.routes.find((rule) => rule.route === route), { route, redirect, statusCode: 301 })
  assert(!paths.has(route), route)
}
assert.equal(config.navigationFallback, undefined)
assert.equal(config.responseOverrides['404'].rewrite, '/404.html')
assert.match(await read('404.html'), /name="robots" content="noindex"/)
assert.match(await read('robots.txt'), /^Sitemap: https:\/\/www\.adamstirtan\.net\/sitemap\.xml$/m)
console.log(`Verified ${urls.length} static pages, including ${articlePaths.size} published articles`)
