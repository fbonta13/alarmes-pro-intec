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
| 29 | 2026-12-05 | Kept `--heure-bleue` for the homepage night chapters despite your first reaction. | It is the brief's own token for night sections and the 3D sky; you said to keep it if it was part of the plan. With the lit model on it, it reads differently; it's one token to change if you still dislike it. |
| 30 | 2026-12-05 | Mobile stage is 55 svh and reserved from first paint (with the line drawing), replacing decision 7 (44 svh hero). | Changing the stage height after load would shift the layout (CLS). Calls to action stay reachable in the fixed bottom bar. |
| 31 | 2026-12-05 | Brick only on the front façade; sides, back, slabs and cornice are white card. | Reads as an architect's white study model of a brick plex, as the brief describes. |
| 32 | 2026-12-05 | Interiors revealed with section cuts (clipping planes), not transparency: side cut in chapters 2, 4, 7; upper floors lifted off in chapter 6. | Section models are how architects show interiors; no glass, glow or X-ray effects. |
| 33 | 2026-12-05 | Chapter 6 uses the ground floor (doorbell, flood sensor and garage belong there), with a small garage at the back of the lot. | The brief's device list for chapter 6 includes a garage door and a doorbell. |
| 34 | 2026-12-05 | Chapter 4 shows a generic metal panel cabinet (an older panel) with the communicator sliding in; the touchscreen panel appears in chapter 6. | Matches the upgrade story: the existing panel stays. |
| 35 | 2026-12-05 | Devices shown at 2.2× true size. | At maquette scale a real motion sensor would be a few pixels. |
| 36 | 2026-12-05 | No tone mapping on the canvas (`flat`). | The canvas background must match the CSS `--heure-bleue` exactly so the stage has no visible edge. |
| 37 | 2026-12-05 | Procedural paper-fibre and brick-coursing normal maps generated in code; no texture downloads. | Keeps chapter 1 at ~420 KB gzipped total (budget 1.5 MB). |
| 38 | 2026-12-05 | Shadows: contact shadow rendered once (`frames={1}`) on all tiers; moon shadow map on high tier only. | "Bake static shadows once" without shipping an AO texture. |
| 39 | 2026-12-05 | Rendering on demand (`frameloop="demand"`): frames only on scroll, during the intro, and while the signal bead travels. | Battery and mid-range phones. |
| 40 | 2026-12-05 | FPS probe (1.2 s) demotes high→mid below 48 fps and →low (posters) below 28 fps. `?tier=high|mid|low` forces a tier for QA. | Brief's tier rules. |
| 41 | 2026-12-05 | Low-tier posters, service-page device images and OG images are stills of the real scene (`scripts/render-scene.mjs`, run locally, outputs committed). The optional MP4 loop is not produced. | One source for every image; the loop is optional in the brief and posters cover the low tier. |
| 42 | 2026-12-05 | Low tier keeps the chapter 1 line drawing until the first scroll. | A late-loading poster could otherwise become the LCP element instead of the H1. |
| 43 | 2026-12-05 | Nightfall end state: 2nd floor dark, 3rd floor reading light, ground floor faint; blue LED on a generic entry keypad left of the front door. Plays once (localStorage), never with reduced motion or after scrolling. | "The house goes to sleep; the system stays awake." |
| 44 | 2026-12-05 | Chapter 3 props (LTE mast, partner station, phone) stand on their own small plinths, like table props in a model; the phone is shown large. | A true-scale phone would be invisible next to the house. |
| 45 | 2026-12-05 | WebGPU not used. | Brief allows it only behind feature detection; WebGL2 meets the budgets. |
| 46 | 2026-12-05 | FPS probe rewritten: waits for shader compilation (`compileAsync`) and a 0.7 s warm-up, uses the median of 60 frames, steps down one tier at a time (high→mid below 48 fps; mid→posters below 24 fps, re-measured at mid). WebGL errors or context loss fall back to posters. `window.__stage` and `?debug=stage` show the chosen tier and why. | The first probe counted the one-time shader-compile stall and sent capable devices straight to the still images (reported by you). |
| 47 | 2026-12-05 | Chapter 3 « Panne de courant » is a `<button aria-pressed>` with a constant label; an `aria-live` line states the result. In 3D: all windows and the porch light go dark, a « Pile de secours » label appears on the house, the internet thread disappears, the cellular bead keeps travelling. | Toggle buttons keep one name and change state (WAI-ARIA); the text works without 3D. |
| 48 | 2026-12-05 | Chapter 4: picking a brand slots the communicator into the old panel (1.2 s; instant with reduced motion), then the phone shows « Panneau DSC relié »; the button text becomes « Demander une soumission pour un panneau DSC ». The form still works without JS (GET to /soumission/ with the brand pre-filled). | Button says exactly what happens; progressive enhancement. |
| 49 | 2026-12-05 | Chapter 5 lens control is a native range input with three stops (30°, 105°, 180°) and `aria-valuetext`; coverage length shortens as the angle widens (11 m, 7.5 m, 5 m). Night vision is a two-option radio group; black-and-white greys the whole stage while chapter 5 is on screen, like the camera's own image. | Native controls are keyboard-operable by default; narrow lenses do see farther. |
| 50 | 2026-12-05 | /concevoir shows the plex with upper floors lifted off; a condo is shown on the 2nd floor, a business with the shop front. Devices grow in place with name labels; a label that would overlap another is hidden (the full list is always in the text). The 3D only renders when the configuration changes, so there is no FPS probe on this page; low-tier devices keep the scene render image. | Plain form with illustrations works without WebGL, as required. |
| 51 | 2026-12-05 | Configurator devices shown 1.7× larger than on the homepage (3.7× true size). | Overview framing; otherwise devices are specks. |
