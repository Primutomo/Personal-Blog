## Project

Primu Tomo, a personal blog built with Astro and React. Posts are written in Markdown.

## Design

- Follow `design/design-tokens.md` and `design/typography.md`.
- Screenshots are in `design/desktop/` and `design/mobile/`, with matching file names.
- If the design doesn't cover something, ask.

## Rules

- Use `.astro` components by default. Use React only for interactive parts, with a `client:` directive.
- Do one task at a time. Don't change unrelated files.
- Ask before installing packages.
- Don't read `node_modules/`, `dist/` or `.astro/` unless asked.
- After a build task, run `npm run build` and explain the changes in simple words.

## Handoff

- Build or fix: read `HANDOFF.md` first. After the task, update it with the task, what was done, files changed and what to check.
- Review: add problems under "Issues found" in `HANDOFF.md`. Don't edit code.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)