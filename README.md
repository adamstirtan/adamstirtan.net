# adamstirtan.net

Adam Stirtan's personal site and IT consulting home: custom software,
automation, and integrations for small businesses.

Built the same way as the Norgard Restoration app: a Vue frontend with a
C# Azure Functions API backed by Airtable, hosted on Azure Static Web Apps.

## Stack

- **Frontend:** Vue 3 + Vue Router + Vite + TypeScript (`src/app/`, pnpm,
  Node >= 22.12). Home, portfolio, contact, and blog routes; no CRM or
  user auth. The contact form posts to the API below.
- **API:** C# .NET 10 isolated Azure Functions (`src/api/AdamStirtan.Api/`).
  Anonymous endpoints: `GET /api/health`, `POST /api/leads`, `GET /api/blog`,
  and `GET /api/blog/{slug}`.
- **Data:** Airtable — `Leads` for validated contact submissions and `Posts`
  for [blog publishing](src/app/src/blog/README.md).
- **Hosting:** Azure Static Web Apps. Deploy runs from
  `.github/workflows/cicd.yml` (build job, then deploy on push to `main`).

## Run it locally

Prerequisites: Node.js >= 22.12, pnpm 10.28.2, .NET 10 SDK. CI uses Node 24.

```sh
git clone git@github.com:adamstirtan/adamstirtan.net.git
cd adamstirtan.net

# Frontend — serves on http://127.0.0.1:5173, proxies /api to the Functions host
pnpm --dir src/app install
pnpm --dir src/app dev

# API — from a second terminal, with Azure Functions Core Tools installed
cp src/api/AdamStirtan.Api/local.settings.example.json src/api/AdamStirtan.Api/local.settings.json
# fill in AIRTABLE_API_KEY in local.settings.json (see Airtable below)
cd src/api/AdamStirtan.Api && func start
```

Without the API running, the blog uses bundled fallback posts and the
contact form shows an error with a phone/email fallback.

## Airtable — what the API needs

Adam created the base for website leads:

- **Base ID:** `appE2GISppe10HTic`
- **Table:** `Leads`

Expected `Leads` table schema (the table is built separately):

| Field | Type | Notes |
|---|---|---|
| Name | Single line text | required |
| Business | Single line text | optional |
| Email | Email | required |
| Phone | Phone number | optional |
| Message | Long text | required |
| Status | Single select: New / Contacted / Won / Lost | default New — set in Airtable, the API does not send it |
| Created | Created time | filled by Airtable, the API does not send it |

The API also needs a **Personal Access Token** with `data.records:write`
for leads and `data.records:read` for blog posts on this base. Create it
in Airtable (account → Developer hub →
Personal access tokens), scoped to base `appE2GISppe10HTic`.

Where the values go — never in the repo:

- **Locally:** `src/api/AdamStirtan.Api/local.settings.json` (copy the
  `.example.json` file). `local.settings.json` is gitignored.
  - `AIRTABLE_API_KEY` — the token (fill in)
  - `AIRTABLE_BASE_ID` — `appE2GISppe10HTic` (already in the example file)
  - `AIRTABLE_LEADS_TABLE` — `Leads`
  - `AIRTABLE_POSTS_TABLE` — `Posts` (the default)
- **In Azure:** the Static Web App's Application Settings, same names.

## Deploy

1. Use the Static Web App that already serves `adamstirtan.net`. Add its
   deployment token as the GitHub secret
   `AZURE_STATIC_WEB_APPS_API_TOKEN` in `adamstirtan/adamstirtan.net`.
2. Add the `AIRTABLE_*` settings above to that SWA's Application
   Settings.
3. Push to `main` — the workflow builds the frontend and API and deploys
   to that same SWA. No DNS change is needed for `adamstirtan.net`.

## Notes

- No dollar figures anywhere on the site. Pricing is shown in the proposal
  after scope is agreed — never published.
- The homepage carousel and the Norgard Restoration case study share the same screenshots.
  Confirm Jon's approval before publishing the case study or client screenshots.
- Edit the expandable Portfolio entries in `src/app/src/views/portfolioProjects.ts`.
  Screenshots and captioned videos can be served from `src/app/public/assets/`.
  Keep fictional work labeled as a concept and list only confirmed technologies for real projects.
- The earlier static single-page version (commit `93bbf8f`) was the design
  and copy reference for the Vue port.
