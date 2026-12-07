# Working on adamstirtan.net

This is Adam Stirtan's personal site and IT consulting site for small businesses. See [README.md](README.md) for local setup and deployment, and the [blog publishing guide](src/app/src/blog/README.md) before changing or publishing articles.

## Where to work

- **Frontend:** `src/app/` is a Vue 3, TypeScript, and Vite app. `src/app/src/router/index.ts` owns routes and redirects; `App.vue` provides the shared header/footer and `style.css` provides global styles. Home, portfolio, contact, and blog pages live in `src/app/src/views/`.
- **Portfolio:** Edit project content in `src/app/src/views/portfolioProjects.ts`; project media lives in `src/app/public/assets/`. Label fictional work as a concept, list only confirmed technologies for real projects, and confirm Jon's approval before publishing the Norgard Restoration case study or client screenshots.
- **Contact:** The homepage and `/contact` share the wizard in `src/app/src/components/ContactForm.vue`. It posts to `/api/leads`; `LeadService.cs` validates submissions before writing to Airtable.
- **Blog:** Airtable's `Posts` table is the source of truth. `src/app/src/blog/api.ts` fetches `/api/blog` and `/api/blog/{slug}` and uses `posts.ts` as the bundled fallback; keep it in sync when publishing. `markdown.ts` handles rendering, and article images live in `src/app/public/blog/`. The migration script under `scripts/` is for historical setup, not routine publishing.
- **API:** `src/api/AdamStirtan.Api/` is a .NET 10 isolated Azure Functions app. `ApiFunction.cs` dispatches the anonymous health, lead, and blog endpoints; `LeadService.cs` and `BlogService.cs` use the shared `AirtableClient.cs`. The blog API caches published posts for 30 minutes and can serve stale results if a refresh fails.

## Run and verify

- CI uses Node 24 and pnpm 10.28.2. Install with `pnpm --dir src/app install --frozen-lockfile`; run `pnpm --dir src/app dev` to serve the site locally. Vite proxies `/api` to `127.0.0.1:7071`, where `func start` runs from the API directory.
- For frontend changes, run `pnpm --dir src/app build` (type-check plus production build). For API changes, run `dotnet build src/api/AdamStirtan.Api/AdamStirtan.Api.csproj`.
- `.github/workflows/cicd.yml` builds both projects and deploys to Azure Static Web Apps only on pushes to `main`. `src/app/public/staticwebapp.config.json` controls SPA navigation fallback and the deployed API runtime.

Keep Airtable credentials in the ignored `local.settings.json` or Azure application settings, never in source. Do not publish pricing or a home address. Blog claims, quotes, and source links must be verifiable.
