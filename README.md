# morichtereur.github.io

Source for my personal site — [morichtereur.github.io](https://morichtereur.github.io/).

A static site: a short front page, and one page per selected project with its
architecture, results and limits.
Built with Astro, deployed to GitHub Pages by the workflow in
`.github/workflows/deploy.yml` on every push to `main`.

## Running it locally

Requires Node 22.12 or newer (see `.nvmrc`).

```sh
npm install
npm run dev      # localhost:4321
npm run check    # astro check — types and component diagnostics
npm run build    # static output to dist/
npm run preview  # serve the build
```

## Where the content lives

The site has no CMS and no content collections — copy sits in the components
that render it.

| What | Where |
|---|---|
| Name, email, social links | `src/consts.ts` |
| Page title, meta description, social card | `src/layouts/BaseLayout.astro` |
| Headline and introduction | `src/components/Hero.astro` |
| The four selected projects, short | `src/data/selected.ts` |
| Their own pages | `src/components/projects/` |
| The "More projects" list | `src/data/more.ts` |
| Experience and education | `src/pages/index.astro` |
| Design tokens (colour, type, spacing) | `src/styles/tokens.css` |

### Figures and their sources

A green tick next to a figure links to the line it comes from. The list is in
`src/data/claims.mjs`: repository, file and the exact text. After changing a figure
or a source repository, run

```sh
npm run check:figures
```

It looks every entry up on GitHub, fails if one is gone, and writes permanent links
and the date to `src/data/sources.json`. It checks that the page matches the
repositories. It cannot tell whether a project's own result is right.

### Diagrams

`Flow.astro` draws an architecture from a list of steps. `kind: 'model'` is a
language model and `kind: 'gate'` is a check in code that can stop the flow. Use
`gate` only where the code really stops.

`moritz-wide.jpg` is the studio portrait with its plain backdrop continued to the
left. The typeface is Archivo (SIL Open Font License), in `src/assets/fonts`.

## Interactive dashboards

Six projects link to a live dashboard served from this site under
`public/`. Each is a single self-contained HTML file that is built and published
in its own project repository and vendored in here, so serving it costs one copy
and no build step. The one exception is the Finance Data Foundation dashboard,
whose project currently lives in this repository under
`finance-data-foundation/` — see that directory's README for the pipeline that
builds it; `sync:dashboards` copies it into `public/` alongside the fetched
ones.

A vendored copy drifts, and a stale dashboard is worse than none — it shows a
reader numbers the study has already corrected. Re-sync before a release, or
whenever a source repository publishes new results:

```sh
npm run sync:dashboards
```

The script reports `updated`, `unchanged` or `FAILED to fetch` per dashboard and
exits non-zero if any fetch failed.
