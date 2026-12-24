// @ts-check
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

// Live site: https://foreverlikethemoon.com, served by Cloudflare Pages (production
// branch `main`). The custom domain is set on the Pages project, not in this repo.
// base stays unset (a subpath would prefix every internal link).
// Seo.astro emits noindex whenever `site` is not the apex.

// https://astro.build/config
export default defineConfig({
  site: "https://foreverlikethemoon.com",
  integrations: [
    sitemap({
      filter: (page) =>
        !new URL(page).pathname.replace(/\/$/, "").endsWith("/styleguide"),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
