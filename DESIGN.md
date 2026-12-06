# DESIGN.md: Alarmes Pro Intec, « La maison qui veille »

Phase 0 plan. Nothing here is coded yet. Sections 1 to 6 are the design system; section 7 is the 3D shot list; section 8 is the SEO plan (extended beyond the brief, per your request); section 9 is the review against the hard rules and the frontend-design skill, with what I changed.

Skills: frontend-design loaded. No three.js / R3F skill and no webapp-testing skill are installed; I'll follow my own R3F conventions and install Playwright directly for Phase 4.

---

## 1. The idea in one paragraph

The whole site is one evening in the life of one Montreal plex. The homepage opens at the blue hour, the house goes to sleep chapter by chapter while the system shows what it is watching, and the last three chapters arrive at morning: the stage unpins, the background turns to `--neige`, and the page becomes the calm, factual "day" register used by every inner page. Night explains, day proves and converts. The single bold element is the maquette. Everything around it (type, layout, UI) stays quiet, precise and slightly architectural, like the label card next to a model in a museum vitrine.

---

## 2. Colour

> **Revision 2026-12-05 (client request):** the night background felt heavy. `--heure-bleue` is retired from the UI; the homepage uses `--neige` like every other page, and the 3D scene renders on `--neige` so the white study model sits directly on the page. Night is carried by the scene's cool light, the windows going dark and the blue LED. `--givre` is unused. Signal threads and camera coverage use `--bleu`.

### Tokens (from the brief, plus one derived tint)

| Token | Hex | Role |
|---|---|---|
| `--heure-bleue` | #0D3B8C | Night chapter backgrounds, 3D sky |
| `--bleu` | #055BB0 | Logo blue, interactive elements on day surfaces, "system on" state |
| `--neige` | #EEF3F7 | Day backgrounds, label cards, model surfaces |
| `--ardoise` | #1E2630 | Body text on light |
| `--ambre` | #FFB020 | Events needing attention; rare |
| `--givre` (new) | #B9CCEB | Night-only: focus ring, "on" state, secondary text and rules on `--heure-bleue` |
| brick | #A4513A | 3D material only |
| alarm red | #C8102E (3D/demo only) | Only inside a demo of a real alarm or fire event |

### Contrast audit (WCAG 2.2, computed)

| Foreground on background | Ratio | Verdict |
|---|---|---|
| `--ardoise` on `--neige` | 13.67 | AA/AAA text |
| `--bleu` on `--neige` | 6.01 | AA text, links, buttons |
| white on `--bleu` | 6.71 | AA button label |
| white on `--heure-bleue` | 10.39 | AA text |
| `--neige` on `--heure-bleue` | 9.30 | AA text (default night text) |
| `--givre` on `--heure-bleue` | 6.38 | AA text, passes 3:1 for focus ring |
| `--ambre` on `--heure-bleue` | 5.68 | AA, usable as indicator or large text at night |
| `--ardoise` on `--ambre` | 8.35 | AA (text on an amber chip) |
| **`--bleu` on `--heure-bleue`** | **1.55** | **Fails everything, even 3:1 non-text** |
| **`--ambre` on `--neige`** | **1.64** | **Fails, even as a non-text indicator** |

Consequences, applied throughout:
- The brief's focus style (2 px `--bleu`, 3 px offset) is kept on day surfaces. On night surfaces the ring becomes 2 px `--givre`. Same geometry, one token swap via `--focus` scoped to `.nuit`.
- No `--bleu` UI on night sections. Night primary button = `--neige` fill, `--heure-bleue` label (9.30). The blue LED and "system on" glow inside the 3D are emissive light, not UI, so they keep `--bleu`.
- `--ambre` on day pages appears only as a filled chip with `--ardoise` text and a 1 px `--ardoise` border, never as a bare dot or line.
- Logo: colour logo on `--neige`; `prointec-logo-white.svg` on `--heure-bleue` (the black INTEC would vanish).

