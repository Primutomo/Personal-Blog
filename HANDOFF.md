# Handoff

## Task

Build the Primu Tomo homepage (`src/pages/index.astro`) along with the matching header, footer, and React theme toggle island based on the desktop and mobile home designs.

## Done

- Updated `src/consts.ts` with `SITE_TITLE = 'Primu Tomo'` and `SITE_DESCRIPTION = 'Writing about slow travel, cycling, and design.'`.
- Added an inline theme-init script in `src/components/BaseHead.astro` to apply the saved `localStorage` `data-theme` (`light` or `dark`) before paint.
- Created `src/components/ThemeToggle.tsx` as a React island (`client:load`) that toggles `data-theme` on `<html>`, persists the preference in `localStorage`, and switches between moon and sun icons.
- Rebuilt `src/components/Header.astro` and `src/components/HeaderLink.astro`:
  - `PRIMU TOMO` brand link on the left using `--text-brand-*` tokens on `--color-background-page` with a content-width bottom divider (`--color-border-divider`) and no drop shadow.
  - Right-aligned title-case `Articles` (`/blog`) and `Portfolio` (`#` placeholder, untouched for now), a vertical divider, and `<ThemeToggle client:load />`.
  - Removed the Astro starter social icons and orange bottom border on active links.
- Rebuilt `src/components/Footer.astro`:
  - Content-width top divider (`--color-border-divider`) with centered `Primutomo` title and tagline.
  - Removed the Astro starter copyright notice and social icons.
- Built `src/pages/index.astro` using the `blog` collection sorted newest first, with a `768px` mobile → desktop breakpoint:
  - **Intro section:** `src/assets/mastom.png` portrait with orange accent rays/sparkle, headline with accent `"My name is Tomo"`, and `"More about me →"` link to `/about`.
  - **Featured section:** Newest post (`Notes on Quiet Design`) with responsive image, category label, date, placeholder reading time (`8 min read`), title, description, and `"Read the story →"` primary button linking to `/blog/{id}/`.
  - **Other thoughts section:** Heading (with starburst icon on mobile) and `"See all →"` link to `/blog`, followed by remaining posts as rows with responsive thumbnails, category pills, titles, and (on desktop) date, placeholder reading time, description, and arrow icon.

## Files changed

- `src/consts.ts`
- `src/components/BaseHead.astro`
- `src/components/ThemeToggle.tsx` (new)
- `src/components/HeaderLink.astro`
- `src/components/Header.astro`
- `src/components/Footer.astro`
- `src/pages/index.astro`
- `HANDOFF.md`

## Check

- `npm run build` passes (6 pages built in 3.87s; `mastom.png` optimized to WebP).
- Open `/` in desktop (`>= 768px`) and mobile (`< 768px`) viewports in both light and dark modes to verify spacing, portrait sizing, featured layout, and article rows.
- Click the moon/sun toggle in the header and reload to confirm `data-theme` switches and persists.
- Click `"More about me"`, `"Read the story"`, `"See all"`, `"Articles"`, and article rows to confirm all links resolve.
- Note: `Portfolio` link is intentionally left as a `#` placeholder, and reading times are example placeholders as requested.

## Issues found

None.
