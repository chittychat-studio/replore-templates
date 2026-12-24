/*
  scroll-motion.js: scroll-driven motion with Motion (motion.dev, MIT, vendored UMD as window.Motion).
  Owner rule 2026-10-24: every section reveals once with Motion's inView, and each section gets one
  purposeful scroll-linked behaviour with Motion's scroll(). Transform and opacity only. Nothing
  scroll-jacks. With reduced motion (or without Motion) every helper returns early and the page shows
  its final state.

    import { reveals, rise, parallax, progressBar, linked, sceneProgress } from "./scroll-motion.js";
    reveals();                                     // [data-reveal] driven by Motion inView (engine motion.css styles)
    rise(".section-head", { y: 20, stagger: 0.06 }); // a once rise for elements nothing else animates
    parallax(".hero__art", { y: [0, 80], target: ".hero", offset: ["start start", "end start"] });
    progressBar(".read-progress span", ".article");
    linked(el, { rotate: [-4, 4] }, { target: section });
    sceneProgress((p) => scene.setProgress(p), ".hero");   // three.js reads the same scroll progress

  This copy also keeps every inView watcher and scroll link it starts, so a page that redraws itself (Kite's
  "your place" page after someone joins) can end them all first: stopScroll().

  Rules kept: never animate an element another library (anime.js, the engine reveal, three.js) already
  animates; animate a wrapper or a sibling instead.
  Original work for Cardzo. MIT licence.
*/
import "./motion.js"; // loads the vendored Motion build first (window.Motion)
const M = globalThis.Motion;
export const reduced = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
export const ok = !!(M && M.animate && M.inView && M.scroll) && !reduced;
const EASE = [0.22, 1, 0.36, 1];
const els = (t, root = document) => (typeof t === "string" ? [...root.querySelectorAll(t)] : t instanceof Element ? [t] : t ? [...t] : []);
const one = (t) => (typeof t === "string" ? document.querySelector(t) : t);

/* Once-reveals wait on Motion's inView. A jump (an anchor link, End, a fast fling) can carry an element
   past the viewport between two observations; this catch-up shows anything the reader has already
   scrolled to or past, so nothing is ever left hidden. */
const waiting = new Map();
const live = [];
const keep = (stop) => { if (typeof stop === "function") live.push(stop); return stop; };
/* End every watcher and scroll link started since the last call (used before a page redraws). */
export function stopScroll() {
  while (live.length) { try { live.pop()(); } catch { /* already ended */ } }
  waiting.clear();
  removeEventListener("scroll", onScroll);
}
let ticking = false;
function catchUp() {
  ticking = false;
  for (const [el, show] of waiting) if (el.getBoundingClientRect().top < innerHeight) show();
  if (!waiting.size) removeEventListener("scroll", onScroll);
}
function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(catchUp); } }
function wait(el, show, margin) {
  let done = false;
  const run = () => { if (done) return; done = true; waiting.delete(el); stop(); show(); };
  const stop = keep(M.inView(el, run, { margin, amount: 0 }));
  if (!waiting.size) addEventListener("scroll", onScroll, { passive: true });
  waiting.set(el, run);
}

/* Engine-style reveals ([data-reveal], data-reveal-group, data-reveal-delay; styles in engine motion.css),
   with Motion's inView deciding when. Elements already on screen at start are left alone (no flash). */
export function reveals(target = "[data-reveal]", { margin = "0px 0px -12% 0px", root = document } = {}) {
  if (!ok) return;
  for (const g of els("[data-reveal-group]", root)) {
    let i = 0;
    for (const c of g.querySelectorAll("[data-reveal]")) c.style.setProperty("--reveal-i", String(i++));
  }
  const vh = innerHeight;
  for (const el of els(target, root)) {
    const d = el.getAttribute("data-reveal-delay");
    if (d) el.style.setProperty("--reveal-delay", `${parseFloat(d) || 0}ms`);
    const r = el.getBoundingClientRect();
    if (r.top < vh && r.bottom > 0) continue;
    el.setAttribute("data-reveal-state", "pending");
    wait(el, () => requestAnimationFrame(() => requestAnimationFrame(() => el.setAttribute("data-reveal-state", "in"))), margin);
  }
}

/* A once rise and fade, run by Motion itself (for elements with no CSS reveal). Children stagger. */
export function rise(target, { y = 20, duration = 0.42, stagger = 0.06, children = false, margin = "0px 0px -10% 0px" } = {}) {
  if (!ok) return;
  const vh = innerHeight;
  for (const el of els(target)) {
    const parts = children ? [...el.children] : [el];
    const r = el.getBoundingClientRect();
    if (r.top < vh && r.bottom > 0) continue;
    parts.forEach((p) => { p.style.opacity = "0"; p.style.transform = `translateY(${y}px)`; });
    wait(el, () => M.animate(parts, { opacity: [0, 1], y: [y, 0] }, { duration, ease: EASE, delay: M.stagger(stagger) }), margin);
  }
}

/* Scroll-linked keyframes on one element (or each match), tied to a target's progress through the view. */
export function linked(target, keyframes, { target: t, offset = ["start end", "end start"], each = false } = {}) {
  if (!ok) return;
  /* On a phone the page margin is narrow: keep sideways arrivals inside it, so no word leaves the screen. */
  if (innerWidth < 700 && Array.isArray(keyframes.x) && keyframes.x.at(-1) === 0) {
    keyframes = { ...keyframes, x: keyframes.x.map((v) => Math.max(-12, Math.min(12, v))) };
  }
  for (const el of els(target)) {
    const tr = t === "self" || each ? el : one(t) || el;
    keep(M.scroll(M.animate(el, keyframes, { ease: "linear" }), { target: tr, offset }));
  }
}

/* Parallax: the element drifts on y as its section passes. */
export function parallax(target, { y = [-40, 40], target: t, offset } = {}) {
  linked(target, { y }, { target: t, offset, each: !t });
}

/* A progress bar (scaleX from the left) tied to the page or to one element. */
export function progressBar(bar, within, offset = ["start start", "end end"]) {
  const b = one(bar);
  if (!ok || !b) return;
  b.style.transformOrigin = "0 50%";
  const w = one(within);
  keep(M.scroll(M.animate(b, { scaleX: [0, 1] }, { ease: "linear" }), w ? { target: w, offset } : {}));
}

/* Hand the scroll progress (0..1) of a target, or the page, to a callback: three.js scenes read this. */
export function sceneProgress(fn, within, offset = ["start start", "end start"]) {
  if (!M || !M.scroll) return;
  if (reduced) { fn(0); return; }
  const w = one(within);
  keep(M.scroll((p) => fn(p), w ? { target: w, offset } : {}));
}
