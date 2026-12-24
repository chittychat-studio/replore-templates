import { abs } from "../lib/base.mjs";
import { getTemplates } from "../lib/catalog.mjs";
export const GET = () => new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${["/", "/licence/", ...getTemplates().map((t) => `/t/${t.slug}/`)].map((p) => `  <url><loc>${abs(p)}</loc></url>`).join("\n")}\n</urlset>\n`, { headers: { "Content-Type": "application/xml" } });
