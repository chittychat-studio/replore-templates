// @ts-check
import { defineConfig } from "astro/config";

// Static output: every page, every talk page and every .ics file is written to dist/ at build
// time. Set `site` to your own domain so canonical URLs and calendar links are absolute.
export default defineConfig({
  site: "https://quorum.example.com",
  output: "static",
  trailingSlash: "ignore",
  build: { format: "directory" },
  // Talk pages and speaker pages are linked everywhere; prefetch them on hover for quick hand-offs.
  prefetch: { prefetchAll: false, defaultStrategy: "hover" },
  devToolbar: { enabled: false },
});
