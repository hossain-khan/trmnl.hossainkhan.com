# PRD: TRMNL Plugin Portfolio — trmnl.hossainkhan.com

> **Status:** As-built spec, refreshed 2026-12-14. Product truth lives in [`PRODUCT.md`](PRODUCT.md); the visual system lives in [`DESIGN.md`](DESIGN.md). This document covers scope, behavior, and data — it does not restate either.

## Overview

A static portfolio site showcasing every TRMNL e-ink display plugin published by Hossain Khan. It is a single public gallery: plugin screenshots, transcribed refresh/setup facts, one-line summaries, live adoption numbers, and links to install or read the source.

**Target URL:** `https://trmnl.hossainkhan.com`
**Hosting:** GitHub Pages (primary, auto-deploy from `main`) and Cloudflare Workers static assets (`wrangler.toml`)
**Data source:** `data/recipes.json` — **9 plugins**, synced weekly from the TRMNL API by `.github/workflows/sync-recipes.yml`

Success is measured adoption-first: visitors installing or forking a plugin, with credibility as the second impression. See `PRODUCT.md` for the full rationale.

---

## Goals

1. **Showcase** — Present every published plugin in a browsable, screenshot-led gallery
2. **Drive adoption** — Make install and source one click away from each card
3. **Report honestly** — Show the real per-plugin and aggregate install/fork numbers from the API, never rounded up or embellished
4. **Stay maintenance-free** — Static files, one data file, automated weekly sync; no build pipeline or server

---

## Audience

- **Primary:** TRMNL device owners looking for a plugin to put on their display
- **Secondary:** developers wanting open-source plugin examples
- **Tertiary:** general visitors sizing up the author's work

*(Audience detail and the reasoning live in `PRODUCT.md`.)*

---

## Data Model (from `data/recipes.json`)

The file is an object with a `data` array. `script.js` reads only these fields:

| Field | Path | Usage | Present in all 9? |
|-------|------|-------|-------------------|
| `name` | `data[].name` | Card title (`<h2>`) | Yes |
| `description` | `data[].author_bio.description` | Card body — HTML stripped, then truncated to 200 chars | Yes |
| `category` | `data[].author_bio.category` | **Unused.** Present in the synced file, but nothing reads it: shelves replaced category filtering. Do not build on it. | Yes |
| `github_url` | `data[].author_bio.github_url` | "GitHub" secondary action | Yes |
| `learn_more_url` | `data[].author_bio.learn_more_url` | "Docs" secondary action, rendered only when present | 7 of 9 |
| `icon_url` | `data[].icon_url` | 28px card icon, `object-fit: contain` | Yes |
| `screenshot_url` | `data[].screenshot_url` | 5:3 card screenshot (800x480 native), lazy-loaded from TRMNL S3 | Yes |
| `published_at` | `data[].published_at` | Sort key (newest first) and "Mon YYYY" label | Yes |
| `stats.installs` | `data[].stats.installs` | Card stat; hidden when 0 | Yes |
| `stats.forks` | `data[].stats.forks` | Card stat; always shown | Yes |
| `id` | `data[].id` | TRMNL recipe ID, used to build the install link | Yes |

**Install link** is built client-side as `https://trmnl.com/recipes/{id}`. The API also supplies a slugged `recipe_url` (e.g. `https://trmnl.com/recipes/calendar-xl-261373`), which `script.js` ignores. Both forms return TRMNL's client-rendered app shell, so the bare-ID form has not been confirmable by HTTP status alone — worth a click-through check when next touching `script.js`.

**Untouched fields:** `user_id`, `recipe_url`, `icon_content_type`, `author_bio.keyname`, `author_bio.email_address`.

### Curated presentation data (`data/recipe-notes.json`)

`recipes.json` is machine-written every week, so anything hand-written lives in a separate file that the sync never touches:

| Field | Usage |
|-------|-------|
| `shelves[]` | `id`, `label`, `note`, and an ordered `ids` list — the three hand-written shelves |
| `notes[id].summary` | One-sentence card summary, title echo stripped, ≤76 characters so it fits two lines |
| `notes[id].refresh` | Refresh cadence transcribed from the listing (`hourly`, `daily`, `live`, `15 min`) |
| `notes[id].setup` | Setup burden transcribed from the listing (`shared album`, `location`, `Place ID`, `station`, `theme`, `no setup`) |

No structured refresh/setup data exists in the TRMNL API — `custom_fields` duplicates `author_bio` — so these values are transcribed from each listing's prose, never invented. A recipe without an entry still renders (API copy, no caption) and lands in a "More recipes" shelf.

### Plugin Inventory (9 total — snapshot 2026-12-14)

Sorted newest-first, matching the on-page order.

