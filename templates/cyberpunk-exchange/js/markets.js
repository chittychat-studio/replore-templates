/*
  markets.js: the all-markets page (ES module). Search (press / anywhere), list filter, sortable columns, an empty
  state, and the same sample feed as the home page. A thin progress line along the top follows the scroll
  (Motion scroll) and the rows arrive with inView. Original work for Cardzo. MIT licence.
*/
import "../engine/vendor/motion/motion.js";
import { createMarket, fmtPrice, fmtVol, fmtPct } from "./market.js";

const M = globalThis.Motion;
const GN = window.GN;
const motionOk = document.documentElement.classList.contains("motion-ok");
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const market = createMarket(GN);
const tb = $("[data-rows]"), q = $("[data-q]");
let filter = "all", sortKey = "vol", dir = -1, first = true;

const spark = (p) => {
  const lo = Math.min(...p.spark), hi = Math.max(...p.spark);
  return p.spark.map((v, i) => `${i ? "L" : "M"}${(i / 23 * 120).toFixed(1)} ${(26 - ((v - lo) / (hi - lo || 1)) * 24).toFixed(1)}`).join(" ");
};
function rows() {
  const term = q.value.trim().toLowerCase();
  let ps = market.pairs.filter((p) => !term || p.sym.toLowerCase().includes(term) || p.name.toLowerCase().includes(term));
  if (filter === "up") ps = ps.filter((p) => p.chg > 0);
  if (filter === "down") ps = ps.filter((p) => p.chg < 0);
  if (filter === "new") ps = ps.filter((p) => p.tag === "new");
  ps.sort((a, b) => (sortKey === "sym" ? a.sym.localeCompare(b.sym) : a[sortKey] - b[sortKey]) * dir);
  return ps;
}
function draw() {
  const ps = rows();
  tb.textContent = "";
  ps.forEach((p) => {
    const tr = el("tr");
    const a = el("td", "pair"); const b = el("b", null, p.sym); a.append(b); if (p.tag === "new") a.append(el("span", "tagnew", "NEW")); a.append(el("small", null, p.name));
    const s = el("td"); s.innerHTML = `<svg class="spark ${p.chg >= 0 ? "is-up" : "is-down"}" viewBox="0 0 120 28" preserveAspectRatio="none" aria-hidden="true"><path d="${spark(p)}"/></svg>`;
    const go = el("td", "r"); const l = el("a", "trade-btn", "TRADE"); l.href = "index.html#ticket"; l.setAttribute("aria-label", `Trade ${p.sym}`); go.append(l);
    tr.append(a, el("td", `mono r ${p.chg >= 0 ? "up" : "down"}`, fmtPrice(p.price, p.tick)), el("td", `mono r ${p.chg >= 0 ? "up" : "down"}`, fmtPct(p.chg)), el("td", "mono r", fmtVol(p.vol)), s, go);
    tb.append(tr);
  });
  $("[data-count]").textContent = String(ps.length);
  $("[data-empty]").hidden = ps.length > 0;
  $("[data-empty-q]").textContent = q.value.trim() || filter.toUpperCase();
  if (first && motionOk) { first = false; M.animate($$("tbody tr"), { opacity: [0, 1], transform: ["translateY(10px)", "translateY(0px)"] }, { duration: 0.35, ease: [0.22, 1, 0.36, 1], delay: M.stagger(0.03) }); }
}
q.addEventListener("input", draw);
$$("[data-f]").forEach((b) => b.addEventListener("click", () => { filter = b.dataset.f; $$("[data-f]").forEach((x) => x.setAttribute("aria-selected", String(x === b))); draw(); }));
$$("[data-sort]").forEach((b) => b.addEventListener("click", () => {
  const k = b.dataset.sort; dir = k === sortKey ? -dir : (k === "sym" ? 1 : -1); sortKey = k;
  $$("th[aria-sort]").forEach((th) => th.setAttribute("aria-sort", "none"));
  b.closest("th").setAttribute("aria-sort", dir > 0 ? "ascending" : "descending");
  draw();
}));
$("[data-clear]").addEventListener("click", () => { q.value = ""; filter = "all"; $$("[data-f]").forEach((x) => x.setAttribute("aria-selected", String(x.dataset.f === "all"))); draw(); q.focus(); });
document.addEventListener("keydown", (e) => { if (e.key === "/" && !e.target.closest("input, textarea")) { e.preventDefault(); q.focus(); } });
if (location.hash === "#search") q.focus();
draw();
market.on(() => { if (document.activeElement && tb.contains(document.activeElement)) return; draw(); });
market.start(2200);
document.addEventListener("visibilitychange", () => { document.hidden ? market.stop() : market.start(2200); });
if (motionOk) {
  const bar = el("i", "mkp__progress"); bar.setAttribute("aria-hidden", "true"); document.body.append(bar);
  M.scroll((p) => { bar.style.transform = `scaleX(${p.toFixed(4)})`; });
}
