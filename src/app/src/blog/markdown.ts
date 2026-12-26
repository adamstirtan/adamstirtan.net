import MarkdownIt from 'markdown-it'

const md = new MarkdownIt({
  html: false,
  linkify: false,
  breaks: false,
  typographer: false,
})

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

md.renderer.rules.fence = (tokens, idx) => {
  const token = tokens[idx]!
  const info = token.info.trim()
  const lang = info.split(/\s+/)[0] || 'code'
  const titleMatch = info.match(/title="([^"]+)"/)
  const title = titleMatch?.[1] || lang
  const code = escapeHtml(token.content.replace(/\n$/, ''))
  return `<div class="code-terminal"><div class="code-terminal-bar"><span class="code-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="code-title">${escapeHtml(title)}</span><button class="code-copy" type="button" data-copy-code>Copy</button></div><pre><code class="language-${escapeHtml(lang)}">${code}</code></pre></div>\n`
}

const defaultLinkOpen =
  md.renderer.rules.link_open ??
  ((tokens, idx, options, _env, self) => self.renderToken(tokens, idx, options))

md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
  const token = tokens[idx]!
  const href = String(token.attrGet('href') ?? '')
  if (/^https?:\/\//i.test(href)) {
    token.attrSet('target', '_blank')
    token.attrSet('rel', 'noopener')
  }
  return defaultLinkOpen(tokens, idx, options, env, self)
}

export function renderMarkdown(body: string | string[]): string {
  const markdown = Array.isArray(body) ? body.join('\n\n') : body
  const embeds: string[] = []
  const withDemoTokens = markdown.replace(
    /^\[demo(?::\s*([^\]]+))?\]\((https:\/\/adamstirtan\.github\.io\/[^\s)]+)\)[ \t]*$/gim,
    (_match, label: string | undefined, url: string) => {
      const title = label?.trim() || 'Live demo'
      const token = `@@BLOG_EMBED_${embeds.length}@@`
      embeds.push(
        `<figure class="demo-embed"><iframe src="${escapeHtml(url)}" title="${escapeHtml(title)}" loading="lazy" sandbox="allow-scripts allow-same-origin allow-pointer-lock" allowfullscreen></iframe><figcaption><span>${escapeHtml(title)}</span><a href="${escapeHtml(url)}" target="_blank" rel="noopener">Open full demo</a></figcaption></figure>`,
      )
      return `\n\n${token}\n\n`
    },
  )
  const withTokens = withDemoTokens.replace(
    /^\[video(?::\s*([^\]]+))?\]\((\/blog\/[A-Za-z0-9._-]+\.mp4)\)[ \t]*$/gim,
    (_match, label: string | undefined, url: string) => {
      const caption = label?.trim() || 'Video'
      const poster = url.replace(/\.mp4$/i, '-poster.jpg')
      const token = `@@BLOG_EMBED_${embeds.length}@@`
      embeds.push(
        `<figure class="video-embed"><video src="${escapeHtml(url)}" poster="${escapeHtml(poster)}" aria-label="${escapeHtml(caption)}" autoplay muted loop playsinline controls preload="metadata"></video><figcaption>${escapeHtml(caption)}</figcaption></figure>`,
      )
      return `\n\n${token}\n\n`
    },
  )
  let html = md.render(withTokens)
  embeds.forEach((embed, i) => {
    html = html.replace(`<p>@@BLOG_EMBED_${i}@@</p>`, embed)
    html = html.replaceAll(`@@BLOG_EMBED_${i}@@`, embed)
  })
  return html
}
