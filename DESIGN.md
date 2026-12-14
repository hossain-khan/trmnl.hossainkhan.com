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
  tag-gray: "oklch(93% 0.01 70)"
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
  filter-pill:
    backgroundColor: "transparent"
    textColor: "{colors.ink-secondary}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    height: "44px"
    padding: "0.25rem 0.75rem"
  filter-pill-active:
    backgroundColor: "{colors.ink-primary}"
    textColor: "{colors.rag-paper}"
  tag:
    backgroundColor: "{colors.tag-gray}"
    textColor: "oklch(40% 0.01 70)"
    typography: "{typography.caption}"
    rounded: "{rounded.pill}"
    height: "32px"
    padding: "0.25rem 0.5rem"
  tag-active:
    backgroundColor: "{colors.press-ink-wash}"
    textColor: "{colors.press-ink}"
  card-link-primary:
    textColor: "{colors.press-ink}"
    typography: "{typography.caption}"
    rounded: "{rounded.sm}"
    height: "44px"
    padding: "0.5rem 0.75rem"
  card-link-secondary:
    textColor: "{colors.ink-tertiary}"
    typography: "{typography.caption}"
    rounded: "{rounded.sm}"
    height: "44px"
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

<!-- impeccable:design-map -->
Name: TRMNL Plugins by Hossain Khan
Colors: primary: press-ink oklch(45% 0.12 250); tertiary: trmnl-coral #F8654B; neutral: ink-primary oklch(18% 0.01 70); primary: press-ink-deep oklch(38% 0.14 250) (+2 more in the sidecar)
Fonts: DM Serif Display (display, stat); Instrument Sans (title, body, label, caption)
Type sizes: display clamp(2rem, 1.5rem + 2vw, 3rem), stat clamp(1.5rem, 1.25rem + 1vw, 2rem), title clamp(0.938rem, 0.875rem + 0.3vw, 1rem), body clamp(0.938rem, 0.875rem + 0.3vw, 1rem) (+2 more in the frontmatter)
Spacing: space-4 0.25rem, space-8 0.5rem, space-12 0.75rem, space-16 1rem, space-24 1.5rem, space-32 2rem, space-48 3rem, space-64 4rem, space-96 6rem
Radius: sm 4px, lg 12px, pill 100px
North Star: "The Print Room"
Rules:
- The One Press Rule. Exactly two colours in this system may carry chroma: Press Ink and TRMNL Coral.
- The Attribution Rule. TRMNL Coral appears only where the platform itself is named.
- The Serif Speaks Once Rule. DM Serif Display appears in the hero title and in stat numerals, nowhere else — not in card names, not in section headings, not in buttons.
- The Single Shelf Rule. One column, one maximum width, one reading order.
- The Whisper Rule. No shadow exceeds 8% alpha in light mode, and no element rises more than 3px on hover.
- The Pill-or-Plate Rule. Interactive chips are pills (100px).
Don't:
- Don't introduce a third chromatic hue, a gradient as decoration, or a coloured glow.
- Don't use TRMNL Coral for buttons, badges, active states, or emphasis — it is attribution only.
- Don't set DM Serif Display outside the hero title and stat numerals, and never below 500 weight in Instrument Sans for emphasis.
- Don't invent a radius outside 4px, 12px, and 100px.
- Don't exceed 8% shadow alpha in light mode or lift more than 3px on hover.
- Don't introduce a build step, framework, or package manager to reach a design goal; this system ships as plain CSS with no pipeline.
- Don't centre the hero or the card content.
Do:
- Do declare colour as OKLCH tokens in both theme blocks and reference them as `var(--token)`.
- Do keep every interactive target at a 44px minimum height, and 32px only for chips inside a card.
- Do draw focus as `outline: 2px solid var(--accent)` with `outline-offset: 2px` on every focusable element.
- Do gate hover lift and scale behind `@media (hover: hover)`, and silence entrance, shimmer, spin, and scale under `prefers-reduced-motion: reduce`.
- Do separate surfaces with a 1px rule token first, and reach for a shadow only when a card needs to detach from the ground.
- (+1 more)
Components (7): Filter Pill, Tag, Card Action Primary, Card Action Secondary, Theme Toggle, Plugin Card, Hero Stat
Full: .impeccable/design-full.md (read a section when you need its detail)
