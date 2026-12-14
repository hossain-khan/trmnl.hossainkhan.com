# PRD: TRMNL Plugin Portfolio — trmnl.hossainkhan.com

> **Status:** As-built spec, refreshed 2026-12-14. Product truth lives in [`PRODUCT.md`](PRODUCT.md); the visual system lives in [`DESIGN.md`](DESIGN.md). This document covers scope, behavior, and data — it does not restate either.

## Overview

A static portfolio site showcasing every TRMNL e-ink display plugin published by Hossain Khan. It is a single public gallery: plugin screenshots, plain-text descriptions, category tags, live adoption numbers, and links to install or read the source.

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
| `category` | `data[].author_bio.category` | Comma-separated tags, e.g. `"life,personal"`; each becomes a clickable tag | Yes |
| `github_url` | `data[].author_bio.github_url` | "GitHub" secondary action | Yes |
| `learn_more_url` | `data[].author_bio.learn_more_url` | "Docs" secondary action, rendered only when present | 7 of 9 |
| `icon_url` | `data[].icon_url` | 28px card icon, `object-fit: contain` | Yes |
| `screenshot_url` | `data[].screenshot_url` | 16:9 card screenshot, lazy-loaded from TRMNL S3 | Yes |
| `published_at` | `data[].published_at` | Sort key (newest first) and "Mon YYYY" label | Yes |
| `stats.installs` | `data[].stats.installs` | Card stat; hidden when 0 | Yes |
| `stats.forks` | `data[].stats.forks` | Card stat; always shown | Yes |
| `id` | `data[].id` | TRMNL recipe ID, used to build the install link | Yes |

**Install link** is built client-side as `https://trmnl.com/recipes/{id}`. The API also supplies a slugged `recipe_url` (e.g. `https://trmnl.com/recipes/calendar-xl-261373`), which `script.js` ignores. Both forms return TRMNL's client-rendered app shell, so the bare-ID form has not been confirmable by HTTP status alone — worth a click-through check when next touching `script.js`.

**Untouched fields:** `user_id`, `recipe_url`, `icon_content_type`, `author_bio.keyname`, `author_bio.email_address`.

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
│  - Subtitle: open-source recipes, built to be        │
│              installed, forked, and remixed          │
│  - Stats:   [9 plugins] [444 installs] [29 forks]    │
├──────────────────────────────────────────────────────┤
│  Filter bar — sticky, blurred, 1px bottom rule       │
│  [All] [Calendar] [Discovery] [Education] ...        │
├──────────────────────────────────────────────────────┤
│  Plugin grid — auto-fill, 320px min column           │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐             │
│  │ 16:9 shot│ │ 16:9 shot│ │ 16:9 shot│             │
│  │ icon name│ │ icon name│ │ icon name│             │
│  │ desc x3  │ │ desc x3  │ │ desc x3  │             │
│  │ [tags]   │ │ [tags]   │ │ [tags]   │             │
│  │ stats date│ │stats date│ │stats date│            │
│  │ Install  │ │ Install  │ │ Install  │             │
│  └──────────┘ └──────────┘ └──────────┘             │
│  ... (all 9, newest first)                           │
├──────────────────────────────────────────────────────┤
│  Footer — "Built for TRMNL" · hossainkhan.com · GitHub│
└──────────────────────────────────────────────────────┘
```

---

## Page Sections

### 1. Hero

- Eyebrow (`trmnl.hossainkhan.com`), display title, subtitle, then three inline stats
- Stats are computed at load: plugin count, total installs, total forks
- Counters animate up over 700ms after the hero entrance, and render instantly when `prefers-reduced-motion` is set
- Elements enter in a 600ms stagger (eyebrow → title → subtitle → stats)

### 2. Filter Bar

- Sticky at `top: 0` with an 85%-opaque page-ground background and 8px backdrop blur
- One button per unique category, extracted from the data and sorted alphabetically. Currently: `all`, `calendar`, `discovery`, `education`, `entertainment`, `environment`, `games`, `humor`, `images`, `life`, `personal`, `productivity`, `travel`
- Active state is `aria-pressed="true"`, filled with ink (not colour alone)
- Clicking a card tag also filters, and matching tags highlight
- Below 640px the row becomes a single horizontally scrolling line with the scrollbar hidden
- Result counts are announced through an `aria-live="polite"` region (`filterStatus`)

### 3. Plugin Card

Per card, top to bottom:

- **Screenshot** — 16:9 plate from `screenshot_url`, lazy-loaded, hidden gracefully on error
- **Icon + name** — 28px icon, name at weight 600
- **Description** — HTML stripped, truncated to 200 characters, clamped to 3 lines
- **Tags** — one pill per category, clickable to filter
- **Meta row** — install count (hidden at 0), fork count, publish month; pinned to the card bottom above a hairline
- **Actions** — "Install" always; "GitHub" when `github_url` exists; "Docs" when `learn_more_url` exists. All open in a new tab with `rel="noopener noreferrer"`

Cards enter with a 500ms rise, staggered 60ms apart, triggered by an `IntersectionObserver` (with an immediate-show fallback).

### 4. Footer

- "Built for TRMNL" link (coral), author site `hossainkhan.com`, GitHub profile
- There is no contact email or copyright line in the current footer

### 5. Loading, Empty, and Error States

- **Loading:** six shimmering skeleton cards render immediately; shimmer is disabled under reduced motion
- **Empty filter result:** "No plugins in this category…" with a reset-to-all button
- **Data fetch failure:** the grid clears and shows an inline message linking to GitHub; the error is also logged to the console

---

## Technical Requirements

### Stack (as built)

| Concern | Implementation |
|---------|----------------|
| Markup | `index.html` — one page, semantic landmarks |
| Styling | `style.css` — CSS custom properties for tokens, light/dark themes |
| Data | `data/recipes.json` fetched at runtime (`DATA_URL`) |
| Interactivity | `script.js` — vanilla, IIFE-scoped, no dependencies |
| Offline | `sw.js` — registered for image caching |
| Hosting | GitHub Pages via `.github/workflows/deploy.yml`; Cloudflare Workers via `wrangler.toml` |
| Images | Loaded directly from TRMNL's public S3 URLs |
| Fonts | Google Fonts: DM Serif Display + Instrument Sans |

### Constraints

- **No build tools** — no Node.js, bundler, or SSG in the runtime path
- **No frameworks** — vanilla HTML/CSS/JS only
- **Responsive** — 1 column below 640px, up to 3 above, by grid auto-fill
- **Accessible** — semantic landmarks, `aria-pressed` state, `aria-live` filter announcements, `sr-only` stat labels, 44px interactive targets, visible focus rings, reduced-motion support
- **Appearance** — light and dark themes; system preference by default, toggle persisted in `localStorage`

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
- Sort controls (order is fixed to newest-first)
- Build pipeline / SSG

---

## Future Considerations

- Confirm the bare-ID install link resolves to the intended recipe (see Data Model note)
- Per-plugin "new" or updated badges driven by `published_at`
- Sitemap entry regeneration if more pages are ever added

---

## Success Criteria

- All 9 plugins render from `data/recipes.json`, newest first
- Aggregate stats match the sum of the JSON on every load
- Each card links to the correct TRMNL recipe, GitHub repo, and docs page where present
- Category filtering works by button and by tag, with the empty state reachable and resettable
- Theme choice persists across reloads; both themes meet WCAG AA
- Reduced-motion users see no entrance or shimmer animation
- Usable at 320px width through desktop, with no horizontal overflow
- Deployed and reachable at `trmnl.hossainkhan.com`
