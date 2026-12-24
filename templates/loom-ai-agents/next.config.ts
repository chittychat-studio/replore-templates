import type { NextConfig } from "next";

// Opt-in static demo for the Cardzo gallery storefront (gallery/site/scripts/build-demos.mjs).
// DEMO_EXPORT=1 builds a static export under a sub-path, for example
//   DEMO_EXPORT=1 DEMO_BASE_PATH=/demo/loom-ai-agents next build   ->  static files in out/
// It writes to .next-demo so a normal build's .next is left alone. Without DEMO_EXPORT this file
// behaves exactly as before.
const demo = process.env.DEMO_EXPORT === "1";
const demoBasePath = process.env.DEMO_BASE_PATH || "/demo/loom-ai-agents";

const demoConfig: NextConfig = {
  // Static export: no server, so headers() is left out (the storefront host sets headers).
  output: "export",
  basePath: demoBasePath,
  trailingSlash: true,
  images: { unoptimized: true },
  distDir: ".next-demo",
};

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  ...(demo ? demoConfig : {
    async headers() {
      return [
        {
          source: "/:path*",
          headers: [
            { key: "X-Content-Type-Options", value: "nosniff" },
            { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
            { key: "X-Frame-Options", value: "DENY" },
            { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          ],
        },
      ];
    },
  }),
};

export default nextConfig;
