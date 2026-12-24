// @ts-check
import { defineConfig } from "astro/config";

// Static output: every page, every docs page, the changelog feed and the hero's fallback
// drawings are written to dist/ at build time. Set `site` to your own domain so canonical URLs
// and the feed's links are absolute.
export default defineConfig({
  site: "https://tern.example",
  output: "static",
  trailingSlash: "ignore",
  build: { format: "directory" },
  prefetch: { prefetchAll: false, defaultStrategy: "hover" },
  devToolbar: { enabled: false },
});
