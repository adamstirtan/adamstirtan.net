// Blog posts, loaded from Markdown files in ./posts/.
//
// Each article is one .md file with frontmatter (title, slug, date,
// excerpt, image, status, sources) and a Markdown body. The files in this
// repo are the source of truth: publishing is adding a file and deploying.
// See README.md in this folder for the full flow.

export interface BlogSource {
  label: string
  // A source is listed with a link only when we have its exact URL.
  // Never guess or reconstruct a URL: a label with no link is honest.
  url?: string
}

export interface BlogPost {
  slug: string
  title: string
  date: string
  excerpt: string
  body: string
  image?: string
  sources?: BlogSource[]
}

const rawPosts = import.meta.glob('./posts/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

function parseValue(raw: string): string {
  const value = raw.trim()
  if (value.startsWith('"')) {
    try {
      return JSON.parse(value) as string
    } catch {
      return value.slice(1, -1)
    }
  }
  return value
}

export function parsePost(raw: string): BlogPost & { status: string } {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?/)
  if (!match) throw new Error('Blog post is missing frontmatter')
  const frontmatter = match[1] ?? ''
  const body = raw.slice(match[0].length).replace(/^\n+/, '').trimEnd()

  const fields: Record<string, string> = {}
  const sources: BlogSource[] = []
  let inSources = false
  for (const line of frontmatter.split('\n')) {
    const sourceItem = line.match(/^\s+-\s+label:\s*(.*)$/)
    const sourceUrl = line.match(/^\s+url:\s*(.*)$/)
    if (inSources && sourceItem) {
      sources.push({ label: parseValue(sourceItem[1] ?? '') })
      continue
    }
    if (inSources && sourceUrl && sources.length > 0) {
      const last = sources[sources.length - 1]
      if (last) last.url = parseValue(sourceUrl[1] ?? '')
      continue
    }
    const field = line.match(/^([a-z]+):\s*(.*)$/)
    if (field) {
      inSources = field[1] === 'sources'
      if (!inSources && field[1]) fields[field[1]] = parseValue(field[2] ?? '')
    }
  }

  for (const required of ['title', 'slug', 'date', 'excerpt']) {
    if (!fields[required]) throw new Error(`Blog post is missing frontmatter field: ${required}`)
  }

  return {
    slug: fields.slug ?? '',
    title: fields.title ?? '',
    date: fields.date ?? '',
    excerpt: fields.excerpt ?? '',
    body,
    image: fields.image || undefined,
    sources: sources.length > 0 ? sources : undefined,
    status: fields.status ?? 'Published',
  }
}

/** Published posts, newest first. */
export const posts: BlogPost[] = Object.values(rawPosts)
  .map(parsePost)
  .filter((post) => post.status === 'Published')
  .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug))

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((post) => post.slug === slug)
}

export function postPath(slug: string): string {
  return `/blog/${slug}`
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T12:00:00`).toLocaleDateString('en-CA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}
