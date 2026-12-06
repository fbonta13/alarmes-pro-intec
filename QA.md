# QA report: Phase 4

Alarmes Pro Intec, bilingual site with 3D homepage. Report date: 2026-12-05. Preview: https://alarmes-pro-intec-git-preview-filip-2b30.vercel.app

## Verdict

The site meets every measurable acceptance criterion in the brief that can be measured from this workspace. The one criterion I could not verify is the frame-rate target on real hardware (this workspace has no GPU); see "Not verified" below.

## Lighthouse

Lighthouse 12, mobile = simulated 4G and a mid-range phone CPU (4× slowdown); desktop preset otherwise. Full HTML reports are in `qa/lighthouse/`.

| Page | Perf. | Access. | Best pr. | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| Mobile / | 100 | 100 | 100 | 69 | 0.8 s | 30 ms | 0 |
| Mobile /concevoir/ | 100 | 100 | 100 | 69 | 1.1 s | 10 ms | 0 |
| Mobile /en/services/upgrade/ | 100 | 100 | 100 | 69 | 0.8 s | 0 ms | 0 |
| Desktop / | 100 | 100 | 100 | 69 | 0.2 s | 0 ms | 0 |
| Mobile / (production build) | 100 | 100 | 100 | 100 | 0.9 s | 50 ms | 0 |
| Mobile /faq/ (production build) | 100 | 100 | 100 | 100 | 0.7 s | 0 ms | 0 |
| Mobile /en/services/cameras/ (production build) | 100 | 100 | 100 | 100 | 1.0 s | 0 ms | 0 |

SEO is 69 on preview builds by design: previews send `noindex` and a disallow-all robots.txt so they never compete with the real site. On a production build (same code, `VERCEL_ENV=production`) SEO is 100.

| Budget (brief) | Target | Result |
|---|---|---|
| LCP, mid-range phone, 4G | ≤ 2.0 s, text LCP | 0.7–1.1 s; LCP element is the H1 |
| CLS | ≤ 0.05 | 0 on every page tested |
| INP | ≤ 200 ms | TBT 0–50 ms in the lab (INP needs field data after launch) |
| Initial JS before the 3D | ≤ 120 KB gz | ≈ 2.6 KB gz on the homepage (React loads only when a form scrolls into view) |
| First 3D chapter download | ≤ 1.5 MB | ≈ 420 KB gz (three.js + R3F + scene code, no textures) |
| Lighthouse | Perf ≥ 90 with 3D; others 100 | 100 / 100 / 100 / 100 (production) |

