# Soumya Chauhan · Portfolio

A static portfolio built as a keynote-style grid of tiles. Next.js (App Router) + TypeScript +
Tailwind CSS, exported to plain HTML (`output: 'export'`) and deployed to GitHub Pages.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
```

Other commands:

```bash
npm run build      # static site into ./out
npm run start      # serve ./out locally (uses npx serve)
npm run lint       # ESLint
npm run format     # Prettier
npm run check:grid # verifies every tile placement: no holes or overlaps at any breakpoint
```

## Edit content

Everything you normally change is in `content/`. You should not need to touch components.

| What                                                  | Where                          |
| ----------------------------------------------------- | ------------------------------ |
| Name, tagline, about text, links, portrait            | `content/site.ts` → `site`     |
| Home-page tiles (order, size, tint, grid position)    | `content/site.ts` → `tiles`    |
| Project cards (title, one-liner, tags, tint, graphic) | `content/site.ts` → `projects` |
| Filter buttons                                        | `content/site.ts` → `filters`  |
| Hero graph nodes and edges                            | `content/site.ts` → `graph`    |
| Case-study text                                       | `content/projects/<slug>.mdx`  |
| Blog posts                                            | `content/writing/<slug>.mdx`   |

Anything written like `[THIS]` is a placeholder. Search the repo for `[` in `content/` to find them all.

**Portrait:** put an image in `public/` (for example `public/portrait.jpg`) and set
`portrait: '/portrait.jpg'` in `content/site.ts`.

### The grid

Tiles come in four sizes only: `1x1`, `2x1`, `1x2`, `2x2`. Each tile has an explicit position for
each breakpoint (`lg` = 4 columns from 1100px, `md` = 2 columns from 640px, `sm` = 1 column).
After moving or adding a tile, run `npm run check:grid`; it fails if any cell is empty or covered twice.

### Colours

Design tokens live in `app/globals.css` (`@theme`). Each project owns one tint
(`blue`, `mint`, `peach`, `lilac`, `rose`, `butter`) set in `content/site.ts`. Keep tinted tiles to
roughly one in three and make sure no two tiles of the same colour touch. Text on tinted tiles
uses the ink and muted colours only, because the strong accents do not reach 4.5:1 on their soft tints.

## Add a project

1. Add an entry to `projects` in `content/site.ts` (pick a unique `slug`, a `tint` and a `graphic`).
2. Create `content/projects/<slug>.mdx`. Copy an existing one: frontmatter holds the `links`
   list, the body holds Summary, The problem, Approach, Stack and Result.
3. To show it on the home grid, add a tile `{ kind: 'project', slug: '<slug>', … }` to `tiles`
   (and a free grid cell, see above). Project pages and prev/next navigation appear automatically.

## Add a post

Create `content/writing/<slug>.mdx`:

```mdx
---
title: 'My post'
date: '2025-01-31' # use an ISO date so posts sort newest first
summary: 'One sentence for the index and social previews.'
---

Write in Markdown.
```

The two newest posts show in the home-page Writing tile.

## Deploy to GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds the site and publishes `out/` on every push to `main`.

1. Create the repository on GitHub. For a user site name it `soumyachauhan.github.io`.
2. In the repo go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. Push to `main`. The workflow runs and the site appears at `https://soumyachauhan.github.io`.

**Project repo instead** (`username.github.io/repo-name`): set `NEXT_PUBLIC_BASE_PATH` to
`/repo-name` in the build step of the workflow (the commented `env:` lines), and change `url` in
`content/site.ts` to `https://username.github.io/repo-name`.

If you use a custom domain, set `url` in `content/site.ts` to it; the sitemap, canonical links and
social previews all read from there.

## Notes

- **3D hero:** the interactive graph loads only on tablet-and-up screens with WebGL and a capable
  device, after the page is idle. Phones, reduced-motion users, no-WebGL browsers and the loading
  state all get the lightweight SVG version. Nothing is fetched at runtime; Inter is bundled at build time.
- **Motion:** every animation respects `prefers-reduced-motion`.
- **Social preview image:** `public/og.png` (1200×630). Replace it with your own whenever you like.
- **Lighthouse:** measured against the built site, the home page scored 100 for Performance,
  Accessibility, Best Practices and SEO on both mobile and desktop emulation.
