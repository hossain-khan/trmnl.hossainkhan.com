# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** TRMNL e-ink device owners looking for plugins to put on their own display. They arrive casually, often mid-browse, and want to know fast what a plugin shows and whether it is worth installing.
- **Secondary:** developers exploring open-source plugin examples and implementation patterns, who want the source.
- **Tertiary:** general visitors — peers, clients, potential employers — sizing up the author's work from a link.

## Product Purpose

A single public page that lists every TRMNL plugin Hossain Khan has published, with each plugin's e-ink screenshot, description, category, live adoption numbers, install link, and source link.

Success is adoption first: a visitor installs or forks a plugin. Credibility is the strong second: a visitor leaves rating the author as a careful builder. When the two conflict, adoption wins.

## Positioning

One person's own hand-built plugin collection for a niche e-ink platform, carrying real adoption numbers pulled live from the platform's API. A general recipe gallery could not truthfully copy that: the numbers are earned per plugin, and the shelf is exactly what this author shipped.

## Operating Context

- Visitors arrive from GitHub, the TRMNL community, or a direct link, and evaluate in seconds: hero states the offering, the grid carries the evidence.
- Data comes from the TRMNL API through a weekly GitHub Actions sync into `data/recipes.json`; the page renders client-side from that file.
- Deployment is GitHub Pages, with Cloudflare Workers static assets as an alternate target. No server, no build step.

## Capabilities and Constraints

- Gallery of **9 published plugins** today (source of truth: `data/recipes.json`, count grows with the sync).
- Three **hand-written shelves** — "At a glance", "On the wall", "For fun" — defined in `data/recipe-notes.json`, with one line of author voice each. Grouping is curated judgment, not the API's category strings; a recipe outside every shelf falls into a trailing "More recipes" shelf so nothing is dropped.
- Each card carries a **plate caption** of two transcribed facts (refresh cadence · setup burden), because an e-ink owner weighs those before reading prose. The API supplies no structured data for them, so they are curated, never derived.
- Aggregate hero stats (plugin count, total installs, total forks) and per-card install/fork counts, sorted by installs within each shelf.
- Light and dark themes, system-prefers plus a toggle whose choice persists.
- Offline shell via service worker (image caching only).
- Plain HTML, CSS, and vanilla JavaScript only — no frameworks, no package manager, no build pipeline. This is a durable constraint, not a current preference.
- `data/recipes.json` is canonical for counts and screenshots; the snapshot table in `PRD.md` is dated and the page recomputes from the JSON.
- **Decided and closed:** the site stays limited to the author's own plugins. It is not growing into a general TRMNL recipe gallery or a guides section.

## Brand Commitments

- Name and title: "TRMNL Plugins by Hossain Khan"; the domain is the eyebrow.
- Voice: confident but understated. Show the work, skip the hype and exclamation marks.
- Identity anchors: the author's own sites (hossainkhan.com, GitHub), the e-ink medium itself, and monochrome-plus-one-accent restraint.
- Anti-references, binding: no generic Bootstrap portfolio, no SaaS marketing page, no neon-glow dark mode, no uniform card soup.

## Evidence on Hand

- Real, machine-refreshed adoption data (installs and forks per plugin) in `data/recipes.json`, with publish dates.
- Real e-ink screenshots and plugin icons served from TRMNL's storage, referenced by URL in the same file.
- **Absent, and not to be invented:** testimonials, press mentions, user quotes, case studies, benchmarks, or any claim of being featured or endorsed. The adoption numbers are the only social proof that exists.

## Product Principles

1. **The plugins are the product.** Every element either helps a visitor judge a plugin or gets out of the way.
2. **Adoption first, credibility second.** Optimize paths to install and source; let craft earn the second impression as a by-product.
3. **Report, never inflate.** Only the numbers the API actually returns. No rounded-up totals, no implied endorsements.
4. **Zero-maintenance by construction.** Static files, one data file, automated sync. Nothing here should need a build tool or a server.
5. **Fast to scan, rewarding to stay.** Useful in five seconds, still worth browsing for five minutes.

## Accessibility & Inclusion

WCAG AA in both themes. Respect reduced-motion preferences. Touch targets sized for mobile, and filtering must stay usable with a keyboard alone.