| # | Name | Categories | ID | Installs | Forks | Published |
|---|------|-----------|----|----------|-------|-----------|
| 1 | Calendar XL | calendar, productivity | `261373` | 60 | 11 | 2026-03-21 |
| 2 | Islamic Prayer Times | life, personal | `246906` | 33 | 1 | 2026-02-19 |
| 3 | GO Transit Schedule | travel, life | `226758` | 10 | 0 | 2026-02-18 |
| 4 | Kung Fu Panda Quotes | entertainment, humor | `240176` | 31 | 0 | 2026-02-09 |
| 5 | Google Photos Canvas | images, personal | `230712` | 49 | 4 | 2026-01-26 |
| 6 | Google Photos | images, personal | `227153` | 143 | 6 | 2026-01-21 |
| 7 | Element of the Day | education, discovery | `226166` | 90 | 2 | 2026-01-17 |
| 8 | Max Payne Quotes | entertainment, games | `224761` | 11 | 1 | 2026-01-16 |
| 9 | Durham Waste Collection | life, environment | `178528` | 17 | 4 | 2025-12-18 |

**Aggregate:** 9 plugins · **444 installs** · **29 forks**

These figures are a dated snapshot; the page itself recomputes them from `data/recipes.json` at load time, so the live site is always current. Do not treat this table as canonical — read the JSON.

---

## Site Structure

### Single page, top to bottom

```
┌──────────────────────────────────────────────────────┐
│  [theme toggle — fixed top-right, 44px circle]       │
│  Hero                                                │
│  - Eyebrow: "trmnl.hossainkhan.com"                  │
│  - Title:   "Plugins for TRMNL"  (TRMNL in coral)    │
│  - Subtitle: open-source recipes for the e-ink         │
│              display platform (one line)              │
│  - Stats:   [9 plugins] [444 installs] [29 forks]     │
├──────────────────────────────────────────────────────┤
│  Shelf: AT A GLANCE  Times, routes and bins — ...     │
│  Plugin grid — auto-fill, 320px min column           │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐             │
│  │ 5:3 shot │ │ 5:3 shot │ │ 5:3 shot │             │
│  │ caption  │ │ caption  │ │ caption  │             │
│  │ icon name│ │ icon name│ │ icon name│             │
│  │ desc x2  │ │ desc x2  │ │ desc x2  │             │
│  │ stats date│ │stats date│ │stats date│            │
│  │ [Install] │ │ [Install] │ │ [Install] │            │
│  └──────────┘ └──────────┘ └──────────┘             │
├──────────────────────────────────────────────────────┤
│  Shelf: ON THE WALL  Photo plates for a display ...   │
│  Shelf: FOR FUN  Quotes and small discoveries ...     │
│  (9 plugins total, grouped across 3 shelves)          │
├──────────────────────────────────────────────────────┤
│  Footer — "Built for TRMNL" · hossainkhan.com · GitHub│
└──────────────────────────────────────────────────────┘
```

---

## Page Sections

### 1. Hero

- Eyebrow (`trmnl.hossainkhan.com`), display title, then one baseline row: subtitle on the left, three stats on the right
- Stats are computed at load and painted at their final values immediately; a 400ms opacity fade is the only motion, skipped under `prefers-reduced-motion`. They never count up from zero (critique finding F30: a transient wrong total on a page whose credibility is accurate API data)
- The hero is deliberately shallow (~190px): the first Install must be visible without scrolling (630px at 1440×900, 663px at 390×844)

### 2. Shelves

- Three hand-written shelves, defined in `data/recipe-notes.json`, in this order — three plugins each, so every shelf renders as one complete row at desktop width:
  1. **At a glance** — "Times, routes and prayer hours — the things you check without thinking."
  2. **On the wall** — "Photos and notices — the things you look at rather than check."
  3. **For fun** — "Quotes and small discoveries for days that need one."
- Each shelf opens with a 1px hairline and a baseline row: uppercase label plus its one-line note
- Cards sort by installs within a shelf, so each shelf leads with its strongest evidence
- A recipe not listed in any shelf lands in a trailing "More recipes" shelf, so a newly published plugin is never dropped
- There is no filter UI, no tag controls, and no sticky bar

### 3. Plugin Card

Per card, top to bottom:

- **Screenshot** — 5:3 plate from `screenshot_url` with `object-fit: contain`, so the 800x480 source is never cropped; lazy-loaded. The plate is itself an install link (`tabindex="-1"` + `aria-hidden="true"`, a mouse affordance only). On error the image is hidden and a designed fallback plate shows the plugin icon, name and `Preview unavailable`, and the failed URL is logged to the console
- **Plate caption** — refresh cadence · setup burden, transcribed from the listing into `data/recipe-notes.json`; omitted when a recipe has no curated facts
- **Icon + name** — 28px icon, name at weight 600
- **Description** — the curated summary (one sentence, title echo stripped), clamped to 2 lines at 15px. Without a curated entry it falls back to the first sentence of the API description, cut on a word boundary
- **Meta row** — install count (hidden at 0), fork count, publish month; pinned to the card bottom above a hairline
- **Actions** — a filled **Install** pill first, then "GitHub" when `github_url` exists and "Docs" when `learn_more_url` exists as quiet text actions. All open in a new tab with `rel="noopener noreferrer"`

