# Handoff

## Task

Build the blog index at `/blog` using `design/desktop/Blog Index .png` (and its phone counterpart), with fixed filter categories, 2026/2027 date options, the screenshot intro copy, a static end-of-list strip, and the existing Markdown articles.

## Done

- Rebuilt `src/pages/blog/index.astro` with a centered `42.25rem` column, `24px` mobile gutters, the existing `Header`/`BaseHead`/`Footer`, the intro copy, and the static `← Older notes` / `Thanks for reading` end strip.
- Added `src/components/BlogIndex.tsx` as a hydrated React island (`client:load`) for the interactive filters and article list.
- Added `src/components/BlogIndex.module.css` using the existing color, spacing, and typography tokens, with the `768px` breakpoint used elsewhere on the site.
- Filter chips are fixed to `All`, `Creative`, `Tech`, `Pop Culture`, and `Self Thought`; the date selector offers `All dates`, `2026`, and `2027`. Filters combine, and an empty state appears when nothing matches.
- Mapped existing post categories to the new filter sections without changing Markdown files: `Design` → `Creative`, `Travel` and `Cycling` → `Self Thought`. Future posts whose `category` matches a filter label use that label directly.
- Displayed all three existing Markdown posts sorted newest first, with Astro-optimized wide and compact image crops and alternating wide/compact rows on desktop, stacked rows on mobile.
- Kept header, homepage, article detail layout, and `/about` untouched.

## Files changed

- `src/pages/blog/index.astro`
- `src/components/BlogIndex.tsx` (new)
- `src/components/BlogIndex.module.css` (new)
- `HANDOFF.md`

## Check

- `npm run build` passes (6 pages built).
- Dev check: `/blog/` returns HTTP 200.
- Headless Chrome checks at `1200` and `390` widths in light and dark themes; layout, alternating rows, and filter controls match the reference structure.
- Filter interaction verified in browser: `Creative` shows 1 post, `Creative + 2027` shows the empty state, and `All + 2026` shows all 3 posts.
- Manually confirm light/dark theme toggling and compare spacing visually against `design/desktop/Blog Index .png` and `design/phone/Blog Index.png`.

## Issues found

- `Tech` and `Pop Culture` currently have no matching articles, so those filters show the empty state until matching Markdown posts are added.
