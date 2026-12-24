// render-art.mjs: writes the drawn garments (js/art.js) into the HTML pages, so the art shows with no
// script and when a page is opened from disk. Run after you change a colourway or a drawing:
//   node scripts/render-art.mjs
// It fills every <!--art:KIND:COLOURWAY--> ... <!--/art--> pair in the top-level *.html files, in place.
// Node 18 or newer, no dependencies. Original work for Cardzo. MIT licence.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const { DRAW, COLOURWAYS } = await import(pathToFileURL(path.join(root, "js", "art.js")).href);

for (const f of fs.readdirSync(root).filter((n) => n.endsWith(".html"))) {
  const file = path.join(root, f);
  const src = fs.readFileSync(file, "utf8");
  let n = 0;
  const out = src.replace(/<!--art:(\w+):(\w+)-->[\s\S]*?<!--\/art-->/g, (m, kind, cw) => {
    if (!DRAW[kind] || !COLOURWAYS[cw]) return m;
    n++;
    return `<!--art:${kind}:${cw}-->${DRAW[kind](COLOURWAYS[cw])}<!--/art-->`;
  });
  if (n) { fs.writeFileSync(file, out); console.log(f, n, "drawings"); }
}
