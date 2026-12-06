# Alarmes Pro Intec: website

Astro 5 + React 19 islands, deployed on Vercel. French at the root, English under `/en/`.
Design system and 3D plan: [DESIGN.md](DESIGN.md). Decisions log: [DECISIONS.md](DECISIONS.md).

## Edit the text

- **Company facts** (phone, RBQ, client counts, warranty, partner station…): `content/facts.json`.
  Each fact has `"confirmed": true|false`. Unconfirmed facts show a dashed « À confirmer » marker on preview builds, and **production builds fail** until every fact is confirmed.
- **French text**: `content/fr.ts`. **English text**: `content/en.ts`. Same structure in both.
  - `{phone}`, `{rbq}`, `{partner}`… insert a fact from `facts.json`.
  - `[texte du lien](@upgrade)` links to another page by its id (see `src/lib/routes.ts`).
  - Type normal spaces in French: the narrow no-break spaces before `: ; ! ?` and inside « » are added automatically.
- **Google reviews**: add them to `facts.json` → `reviews.value` exactly as Google shows them (`author`, `date`, `text`), then set `confirmed: true`. Never edit or shorten a review.

## Commands

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # facts gate → astro build → OG images → content lint
npx astro check    # TypeScript strict
```

`PRODUCTION_BUILD=1 npm run build` simulates the production gate locally.

## What runs where

| Piece | File |
|---|---|
| Routes (fr/en URLs, hreflang, breadcrumbs, sitemap) | `src/lib/routes.ts` |
| Page templates | `src/templates/` |
| Quote form / configurator (React islands) | `src/islands/` |
| Quote API (Turnstile + Supabase insert) | `src/pages/api/quote.ts` |
| 410 for old theme URLs | `src/pages/api/gone.ts` + `vercel.json` rewrites |
| Redirects from the old site | `vercel.json` |
| Supabase table + RLS (not applied) | `supabase/migrations/` |
| Email notification (n8n, not created) | `docs/notifications.md` |
| Content lint | `scripts/content-lint.mjs` |
| OG images | `scripts/og.mjs` |
