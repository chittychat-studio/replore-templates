// @ts-check
import { defineConfig } from "astro/config";

// Static output: every page and every advisory is written to dist/ at build time.
// Set `site` to your own domain so canonical URLs are absolute.
export default defineConfig({
  site: "https://ward.example.com",
  output: "static",
  trailingSlash: "ignore",
  build: { format: "directory" },
  prefetch: { prefetchAll: false, defaultStrategy: "hover" },
  devToolbar: { enabled: false },
});
