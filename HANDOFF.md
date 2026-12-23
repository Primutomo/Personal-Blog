# Handoff

## Task

Fix the design review issues listed under "Issues found" in `HANDOFF.md` for the header and footer, and update `HANDOFF.md`.

## Done

- Updated `SITE_TITLE` to `Primu Tomo`; header brand now renders uppercase `PRIMU TOMO` in Alatsi with `--text-brand-size` / `--text-brand-line-height`.
- Rebuilt the header to match the design:
  - Uses `--color-background-page` with a bottom divider (`--color-border-divider`) instead of a white background and shadow.
  - Content constrained to 1120px with 36px total side gutter on mobile, `--space-28` vertical padding, yielding the 89px header height.
  - Right-aligned `Articles` and `Portfolio` links using meta typography (`12/16`), `--weight-action`, and `--space-36` gap.
  - Desktop shows `ARTICLES` and `Portfolio ↗`; mobile shows `Articles` and `Portfolio` without the arrow.
  - Replaced Astro social icons with a divider and working light/dark theme toggle (moon icon).
- Removed active-link underline/bold/border styling from `Header.astro` and `HeaderLink.astro`.
- Rebuilt the footer to match the design: centered `Primutomo` title, tagline "Writing about slow travel, cycling, and design.", top divider at content width, no social icons, compact padding.
- Reviewed against `design/desktop/home-light.png`, `design/desktop/home-dark.png`, `design/phone/home.png`, and `design/phone/home-dark.png` (the `design/mobile/` folder does not exist).

## Files changed

- `src/consts.ts`
- `src/components/Header.astro`
- `src/components/HeaderLink.astro`
- `src/components/Footer.astro`
- `HANDOFF.md`

## Check

- `npm run build` passes (8 pages built).
- Check header and footer against the design at mobile (<768px) and desktop (>=768px), in both light and dark themes.
- Click the moon toggle to confirm it switches between light and dark tokens.
- Note: the `Portfolio` link points to `/portfolio`, which does not exist yet.

## Issues found

None.
