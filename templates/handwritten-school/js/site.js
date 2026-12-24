/*
  site.js: shared behaviour for every Wren Lane page: theme toggle, header, phone menu, the teacher's felt-tip marks
  (rings, ruler lines, arrows) drawn in with anime.js as they arrive, and per-section reveals with Motion's inView
  (parts rise 20px and fade, about 400ms, 60ms apart). Transform, opacity and SVG line drawing only; reduced motion
  shows everything finished.
*/
import { animate, stagger } from "../vendor/anime/anime.esm.min.js";
import { initThemeToggle } from "../engine/motion/view-transitions.js";
import { SCHOOL } from "./content.js";
import { RING, RULER, ARROW } from "./drawing.js";

export const M = window.Motion;
export const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const EASE = [0.22, 1, 0.36, 1];
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
export const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const parse = (s) => new Date(s + "T12:00:00");
export const nice = (d, opts = { weekday: "long", day: "numeric", month: "long" }) => d.toLocaleDateString("en-GB", opts);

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
$$("[data-ring]").forEach((el) => (el.outerHTML = RING));
$$("[data-ruler]").forEach((el) => (el.outerHTML = RULER));
$$("[data-arrow]").forEach((el) => (el.outerHTML = ARROW));

/* Draw felt-tip paths in (anime.js line drawing, pathLength 1). */
export function drawMarks(paths, { duration = 600, each = 140, start = 0 } = {}) {
  if (!paths.length) return;
  if (reduced) { paths.forEach((p) => p.removeAttribute("data-pending")); return; }
  animate(paths, { strokeDashoffset: [1, 0], duration, delay: stagger(each, { start }), ease: "inOutQuad", onBegin: () => paths.forEach((p) => p.removeAttribute("data-pending")) });
}
export function pend(root = document) { if (!reduced) $$(".draw", root).forEach((p) => p.setAttribute("data-pending", "")); }

/* Footer address. */
const fa = $("[data-footer-addr]");
if (fa) fa.textContent = `${SCHOOL.address.join(", ")}. ${SCHOOL.phone}, ${SCHOOL.email}`;

/* Reveals: each section's parts once, then its felt-tip marks draw in. */
export function watch(root = document) {
  pend(root);
  const groups = new Map();
  $$("[data-reveal], [data-rise]", root).forEach((el) => {
    if (el.hasAttribute("data-rise")) return; // the hero handles its own entrance
    const host = el.closest("section") || document.body;
    if (!groups.has(host)) groups.set(host, []);
    groups.get(host).push(el);
  });
  groups.forEach((els, host) => {
    const go = () => {
      if (reduced || !M) els.forEach((el) => (el.style.opacity = 1));
      else els.forEach((el, i) => M.animate(el, { opacity: [0, 1], y: [20, 0] }, { duration: 0.4, delay: i * 0.06, ease: EASE }));
      drawMarks($$(".sechead .draw, h2 .draw, .note .draw", host), { start: 250 });
    };
    if (reduced || !M) go(); else M.inView(host, go, { amount: 0.12 });
  });
}
