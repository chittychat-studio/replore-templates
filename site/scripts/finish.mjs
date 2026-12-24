// After astro build: the live copies of the templates, and the files Cloudflare Pages reads from the upload's root.
import fs from "node:fs";
import path from "node:path";
const dist = path.resolve("dist"), out = path.join(dist, "templates"), src = path.resolve("../templates");
if (!fs.existsSync(path.join(out, "index.html"))) throw new Error("run astro build first");
fs.rmSync(path.join(out, "live"), { recursive: true, force: true });
let n = 0;
for (const slug of fs.readdirSync(src)) {
  const built = path.resolve("live", slug);   // Next.js and Astro templates: a static build made by scripts/build-live.mjs
  const from = fs.existsSync(path.join(src, slug, "index.html")) ? path.join(src, slug) : fs.existsSync(built) ? built : "";
  if (!from) continue;
  // a built template is copied whole (its fonts sit in _next/static/media, its pages may sit in /docs); a plain one leaves out what is not part of the site
  fs.cpSync(from, path.join(out, "live", slug), { recursive: true, filter: (f) => from === built || !/(^|[\\/])(docs|tools|media|node_modules|\.git[a-z]*)$|\.(md|json)$/.test(path.relative(from, f)) || /[\\/](assets|data)[\\/].*\.json$/.test(f) });
  n++;
}
fs.writeFileSync(path.join(dist, "_headers"), `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  X-Frame-Options: SAMEORIGIN

/templates/_astro/*
  Cache-Control: public, max-age=31536000, immutable

/templates/live/*
  X-Robots-Tag: noindex
`);
fs.writeFileSync(path.join(dist, "_redirects"), ["/ /templates/ 302", ...["all", "pricing", "refunds", "thanks", "faq", "about"].map((p) => `/templates/${p}/ /templates/ 301`)].join("\n") + "\n");
fs.copyFileSync(path.join(out, "404.html"), path.join(dist, "404.html"));
console.log(`${n} live templates copied`);
