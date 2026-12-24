/*
  search-engine.ts: loads the index once and ranks pages and headings for a query. No library:
  every word of the query must appear somewhere in the page; titles count most, then headings,
  then the description, then the text. Shared by the dialog and the /search/ page.

  Preview the states: add ?simulate=loading or ?simulate=error to any URL.
*/

export interface IndexPage {
  t: string; // title
  u: string; // url
  s: string; // section
  d: string; // description
  h: { i: string; t: string }[]; // headings
  x: string; // text
}

export interface Hit {
  url: string;
  title: string;
  section: string;
  /** HTML, escaped, with <mark> around matches. */
  snippet: string;
  /** Set when the best match is a heading inside the page. */
  heading?: string;
  score: number;
}

let indexPromise: Promise<IndexPage[]> | null = null;

const simulate = () => new URLSearchParams(location.search).get("simulate");

export function loadIndex(): Promise<IndexPage[]> {
  if (!indexPromise) {
    const mode = simulate();
    indexPromise = (async () => {
      if (mode === "loading") await new Promise(() => {});
      if (mode === "error") throw new Error("simulated");
      // BASE_URL keeps search working when the site is served from a sub-path.
      const base = import.meta.env.BASE_URL.replace(/\/$/, "");
      const res = await fetch(`${base}/search-index.json`, { credentials: "same-origin" });
      if (!res.ok) throw new Error(`index ${res.status}`);
      return (await res.json()) as IndexPage[];
    })();
    // A failed load can be retried.
    indexPromise.catch(() => { indexPromise = null; });
  }
  return indexPromise;
}

const norm = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "");
const escapeHtml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export function terms(q: string): string[] {
  return norm(q).split(/[^a-z0-9_.@/-]+/).filter((w) => w.length > 0).slice(0, 8);
}

/** Escape, then wrap each term in <mark>. */
export function highlight(text: string, words: string[]): string {
  const safe = escapeHtml(text);
  if (!words.length) return safe;
  const re = new RegExp(`(${words.map((w) => escapeRe(escapeHtml(w))).join("|")})`, "gi");
  return safe.replace(re, "<mark>$1</mark>");
}

function snippetOf(text: string, words: string[], size = 150): string {
  const n = norm(text);
  let at = -1;
  for (const w of words) { const i = n.indexOf(w); if (i >= 0 && (at < 0 || i < at)) at = i; }
  if (at < 0) return highlight(text.slice(0, size) + (text.length > size ? "..." : ""), words);
  const start = Math.max(0, text.lastIndexOf(" ", Math.max(0, at - 50)) + 1);
  const piece = text.slice(start, start + size);
  return highlight((start > 0 ? "..." : "") + piece + (start + size < text.length ? "..." : ""), words);
}

export function query(pages: IndexPage[], q: string, limit = 12): Hit[] {
  const words = terms(q);
  if (!words.length) return [];
  const hits: Hit[] = [];
  for (const p of pages) {
    const title = norm(p.t), desc = norm(p.d), text = norm(p.x);
    const heads = p.h.map((h) => ({ ...h, n: norm(h.t) }));
    let score = 0, ok = true;
    for (const w of words) {
      let s = 0;
      if (title.includes(w)) s += title.startsWith(w) ? 14 : 10;
      if (heads.some((h) => h.n.includes(w))) s += 6;
      if (desc.includes(w)) s += 3;
      if (text.includes(w)) s += 1;
      if (s === 0) { ok = false; break; }
      score += s;
    }
    if (!ok) continue;
    hits.push({ url: p.u, title: p.t, section: p.s, snippet: snippetOf(p.d + " " + p.x, words), score });
    // A heading that matches every word becomes its own result, pointing at the anchor.
    for (const h of heads) {
      if (words.every((w) => h.n.includes(w))) {
        hits.push({ url: `${p.u}#${h.i}`, title: p.t, heading: h.t, section: p.s, snippet: snippetOf(p.x, words, 110), score: score - 1 });
      }
    }
  }
  return hits.sort((a, b) => b.score - a.score).slice(0, limit);
}

/** One result row, as HTML. Used by both the dialog and the page. */
export function hitHtml(h: Hit, words: string[], id: string, option = true): string {
  const role = option ? ` role="option" id="${id}" aria-selected="false"` : "";
  const title = h.heading
    ? `<span class="search-hit__page">${escapeHtml(h.title)}</span><span class="search-hit__title">${highlight(h.heading, words)}</span>`
    : `<span class="search-hit__title">${highlight(h.title, words)}</span>`;
  return `<li class="search-hit"${role}><a href="${escapeHtml(h.url)}" tabindex="${option ? -1 : 0}">
    <span class="search-hit__meta">${escapeHtml(h.section)}</span>
    <span class="search-hit__head">${title}</span>
    <span class="search-hit__snippet">${h.snippet}</span>
  </a></li>`;
}
