// Astro configuration for the Alder restaurant template.
// Change `site` to your own domain: it is used for canonical links and the sitemap-ready URLs.
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://alder.example",
  output: "static",
  trailingSlash: "ignore",
  build: {
    format: "directory",
    inlineStylesheets: "auto",
  },
  devToolbar: { enabled: false },
});
