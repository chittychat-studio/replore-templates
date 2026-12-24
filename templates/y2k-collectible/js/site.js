/*
  site.js: shared behaviour for every Starcharm page: theme toggle, header, phone menu, sparkles and globe placed
  in the markup and turning slowly (anime.js), the toast, the drop-list form, and per-section reveals with Motion's
  inView (rise 20px and fade, about 400ms, 60ms apart). Transform and opacity only; reduced motion keeps all still.
*/
import { animate, stagger } from "../vendor/anime/anime.esm.min.js";
import { initThemeToggle } from "../engine/motion/view-transitions.js";
import { SPARKLE, globe } from "./charms.js";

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

$$("[data-sparkle]").forEach((el) => (el.innerHTML = SPARKLE));
$$("[data-globe]").forEach((el) => (el.innerHTML = globe()));
if (!reduced) {
  // sparkles breathe and turn a quarter, each on its own clock
  $$(".spark .sparkle, .wordmark__star .sparkle, .price__burst .sparkle").forEach((s, i) => animate(s, { rotate: [0, 90], scale: [1, 0.7, 1], duration: 2800 + i * 600, ease: "inOutSine", loop: true, delay: i * 300 }));
  // the globe's meridians turn slowly; transform only
  $$(".globe__spin").forEach((g) => animate(g, { rotate: [0, 360], duration: 60000, ease: "linear", loop: true }));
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

/* Drop list form (a sample: nothing is sent). */
$$("[data-join]").forEach((f) => {
  const input = $("input[type=email]", f), msg = $("[data-join-msg]", f);
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
    input.setAttribute("aria-invalid", String(!ok));
    if (!ok) { msg.textContent = "that email looks unfinished"; input.focus(); return; }
    msg.textContent = `you are on the list${f.elements.set && f.elements.set.checked ? ", full set noted" : ""}. sample: nothing was sent.`;
    input.value = "";
    if (M && !reduced) M.animate(f.closest(".join__card") || f, { rotate: [-1, 0.6, 0] }, { duration: 0.4 });
  });
});

/* Reveals. */
export function watch(root = document) {
  const groups = new Map();
  $$("[data-reveal]", root).forEach((el) => {
    const host = el.closest("section, figure.band") || document.body;
    if (!groups.has(host)) groups.set(host, []);
    groups.get(host).push(el);
  });
  groups.forEach((els, host) => {
    const go = () => { if (reduced || !M) els.forEach((el) => (el.style.opacity = 1)); else els.forEach((el, i) => M.animate(el, { opacity: [0, 1], y: [20, 0] }, { duration: 0.4, delay: i * 0.06, ease: EASE })); };
    if (reduced || !M) go(); else M.inView(host, go, { amount: 0.12 });
  });
}
export { animate, stagger };
