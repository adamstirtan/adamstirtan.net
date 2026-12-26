# Blog: how publishing works

The blog is Markdown files in this repo. There is no database and no
external service: the files in `src/blog/posts/` are the source of truth,
loaded at build time by `src/blog/posts.ts`. Publishing is adding a file
and deploying. If the deploy succeeds, the article is live. That is the
whole publish.

(Until 2026-12-18 the blog read from an Airtable Posts table via
`/api/blog`, with a bundled fallback copy kept in sync by hand. That was
removed after a deploy succeeded but the article stayed invisible because
the Airtable row had not been created. Contact leads were moved from Airtable to Gmail SMTP email at the same time,
so nothing on the site depends on Airtable.)

## Publishing a new article

1. Create `src/blog/posts/<slug>.md`:

   ```markdown
   ---
   title: "The article headline"
   slug: "my-article"
   date: "2026-12-18"
   excerpt: "One or two sentences, shown on the list page and under the title."
   image: "/blog/my-article.jpg"
   status: "Published"
   sources:
     - label: "Source name (December 18, 2026)"
       url: "https://example.com/exact-source-url"
     - label: "A source with no exact URL is listed without a link"
   ---

   The article body in Markdown.
   ```

   - **slug** is the URL part after `/blog/` (lowercase, hyphens, no
     spaces). Must be unique; changing it later breaks the old URL.
   - **date** is the publish date, ISO format. The list sorts newest
     first by date.
   - **status** is `Published` to show it, `Draft` to hold it back.
   - **sources** are shown at the end of the article. Never guess or
     reconstruct a URL: a label with no `url` is listed without a link.
   - Quote frontmatter values with double quotes as shown; the loader
     parses them as JSON strings, so escape any double quotes inside.

2. Body Markdown: headings, lists, tables, blockquotes, inline code, and
   fenced code blocks are supported. Code fences may include a title,
   for example ` ```xml title="Directory.Build.props" `, and render as
   terminal panels with a Copy button. Raw HTML is escaped, not rendered.
   A line containing only `[demo: Title](https://adamstirtan.github.io/...)`
   embeds that GitHub Pages demo in an iframe with an open-full-demo
   link. In-article images use normal Markdown image syntax with
   descriptive alt text; commit image files under `public/blog/` and
   reference them as `/blog/<file>`. Use tables for sourced figures
   before making chart images.

3. Add the header image (below), commit, and push to main. The GitHub
   Actions build generates article HTML and the sitemap from published
   posts, then deploys them. No second system to update.

To unpublish, set `status: "Draft"` (or delete the file) and deploy. To
edit, edit the file and deploy.

## Header images

Every article gets a header image, shown at the top of the article page
and as the thumbnail on the `/blog` list; the article page labels it
"Illustrative image".

- Files live in `src/app/public/blog/` and are referenced by site path,
  e.g. `/blog/my-article.jpg`, which is the frontmatter `image` value.
- Size: wide landscape, 2736x912 (3:1); the views crop with
  `object-fit: cover`, so anything roughly 3:1 or 16:9 is fine.
- Style: a generic illustration for the topic. Never present a generated
  image as a photograph of a specific real place, building, or facility.
- If no suitable image is available, omit the `image` field. The views
  render the article without one. Say so in the report rather than
  shipping a mismatched or placeholder image.

For the automated Mon/Wed/Fri blog cron: generate one image per article
with the media tools (wide landscape banner illustration of the topic,
flat illustration style, muted indigo palette, no text), save it as
`public/blog/<slug>.jpg`, write the article file with `image` set to
`/blog/<slug>.jpg` and `status: "Published"`, commit, push, and verify
the deploy and the live article.

## How the pieces fit

- **`src/blog/posts/*.md`** are the articles.
- **`src/blog/posts.ts`** loads them with `import.meta.glob`, parses the
  frontmatter, filters to Published, sorts newest first, and exports
  `posts`, `getPost(slug)`, and `formatDate`.
- **`src/blog/markdown.ts`** renders the body Markdown.
- **`BlogListView` / `BlogPostView`** render synchronously from the
  bundled posts. No fetch, no loading state, no cache to wait out.
- **Archive URLs** are `/blog` for page one and `/blog/page/N` for later
  pages, each with its own HTML and canonical. Old `/blog?page=N` links
  still work by normalizing in the browser after hydration.
- There is no blog API. The old `GET /api/blog` endpoint and the Airtable
  client were removed from `src/api/` in the same migration.

## Ground rules

Every article must be grounded in real, verifiable sources. No invented
facts, dates, or quotes: if a detail can't be sourced, leave it out.
Never use em dashes in article copy. No pricing on the site; no home
address anywhere.

## Discovery links

Use `discovery.ts` to add published slugs to the blog's topic filters or to
group closely related articles. Articles without a strong match don't need
a group. Filters use `/blog?topic=<id>` after hydration, canonicalize to
`/blog`, and leave article URLs unchanged. Only the unfiltered archive pages
are listed in the sitemap.
Case studies link back to their companion articles via the `article` slug
in `../views/portfolioCaseStudies.ts`.
