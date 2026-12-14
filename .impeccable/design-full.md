---
name: TRMNL Plugins by Hossain Khan
description: A quiet print-room gallery of open-source TRMNL e-ink plugins.
colors:
  ink-primary: "oklch(18% 0.01 70)"
  ink-secondary: "oklch(38% 0.01 70)"
  ink-tertiary: "oklch(55% 0.008 70)"
  press-ink: "oklch(45% 0.12 250)"
  press-ink-deep: "oklch(38% 0.14 250)"
  press-ink-wash: "oklch(92% 0.03 250)"
  rag-paper: "oklch(97.5% 0.005 70)"
  paper-white: "oklch(100% 0 0)"
  rule-subtle: "oklch(88% 0.005 70)"
  rule-emphasis: "oklch(78% 0.008 70)"
  plate-gray: "oklch(92% 0.005 70)"
  trmnl-coral: "#F8654B"
typography:
  display:
    fontFamily: "DM Serif Display, Georgia, serif"
    fontSize: "clamp(2rem, 1.5rem + 2vw, 3rem)"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "0em"
  stat:
    fontFamily: "DM Serif Display, Georgia, serif"
    fontSize: "clamp(1.5rem, 1.25rem + 1vw, 2rem)"
    fontWeight: 400
    lineHeight: 1.15
  title:
    fontFamily: "Instrument Sans, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(0.938rem, 0.875rem + 0.3vw, 1rem)"
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: "Instrument Sans, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(0.938rem, 0.875rem + 0.3vw, 1rem)"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Instrument Sans, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(0.8rem, 0.75rem + 0.25vw, 0.875rem)"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "0.05em"
  section:
    fontFamily: "Instrument Sans, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(1.125rem, 1rem + 0.5vw, 1.25rem)"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.08em"
  caption:
    fontFamily: "Instrument Sans, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(0.7rem, 0.65rem + 0.25vw, 0.75rem)"
    fontWeight: 500
    lineHeight: 1.5
rounded:
  sm: "4px"
  lg: "12px"
  pill: "100px"
spacing:
  space-4: "0.25rem"
  space-8: "0.5rem"
  space-12: "0.75rem"
  space-16: "1rem"
  space-24: "1.5rem"
  space-32: "2rem"
  space-48: "3rem"
  space-64: "4rem"
  space-96: "6rem"
components:
  card:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.lg}"
  card-hover:
    backgroundColor: "oklch(98% 0.005 70)"
  shelf-label:
    textColor: "{colors.ink-primary}"
    typography: "{typography.section}"
    padding: "1rem 0 0.25rem"
  plate-caption:
    textColor: "{colors.ink-secondary}"
    typography: "{typography.caption}"
    padding: "0.5rem 1rem"
  install-pill:
    backgroundColor: "{colors.press-ink}"
    textColor: "{colors.rag-paper}"
    typography: "{typography.caption}"
    rounded: "{rounded.pill}"
    height: "44px"
    padding: "0 0.75rem"
  install-pill-hover:
    backgroundColor: "{colors.press-ink-deep}"
    textColor: "{colors.rag-paper}"
  quiet-action:
    textColor: "{colors.ink-secondary}"
    typography: "{typography.caption}"
    rounded: "{rounded.pill}"
    height: "44px"
    padding: "0 0.75rem"
  fallback-plate:
    backgroundColor: "{colors.plate-gray}"
    textColor: "{colors.ink-secondary}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
  theme-toggle:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.ink-secondary}"
    rounded: "50%"
    size: "44px"
  stat-number:
    textColor: "{colors.ink-primary}"
    typography: "{typography.stat}"
---

# Design System: TRMNL Plugins by Hossain Khan

## Overview

**Creative North Star: "The Print Room"**

This is printed matter, not software chrome. The site behaves like a well-run print room: one sheet of warm paper, black ink set with care, and exactly one spot colour reserved for the things you can act on. The plugins are the plates; the interface is the label pasted beneath each one. Nothing here imitates ink with texture or tries to look handmade — the restraint *is* the gesture.

