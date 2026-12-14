# Repository Guidelines

## Project Structure & Module Organization
This repository is a no-build static site for `trmnl.hossainkhan.com`. Main entry points live at the root: `index.html`, `style.css`, `script.js`, `sw.js`, and site assets such as `favicon.svg` and Open Graph images. Content data lives in [`data/recipes.json`](/Users/hossain/dev/repos/static-websites/trmnl.hossainkhan.com/data/recipes.json). Repository docs are in `README.md` and `PRD.md`. Deployment and automation workflows are under `.github/workflows/`.

## Build, Test, and Development Commands
There is no build step or package manager in this repo.

- `python3 -m http.server 8080`
  Starts a local static server for manual testing at `http://localhost:8080`.
- `python3 -m json.tool data/recipes.json`
  Validates and pretty-prints the recipe dataset before committing data changes.
- `git status`
  Confirms the working tree only includes intended edits before opening a PR.

## Coding Style & Naming Conventions
Use plain HTML, CSS, and vanilla JavaScript only. Follow the existing style in [`script.js`](/Users/hossain/dev/repos/static-websites/trmnl.hossainkhan.com/script.js): single quotes, semicolons, and defensive DOM/data handling. Keep indentation consistent with the file you are editing; current source uses two spaces in markup/CSS and two to four spaces in JS blocks. Prefer descriptive, kebab-case file names (`og-image-gen.webp`) and camelCase for JavaScript identifiers.

## Testing Guidelines
This project has no automated test suite yet; contributors should do focused manual verification. Test locally in a browser, confirm `data/recipes.json` loads correctly, category filtering works, theme toggle persists, and broken image/data states fail gracefully. Re-check responsive behavior on narrow and wide viewports.

## Commit & Pull Request Guidelines
Recent history follows short conventional-style messages such as `feat: ...`, `harden: ...`, `polish: ...`, and `chore: ...`. Keep commits scoped and imperative. PRs should include a clear summary, note any data-source or workflow changes, and attach screenshots or a short screen capture for UI changes. Link the related issue when one exists.

## Deployment & Data Notes
GitHub Pages deploys automatically from `main` via `.github/workflows/deploy.yml`. Recipe data is refreshed weekly by `.github/workflows/sync-recipes.yml`; avoid hand-editing generated fields unless you also update the sync logic.

## Curating a New Recipe (required after each sync)

`data/recipes.json` is machine-written — never curate it. All human judgment lives in **`data/recipe-notes.json`**, which the sync never touches.

When a newly published plugin appears in `data/recipes.json` (the weekly sync warns about any recipe missing an entry), do three things:

1. **Shelve it.** Add its `id` (a string) to the right shelf's `ids` array. Until you do, the site renders it under a trailing **"More recipes"** shelf with the note "Newly published, not yet shelved."
2. **Write its summary.** `notes["<id>"].summary` — one sentence, **≤76 characters** (that is what fits two lines in a 339px card), dropping any leading echo of the plugin's own name.
3. **Transcribe its two facts** for the plate caption:
   - `refresh` — `hourly`, `daily`, `live`, `15 min`…
   - `setup` — `no setup`, `shared album`, `location`, `station`, `Place ID`, `theme`…

   Read them from that recipe's own listing text. The TRMNL API exposes **no** structured refresh/setup fields (`custom_fields` duplicates `author_bio`), so **never invent these values** — if the listing does not say, omit the field and the caption degrades gracefully.

What you do **not** touch: install/fork counts, screenshots, icons, publish dates, and the `category` field. **`category` is unused by the site** — shelves replaced category filtering, so a brand-new category needs no action at all.

Verify with `python3 -m json.tool data/recipe-notes.json`, then load the page and check the card shows a caption and sits in its shelf.
