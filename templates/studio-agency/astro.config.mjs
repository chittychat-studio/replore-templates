// Astro configuration. Static output: `npm run build` writes plain files to dist/.
// Set `site` to your real address before you deploy (used for canonical links and the sitemap-free
// <link rel="canonical">). If the site lives in a sub-folder (for example GitHub Pages project
// sites), also set `base: "/your-folder"`; every link in the template goes through `url()` in
// src/data/paths.ts, so it follows `base` automatically.
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://studio.example.com",
  output: "static",
  trailingSlash: "ignore",
  build: {
    format: "directory",
    inlineStylesheets: "auto",
  },
  // No client-side router: pages are real documents and cross-document view transitions
  // (CSS @view-transition) carry the project image from card to case study where supported.
  prefetch: false,
  devToolbar: { enabled: false },
});
