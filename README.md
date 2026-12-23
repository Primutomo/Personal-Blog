# Personal Blog Website

> 🚧 **Work in progress:** This project is still under development, so some features may be incomplete or change.

> 🤖 **AI-assisted:** This project is being built with the help of AI tools.

This is a personal blog built with Astro and React. Articles are written in Markdown and stored in a type-checked content collection, with images optimized during the build. The site includes a homepage with a featured story, a filterable article index, individual article pages, and an about page. It also includes light and dark themes and follows the design references in `design/`.

## Design preview

![Design preview](design/desktop/home-light.png)

## Features

- Markdown and MDX blog posts with typed frontmatter for title, description, date, category, and image.
- Homepage with an introduction, a featured article, and a list of other posts.
- Blog index at `/blog` with category and date filters, and responsive wide and compact article rows.
- Article detail pages with a category, date, hero image, and formatted Markdown content.
- About page.
- Light and dark theme toggle that remembers the selected theme.
- Responsive layouts for desktop and mobile screens.
- RSS feed, sitemap, canonical links, and Open Graph metadata.
- Self-hosted fonts and optimized images.

## Tech Stack

- **Astro 7** for static site generation and content collections
- **React 19** with `@astrojs/react` for interactive parts
- **TypeScript** for components and content schemas
- **Markdown / MDX** with `@astrojs/mdx`
- **Sharp** for image optimization
- **`@astrojs/rss`** and **`@astrojs/sitemap`** for feed and sitemap generation
- **Alatsi** and **Raleway Variable** via Fontsource, plus global CSS design tokens

## How to Run

Requires Node.js 22.23.4 or newer. Install dependencies first:

```sh
npm install
```

Then use the scripts from `package.json`:

| Command | Action |
| :-- | :-- |
| `npm run dev` | Starts the local dev server at `localhost:4321` |
| `npm run build` | Builds the production site |
| `npm run preview` | Previews the production build locally |
| `npm run astro -- --help` | Shows available Astro CLI commands |

## Project Structure

```text
├── design/
├── public/
└── src/
    ├── assets/
    ├── components/
    ├── content/
    ├── layouts/
    ├── pages/
    └── styles/
```