The voice is precise, quiet, unhurried. Type does the work: a serif speaks once, at the top and in the numbers, then steps back for a plain sans-serif that carries every label, description, and count. Colour is nearly absent by design, because the subject — e-ink screenshots and plugin icons — supplies all the colour the page needs. When a visitor's eye does catch a hue, it should belong to a plugin's artwork or to the single press accent.

The medium being honoured is e-ink itself: high contrast, generous whitespace, sharp edges, no gradients-as-decoration, no glow. Depth comes from hairlines and tonal steps rather than blur, so the page stays legible in both themes and survives being printed, screenshotted, or viewed in harsh light.

**Key Characteristics:**
- Warm paper light theme, cool-tinted dark theme, both built on OKLCH tokens
- Two typefaces only: DM Serif Display for display and numerals, Instrument Sans for everything else
- One chromatic accent (Press Ink) plus TRMNL's coral reserved strictly for brand attribution
- Hairline borders at 1px, shadows at whisper strength
- 44px minimum interactive height, every focus ring a 2px Press Ink outline with 2px offset
- Purposeful motion only: staggered hero entrance, card rise, screenshot scale, stat fade, 3px hover lift

## Colors

A near-monochrome palette warmed toward paper, with one cool ink accent as the only interactive hue.

### Primary
- **Press Ink** (oklch(45% 0.12 250) light / oklch(70% 0.12 250) dark): links, focus rings, the primary card action, and the active tag state. The only interactive colour in the system.
- **Press Ink Deep** (oklch(38% 0.14 250) light / oklch(78% 0.14 250) dark): link hover. Never used at rest, and never as a background for text.
- **Press Ink Wash** (oklch(92% 0.03 250) light / oklch(25% 0.04 250) dark): the tinted plate behind an active tag and behind a hovered card action.

