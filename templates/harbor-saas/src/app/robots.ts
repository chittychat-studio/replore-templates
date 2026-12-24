import type { MetadataRoute } from "next";
import { site } from "@/config/site";

// Static by design; required when the opt-in demo build (DEMO_EXPORT=1) uses output: "export".
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/app", "/sign-in"] }],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
