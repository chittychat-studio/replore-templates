// The gallery is built under /templates/ and shown at replore.cardzo.co.in/templates/ by Replore's pass-through function.
import { defineConfig } from "astro/config";
import { SITE_ORIGIN, BASE } from "./src/lib/base.mjs";

export default defineConfig({
  site: SITE_ORIGIN,
  base: BASE,
  outDir: "./dist" + BASE.replace(/\/$/, ""),
  trailingSlash: "always",
  devToolbar: { enabled: false },
  vite: { build: { assetsInlineLimit: 0 }, server: { fs: { allow: [".."] } } },
});
