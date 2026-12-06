# DECISIONS.md

Decisions made without asking, per the brief ("everything else, decide and note"). Newest last.

| # | Date | Decision | Why |
|---|---|---|---|
| 1 | 2026-12-05 | No three.js/R3F skill and no webapp-testing skill are installed; proceed without them, install Playwright directly in Phase 4. | Brief: say so in one line and continue. |
| 2 | 2026-12-05 | Added token `--givre` #B9CCEB for night UI (focus ring, "on" states, secondary text). | `--bleu` on `--heure-bleue` is 1.55:1 and fails WCAG text and non-text contrast. |
| 3 | 2026-12-05 | Focus ring: 2 px `--bleu`, 3 px offset on day surfaces; 2 px `--givre` on night surfaces. | Same geometry as the brief; colour swapped only where `--bleu` fails. |
| 4 | 2026-12-05 | `--ambre` on day surfaces only as a chip with `--ardoise` text and border. | `--ambre` on `--neige` is 1.64:1, too low even as a non-text indicator. |
| 5 | 2026-12-05 | Homepage chapters 8–10 switch to day surfaces (night-to-morning arc). | Better contrast for proof and forms; gives the narrative an ending. |
| 6 | 2026-12-05 | Hero stage placeholder is an inline SVG line drawing, not a raster poster. | Keeps the H1 as the LCP element (inline SVG is not an LCP candidate). |
| 7 | 2026-12-05 | Mobile hero stage 44 svh (other chapters 55 svh). | Both hero buttons stay above the fold at 375 × 667. |
| 8 | 2026-12-05 | Phone shown as « 514 519-0826 » on French pages, "(514) 519-0826" on English pages. | OQLF format for French; North American format for English. |
| 9 | 2026-12-05 | English slugs are translated (e.g. `/en/services/upgrade/`). | English queries match English URLs; better relevance than French slugs under /en/. |
| 10 | 2026-12-05 | 301 `/index.php/services/` to `/services/` (not in the brief's list). | Found on the live homepage, linked from several buttons. |
| 11 | 2026-12-05 | French micro-typography (narrow no-break spaces) inserted by a build step, not typed by editors. | The client edits content files; this keeps them easy to edit and correct by default. |
| 12 | 2026-12-05 | 3D labels positioned by one projection loop, not one drei `<Html>` per label. | Lower cost per frame; helps hit 45 fps on mid-range phones. |
| 13 | 2026-12-05 | Mid-tier shadows from a texture pre-rendered by the high tier at build time. | Avoids AccumulativeShadows warm-up on phones. |
| 14 | 2026-12-05 | Signal path drawn as matte thread between maquette pieces. | Fits the model metaphor; avoids neon lines (hard rule). |
| 15 | 2026-12-05 | Added SEO measures beyond the brief (see DESIGN.md §8, marked +). | You asked for SEO optimised to the maximum. None conflict with the hard rules. |
| 16 | 2026-12-05 | Defaults taken when the Phase 0 questions went unanswered: no town pages (brief), canonical host `alarmesprointec.ca` without www (matches the live site), retention 24 months. Host and retention stay `confirmed: false`. | You approved DESIGN.md with "yes start"; these are reversible. |
| 17 | 2026-12-05 | Header nav label shortened to « Concevoir » / "Design"; page title stays « Concevoir mon système ». | Full label wrapped the desktop header at 1440 px. |
| 18 | 2026-12-05 | Cameras page lists both homes and businesses as audiences. | Brief doesn't state an audience for cameras; please confirm. |
| 19 | 2026-12-05 | Upgrade "for whom" mentions systems that still rely on a phone line. | Common reason to add a cellular communicator; please confirm it matches your clients. |
| 20 | 2026-12-05 | Configurator works as a plain keyboard-operable form now (the required no-WebGL version); the 3D placement comes in Phase 3. | Brief requires the form fallback anyway; Phase 1 asks for working forms. |
| 21 | 2026-12-05 | Forms post JSON to `/api/quote` (server-side Turnstile check, then Supabase REST insert with the anon key). Without env vars the form shows its error state with phone and email. | Keeps secrets server-side; RLS stays insert-only. |
| 22 | 2026-12-05 | Preview builds are `noindex` and robots.txt disallows all unless `VERCEL_ENV=production`. | Avoids previews competing with the real site in Google. |
| 23 | 2026-12-05 | Device illustrations on service pages are simple generic line drawings until Phase 2 renders. | No 3D yet in Phase 1; no trade dress. |
| 24 | 2026-12-05 | OG images (one per page and language) generated at build from each H1 and the plex drawing. | Phase 2 swaps the drawing for a render of the 3D scene. |
| 25 | 2026-12-05 | Added a privacy policy section listing providers (Supabase, Vercel, Cloudflare) and noting that data may be processed outside Quebec. | Law 25 transparency. A privacy impact assessment is still needed before launch; recommend Supabase region ca-central-1. |
| 26 | 2026-12-05 | Vercel project `alarmes-pro-intec` linked to `fbonta13/alarmes-pro-intec`. `main` = production (blocked by the facts gate until every fact is confirmed); previews deploy from any other branch, starting with `preview`. | Production on the real domain needs your go-ahead anyway (brief). |
| 27 | 2026-12-05 | Serverless function region `yul1` (Montreal). | Form submissions are processed in Canada (Law 25). |
| 28 | 2026-12-05 | 410s for old theme demo paths are served by an Astro route (`src/pages/index.php/[...rest].ts`), not Vercel rewrites. Any other leftover `/index.php/…` URL 301s to the homepage. | Astro's Vercel function routes by the original URL, so rewrites to `/api/gone` returned 404. |
