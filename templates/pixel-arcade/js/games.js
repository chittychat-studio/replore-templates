/*
  games.js: the floor map page. Draws the arch from content.js (bar, booths, door, every cabinet and pinball
  table), lists the games with search and genre filters (with an empty state), and links the two: pick a game and
  its cabinets blink on the map (CSS steps), click a cabinet and its game is picked. The hash (#ferry) picks a game.
  Motion fades the list as it filters; reveals come from shell.js. Scroll: the map zooms in to full size as it
  comes up the screen, in whole 2 percent steps (shell.js pixelScroll).
  Original work for Cardzo. MIT licence.
*/
import { GAMES, GENRES } from "./content.js";
import { $, $$, reduced, M, esc, pixelScroll } from "./shell.js";

const NS = "http://www.w3.org/2000/svg";
const map = $("[data-map]");
const el = (tag, attrs, parent = map) => { const n = document.createElementNS(NS, tag); Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v)); parent.appendChild(n); return n; };
// the room
el("rect", { x: 0, y: 0, width: 24, height: 12, fill: "#22191A" });
for (let y = 0; y < 12; y++) for (let x = 0; x < 24; x++) if ((x + y) % 2 === 0) el("rect", { x, y, width: 1, height: 1, fill: "#2A1F21" });
el("rect", { x: 22, y: 4, width: 2, height: 8, fill: "#8A4B2A" });
el("text", { x: 23, y: 8.2, "font-size": 0.7, fill: "#F7EAD3", "text-anchor": "middle", transform: "rotate(-90 23 8)" }).textContent = "BAR";
[5, 7, 9].forEach((y) => { el("rect", { x: 0.15, y, width: 1.4, height: 1.4, fill: "#3A1F35" }); });
el("text", { x: 0.2, y: 4.6, "font-size": 0.45, fill: "#CDBFA9" }).textContent = "BOOTHS";
el("rect", { x: 10, y: 11.6, width: 3, height: 0.4, fill: "#9BE25A" });
el("text", { x: 11.5, y: 11.35, "font-size": 0.6, fill: "#9BE25A", "text-anchor": "middle" }).textContent = "DOOR";
// the cabinets
const cabs = {};
GAMES.forEach((g) => {
  const grp = el("g", { class: "cab", "data-id": g.id, tabindex: "-1" });
  const pin = g.genre === "Pinball";
  for (let i = 0; i < g.cabs; i++) {
    const x = g.cell[0] + i, y = g.cell[1];
    el("rect", { x: x + 0.07, y: y + 0.07, width: 0.86, height: pin ? 1.86 : 0.86, fill: g.bg, stroke: "#000", "stroke-width": 0.06 }, grp);
    el("rect", { x: x + 0.25, y: y + 0.2, width: 0.5, height: 0.3, fill: g.ink }, grp);
  }
  el("text", { x: g.cell[0] + g.cabs / 2, y: g.cell[1] + (pin ? 2.6 : 1.7), "font-size": 0.42, fill: "#F7EAD3", "text-anchor": "middle" }, grp).textContent = g.name.toUpperCase();
  cabs[g.id] = grp;
});

// the list
const list = $("[data-list]"), empty = $("[data-empty]"), search = $("[data-search]"), genresEl = $("[data-genres]");
let genre = "All", pick = null;
genresEl.innerHTML = GENRES.map((x) => `<button type="button" aria-pressed="${x === genre}" data-genre-btn="${x}">${x}</button>`).join("");
function draw() {
  const q = search.value.trim().toLowerCase();
  const rows = GAMES.filter((g) => (genre === "All" || g.genre === genre) && (!q || g.name.toLowerCase().includes(q) || g.genre.toLowerCase().includes(q)));
  list.innerHTML = rows.map((g) => `<li><button type="button" data-g="${g.id}" aria-pressed="${g.id === pick}"><i style="background:${g.bg}"></i><b>${esc(g.name.toUpperCase())}</b><small>${g.genre.toUpperCase()} / ${g.cabs}</small></button></li>`).join("");
  empty.hidden = rows.length > 0;
  const ids = new Set(rows.map((g) => g.id));
  Object.entries(cabs).forEach(([id, g]) => g.classList.toggle("is-dim", !ids.has(id)));
  if (!reduced && M()) M().animate(list.children, { opacity: [0, 1], transform: ["translateX(-8px)", "translateX(0px)"] }, { duration: 0.2, delay: M().stagger(0.03) });
}
function choose(id) {
  pick = id;
  $$("[data-g]", list).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.g === id)));
  Object.entries(cabs).forEach(([k, g]) => { g.classList.remove("is-hot"); if (k === id) { void g.getBoundingClientRect(); g.classList.add("is-hot"); } });
  try { history.replaceState(null, "", "#" + id); } catch (e) { /* file:// */ }
}
draw();
list.addEventListener("click", (e) => { const b = e.target.closest("[data-g]"); if (b) choose(b.dataset.g); });
map.addEventListener("click", (e) => { const g = e.target.closest(".cab"); if (g) { search.value = ""; genre = "All"; $$("[data-genre-btn]", genresEl).forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.genreBtn === "All"))); draw(); choose(g.dataset.id); } });
search.addEventListener("input", draw);
genresEl.addEventListener("click", (e) => { const b = e.target.closest("[data-genre-btn]"); if (!b) return; genre = b.dataset.genreBtn; $$("[data-genre-btn]", genresEl).forEach((x) => x.setAttribute("aria-pressed", String(x === b))); draw(); });
const start = location.hash.slice(1);
if (cabs[start]) choose(start);

// scroll: the map zooms to full size as it comes up the screen (the reveal moves .pa-map, so this scales its svg)
pixelScroll("[data-map]", (p) => `scale(${(0.9 + Math.round(p * 5) * 0.02).toFixed(2)})`, { target: ".pa-mapwrap", offset: ["start end", "start 40%"] });
