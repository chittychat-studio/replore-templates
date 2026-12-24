/*
  /search-index.json: every docs page, its headings and its readable text, written at build
  time. The search dialog and the search page fetch it once, on first use (about 20 kB for the
  sample docs). Code samples are left out to keep it small.
*/
import type { APIRoute } from "astro";
import { docUrl, headingsOf, orderedDocs, plain, plainText, sectionTitle, withBase } from "../lib/docs";
import { releases } from "../content";

// Links in the index carry the base path (docUrl and withBase add it), so they work when the
// site lives under a sub-path.

export const GET: APIRoute = () => {
  const pages = orderedDocs().map((d) => ({
    t: d.title,
    u: docUrl(d.slug),
    s: sectionTitle(d.section),
    d: d.description,
    h: headingsOf(d.blocks).map((h) => ({ i: h.id, t: h.text })),
    x: plainText(d.blocks),
  }));
  pages.push({
    t: "Changelog",
    u: withBase("/changelog/"),
    s: "Project",
    d: "Every release, newest first.",
    h: releases.map((r) => ({ i: `v${r.version.replace(/\./g, "-")}`, t: `${r.version}: ${r.title}` })),
    x: releases.map((r) => `${r.title} ${plain(r.summary)} ${r.changes.map((c) => plain(c.text)).join(" ")}`).join(" "),
  });
  return new Response(JSON.stringify(pages), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
};
