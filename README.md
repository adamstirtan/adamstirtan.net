# adamstirtan.net

Adam Stirtan's personal site for writing, talks, and things he builds.

Built with a Vue frontend and a C# Azure Functions API, hosted on Azure Static Web Apps.

## Stack

- **Frontend:** Vue 3 + Vue Router + Vite + TypeScript (`src/app/`, pnpm,
  Node >= 22.12). Home, portfolio, contact, and blog routes; no CRM or
  user auth. The contact form posts to the API below.
- **API:** C# .NET 10 isolated Azure Functions (`src/api/AdamStirtan.Api/`).
  Anonymous endpoints: `GET /api/health` and `POST /api/leads`.
- **Content:** [Markdown posts](src/app/src/blog/README.md) are bundled at build time.
- **Hosting:** Azure Static Web Apps. Deploy runs from
  `.github/workflows/cicd.yml` (build job, then deploy on push to `main`).

## Run it locally

Prerequisites: Node.js >= 22.12, pnpm 10.28.2, .NET 10 SDK. CI uses Node 24.

```sh
git clone git@github.com:adamstirtan/adamstirtan.net.git
cd adamstirtan.net

# Frontend: serves on http://127.0.0.1:5173, proxies /api to the Functions host
pnpm --dir src/app install
pnpm --dir src/app dev

# API: from a second terminal, with Azure Functions Core Tools installed
cp src/api/AdamStirtan.Api/local.settings.example.json src/api/AdamStirtan.Api/local.settings.json
# Fill in GMAIL_SMTP_APP_PASSWORD in local.settings.json.
cd src/api/AdamStirtan.Api && func start
```

The blog works without the API. The contact form needs the API to send messages.

The homepage demo phone also works without the API. Swipe or drag up, or use
the Unlock button. The phone's right-side button locks it from any app. The apps
reset when you reload the page; only the Breakout high score is saved in the browser.
Music plays three original synthwave tracks bundled with the site.

### Static pages and SEO

The frontend build prerenders each public page and published article into
`src/app/dist/`, where Vue hydrates it on load. Sitemap, robots rules, and
Azure routes are generated alongside the HTML; they aren't maintained by hand.
To add an indexable page, register a top-level static Vue route with
`meta: { seo: { title: 'Full page title', description: 'Unique description' } }`
(optionally `image`, an absolute URL or a root-relative asset path). No
separate sitemap or Azure entry is needed. Legacy redirects live in
`src/app/src/router/index.ts`. Azure handles trailing slashes through
`trailingSlash: "never"`; don't add both `/path` and `/path/` route rules.

Check production routing locally with
`npx @azure/static-web-apps-cli start src/app/dist --swa-config-location src/app/dist`
after the frontend build. Run `node src/app/scripts/verify-static.mjs` to
check generated HTML, sitemap coverage, and routing config without a server.
Vite's dev server does not emulate Azure redirects or hard 404s.

## Contact delivery

The API delivers notes through Gmail SMTP. Set `GMAIL_SMTP_APP_PASSWORD` to
a Google App Password, with optional `GMAIL_SMTP_USER` and `CONTACT_EMAIL_TO`
overrides. Use the ignored `local.settings.json` locally and the Static Web
App's Application Settings in Azure. Never commit credentials.

## Deploy

1. Use the Static Web App that already serves `adamstirtan.net`. Add its
   deployment token as the GitHub secret
   `AZURE_STATIC_WEB_APPS_API_TOKEN` in `adamstirtan/adamstirtan.net`.
2. Add the Gmail SMTP settings above to that SWA's Application Settings.
3. Push to `main`. The workflow builds the frontend and API and deploys
   to that same SWA. No DNS change is needed for `adamstirtan.net`.

## Notes

- Do not publish pricing or a home address.
- Confirm Jon's approval before publishing the Norgard Restoration case study or client screenshots.
- Edit the expandable Portfolio entries in `src/app/src/views/portfolioProjects.ts`.
  Screenshots and captioned videos can be served from `src/app/public/assets/`.
  Keep fictional work labeled as a concept and list only confirmed technologies for real projects.
- The earlier static single-page version (commit `93bbf8f`) was the design
  and copy reference for the Vue port.