No gradients anywhere in UI. The 3D sky is a flat `--heure-bleue` clear colour; depth comes from lighting, not a gradient backdrop.

---

## 3. Type

- **Family:** PP Neue Montreal (licence not purchased; I'll ask before buying). Stand-in: **Host Grotesk** (variable 300–800, OFL), self-hosted woff2, subset Latin + Latin-1 Supplement + the French typographic characters (« » ’ œ Œ É, narrow no-break space U+202F). Swap is one file change behind `--font-sans`.
- Fallback metric override (`size-adjust`, `ascent-override`) on a local Arial fallback so the swap causes no layout shift (CLS budget 0.05).
- `font-variant-numeric: tabular-nums` on spec tables, phone numbers, the RBQ number and client counts.
- No second family. No monospace anywhere.

### Scale (body 18 px; 1.25 for text sizes, larger jumps for display)

| Step | Size | Line height | Weight | Use |
|---|---|---|---|---|
| `--t-small` | 15 px | 1.45 | 400 | Captions, 3D labels, legal |
| `--t-body` | 18 px (17 below 400 px) | 1.55 | 400 | Body. Measure capped at 64ch |
| `--t-lead` | 22.5 px | 1.4 | 400 | One-line promises, chapter intros |
| `--t-h3` | 28 px | 1.2 | 500 | Sub-sections, spec table titles |
| `--t-h2` | clamp(32, 4vw, 48) px | 1.08 | 400 | Night chapter titles, day section titles |
| `--t-h1` | clamp(40, 5.5vw, 64) px | 1.02 | 400 | Day page H1 |
| `--t-display` | clamp(44, 7.5vw, 104) px | 0.98 | 300 | Homepage H1 only |

Display at weight 300 with -0.02em tracking echoes the light INTEC half of the wordmark without copying it. Sentence case everywhere; no caps labels; no letter-spaced eyebrows. Headlines carry no highlighted word.

### Quebec typography rules (enforced by a content lint, not by hand)
- Narrow no-break space (U+202F) before `:` `;` `!` `?` and inside « guillemets » in French strings, inserted at build time by a small remark/rehype step so editors type normally.
- « 24 h/24 », « 7 j/7 », « 2 500 » (space as thousands separator, French), "2,500" in English.
- Phone: French pages show « 514 519-0826 » (OQLF format), English pages "(514) 519-0826". Both link to `tel:+15145190826`.
- Vouvoiement. OQLF vocabulary: courriel, soumission, téléphone cellulaire, clavier, panneau de contrôle (with « centrale d'alarme » avoided to prevent confusion with the monitoring station).

---

## 4. Layout

12-column grid, max content width 1360 px, outer margin clamp(20 px, 5vw, 72 px), gutter 24 px (32 px ≥ 1024 px). Everything left-aligned. Spacing scale (px): 4 8 12 16 24 32 48 64 96 144. Radii: 3 px on buttons and inputs only; sections, tables and images are square; the only large radius is the phone screen inside the 3D scene.

### Header (all pages)
```
┌────────────────────────────────────────────────────────────────────────┐
│ [logo]    Services  Résidentiel  Commercial  Concevoir  FAQ   English  │
│                                       514 519-0826   [Obtenir une soumission] │
└────────────────────────────────────────────────────────────────────────┘
```
On night chapters the header sits on `--heure-bleue` with the white logo; it turns `--neige` when the page reaches morning. Phone number is always visible from 768 px up. No hamburger above 1024 px.

### Homepage night chapters, desktop (≥ 1024 px)
```
 cols 1───────5 │ 6──────────────────────────────12
┌───────────────┬────────────────────────────────────┐
│ H2 Ce qui     │                                    │
│ veille        │       STICKY 3D STAGE (~60 %)      │
│               │        the plex on its snow base   │
│ Lead (1 line) │                                    │
│               │   ┌───────────┐                    │
│ • Mouvement   │   │ Contact de│─────·  (1 px leader│
│ • Bris de     │   │ porte     │        to device)  │
│   verre       │   └───────────┘                    │
│ • Contacts …  │                                    │
│  (real text,  │                                    │
│   scrolls)    │                                    │
└───────────────┴────────────────────────────────────┘
   each chapter's pinned run ≤ 150 vh, no snap
```

### Homepage, mobile (375 px)
```
┌──────────────────────────┐
│ [logo]       English  ☰  │
├──────────────────────────┤
│                          │
│   STAGE  55 svh          │  hero only: 44 svh, so H1 and
│   (sticky top)           │  both buttons sit above the fold
│                          │  at 375 × 667
├──────────────────────────┤
│ H2 / text scrolls under  │
│ the stage                │
│                          │
├────────────┬─────────────┤
│  Appeler   │ Soumission  │  fixed bottom bar, 56 px,
└────────────┴─────────────┘  safe-area inset respected
```

### Morning chapters (8 to 10) and all "day" pages
`--neige` background, no stage. Text starts at column 1, measure 64ch. Spec tables span columns 1 to 8; a small device render or installation photo sits in columns 9 to 12.

### Service page template
```
┌──────────────────────────────────────────────────────────────┐
│ Accueil › Services › Mise à niveau            (breadcrumb)   │
│                                                              │
│ H1  Gardez votre panneau, ajoutez l'application    ┌───────┐ │
│ Lead: one-line promise                             │device │ │
│                                                    │render │ │
│ Garantie       2 ans, pièces et main-d'œuvre       └───────┘ │
│ Compatible     DSC, Honeywell, Paradox, Interlogix,          │
│                DMP, NAPCO                                    │
│ Pour           Résidentiel et commercial                     │
│ ──────────────────────────────────────────────────────────── │
│ Ce qui est inclus  (short prose + list)                      │
│ Fiche technique    (table, tabular figures)                  │
│ Pour qui           (two short paragraphs, résidentiel/commerce)│
│ Questions fréquentes (3–4 from the FAQ, <details>)           │
│ ┌──────────────────────────────────────────────┐             │
│ │ Demander une soumission  (form, service preset)│           │
│ └──────────────────────────────────────────────┘             │
│ Services liés (plain text links in a row-list)               │
└──────────────────────────────────────────────────────────────┘
```

### /services/ index (instead of a card grid)
A typographic index table, one row per service, rows separated by 1 px `--ardoise` at 15 % opacity:
```
 Mise à niveau d'un système existant   Ajoutez l'application à votre panneau   Résidentiel et commercial
```
The lead offer row is set at `--t-h3` and gets a device render; the six others are `--t-lead`. Hierarchy comes from size, not from boxes.

### Forms
Single column, labels above fields, 48 px inputs, 1 px `--ardoise` border at 40 %, 2 px `--bleu` on focus. Errors in text under the field, `aria-describedby`, never colour alone. Submit « Envoyer ma demande » → « Demande envoyée » with what happens next and the phone number.

---

## 5. Principles

1. **Every 3D moment states a true fact.** If a shot can't be captioned with a sentence from `facts.json`, it is cut.
2. **The model is a maquette, not a render.** Matte card, black metal, warm windows, real snow base. No glow except windows and LEDs.
3. **Night explains, day proves.** Claims (warranty, clients, licence, reviews) live in the calm day register with plain typography.
4. **One family, two weights doing most of the work.** Hierarchy from size and position.
5. **French first, written in French.** English is a translation of the French, never the reverse.
6. **Nothing invented.** Unconfirmed facts are visible TODOs and block production builds.

---

## 6. Components and states

- **Buttons:** real `<button>`/`<a>`. Primary day: `--bleu` / white. Primary night: `--neige` / `--heure-bleue`. Secondary: 1 px border in the text colour, transparent fill. 48 px min height, label says what happens. No arrows.
- **Toggles in chapters** (Panne de courant, Vision de nuit): `<button aria-pressed>`, the visible label changes state (« Courant rétabli » / « Panne de courant »), the 3D follows.
- **Lens slider:** native `<input type="range">` with three stops (30°, 105°, 180°) and `aria-valuetext="105 degrés"`.
- **Brand selector:** radio group, styled as a row of 7 text options; « Je ne sais pas » is equal weight.
- **3D labels:** DOM elements positioned from projected 3D coordinates in one rAF loop (not drei `<Html>` per label). `--neige` card, `--ardoise` 15 px text, 1 px leader line. Duplicated as the real list in the text column; the canvas and its labels are `aria-hidden`.
- **TODO marker (preview builds):** dashed 2 px `--ambre` outline + `--ardoise` text on a `--ambre` chip reading « À confirmer : nom de la centrale ». The production build fails while any exist.

---

## 7. 3D shot list

Scene units: metres at true scale (lot 7.6 m × 3 storeys ≈ 10 m), presented as a 1:100 maquette on a 30 cm-thick snow plinth. Camera FOV 28° (architectural, low distortion). All paths authored as GSAP timelines bound to ScrollTrigger; Lenis smoothing only.

### Model
- Procedural in R3F: façade extruded from a 2D outline with window openings; brick only as a thin face material; cornice from an extruded profile; balconies as boxes; railings and balusters as one InstancedMesh; spiral stair as an instanced tread + helix rail (TubeGeometry). Static parts merged into 3 draw calls (card, metal, brick).
- Materials: card `MeshStandardMaterial` roughness 0.92, 256 px tiling paper-fibre normal (KTX2); metal roughness 0.6 black; windows emissive warm 2700 K; snow base roughness 1 with baked AO.
- Lighting: one cool key from upper left (moonlight, 7 500 K, soft shadow), a low warm bounce from windows, a faint hemi fill tinted toward `--heure-bleue`. No HDRI.
- Shadows/AO: high tier runs `AccumulativeShadows` once (40 frames) then freezes; mid tier loads a pre-rendered contact shadow texture captured from the high tier at build time.

### Shots

| Ch. | Camera | What moves | Fact it shows (DOM text) | Reduced motion | Low tier |
|---|---|---|---|---|---|
| 1 Nightfall | ¾ front, eye level of a pedestrian across the street, slow 4° drift on scroll | First visit only: windows dim floor by floor (2.5 s), blue LED by the door turns on. Text is never blocked; buttons usable at t=0 | « Votre maison dort. Votre système, non. » + phone + 2 buttons | Final state shown, no animation | Poster `nuit-01.avif` |
| 2 Ce qui veille | Orbit 70° around the house, stop at front, side, back | Each device fades in at its real spot as its list item enters; label + leader line | Motion, glass-break, door contacts, smoke, CO, gas, water, temperature; « Option entièrement sans fil » | 4 fixed frames, crossfade per list group | 4 posters |
| 3 Le signal | Pull back to a wider table: plex, a small LTE mast maquette, a generic low building (partner central station), a phone on a stand | A bead travels along two matte white threads (cellular, internet) from house to mast to station to phone | Signal path; « centrale de surveillance partenaire » [TODO: name]. Toggle « Panne de courant »: windows off, panel screen shows a battery, internet thread goes slack, cellular bead keeps travelling | Static: both states as two frames, toggle swaps them | 2 posters |
| 4 Gardez votre panneau | Close-up on a generic wall panel in the hallway (cut-away wall) | Pick a brand → communicator module slides into the panel → phone on the table lights with a generic app screen showing « Système armé » | Compatible brands, no full replacement, monitoring certificate for insurance; CTA pre-fills brand | Module already in place | Poster |
| 5 Caméras | High ¾ rear over the yard | Slider redraws a soft translucent frustum from a generic bullet camera (30°/105°/180°); toggle tints scene grey (N&B) vs keeps colour | 4/5/8 MP, lens range, fixed or adjustable, wired or Wi-Fi (still needs power), automations with the alarm, free assessment | Three fixed frames | 3 posters |
| 6 Maison intelligente | Section cut of the 2nd floor, top-down 45° | Each device highlights (emissive ring, no glow halo) as its sentence enters | Panel, thermostat, lights, garage door, doorbell, flood sensor, one app | Static cut-away | Poster |
| 7 Pour les commerces | Same plex, ground floor morphs to a shop front (glazing, signage blank), office above | Readers appear at doors; fire panel with two threads (cellular + internet) | Kantech access control (cards, biometric, keypads, logs); ULC fire panel, dual-path, code-compliant. Commercial only | Crossfade house → shop | Poster |
| 8–10 Morning | Stage unpins and scrolls away; no 3D | None | Process, guarantees, form | n/a | n/a |

Coverage volumes: `MeshBasicMaterial` white, opacity 0.12, depthWrite off, soft edge via a radial alpha texture. No lines, grids, scan lines or particles.

Post-processing: high tier only, selective bloom (threshold on emissive layer) for windows and LEDs, intensity 0.4. Nothing else.

### Device tiers

| Tier | Detection | Render |
|---|---|---|
| High | WebGL2, ≥ 4 GB `deviceMemory` (or unknown on desktop), FPS probe ≥ 50 over 1 s | DPR ≤ 2, bloom, accumulative shadows |
| Mid | Phones, or probe 30–50 fps | DPR ≤ 1.5, no post, baked shadow texture |
| Low | No WebGL2, `saveData`, `deviceMemory` ≤ 2, probe < 30 | AVIF posters rendered from the scene; optional 6 s muted H.264 loop per chapter (`preload="none"`, starts on tap) |
| Reduced motion | `prefers-reduced-motion: reduce` | Any tier: fixed camera frames, crossfades, no autoplay |

### Loading and the LCP
- Hero first paint is HTML + CSS only. The stage area shows an **inline SVG line drawing** of the plex (generated once from the scene's orthographic edges, ~8 KB). Inline SVG is not an LCP candidate, so the H1 stays the LCP element.
- The 3D island is a dynamic import after `requestIdleCallback` following first paint; the canvas crossfades in over the drawing.
- Budget for chapter 1: three + R3F + drei subset ≈ 230 KB gzip, geometry generated on the client, one KTX2 normal map (~40 KB), baked AO (~150 KB), devices GLB with Meshopt (~120 KB). Target ~700 KB, ceiling 1.5 MB. Chapters 3, 4, 7 assets stream when the previous chapter is 50 % through.
- Dispose geometries, materials, textures and the renderer on route change (Astro view transitions are off on night pages to keep this simple).

---

## 8. SEO plan (maximised, within the brief's rules)

The brief's SEO list is the floor. Additions are marked **+**.

### Technical
- Static Astro output, one H1, self-canonical, trailing slash everywhere, `https://` + one host. **+** I'll confirm with you whether the canonical host is `alarmesprointec.ca` or `www.`; the other 301s to it.
- hreflang fr-CA / en-CA / x-default (→ French) on every page, reciprocal, and also in `sitemap.xml` (`xhtml:link` alternates).
- **+ Translated English slugs** (`/en/services/upgrade/`, `/en/services/alarm-systems/`, `/en/services/24-7-monitoring/`, `/en/services/cameras/`, `/en/services/smart-home/`, `/en/services/fire-panel/`, `/en/services/access-control/`, `/en/residential/`, `/en/commercial/`, `/en/design-your-system/`, `/en/company/`, `/en/faq/`, `/en/quote/`, `/en/contact/`, `/en/privacy/`, `/en/terms/`). English queries match English URLs.
- **+ Migration audit:** the live site is a The7 theme with no H1 and no meta description on the homepage. Before launch I'll pull every indexed URL (`site:` query plus a Search Console export if you can give me access) and map each to a 301 or 410. Already found: **+** `/index.php/services/` (linked from several homepage buttons) is not in the brief's list; I'll 301 it to `/services/`.
- **+** 301 `http→https`, `index.php` variants with and without trailing slash, and the old homepage `/index.php/` to `/`.
- Core Web Vitals budgets as in the brief; text LCP guaranteed by section 7.
- **+** `<link rel="preload">` for the one display font weight used above the fold only; everything else `font-display: swap`.
- **+** Images: AVIF + WebP via `astro:assets`, explicit width/height, descriptive bilingual alt text, filenames in the page's language (`installation-camera-cour-arriere.avif`).
- **+** Search Console and Bing Webmaster Tools verification via DNS TXT (I'll ask before touching DNS), sitemap submitted to both, IndexNow ping on each production deploy (Bing, Yandex; free).
- **+** `llms.txt` with the factual summary from `facts.json` (cheap, may help AI search surfaces).
- **+** 404 page in both languages with phone and the six main links; returns real 404.

### Structured data (JSON-LD, one `@graph` per page)
- `Organization` + `LocalBusiness` sharing one `@id`: name, legalName « Alarmes Pro-Intec Inc », logo, image (OG render), address, **+** `geo` (from the address), telephone, email, foundingDate 2009, openingHoursSpecification 24/7, areaServed « Grand Montréal » as `AdministrativeArea` with `containedInPlace` Quebec, **+** `hasCredential` (RBQ licence 5700-1703-01 as `EducationalOccupationalCredential`, `recognizedBy` Régie du bâtiment du Québec), **+** `sameAs` (Facebook and Instagram profiles found on the current site; Google Business Profile URL once confirmed), **+** `knowsAbout` (alarm systems, video surveillance, access control, fire panel connection, smart home), **+** `hasOfferCatalog` listing the seven services with no price fields.
- `Service` per service page (serviceType, provider @id, areaServed, audience Résidentiel/Commercial), `FAQPage` on /faq/ and on service pages' FAQ blocks, `BreadcrumbList` everywhere, **+** `WebSite` and `WebPage` with `inLanguage`.
- No `AggregateRating`, no `Review`, no prices. **+** Note for expectations: Google has shown FAQ rich results only for government and health sites since 2023, so FAQPage markup is for correctness and AI/answer engines, not for a SERP snippet.

### Content and keywords
Primary target per page (hypotheses from the service list; I'll validate volumes with Search Console data or Keyword Planner before Phase 1 copy is final):

| Page | French target | English target |
|---|---|---|
| / | système d'alarme Montréal | alarm system Montreal |
| /services/mise-a-niveau/ | mise à niveau système d'alarme, communicateur cellulaire Alarm.com | alarm system upgrade, Alarm.com cellular communicator |
| /services/systeme-alarme/ | installation système d'alarme | alarm system installation |
| /services/surveillance-24-7/ | télésurveillance alarme 24/7, certificat d'alarme assurance | 24/7 alarm monitoring |
| /services/cameras/ | installation caméras de surveillance | security camera installation |
| /services/maison-intelligente/ | maison intelligente Alarm.com | smart home security Alarm.com |
| /services/incendie/ | raccordement panneau incendie ULC | fire alarm panel monitoring connection |
| /services/controle-acces/ | contrôle d'accès commercial Kantech | Kantech access control |
| /residentiel/ /commercial/ | système d'alarme résidentiel / commercial | home / business alarm system |
| /faq/ | (long-tail questions) | (long-tail questions) |

- Title pattern: « Primary phrase | Alarmes Pro Intec » ≤ 60 characters; meta descriptions 140–155 characters, unique, with the phone number on service pages.
- **+** Each service page carries 400–700 words of real, specific content from the facts (no filler), 3–4 page-specific FAQ entries, and links to the related services and to /concevoir/.
- **+** Brand-compatibility searches are a real intent (« DSC Alarm.com », « Honeywell panneau application »). The upgrade page will have one short paragraph per compatible brand, with an anchor per brand that the homepage selector links to.
- **+** FAQ answers open with a direct one-sentence answer (good for featured snippets and AI answers), as the brief already requires.
- **+** Internal links: every page links to the upgrade offer (lead), /soumission/ and the phone number; breadcrumbs on all inner pages.
- OG images: 1200 × 630, rendered per page and per language from the scene (French text on French images).

### Local SEO (outside the codebase, listed so nothing is forgotten)
- **+** NAP consistency: the live site shows no address. The new footer shows the full address and phone on every page, identical to the Google Business Profile.
- **+** Google Business Profile: primary category "Security system supplier" (or "Security system installation service" if available), services matching the seven pages, link to `/` with UTM, review-request link sent after each installation. I won't touch the profile; this is a checklist for you.
- **+** Bing Places and Apple Business Connect listings with the same NAP; RBQ licence lookup link on /entreprise/.
- **Conflict to decide:** the brief forbids listing towns. City landing pages (Laval, Longueuil, Côte-Saint-Luc…) are a strong local ranking lever. I'm following the brief unless you say otherwise.

---

## 9. Review against the hard rules and the frontend-design skill: what I changed

I drafted a first pass, then checked it against the brief's hard rules and against what a generic "security company 3D site" prompt would produce. Changes:

1. **Night palette drifting to navy + cyan.** My first draft used `--bleu` for night UI and a cyan-ish highlight on coverage volumes. `--bleu` on `--heure-bleue` measured 1.55:1 and the cyan read as the cyber cliché. Changed to: `--givre` (a pale, slightly lavender blue, 6.38:1) for night focus and states, white translucent coverage, warm window light as the only "glow".
2. **Services as a card grid.** First draft: 7 equal cards with icons. That is the SaaS-card kit and the "icons in tinted circles" rule. Changed to the typographic index table with the lead offer set larger.
3. **Stats band in "Les garanties".** First draft had four big numbers in a row (2 ans / 2009 / 2 500+ / 500+). That is the big-number pattern, and counting animations are banned anyway. Changed to a short spec list (term / value pairs in a `<dl>`) at body size with tabular figures, warranty first.
4. **Hero poster as an image.** A full-bleed poster would likely become the LCP element and miss 2.0 s on 4G. Changed to an inline SVG line drawing so the headline remains the LCP.
5. **Signal path as glowing lines.** Replaced with matte white thread pinned between maquette pieces, which fits the model metaphor and avoids neon lines.
6. **Device labels as HUD callouts.** First draft had bracketed corner labels. Changed to museum-cartel cards with a 1 px leader line.
7. **Hero mobile stage at 55 svh** pushed the second button below the fold at 375 × 667. Hero alone uses 44 svh.
8. **The whole homepage at night.** Proof and conversion content on cobalt felt heavy and reduced contrast choices. Changed to the night-to-morning arc: chapters 8–10 are day surfaces, which also gives the page an ending.
9. **Headline check.** « Votre maison dort. Votre système, non. » is a contrast pair but not the banned "pas X, mais Y" construction, and it's your candidate, so I kept it. One alternative in case you want it: « La nuit, votre système reste éveillé. »

Checked and clean: no gradients, glass, emoji, people, padlocks, shields, monospace, caps eyebrows, pill badges, arrows on buttons, counters, marquees, custom cursor, preloader, free orbit; 01–06 numbering only on the process.

---

## 10. Still unconfirmed (will be `"confirmed": false` in `content/facts.json`)

- Monitoring partner's name and ULC listing
- Google Business Profile URL and review texts
- Exact IQ4 model name (Qolsys IQ Panel 4?)
- Logo SVG approval
- **+** Personal-information retention period for quote requests (Law 25 requires one; I'll propose 24 months)
- **+** Canonical host (with or without `www`)
- **+** Real installation photos