### Neutral
- **Rag Paper** (oklch(97.5% 0.005 70)): light-mode page ground, with a faint warm cast. Also the text colour that sits on an active filter pill.
- **Paper White** (oklch(100% 0 0) light / oklch(20% 0.012 250) dark): card and toggle surfaces.
- **Ink Primary** (oklch(18% 0.01 70) light / oklch(92% 0.005 70) dark): headings, plugin names, stat numbers. Also the filled background of an active filter pill in light mode.
- **Ink Secondary** (oklch(38% 0.01 70) light / oklch(72% 0.005 70) dark): subtitles, descriptions, plate captions, and the quiet card actions.
- **Ink Tertiary** (oklch(55% 0.008 70) light / oklch(55% 0.005 70) dark): eyebrows, metadata, dates, the secondary card action.
- **Rule Subtle** (oklch(88% 0.005 70) light / oklch(26% 0.01 250) dark): every default 1px hairline — card outline, dividers, footer top.
- **Rule Emphasis** (oklch(78% 0.008 70) light / oklch(35% 0.01 250) dark): the same hairline under interaction, when a card or pill is hovered.
- **Plate Gray** (oklch(92% 0.005 70) light / oklch(16% 0.008 250) dark): the mat a screenshot sits on before and while it loads, and the ground of a fallback plate.
- **TRMNL Coral** (#F8654B): platform attribution only — the TRMNL word in the hero title and the TRMNL footer link. It is a brand mark, never a UI accent. **Accepted exception:** at 2.80:1 on Rag Paper it fails AA (3:1 needed at 48px, 4.5:1 at 14px). The exact brand hex was chosen deliberately over a text-safe darker coral; do not "fix" it without the owner's decision, and never extend it to other text.

Dark mode retints the neutrals toward a cool hue angle (250) while keeping the text warm (hue 70), which is what stops it reading as grey-on-grey.

### Named Rules

**The One Press Rule.** Exactly two colours in this system may carry chroma: Press Ink and TRMNL Coral. Everything else is a neutral. A design that adds a third hue — a success green, an error red, a gradient wash — has left the system.

**The Attribution Rule.** TRMNL Coral appears only where the platform itself is named. Never use it for a button, a badge, an active state, or emphasis, even though it is the most saturated value on the page.

## Typography

**Display Font:** DM Serif Display, Georgia, serif — used at weight 400 only, for the hero title and for stat numerals.
**Body Font:** Instrument Sans, system-ui, -apple-system, sans-serif — weight 400 through 700, carrying every other piece of text.
**Label Font:** Instrument Sans with 0.05em tracking and uppercase transform for eyebrows; 0.04em tracking for card actions.

The serif is deliberately rationed. It marks the one threshold (the hero) and the one kind of evidence the page is proudest of (the install and fork counts). Everything a visitor must read quickly — names, descriptions, plate captions, labels — is sans, so scanning never fights ornament.

The scale is a perfect fourth (1.333) built from `clamp()` pairs, so every step breathes between mobile and desktop without breakpoint jumps.

### Hierarchy

- **Display** (DM Serif Display 400, clamp(2rem → 3rem), line-height 1.15): the hero title only, `<h1>`.
- **Stat** (DM Serif Display 400, clamp(1.5rem → 2rem), line-height 1.15): aggregate numerals in the hero and nothing else.
- **Title** (Instrument Sans 600, clamp(0.938rem → 1rem), line-height 1.3): plugin names inside cards.
- **Body** (Instrument Sans 400, clamp(0.938rem → 1rem), line-height 1.6): base copy; hero subtitle steps up one size to the large clamp and holds a 52ch measure.
- **Label** (Instrument Sans 500, clamp(0.8rem → 0.875rem), 0.05em tracking, uppercase): eyebrow and stat labels.
- **Section** (Instrument Sans 600, clamp(1.125rem → 1.25rem), 0.08em tracking, uppercase): shelf labels only — the one sans element permitted above 16px, so a section outranks the card names beneath it.
- **Caption** (Instrument Sans 500, clamp(0.7rem → 0.75rem)): card metadata, dates, plate captions, and card actions at 0.04em tracking.

The hero subtitle stays under 52ch; card descriptions clamp at three lines. No other element sets its own measure.

### Named Rules

**The Serif Speaks Once Rule.** DM Serif Display appears in the hero title and in stat numerals, nowhere else — not in card names, not in section headings, not in buttons. If a second place needs emphasis, use weight 600 in Instrument Sans instead.

## Layout

A single centred column capped at **1120px** (`--max-width`), with content padding that drops from 24px to 16px below 640px. There is no sidebar, no navigation, and no second page: three hand-written shelves in one scroll.

The plugin grid is `repeat(auto-fill, minmax(320px, 1fr))` with a 24px gap, so the site reflows to 1, 2, or 3 columns by available width rather than by fixed breakpoints; below 640px the minimum collapses to 100% for one column.

Vertical rhythm follows one page order: hero (32px top, 16px bottom, tightening to 24/12 on mobile) → shelf header (48px above the rule, 16px rule to label, 12px label to grid; 32/12/12 on mobile) → grid → footer (32px, top hairline). The hero is deliberately shallow so the first Install lands inside the initial viewport: measured 630px on a 1440×900 screen and 663px at 390×844.

Spacing uses a 4pt ladder from 4px to 96px. Section seams are always 24px multiples; nothing sets a padding value outside the ladder.

### Named Rules

**The Single Shelf Rule.** One column, one maximum width, one reading order. A design that introduces a sidebar, a second nav level, or a multi-page hierarchy is a different product, not a layout refinement.

## Elevation & Depth

Depth is layered, with a light lift. Surfaces are separated primarily by 1px hairlines and tonal steps; shadows exist only to keep cards from looking printed-on, and they stay at whisper strength. Nothing in this system should ever appear to float far above the page.

**Shadow Vocabulary:**
- `--shadow-card` — `0 1px 3px oklch(0% 0 0 / 0.04), 0 1px 2px oklch(0% 0 0 / 0.06)` in light; `0.2` / `0.15` alpha in dark. The resting state of every plugin card.
- `--shadow-card-hover` — `0 4px 12px oklch(0% 0 0 / 0.08), 0 2px 4px oklch(0% 0 0 / 0.04)` in light; `0.3` / `0.15` in dark. Hover only, paired with a 3px rise.

There are no translucent or sticky surfaces. A shelf is announced by a 1px rule above it and nothing else, so scrolling never puts chrome between the visitor and a plate.

### Named Rules

**The Whisper Rule.** No shadow exceeds 8% alpha in light mode, and no element rises more than 3px on hover. If depth needs to be louder to be noticed, the border and the tonal step are wrong.

## Shapes

Three radii, each with a job, and nothing in between: **4px** for small affordances (card icon, fallback plate, focus-ring rounding), **12px** for container plates (cards), and **100px** for anything that behaves as a control (the Install pill, quiet action links). The theme toggle is a true circle at 50%. A 12px radius was chosen over 8px because cards sit only 2px above the ground; the softer corner reads as paper stock, while 8px or 16px would read as app UI.

Borders are always 1px, never 2px, and always a rule token. Where a shape needs to feel more present, the border colour moves from Rule Subtle to Rule Emphasis rather than getting thicker.

Screenshots sit in a fixed **5:3** plate (`aspect-ratio: 5 / 3`) with `object-fit: contain`, matching the 800x480 source exactly so the device panel is the frame and nothing is cropped. A 16:9 frame with `cover` used to shave ~14px off the top and bottom of every screenshot, slicing status bars mid-glyph. Icons are 28px squares at 4px radius with `object-fit: contain`, deliberately allowed to keep their own aspect ratio against Plate Gray.

### Named Rules

**The Pill-or-Plate Rule.** Controls are pills (100px). Containers are plates (12px). Small inline affordances are 4px. There is no fourth radius; a 6px, 8px, or 10px corner means someone invented a tier.

## Components

**Theme Toggle.** A 44px circle fixed 16px from the top-right (12px on mobile), Paper White on Rule Subtle, Ink Secondary icon. Rendered as a single button whose sun/moon SVGs swap by theme; hover raises scale to 1.05 with Rule Emphasis border, click spins 180° over 350ms. Focus is a 2px Press Ink outline at 2px offset.

**Hero.** Left-aligned, not centred: an uppercase 0.05em eyebrow in Ink Tertiary, the Display title with the word "TRMNL" set in coral, then one baseline row holding the subtitle in Ink Secondary on the left and the three stats on the right. Stats pair a serif numeral with an Instrument Sans label on the baseline, separated by 24px. The row wraps to two lines under 640px. Total hero height stays near 190px so the first Install is visible without scrolling. The entrance is additive: nothing starts at `opacity: 0`, so a disabled or failed animation leaves the hero readable instead of blank. Stats are painted at their final values on the first frame — the only motion is a 400ms opacity fade — because a number that animates through zero is briefly a wrong number on a page whose credibility rests on accurate API data.

**Shelf Header.** The only structural division on the page, and it must outrank a card name: the label is Instrument Sans 600 at the `label` scale's large step (18–20px, `--text-lg`) with 0.08em tracking, uppercase, Ink Primary. A 1px Rule Subtle hairline sits 16px above it, and its one-line note follows on the baseline in Ink Secondary at 14px. Separation above the rule is 48px (32px on mobile) against 12px below the label, so the header groups with its own cards rather than floating between two sections. Shelves are hand-written, three of them, three plugins each so every shelf is one complete row at desktop width — ordered by the author's judgment, never generated from category metadata.

**Plugin Card.** The signature component. A 12px plate on Paper White with a Rule Subtle hairline, `--shadow-card`, `overflow: hidden`, and a column flex layout. Five bands, top to bottom: a 5:3 screenshot plate on Plate Gray with a bottom hairline, itself an install link; a plate caption carrying only the facts the recipe listing states (refresh · setup); a body with 28px icon, 600-weight name and a two-line clamped summary at 15px; a metadata row pinned to the bottom (`margin-top: auto`) above a hairline, with 14px stat icons; then the action row. The plate and the plugin name are both links to the install destination — the plate carries `tabindex="-1"` and `aria-hidden="true"` so it is a mouse affordance only and assistive tech hears the name link and the Install pill instead of three links to one place. Hover is gated by `@media (hover: hover)` and lifts 3px over 200ms while swelling the screenshot 3%; active returns to 0 in 80ms. Cards are visible by default — the entrance animation is additive, so a skipped observer (jump-scroll, capture, print) can never leave a card invisible.

**Plate Caption.** A 0.75rem line in Ink Secondary under the plate, separated by a hairline, holding two transcribed facts: refresh cadence and setup burden. It exists to make the card speak the medium — an e-ink owner scans this before the description. Values are curated in `data/recipe-notes.json`, never derived or guessed; a recipe without curated facts shows no caption rather than an invented one.

**Install Pill.** The page's single strongest affordance, and the reason a card exists. A 44px pill, 104px minimum width, filled with Press Ink and labelled in the ground colour (`--bg-primary`, which inverts correctly in both themes), uppercase Caption at 600 weight with 0.04em tracking. Hover deepens to Press Ink Deep. It sits first in the action row so it reads before GitHub and Docs.

**Quiet Action.** GitHub and Docs: text-only pills, Ink Secondary at 600 weight, 44px tall, that darken to Ink Primary over a Press Ink Wash on hover. They must never compete with the Install pill — no fill, no arrow, no accent colour.

**Fallback Plate.** Shown when a screenshot fails to load. A ruled inset frame (8px in from the plate edge, Rule Emphasis hairline, 4px radius) on the Plate Gray mat, holding the 40px plugin icon, the plugin name in 600-weight sans, and a `Preview unavailable` line so a dead screenshot URL reads as a known state rather than a breakage. It replaces a silent blank rectangle with something that reads as deliberate, and the image itself is hidden by a delegated error listener rather than an inline handler.

**Footer.** A top hairline, 32px padding, and a space-between row in Ink Tertiary that stacks and centres below 640px. The TRMNL link keeps coral; all other footer links are Ink Secondary at weight 500 and hover to Press Ink.

**Skeleton.** Loading cards reuse the card shape with a shimmering 200%-wide gradient built from Rule Subtle and the hover surface, 1.5s ease-in-out, disabled under reduced motion. Skeletons never animate position, only background.

## Do's and Don'ts

### Do:
- **Do** declare colour as OKLCH tokens in both theme blocks and reference them as `var(--token)`. Hex is permitted only for `--trmnl-brand: #F8654B`.
- **Do** keep every interactive target at a 44px minimum height; the system has no smaller controls.
- **Do** give every plate a designed failure state that names itself (`Preview unavailable`), and log the failed URL to the console, so a dead screenshot can neither look blank nor go unnoticed.
- **Do** keep shelves and plate captions hand-written. Curated judgment is the point; a generated taxonomy is not a shelf.
- **Do** paint real values and animate only opacity. A number that counts up from zero is a wrong number for as long as it runs.
- **Do** draw focus as `outline: 2px solid var(--accent)` with `outline-offset: 2px` on every focusable element.
- **Do** gate hover lift and scale behind `@media (hover: hover)`, and silence keyframes **and transitions** under `prefers-reduced-motion: reduce` — the hover lift and the theme cross-fade are motion too.
- **Do** separate surfaces with a 1px rule token first, and reach for a shadow only when a card needs to detach from the ground.
- **Do** keep the 5:3 screenshot plate and `object-fit: contain` so the device panel is never cropped.

### Don't:
- **Don't** introduce a third chromatic hue, a gradient as decoration, or a coloured glow. The One Press Rule governs.
- **Don't** use TRMNL Coral for buttons, badges, active states, or emphasis — it is attribution only.
- **Don't** set DM Serif Display outside the hero title and stat numerals, and never below 500 weight in Instrument Sans for emphasis.
- **Don't** invent a radius outside 4px, 12px, and 100px. A 6px, 8px, or 10px corner has left the system. (An 8px `--radius-md` exists in the token block but no component uses it; prefer the three tiers above.)
- **Don't** exceed 8% shadow alpha in light mode or lift more than 3px on hover.
- **Don't** introduce a build step, framework, or package manager to reach a design goal; this system ships as plain CSS with no pipeline.
- **Don't** generate shelves, captions, or groupings from the API's category strings. Eight single-item filters were the old page's worst idea and the reason shelves exist.
- **Don't** centre the hero or the card content. Left alignment and a bottom-pinned metadata row are what make the grid scan as a printed catalogue.
