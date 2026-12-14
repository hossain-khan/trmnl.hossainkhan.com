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

<!-- impeccable:design-map -->
Name: TRMNL Plugins by Hossain Khan
Colors: primary: press-ink oklch(45% 0.12 250); tertiary: trmnl-coral #F8654B; neutral: ink-primary oklch(18% 0.01 70); primary: press-ink-deep oklch(38% 0.14 250) (+2 more in the sidecar)
Fonts: DM Serif Display (display, stat); Instrument Sans (title, body, label, section, caption)
Type sizes: display clamp(2rem, 1.5rem + 2vw, 3rem), stat clamp(1.5rem, 1.25rem + 1vw, 2rem), title clamp(0.938rem, 0.875rem + 0.3vw, 1rem), body clamp(0.938rem, 0.875rem + 0.3vw, 1rem) (+3 more in the frontmatter)
Spacing: space-4 0.25rem, space-8 0.5rem, space-12 0.75rem, space-16 1rem, space-24 1.5rem, space-32 2rem, space-48 3rem, space-64 4rem, space-96 6rem
Radius: sm 4px, lg 12px, pill 100px
North Star: "The Print Room"
Rules:
- The One Press Rule. Exactly two colours in this system may carry chroma: Press Ink and TRMNL Coral.
- The Attribution Rule. TRMNL Coral appears only where the platform itself is named.
- The Serif Speaks Once Rule. DM Serif Display appears in the hero title and in stat numerals, nowhere else — not in card names, not in section headings, not in buttons.
- The Single Shelf Rule. One column, one maximum width, one reading order.
- The Whisper Rule. No shadow exceeds 8% alpha in light mode, and no element rises more than 3px on hover.
- The Pill-or-Plate Rule. Controls are pills (100px).
Don't:
- Don't introduce a third chromatic hue, a gradient as decoration, or a coloured glow.
- Don't use TRMNL Coral for buttons, badges, active states, or emphasis — it is attribution only.
- Don't set DM Serif Display outside the hero title and stat numerals, and never below 500 weight in Instrument Sans for emphasis.
- Don't invent a radius outside 4px, 12px, and 100px.
- Don't exceed 8% shadow alpha in light mode or lift more than 3px on hover.
- Don't introduce a build step, framework, or package manager to reach a design goal; this system ships as plain CSS with no pipeline.
- Don't generate shelves, captions, or groupings from the API's category strings.
- Don't centre the hero or the card content.
Do:
- Do declare colour as OKLCH tokens in both theme blocks and reference them as `var(--token)`.
- Do keep every interactive target at a 44px minimum height; the system has no smaller controls.
- Do give every plate a designed failure state that names itself (`Preview unavailable`), and log the failed URL to the console, so a dead screenshot can neither look blank nor go unnoticed.
- Do keep shelves and plate captions hand-written.
- Do paint real values and animate only opacity.
- (+4 more)
Components (7): Install Pill, Quiet Action, Shelf Header, Plugin Card, Fallback Plate, Theme Toggle, Hero Stat
Map: data/recipe-notes.json
Full: .impeccable/design-full.md (read a section when you need its detail)