How the 3D affects lab scores: Lighthouse and PageSpeed Insights run Chrome without a GPU, so WebGL falls back to a software renderer. The site detects software renderers and serves the still images rendered from the scene, which is also what real visitors without graphics acceleration get. Devices with a GPU get the full 3D. This is a tier rule, not a lab-only switch (DECISIONS.md #52).

## Accessibility (WCAG 2.2 AA)

- axe-core, all 36 pages (fr + en) at 375, 768 and 1440 px: **0 violations**.
- Keyboard: tab order checked on the homepage (desktop and phone) and /soumission/: 50 to 55 stops each, the skip link first, **every stop shows the focus ring** (2 px, 3 px offset).
- Every 3D control is a native element: `button[aria-pressed]` (power outage), radio groups (panel brand, night vision, configurator), `input[type=range]` with `aria-valuetext` (lens). Each one updates a text line with `aria-live`.
- The canvas and its labels are `aria-hidden`; every fact shown in 3D is also page text.
- Target size: standalone links have at least a 24 px target. The only remaining small target is the privacy-policy link inside the consent sentence, which the "inline" exception (2.5.8) covers.
- Contrast: all text pairs ≥ 4.5:1 (ardoise on neige 13.7:1, bleu on neige 6.0:1, white on bleu 6.7:1).

## Modes

| Mode | Result |
|---|---|
| Reduced motion | Fixed camera shots with a crossfade between them, no intro, no Lenis smoothing, no tween on the brand selector |
| WebGL off / low tier | Scene stills swapped per chapter; chapter 1 keeps the line drawing until the first scroll (protects LCP) |
| JavaScript off | Full content and navigation; brand selector still submits to the quote form; forms show phone + email instead |
| Software renderer | Posters (see above) |

Screenshots: `qa/report/`.

## Content lint (CI)

`scripts/content-lint.mjs` runs on every build and fails on: lorem/ipsum, theme demo strings, "New York", any "$" price pattern, banned phrases (« à la fine pointe », « tranquillité d’esprit », seamless, elevate, unlock, cutting-edge), "→" on links, « notre centre », "A · B · C" meta strings, English on French pages, missing/duplicate titles and descriptions, length limits, missing canonical/hreflang/JSON-LD, more or fewer than one H1, and any TODO marker in a production build. **Result: OK, 36 pages, 0 TODO markers.**

## Hard rules: self-critique and fixes made in this pass

| Rule | Status |
|---|---|
| Navy + neon, cream + serif + terracotta, pseudo-black | None. Night blue retired at your request; page and 3D share `--neige`. |
| Gradients, glassmorphism, identical rounded cards, icons in circles, emoji, burglars/padlocks/shields | None. Services are a typographic index, not cards. A gradient-drawn switch knob was removed in Phase 3. |
| Inter/Geist/Space Grotesk/Bricolage, caps eyebrows, single highlighted word, monospace, "A · B · C", "→" | None (now enforced by the lint). |
| Centred everything, big-number hero, 01/02/03 outside the process, pill badges | None. |
| Banned copy, invented proof, prices | None. Reviews are verbatim from Google (original language, not Google's translation), with name, age and capture date. |
| Fade-up on every section, counters, scroll-jacking, custom cursor, magnetic buttons, marquee, content-hiding preloader | None. |
| 3D: floating objects, heavy bloom/aberration/DoF, plastic HDRI look, free orbit | None. Bloom only on emissive windows and LEDs; authored lighting. |
| Lorem, theme strings, div-buttons, missing focus | None. |

Fixed in this pass:
1. Homepage background: `--heure-bleue` replaced by `--neige`; 3D sky matches the page; signal threads and coverage now in `--bleu`; labels restyled for a light ground; OG images and posters re-rendered.
2. Postal code: Host Grotesk's `calt` feature drew x/X between digits as ×. Disabled site-wide; postal codes now format on blur (h4x1a5 → H4X 1A5).
3. Footer: links no longer underlined (underline on hover/focus); Facebook/Instagram baseline fixed; columns widened so service names don't wrap; column heading renamed « À propos » to stop repeating « Entreprise ».
4. "Les garanties": heading column was squeezed into one grid column; fixed for every split section.
5. Contact list beside the forms: label and value now read as one item.
6. Spam-check container had an invalid `aria-label` (axe serious); now a labelled group.
7. Duplicate section IDs on information pages (two headings of the same length); fixed.
8. Phone overflow regression from the target-size rule; fixed.
9. Chapter 4 camera pulled back so the cut-away panel and phone read clearly.
10. All "to confirm" markers resolved (see below).

## Facts

All facts in `content/facts.json` are confirmed; the preview shows no TODO markers.

| Fact | Resolution |
|---|---|
| Google Business Profile | Found: Alarmes Pro-Intec Inc., Security system supplier, open 24 hours. Linked from the reviews section and in `sameAs`. |
| Google reviews | 6 of 20 shown verbatim (all 5 stars). French originals used where Google displayed a translation; one review Google truncates was left out. Captured 2026-12-05. |
| IQ4 model | Qolsys IQ Panel 4. |
| Monitoring partner / ULC | Kept generic (« centrale de surveillance partenaire »), no ULC claim (your decision). |
| Street address | Not published: the Google profile is a service-area business and the address is a residence. Site and structured data show Côte-Saint-Luc only (your decision). |
| Retention | 24 months (your decision); in the privacy policy and consent text. |
| Logo files | Approved (your decision). |
| Main domain | `alarmesprointec.ca` (the live site already redirects www to it). |
| Coordinates | No longer published (they would point to the residence). |
| Installation photos | Optional; the /entreprise/ photo section stays hidden until photos are added. |

## Not verified here

- **60 fps desktop / 45 fps mid-range phone.** Needs real hardware. On the preview, add `?debug=stage` to see the chosen tier and the measured frame rate in the corner; please try it on a mid-range Android phone.
- **INP** in the field: check in Vercel Speed Insights or Search Console after launch.

## Before launch (each needs your go-ahead)

1. Supabase project (recommended region `ca-central-1`, Montreal) and applying `supabase/migrations/…_quote_requests.sql`.
2. Cloudflare Turnstile site key and secret.
3. n8n workflow that emails each request to tech@ (`docs/notifications.md`).
4. Environment variables in Vercel (the production build fails without them, by design).
5. Turn on Web Analytics in the Vercel project (otherwise its script returns 404 and Best Practices drops to 96).
6. Law 25: privacy impact assessment for providers outside Quebec; legal review of the privacy policy and terms.
7. PP Neue Montreal licence (ask before buying); Host Grotesk stands in until then.
8. Domain and DNS switch to Vercel, then Search Console and Bing verification and sitemap submission.
