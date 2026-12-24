import type { MetadataRoute } from "next";
import { products, store } from "@/config/store";

// Static by design; required when the opt-in demo build (DEMO_EXPORT=1) uses output: "export".
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/shop", "/about", "/shipping-returns"].map((p) => ({ url: `${store.url}${p}` }));
  const items = products.map((p) => ({ url: `${store.url}/products/${p.slug}` }));
  return [...pages, ...items];
}
