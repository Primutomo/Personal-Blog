# Handoff

## Task

Set up global styles: light and dark colors, spacing, fonts, and type scale tokens in `src/styles/global.css`.

## Done

- Replaced the starter Bear Blog CSS in `src/styles/global.css` with Primu Tomo design tokens.
- Added color primitives and semantic light-mode colors in `:root`, with dark-mode overrides via `[data-theme="dark"]` and `prefers-color-scheme: dark` (respecting an explicit `data-theme="light"`).
- Added spacing (`--space-*`), radius (`--radius-tag`), font families/weights, and mobile/desktop type scale tokens (size + line height in rem, switching at `min-width: 768px`).
- Added minimal base styles: body colors/typography, Alatsi headings without bold, `font-variant-numeric: lining-nums` on Raleway, box-sizing reset, image and form resets, and `.sr-only`.
- Installed and imported `@fontsource/alatsi` and `@fontsource-variable/raleway` in `global.css` (Raleway uses the `"Raleway Variable"` family name).

## Files changed

- `src/styles/global.css`
- `package.json`
- `package-lock.json`
- `HANDOFF.md`

## Check

- `npm run build` passes.
- Verify light/dark tokens in DevTools when toggling the OS color scheme and `data-theme="dark"` / `data-theme="light"` on `<html>`.
- Verify mobile type sizes below 768px and desktop type sizes at 768px and above.
- Note: old starter pages/components still reference old starter CSS variables (`--accent`, `--gray`, etc.) and `astro.config.mjs` still configures Atkinson; those were intentionally left for page-building tasks.

## Issues found
