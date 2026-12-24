import type { MetadataRoute } from "next";
import { posts, site } from "@/config/site";

// Static by design; required when the opt-in demo build (DEMO_EXPORT=1) uses output: "export".
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/pricing", "/changelog", "/blog"].map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }));
  const articles = posts.map((p) => ({
    url: `${site.url}/blog/${p.slug}`,
    lastModified: new Date(`${p.date}T00:00:00Z`),
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));
  return [...pages, ...articles];
}
