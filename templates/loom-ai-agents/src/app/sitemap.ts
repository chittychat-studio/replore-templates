import type { MetadataRoute } from "next";
import { agents, site } from "@/config/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/agents", "/pricing"].map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly" as const }));
  const agentPages = agents.map((a) => ({ url: `${site.url}/agents/${a.slug}`, changeFrequency: "monthly" as const }));
  return [...pages, ...agentPages];
}
