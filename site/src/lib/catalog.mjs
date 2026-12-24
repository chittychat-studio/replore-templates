// Every template, read from ../templates/<slug>/ at build time: catalog-entry.json, README.md, IMAGES.md and docs/*.webp.
import fs from "node:fs";
import path from "node:path";
import { useGroup } from "./use-groups.mjs";
import { styleInfo } from "./styles.mjs";

const root = [path.resolve("../templates"), path.resolve("templates")].find((d) => fs.existsSync(d));
export const REPO = "https://github.com/chittychat-studio/replore-templates";
const read = (f) => (fs.existsSync(f) ? fs.readFileSync(f, "utf8").replace(/\r\n/g, "\n") : "");
const plain = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/[`*]/g, "").replace(/\s+/g, " ").trim();
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

export function parseReadme(md) {
  const [head, ...sections] = md.split(/\n(?=## )/);
  const title = (/^# (.+)$/m.exec(head) || ["", ""])[1];
  const intro = head.replace(/^# .+$/m, "").split(/\n\s*\n/).map((p) => p.trim()).filter((p) => p && !/^[>!-]/.test(p))[0] || "";
  const list = (re) => {
    const s = sections.find((x) => re.test(x));
    if (!s) return [];
    const items = [];
    for (const l of s.split("\n").slice(1)) {
      if (/^- /.test(l)) items.push(l.slice(2));
      else if (/^\s+\S/.test(l) && items.length) items[items.length - 1] += " " + l.trim();
    }
    return items.map(plain);
  };
  return { tagline: title.includes(":") ? cap(plain(title.slice(title.indexOf(":") + 1))) : "", intro: plain(intro), gets: list(/^## what you get/i) };
}

/** "home-1440-dark" -> which picture it is. */
export function shotRole(name) {
  const m = /^(.+?)-(\d{3,4})(?:-(.+))?$/.exec(name);
  if (!m) {
    const n = /^(home|desktop|phone)-(light|dark|phone)$/.exec(name);
    return n ? { kind: n[2] === "phone" || n[1] === "phone" ? "phone" : "home", dark: n[2] === "dark" } : { kind: "page", dark: /dark/.test(name), page: name };
  }
  const [, page, width, theme = ""] = m, dark = /dark|night/.test(theme);
  if (/part|reduced/.test(theme)) return { kind: "skip" };
  if (Number(width) < 800) return { kind: page === "home" ? "phone" : "skip", dark };
  return page === "home" ? { kind: "home", dark } : { kind: page === "hero" ? "skip" : "page", dark, page };
}

let cache;
export function getTemplates() {
  return (cache ??= fs.readdirSync(root).filter((s) => fs.existsSync(path.join(root, s, "catalog-entry.json"))).map((slug) => {
    const dir = path.join(root, slug), e = JSON.parse(read(path.join(dir, "catalog-entry.json"))), r = parseReadme(read(path.join(dir, "README.md")));
    const docs = path.join(dir, "docs");
    const shots = (fs.existsSync(docs) ? fs.readdirSync(docs) : []).filter((f) => f.endsWith(".webp")).map((f) => ({ key: `${slug}/docs/${f}`, ...shotRole(f.slice(0, -5)) })).filter((s) => s.kind !== "skip");
    const pick = (kind, dark) => shots.find((s) => s.kind === kind && s.dark === dark);
    const home = pick("home", false) || pick("home", true) || null, seen = new Set(["404", "notfound"]);
    const images = read(path.join(dir, "IMAGES.md"));
    const group = useGroup(e.category.split("/")[0].trim()), style = styleInfo(e.style);
    return {
      slug, title: e.title, category: e.category.split("/")[0].replace(/\s*\(.*?\)/, "").trim(), tags: e.tags, stack: e.stack, pages: e.pages, signature: e.signature, ...r,
      group: group.slug, style: style.name, home, dark: home && !home.dark ? pick("home", true) || null : null, phone: pick("phone", false) || pick("phone", true) || null,
      more: shots.filter((s) => s.kind === "page" && !seen.has(s.page) && seen.add(s.page)).slice(0, 4),
      photos: /pixabay|pexels/i.test(images), ai: /google flow|nano banana/i.test(images),
      plainHtml: fs.existsSync(path.join(dir, "index.html")),
      live: fs.existsSync(path.join(dir, "index.html")) || fs.existsSync(path.resolve("live", slug, "index.html")),
      code: `${REPO}/tree/main/templates/${slug}`, zip: `${REPO}/releases/latest/download/${slug}.zip`,
    };
  }));
}

/** Gallery order: one from each style in turn, so the first screen shows the range. */
export function mixed(list) {
  const by = new Map();
  for (const t of list) by.set(t.style, [...(by.get(t.style) || []), t]);
  const cols = [...by.values()], out = [];
  for (let i = 0; out.length < list.length; i++) for (const c of cols) if (c[i]) out.push(c[i]);
  return out.sort((a, b) => !a.home - !b.home);
}

export const promptFor = (t) =>
  `Use this open source website template as my starting point: ${t.code}

It is "${t.title}", a ${t.category.toLowerCase()} site built with ${t.stack}. Read its README.md, IMAGES.md and NOTICE.md first.

Before you change anything, ask me for my name or brand, what I do, my contact details, and any photos I have. Then:
1. Replace the sample brand, words, prices and people with mine. Never leave sample content or invent facts about me.
2. Keep the layout, the motion and the phone version working.
3. Swap the demo photos for mine, or tell me which ones I still need to replace.
4. Show me how to open it on my computer, then how to put it online.`;
