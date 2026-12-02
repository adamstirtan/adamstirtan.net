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
  return md.render(markdown)
}
