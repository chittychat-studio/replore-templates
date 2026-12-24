/*
  docs.ts: helpers shared by the pages. Builds the sidebar tree, page order, headings, the
  inline mark-up from src/types.ts, plain text for search, and dates.
*/
import { docs, sections } from "../content";
import type { Block, DocPage, Inline } from "../types";

/*
  Every internal link goes through withBase, so the site works when it is served from a
  sub-path (set `base` in astro.config.mjs, for example "/demo/nimbus-docs"). Content in
  src/content.ts keeps plain site paths like "/docs/quick-start/"; the base is added when the
  link is written into the page. Full URLs, anchors and query links are left as they are.
*/
const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");
export const withBase = (href: string) => (href.startsWith("/") && !href.startsWith("//") ? BASE + href : href);

export const docUrl = (slug: string) => withBase(slug ? `/docs/${slug}/` : "/docs/");

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[`*]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Sections with their pages, in content order. Sections with no pages are left out. */
export function navTree() {
  return sections
    .map((s) => ({ ...s, pages: docs.filter((d) => d.section === s.id) }))
    .filter((s) => s.pages.length > 0);
}

/** Every page in sidebar order. */
export function orderedDocs(): DocPage[] {
  return navTree().flatMap((s) => s.pages);
}

export function sectionTitle(id: string): string {
  return sections.find((s) => s.id === id)?.title ?? "";
}

export function neighbours(slug: string) {
  const all = orderedDocs();
  const i = all.findIndex((d) => d.slug === slug);
  return { prev: i > 0 ? all[i - 1] : undefined, next: i >= 0 && i < all.length - 1 ? all[i + 1] : undefined };
}

export interface Heading {
  depth: 2 | 3;
  text: string;
  id: string;
}

/** h2 and h3 blocks with unique ids (an explicit id wins; repeats get -2, -3). */
export function headingsOf(blocks: Block[]): Heading[] {
  const seen = new Map<string, number>();
  const out: Heading[] = [];
  for (const b of blocks) {
    if (b.type !== "h2" && b.type !== "h3") continue;
    let id = b.id ?? slugify(b.text);
    const n = seen.get(id) ?? 0;
    seen.set(id, n + 1);
    if (n > 0) id = `${id}-${n + 1}`;
    out.push({ depth: b.type === "h2" ? 2 : 3, text: b.text, id });
  }
  return out;
}

const escapeHtml = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Only site paths, in-page anchors and https links are allowed in content links. */
const safeHref = (href: string) => (/^(\/|#|https:\/\/)/.test(href) ? href : "#");

/** Inline marks to HTML: `code`, **strong**, [label](href). Everything else is escaped. */
export function inline(text: Inline): string {
  return text
    .split(/(`[^`]+`)/g)
    .map((part) => {
      if (part.startsWith("`") && part.endsWith("`") && part.length > 1) {
        return `<code>${escapeHtml(part.slice(1, -1))}</code>`;
      }
      return escapeHtml(part)
        .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
        .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label: string, href: string) => {
          const h = safeHref(href.replace(/&amp;/g, "&"));
          const external = h.startsWith("https://");
          return `<a href="${escapeHtml(withBase(h))}"${external ? ' rel="noopener"' : ""}>${label}</a>`;
        });
    })
    .join("");
}

/** Inline marks removed: for search text and meta descriptions. */
export function plain(text: Inline): string {
  return text.replace(/`([^`]+)`/g, "$1").replace(/\*\*(.+?)\*\*/g, "$1").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
}

/** The readable text of a page, for the search index. Code is left out. */
export function plainText(blocks: Block[]): string {
  const parts: string[] = [];
  for (const b of blocks) {
    switch (b.type) {
      case "p": case "h2": case "h3": parts.push(plain(b.text)); break;
      case "callout": if (b.title) parts.push(b.title); parts.push(plain(b.text)); break;
      case "list": parts.push(...b.items.map(plain)); break;
      case "steps": for (const s of b.items) { parts.push(s.title); if (s.text) parts.push(plain(s.text)); } break;
      case "table": parts.push(...b.rows.map((r) => r.map(plain).join(" "))); break;
      case "params": for (const p of b.items) parts.push(`${p.name} ${plain(p.text)}`); break;
      case "cards": for (const c of b.items) parts.push(`${c.title} ${c.text}`); break;
      default: break;
    }
  }
  return parts.join(" ").replace(/\s+/g, " ").trim();
}

/** A rough reading time: 220 words a minute, code counted at half speed. */
export function readMinutes(blocks: Block[]): number {
  const words = plainText(blocks).split(" ").length;
  const codeLines = blocks.reduce((n, b) => n + (b.type === "code" ? b.code.split("\n").length : 0), 0);
  return Math.max(1, Math.round((words + codeLines * 8) / 220));
}

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));
}