Cards are visible by default. The entrance is an additive 500ms rise via `IntersectionObserver`, so a skipped observer can never leave a card invisible.

### 4. Footer

- "Built for TRMNL" link (coral), author site `hossainkhan.com`, GitHub profile
- There is no contact email or copyright line in the current footer

### 5. Loading and Error States

- **Loading:** six shimmering skeleton cards render immediately; shimmer is disabled under reduced motion
- **Data fetch failure:** the shelves clear and show an inline message linking to GitHub; the error is also logged to the console
- **Broken screenshot:** per-card fallback plate (see Plugin Card); the weekly sync also HEAD-checks every screenshot URL, raising a workflow warning for each one that fails, and failing the job only when every URL fails (systemic) so a single upstream 403 cannot leave the workflow permanently red
- **Missing curated notes:** `data/recipe-notes.json` is optional — the page still renders, using API copy and no captions. The weekly sync raises a GitHub warning naming each recipe that is in no shelf, has no curated entry, or leaves a stale id behind, so degradation is reported rather than assumed

---

## Technical Requirements

### Stack (as built)

| Concern | Implementation |
|---------|----------------|
| Markup | `index.html` — one page, semantic landmarks |
| Styling | `style.css` — CSS custom properties for tokens, light/dark themes |
| Data | `data/recipes.json` (synced) + `data/recipe-notes.json` (hand-curated), fetched at runtime |
| Interactivity | `script.js` — vanilla, IIFE-scoped, no dependencies |
| Offline | `sw.js` — registered for image caching only |
| Hosting | GitHub Pages via `.github/workflows/deploy.yml`; Cloudflare Workers via `wrangler.toml` |
| Images | Loaded directly from TRMNL's public S3 URLs |
| Fonts | Google Fonts: DM Serif Display + Instrument Sans |

### Constraints

- **No build tools** — no Node.js, bundler, or SSG in the runtime path
- **No frameworks** — vanilla HTML/CSS/JS only
- **Responsive** — 1 column below 640px, up to 3 above, by grid auto-fill
- **Accessible** — semantic landmarks, `sr-only` labels on glyph stats, 44px interactive targets, visible focus rings, reduced-motion support, and no interactive element that isn't a real link or button
- **Appearance** — light and dark themes; system preference by default, toggle persisted in `localStorage`
- **Curated, not generated** — shelves, summaries, and plate captions are hand-written; the API cannot supply them

### Data Refresh

`.github/workflows/sync-recipes.yml` runs weekly, fetches the TRMNL API, rewrites `data/recipes.json`, and commits the result (bot-authored `chore: sync recipes data from TRMNL API` commits). Install counts, fork counts, and screenshots therefore change without any human edit — do not hand-edit those fields.

---

## File Structure

```
trmnl.hossainkhan.com/
├── index.html                 # Single page
├── style.css                  # Tokens, themes, components
├── script.js                  # Fetch, render, filter, theme
├── sw.js                      # Service worker (image cache)
├── data/recipes.json          # Plugin data — weekly synced, do not hand-edit
├── data/recipe-notes.json     # Hand-curated shelves, summaries, refresh/setup facts
├── favicon.svg
├── og-image-gen.webp          # Open Graph / Twitter image (referenced in index.html)
├── og-image.png, og-image-gen.png  # Older/source variants, not referenced
├── robots.txt, sitemap.xml
├── wrangler.toml              # Cloudflare Workers static assets
├── .github/workflows/         # deploy.yml, sync-recipes.yml
├── PRD.md                     # This document
├── PRODUCT.md                 # Product truth (impeccable)
├── DESIGN.md                  # Visual system (impeccable)
├── README.md
└── AGENTS.md                  # Contributor/agent guidelines
```

---

## Out of Scope

- Individual plugin detail pages
- Search
- Analytics or tracking
- Contact form
- Blog, changelog, or guides content
- Featuring other authors' plugins
- User-adjustable sort controls (order is fixed: shelves are curated, cards sort by installs)
- Build pipeline / SSG

---

## Future Considerations

- Confirm the bare-ID install link resolves to the intended recipe (see Data Model note)
- Per-plugin "new" or updated badges driven by `published_at`
- Sitemap entry regeneration if more pages are ever added

---

## Success Criteria

- All 9 plugins render from `data/recipes.json`, grouped into the three curated shelves
- Every card shows a filled Install pill, and the first one sits above the fold at 1440×900 and 390×844
- Aggregate stats match the sum of the JSON on every load
- Each card links to the correct TRMNL recipe, GitHub repo, and docs page where present
- Every card carries a plate caption of transcribed refresh/setup facts, or none when uncurated
- A failed screenshot renders a designed fallback plate, never a blank rectangle
- Theme choice persists across reloads; both themes meet WCAG AA
- Reduced-motion users see no entrance or shimmer animation
- Usable at 320px width through desktop, with no horizontal overflow
- Deployed and reachable at `trmnl.hossainkhan.com`
