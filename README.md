# ای طبیب | eTabeeb — public website

The public landing site for **eTabeeb**, the online-consultation service of Kozhak Specialist Clinic, Chaman.
It is a static marketing site only: no login, no database, no secrets, no patient data.

- Portal for staff and doctors: **https://app.etabeeb.online** (separate codebase/branch).
- Languages: Pashto (default, `/`), Dari (`/fa`), Urdu (`/ur`), English (`/en`); privacy notice at `/privacy` in each language.
- All text and facts (fee, doctor, address, WhatsApp number) live in `apps/web/src/content/site.ts`.

## Run locally

```bash
npm ci
NEXT_PUBLIC_BASE_PATH=/etabeeb npm run dev   # or '' to serve at the root
```

## Build and deploy

`Dockerfile` builds a read-only standalone image. `BASE_PATH` is a build argument:

- `/etabeeb` (default) while Caddy serves the site at `etabeeb.online/etabeeb`;
- `''` once Caddy serves it at the domain root (see `deployment/Caddyfile.etabeeb`).

CI (`.github/workflows/site-ci.yml`) audits, type-checks, builds both variants, smoke-tests the container and pushes
`ghcr.io/chamani21/etabeeb/site:<sha8>` (base path `/etabeeb`) and `:<sha8>-root` (root).
`deployment/compose.production.v2.yml` runs the image on the VPS; see `docs/runbook.md`.

## SEO

`robots.txt`, `sitemap.xml` (with hreflang), canonical and hreflang links, Open Graph image (`public/og.jpg`) and
JSON-LD (`MedicalClinic`, `Physician`, `FAQPage`) are generated from the same content file.
