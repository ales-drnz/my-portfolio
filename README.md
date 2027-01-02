# ales-drnz.com

Personal portfolio, built with [Astro](https://astro.build), TypeScript and Tailwind CSS, in the style of Material 3 Expressive.

All GitHub and pub.dev numbers (stars, likes, downloads, contribution calendar, merged upstream PRs) are
fetched **at build time**, so the page ships as static HTML with no client-side API calls. A GitHub Action
rebuilds and deploys it to GitHub Pages on every push and once a night.

## Structure

- `src/content/projects/*.mdx` — one entry per project: title, links, logo and what the home page shows (schema in `src/content.config.ts`)
- `src/lib/readme.ts` — each project page is the repo's own README, fetched at build time like pub.dev does, with its topics
- `src/content/readme-it/*.md` — the Italian READMEs; `source` names the README version they were made from, and an outdated one falls back to English with a build warning
- `src/lib/data.ts` — build-time GitHub / pub.dev fetching, memoized and failure-tolerant
- `src/lib/site.ts` — name, socials, education, languages
- `src/lib/islands.ts` — each featured package with my apps built on it and the other projects that use it
- `src/lib/showcase.ts` — screenshots of my own projects for the home bands and the lightbox
- `src/lib/shapes.ts` — the Material shapes as CSS polygons with matching points, so one can turn into another
- `src/components/` — UI components (Astro only, no client-side framework)
- `src/scripts/` — a project opening out of its card and back, the shapes that open as they scroll into view
- `src/styles/global.css` — design tokens (light/dark), Material springs and prose styles
- `public/media/` — demo clips as animated AVIF (the READMEs' GIFs at a fifth of the size)

## Adding a project

1. Put images in `src/assets/projects/<slug>/` (clips go in `public/media/<slug>/`, named as in the README, with a `-dark` one beside them if there is).
2. Create `src/content/projects/<slug>.mdx`, following an existing one; its `repo` gives the page its README, its `color` tints its band and its page.
3. Translate the README into `src/content/readme-it/<slug>.md` (the build prints the hash to put in `source`).
4. List its screens in `src/lib/showcase.ts` to show them on the home page.

## Development

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
```

Set `GITHUB_TOKEN` locally to avoid GitHub's unauthenticated rate limit and to use the GraphQL
contribution calendar.
