# Foreverlikethemoon

Static Astro site and order API, live at
[foreverlikethemoon.com](https://foreverlikethemoon.com) on Cloudflare Pages.

The stack is pinned — see [`DECISIONS.md`](DECISIONS.md) for the locked versions and why.
Pin every dependency exactly; no floating ranges.

## Local development

Use the Node version in `.nvmrc` (`nvm use`).

```sh
npm install
npm run dev
```

| Command                | Purpose                            |
| ---------------------- | ---------------------------------- |
| `npm run dev`          | Dev server                         |
| `npm run build`        | Production build to `dist/`        |
| `npm run preview`      | Serve the production build locally |
| `npm run check`        | `astro check` (TypeScript)         |
| `npm run lint`         | ESLint                             |
| `npm run format:check` | Prettier check                     |
| `npm run format`       | Prettier write                     |

## Deploy

The site and its API deploy on Cloudflare Pages.

- Every push builds. `main` is production (`foreverlikethemoon.com`); other branches get preview URLs on `foreverlikethemoon.pages.dev`.
- The order API is Pages Functions in `functions/`. `wrangler.toml` holds the R2 binding and public vars; secrets are set on the Pages project, never in the repo.
- `astro.config.mjs` sets `site` to `https://foreverlikethemoon.com` and does **not** set `base`.
- Pull requests run `.github/workflows/ci.yml`: `astro check`, ESLint, `prettier --check` and the order API tests. CI never deploys.
