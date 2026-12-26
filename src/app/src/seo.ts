import type { RouteLocationNormalized } from 'vue-router'

export const siteOrigin = 'https://www.adamstirtan.net'

export function htmlPath(path: string): string {
  return path === '/' ? '/index.html' : `/_pages/${path.slice(1).replaceAll('/', '_')}.html`
}

interface PageSeo {
  title: string
  description: string
  image?: string
  article?: { headline: string; date: string }
}

declare module 'vue-router' {
  interface RouteMeta {
    seo?: PageSeo
    archivePage?: number
  }
}

const person = {
  '@type': 'Person',
  '@id': `${siteOrigin}/#adam-stirtan`,
  name: 'Adam Stirtan',
  url: `${siteOrigin}/`,
}

const entities: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"]/g, (char) => entities[char]!)
}

function jsonLd(value: object): string {
  return `<script data-seo type="application/ld+json">${JSON.stringify(value).replaceAll('<', '\\u003c')}</script>`
}

export function pageHead(route: RouteLocationNormalized): string {
  const seo = route.meta.seo
  if (!seo) {
    return '<title data-seo>Page not found | Adam Stirtan</title>\n<meta data-seo name="robots" content="noindex">'
  }

  // Use the router record's spelling, not casing, slashes or query strings from the request.
  const path = route.matched.at(-1)!.path
  const canonical = new URL(path, siteOrigin).href
  const image = new URL(seo.image ?? '/adam-photo.png', siteOrigin).href
  const metadata = [
    `<title data-seo>${escapeHtml(seo.title)}</title>`,
    `<link data-seo rel="canonical" href="${escapeHtml(canonical)}">`,
  ]
  const meta = (key: string, value: string) =>
    `<meta data-seo ${key.startsWith('twitter:') || !key.includes(':') ? 'name' : 'property'}="${key}" content="${escapeHtml(value)}">`
  metadata.push(
    meta('description', seo.description),
    meta('og:title', seo.title),
    meta('og:description', seo.description),
    meta('og:url', canonical),
    meta('og:type', seo.article ? 'article' : 'website'),
    meta('og:image', image),
    meta('twitter:card', 'summary_large_image'),
  )

  if (path === '/') {
    metadata.push(jsonLd({
      '@context': 'https://schema.org',
      ...person,
      jobTitle: 'Software engineer',
      address: { '@type': 'PostalAddress', addressLocality: 'Burlington', addressRegion: 'ON', addressCountry: 'CA' },
    }))
  }
  if (seo.article) {
    metadata.push(meta('article:published_time', seo.article.date), meta('article:author', person.url), jsonLd({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: seo.article.headline,
      description: seo.description,
      datePublished: seo.article.date,
      image: seo.image ? image : undefined,
      author: person,
      mainEntityOfPage: canonical,
    }))
  }
  return metadata.join('\n    ')
}
