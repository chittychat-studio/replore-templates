/*
  shell.js: shared by every page.
    - pixel icons: any [data-icon] gets its 12 by 12 sprite from content.js as crisp SVG rects;
    - the phone menu;
    - Motion scroll work (owner rule): the header progress bar follows page scroll (scroll()), and every
      [data-reveal] block rises 20px and fades in once as it enters (inView), its children staggered 60ms;
    - pixelScroll(): a scroll-linked move in whole 4px steps, like a sprite, for each section's own behaviour.
  Transform and opacity only. Reduced motion: everything shows in its final state, the bar still tracks scroll
  (it is a position indicator, not decoration) but without easing.
  Original work for Cardzo. MIT licence.
*/
import { ICONS, PALETTE, HOURS } from "./content.js";

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
export const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
export const M = () => window.Motion;
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
document.documentElement.classList.add("ready");

/* ---------- pixel icons ---------- */
export function iconSVG(name, size = 48) {
  const rows = ICONS[name];
  if (!rows) return "";
  let r = "";
  rows.forEach((row, y) => [...row].forEach((ch, x) => { if (ch !== ".") r += `<rect x="${x}" y="${y}" width="1" height="1" fill="${PALETTE[ch]}"/>`; }));
  return `<svg class="pa-icon" viewBox="0 0 12 12" width="${size}" height="${size}" shape-rendering="crispEdges" aria-hidden="true">${r}</svg>`;
}
export function paintIcons(root = document) { $$("[data-icon]", root).forEach((el) => { if (!el.firstElementChild) el.innerHTML = iconSVG(el.dataset.icon); }); }
paintIcons();

/* ---------- hours ---------- */
export const fmtH = (h) => `${String(Math.floor(h) % 24).padStart(2, "0")}:${String(Math.round((h % 1) * 60)).padStart(2, "0")}`;
export function openState(now = new Date()) {
  const d = now.getDay(), h = now.getHours() + now.getMinutes() / 60, today = HOURS[d], yest = HOURS[(d + 6) % 7];
  if (yest.close > 24 && h < yest.close - 24) return { open: true, until: yest.close };
  if (h >= today.open && h < today.close) return { open: true, until: today.close };
  return { open: false, opensAt: h < today.open ? today.open : HOURS[(d + 1) % 7].open, tomorrow: h >= today.open };
}

/* ---------- phone menu ---------- */
const menuBtn = $("[data-menu]");
menuBtn?.addEventListener("click", () => {
  const open = menuBtn.getAttribute("aria-expanded") !== "true";
  menuBtn.setAttribute("aria-expanded", String(open));
  $(".pa-head")?.classList.toggle("is-open", open);
});
$$("#pa-nav a").forEach((a) => a.addEventListener("click", () => { menuBtn?.setAttribute("aria-expanded", "false"); $(".pa-head")?.classList.remove("is-open"); }));
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menuBtn?.getAttribute("aria-expanded") === "true") { menuBtn.click(); menuBtn.focus(); } });

/* ---------- scroll: progress bar and reveals ---------- */
/* Scroll-linked, in whole 4px steps (pixel look). place(p, el, i) returns a transform for progress p (0..1).
   Reduced motion or no Motion: nothing is set, the element stays in its final CSS place. */
export const snap = (v, s = 4) => Math.round(v / s) * s;
export function pixelScroll(sel, place, { target, offset = ["start end", "end start"] } = {}) {
  const mo = M();
  const els = typeof sel === "string" ? $$(sel) : [sel].filter(Boolean);
  if (!mo || !mo.scroll || reduced || !els.length) return;
  const t = typeof target === "string" ? $(target) : target || els[0];
  if (!t) return;
  mo.scroll((p) => els.forEach((el, i) => { el.style.transform = place(p, el, i); }), { target: t, offset });
}
/* ---------- footer skyline, drawn once; its two layers part as the footer scrolls in ---------- */
function skyline(el, seed, color, lit, minH, maxH) {
  let r = seed, x = 0, s = "";
  const rnd = () => ((r = (r * 9301 + 49297) % 233280) / 233280);
  while (x < 360) {
    const w = 10 + Math.floor(rnd() * 18), h = minH + Math.floor(rnd() * (maxH - minH));
    s += `<rect x="${x}" y="${60 - h}" width="${w}" height="${h}" fill="${color}"/>`;
    for (let wy = 60 - h + 3; wy < 58; wy += 4) for (let wx = x + 2; wx < x + w - 2; wx += 3) if (rnd() < lit) s += `<rect x="${wx}" y="${wy}" width="1" height="2" fill="${rnd() < 0.5 ? "#FFC43D" : "#F7EAD3"}"/>`;
    x += w + (rnd() < 0.3 ? 2 : 0);
  }
  el.innerHTML = s;
}
const far = $("[data-sky-far]"), near = $("[data-sky-near]");
if (far && near) { skyline(far, 11, "#2A3A7A", 0.12, 18, 44); skyline(near, 29, "#0B0F2A", 0.2, 10, 30); }

function boot() {
  const mo = M();
  if (mo && !reduced && far && near) {
    mo.scroll((p) => { far.style.transform = `translateY(${((1 - p) * 26).toFixed(1)}px)`; near.style.transform = `translateY(${((1 - p) * 10).toFixed(1)}px)`; }, { target: $(".pa-foot"), offset: ["start end", "end end"] });
  }
  const bar = $("[data-progress]");
  if (mo && bar) mo.scroll((p) => { bar.style.transform = `scaleX(${p.toFixed(4)})`; });
  if (!mo || reduced) return;
  $$("[data-reveal]").forEach((el) => {
    const kids = el.children.length > 1 && el.children.length < 12 ? Array.from(el.children) : [el];
    kids.forEach((k) => { k.style.opacity = "0"; k.style.transform = "translateY(20px)"; });
    mo.inView(el, () => {
      mo.animate(kids, { opacity: [0, 1], transform: ["translateY(20px)", "translateY(0px)"] }, { duration: 0.4, delay: mo.stagger(0.06), ease: [0.22, 1, 0.36, 1] });
    }, { amount: 0.2 });
  });
}
if (window.Motion) boot(); else window.addEventListener("load", boot, { once: true });
