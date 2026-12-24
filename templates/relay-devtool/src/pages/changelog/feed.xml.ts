/*
  The changelog as an RSS 2.0 feed at /changelog/feed.xml, written at build time from content.ts.
  No dependency: the XML is small enough to write by hand.
*/
import type { APIRoute } from "astro";
import { changelog, site } from "../../content";
import { escapeHtml, plain } from "../../lib/inline";

export const GET: APIRoute = ({ site: astroSite }) => {
  const base = astroSite ?? new URL(site.url);
  const link = new URL("/changelog/", base).href;
  const items = changelog.releases
    .map((r) => {
      const url = `${link}#v${r.version.replace(/\./g, "-")}`;
      const body = [plain(r.text), ...r.changes.map((c) => `${c.kind}: ${plain(c.text)}`)].join("\n");
      return `<item><title>${escapeHtml(`${r.version}: ${r.title}`)}</title><link>${url}</link><guid>${url}</guid><pubDate>${new Date(`${r.date}T12:00:00Z`).toUTCString()}</pubDate><description>${escapeHtml(body)}</description></item>`;
    })
    .join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${escapeHtml(`${site.name} changelog`)}</title><link>${link}</link><description>${escapeHtml(plain(changelog.lead))}</description><language>en</language>${items}</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
};
