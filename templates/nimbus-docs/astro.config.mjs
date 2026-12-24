// @ts-check
import { defineConfig } from "astro/config";

// Static output: every docs page, the changelog, the search page and the search index are
// written to dist/ at build time. Set `site` to your own domain so canonical links are absolute.
//
// Serving the docs from a sub-path (for example https://example.com/docs/)? Set `base`, or build
// with BASE_PATH=/docs npm run build. Every internal link goes through withBase() in
// src/lib/docs.ts, so pages, search and the favicon all follow it.
export default defineConfig({
  site: "https://docs.nimbus.example.com",
  base: process.env.BASE_PATH || "/",
  output: "static",
  trailingSlash: "ignore",
  build: { format: "directory" },
  // Docs readers move page to page; prefetch the next page on hover.
  prefetch: { prefetchAll: false, defaultStrategy: "hover" },
  devToolbar: { enabled: false },
});
