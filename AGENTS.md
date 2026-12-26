# Working on adamstirtan.net

This is Adam Stirtan's personal site for writing, talks, and things he builds. See [README.md](README.md) for local setup and deployment, and the [blog publishing guide](src/app/src/blog/README.md) before changing or publishing articles.

## Where to work

- **Frontend:** `src/app/` is a Vue 3, TypeScript, and Vite app. `src/app/src/router/index.ts` owns routes and redirects; `App.vue` provides the shared header/footer and `style.css` provides global styles. Home, portfolio, contact, and blog pages live in `src/app/src/views/`.
- **Portfolio:** Edit project content in `src/app/src/views/portfolioProjects.ts`; project media lives in `src/app/public/assets/`. Label fictional work as a concept, list only confirmed technologies for real projects, and confirm Jon's approval before publishing the Norgard Restoration case study or client screenshots.
- **Contact:** The homepage and `/contact` share the form in `src/app/src/components/ContactForm.vue`. It posts to `/api/leads`; `LeadService.cs` validates submissions and `GmailSmtpClient.cs` emails them to Adam via Gmail SMTP (`GMAIL_SMTP_APP_PASSWORD` app setting, a Google App Password; optional `GMAIL_SMTP_USER`/`CONTACT_EMAIL_TO`). Hero Breakout is play-only and stores its high score in the browser.
- **Blog:** Markdown files in `src/app/src/blog/posts/` are the source of truth (migrated off Airtable 2026-12-18). `posts.ts` loads them at build time; publishing is adding one `.md` file plus header image in `src/app/public/blog/` and deploying. The build prerenders published routes and generates the sitemap. See `src/app/src/blog/README.md`. `markdown.ts` handles rendering.
- **API:** `src/api/AdamStirtan.Api/` is a .NET 10 isolated Azure Functions app. `ApiFunction.cs` dispatches the anonymous health and lead endpoints. The blog needs no API since the Markdown migration, and nothing on the site depends on Airtable anymore (remaining mentions are portfolio/marketing copy).

## Run and verify

- CI uses Node 24 and pnpm 10.28.2. Install with `pnpm --dir src/app install --frozen-lockfile`; run `pnpm --dir src/app dev` to serve the site locally. Vite proxies `/api` to `127.0.0.1:7071`, where `func start` runs from the API directory.
- For frontend changes, run `pnpm --dir src/app build` (type-check plus production build). For API changes, run `dotnet build src/api/AdamStirtan.Api/AdamStirtan.Api.csproj`.
- `.github/workflows/cicd.yml` builds both projects and deploys to Azure Static Web Apps only on pushes to `main`. `src/app/public/staticwebapp.config.json` supplies the base routing settings and API runtime; the frontend build adds exact page rewrites and permanent redirects.

Keep the Gmail app password in the ignored `local.settings.json` or Azure application settings, never in source. Do not publish pricing or a home address. Blog claims, quotes, and source links must be verifiable.
