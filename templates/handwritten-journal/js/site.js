/*
  site.js: shared behaviour for every Linewise page: theme toggle, header, phone menu, pen marks drawn in with
  anime.js, per-section reveals with Motion's inView (rise 20px and fade, about 400ms, 60ms apart), the toast, and
  the handwriting effect used by the hero, the try-it notebook and the 404 page.
*/
import { animate, stagger } from "../vendor/anime/anime.esm.min.js";
import { initThemeToggle } from "../engine/motion/view-transitions.js";
import { SWIPE, arrow, NIB } from "./doodles.js";

export const M = window.Motion;
export const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const EASE = [0.22, 1, 0.36, 1];
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

initThemeToggle($("[data-theme-toggle]"));
const mast = $("#masthead");
const onScroll = () => mast && mast.classList.toggle("is-solid", window.scrollY > 10);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });
const menuBtn = $("[data-menu]");
if (menuBtn) {
  const nav = $(".nav");
  const set = (open) => { menuBtn.setAttribute("aria-expanded", String(open)); nav.classList.toggle("is-open", open); };
  menuBtn.addEventListener("click", () => set(menuBtn.getAttribute("aria-expanded") !== "true"));
  $$(".nav a").forEach((a) => a.addEventListener("click", () => set(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") set(false); });
}

/* Marks placed in the markup. */
$$("[data-swipe]").forEach((el) => (el.outerHTML = SWIPE));
$$("[data-arrow]").forEach((el) => (el.outerHTML = arrow(el.dataset.arrow || "dl")));

export function pend(root = document) { if (!reduced) $$(".pen", root).forEach((p) => p.setAttribute("data-pending", "")); }
export function drawPens(paths, { duration = 600, each = 120, start = 0 } = {}) {
  if (!paths.length) return;
  if (reduced) { paths.forEach((p) => p.removeAttribute("data-pending")); return; }
  animate(paths, { strokeDashoffset: [1, 0], duration, delay: stagger(each, { start }), ease: "inOutQuad", onBegin: () => paths.forEach((p) => p.removeAttribute("data-pending")) });
}
export function swipeIn(root, delay = 0) {
  const s = $$(".swipe", root);
  if (reduced || !M) return;
  s.forEach((el, i) => M.animate(el, { scaleX: [0, 1] }, { duration: 0.45, delay: delay + i * 0.15, ease: EASE }));
}

/* Toast. */
const toastEl = $("[data-toast]");
let tt = 0;
export function toast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  clearTimeout(tt);
  if (reduced || !M) toastEl.style.opacity = 1; else M.animate(toastEl, { opacity: [0, 1], y: [8, 0] }, { duration: 0.2 });
  tt = setTimeout(() => (reduced || !M ? (toastEl.style.opacity = 0) : M.animate(toastEl, { opacity: 0 }, { duration: 0.2 })), 2400);
}

/* Handwriting: the line appears letter by letter while a nib rides along the end of the ink.
   Returns a promise that resolves when the line is written. */
export function write(box, text, { perChar = 45, delay = 0 } = {}) {
  const p = $(".writing__text", box), nib = $(".writing__nib", box);
  if (nib && !nib.innerHTML) nib.innerHTML = NIB;
  p.innerHTML = [...text].map((ch) => `<span class="ch">${esc(ch)}</span>`).join("");
  p.setAttribute("aria-label", text);
  const chars = $$(".ch", p);
  if (reduced || !chars.length) { if (nib) nib.style.opacity = 0; return Promise.resolve(); }
  chars.forEach((c) => (c.style.opacity = 0));
  const b = box.getBoundingClientRect();
  const pts = chars.map((c) => { const r = c.getBoundingClientRect(); return [r.right - b.left, r.bottom - b.top]; });
  return new Promise((resolve) => {
    animate(chars, { opacity: [0, 1], duration: 140, delay: stagger(perChar, { start: delay }), ease: "out(2)" });
    if (!nib) { setTimeout(resolve, delay + chars.length * perChar + 200); return; }
    // the nib's point is its bottom-left corner; keyframes every few letters keep it on the ink
    const step = Math.max(1, Math.round(chars.length / 24));
    const kx = [], ky = [];
    for (let i = 0; i < pts.length; i += step) { kx.push({ to: pts[i][0], duration: perChar * step }); ky.push({ to: pts[i][1] - 38, duration: perChar * step }); }
    animate(nib, { translateX: [{ to: pts[0][0], duration: 0 }, ...kx], translateY: [{ to: pts[0][1] - 38, duration: 0 }, ...ky], delay, ease: "linear" });
    animate(nib, { opacity: [{ to: 1, duration: 150 }, { to: 1, duration: chars.length * perChar }, { to: 0, duration: 300 }], delay });
    setTimeout(resolve, delay + chars.length * perChar + 350);
  });
}

/* Reveals: each section's parts once; then its pen marks draw and its marker swipes go on. */
export function watch(root = document) {
  $$(".head .pen, h2 .pen, .plan .pen", root).forEach((p) => { if (!reduced) p.setAttribute("data-pending", ""); });
  const groups = new Map();
  $$("[data-reveal]", root).forEach((el) => {
    const host = el.closest("section") || document.body;
    if (!groups.has(host)) groups.set(host, []);
    groups.get(host).push(el);
  });
  $$("section", root).forEach((s) => { if (!groups.has(s) && !s.classList.contains("hero")) groups.set(s, []); });
  groups.forEach((els, host) => {
    if (host.classList.contains("hero")) return;
    if (!reduced) $$(".swipe", host).forEach((s) => (s.style.transform = "scaleX(0)"));
    const go = () => {
      if (reduced || !M) els.forEach((el) => (el.style.opacity = 1));
      else els.forEach((el, i) => M.animate(el, { opacity: [0, 1], y: [20, 0] }, { duration: 0.4, delay: i * 0.06, ease: EASE }));
      swipeIn(host, 0.3);
      drawPens($$(".head .pen, h2 .pen, .plan .pen", host), { start: 300, each: 90 });
    };
    if (reduced || !M) go(); else M.inView(host, go, { amount: 0.15 });
  });
}
