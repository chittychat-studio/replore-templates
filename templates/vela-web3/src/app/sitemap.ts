import type { MetadataRoute } from "next";
import { proposals, site } from "@/content/site";

// Static by design; required when the opt-in demo build (DEMO_EXPORT=1) uses output: "export".
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/validators", "/ecosystem", "/governance"].map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }));
  const props = proposals.map((p) => ({
    url: `${site.url}/governance/${p.id}`,
    lastModified: new Date(`${p.opened}T00:00:00Z`),
    changeFrequency: "daily" as const,
    priority: 0.5,
  }));
  return [...pages, ...props];
}
