/*
  enhance.js: the motion, added on top of pages that read in full without it.
  An ES module, so browsers skip it when a page is opened from disk; everything still shows.

  Motion budget:
    - signature, part one (anime.js timeline, on load): the poster prints itself: the sun rises, the four mountain
      bands come up one after another from the back, the rust, mustard and pine stripes swoop across and the
      "Made in small batches" stamp turns into place;
    - signature, part two (Motion scroll, the hero): golden hour. As you scroll the sun sinks behind the peaks, the
      bands part at different depths, dusk comes down over the poster and the stars come out;
    - scroll (Motion inView + scroll, js/scroll-motion.js), one behaviour per section: range photos drift inside
      their arched frames; the tent photo settles from a close crop; pack-list lines arrive in turn; recipe cards
      deal in beside a drifting photo; the five map pins drop in one by one; the sunrays behind the camp letter turn;
      the footer columns rise. Gear page: tiles rise as they appear.
    - small UI motion (Motion animate): a pressed callout pin and a chosen map pin bounce; the backpack hops when the
      list changes; the bag count pops when something is added.
  One tool per job: anime.js for the load sequence and stripe drawing, Motion for scroll and UI. Transform and
  opacity only (plus the stripes' stroke). Reduced motion: the finished daytime poster, nothing moves.
  Original work for Cardzo. MIT licence.
*/
import { createTimeline, createDrawable } from "../engine/vendor/anime/anime.esm.min.js";
import { animate, scroll } from "./motion.js";
import { ok, rise, linked } from "./scroll-motion.js";

const root = document.documentElement;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const EASE = [0.22, 1, 0.36, 1];
const stag = (s) => (globalThis.Motion && globalThis.Motion.stagger ? globalThis.Motion.stagger(s) : 0);

function printPoster() {
  const scene = $("[data-scene]");
  if (!scene || reduced) { root.classList.add("motion-done"); return; }
  const tl = createTimeline({ defaults: { ease: "outCubic" }, onComplete: () => root.classList.add("motion-done") });
  const sun = $("[data-sun]", scene);
  sun.style.transformBox = "fill-box";
  tl.add(sun, { opacity: [0, 1], translateY: [140, 0], duration: 900, ease: "outQuart" }, 0);
  $$("[data-layer]", scene).forEach((g, i) => tl.add(g, { opacity: [0, 1], translateY: [90 + i * 20, 0], duration: 620, ease: "outQuart" }, 300 + i * 140));
  $$(".scene__stripes path", scene).forEach((p, i) => {
    p.style.strokeDasharray = "";
    const [d] = createDrawable(p);
    tl.add(d, { draw: ["0 0", "0 1"], duration: 900, ease: "inOutSine" }, 520 + i * 110);
  });
  const stamp = $("[data-stamp]");
  if (stamp) tl.add(stamp, { opacity: [0, 1], rotate: [-70, -8], scale: [0.6, 1], duration: 620, ease: "outBack(1.4)" }, 1100);
}

function goldenHour() {
  const hero = $("[data-hero]");
  if (!hero) return;
  const off = { target: hero, offset: ["start start", "end start"] };
  const sunWrap = $("[data-sun]");
  if (sunWrap) {
    // Motion moves the sun's circle; anime moved the group on load, so the two never share an element.
    linked(".scene__sun", { y: [0, 230] }, off);
  }
  [0, 1, 2, 3].forEach((i) => linked(`[data-par="${i}"]`, { y: [0, [70, 46, 26, 0][i]] }, off));
  linked("[data-stripes]", { y: [0, 50] }, off);
  linked("[data-dusk]", { opacity: [0, 0.62] }, off);
  linked("[data-stars]", { opacity: [0, 0, 1] }, off);
  linked(".stamp__rays", { rotate: [0, 120] }, off);
}

function sections() {
  rise(".sec-head", { y: 22, children: true, stagger: 0.06 });
  $$("[data-range-img]").forEach((img) => { img.style.height = "112%"; linked(img, { y: ["-8%", "0%"] }, { target: img.closest(".range") }); });
  rise(".range__body", { y: 20 });
  linked("[data-tent-img]", { scale: [1.14, 1] }, { target: "#tent", offset: ["start end", "center center"] });
  rise(".tent__specs", { y: 24 });
  rise("[data-pack] > li", { y: 16 });
  rise(".pack__side", { y: 24 });
  linked("[data-recipe-img]", { scale: [1.12, 1] }, { target: "#recipes", offset: ["start end", "center center"] });
  rise("[data-recipes] > li", { y: 22 });
  const pins = $$("[data-map-pins] > g circle");
  if (pins.length) {
    const map = $("[data-map]");
    pins.forEach((c) => { c.style.transformBox = "fill-box"; c.style.transformOrigin = "50% 50%"; c.style.opacity = "0"; });
    let done = false;
    const io = new IntersectionObserver((es) => {
      if (done || !es.some((e) => e.isIntersecting)) return;
      done = true; io.disconnect();
      animate(pins, { opacity: [0, 1], scale: [0.2, 1], y: [-24, 0] }, { duration: 0.36, delay: stag(0.12), ease: [0.34, 1.56, 0.64, 1] });
    }, { rootMargin: "0px 0px -20% 0px" });
    io.observe(map);
  }
  rise(".sites > li", { y: 14 });
  linked("[data-rays] g", { rotate: [-8, 8] }, { target: ".letter" });
  rise(".foot__grid > *", { y: 18 });
  rise(".shop-hero", { y: 18 });
  rise("[data-grid] > li", { y: 18 });
}

function ui() {
  const bounce = (el) => el && animate(el, { scale: [1, 1.18, 0.96, 1] }, { duration: 0.42, ease: EASE });
  document.addEventListener("camp:callout", (e) => bounce(e.detail && e.detail.pin));
  document.addEventListener("camp:site", (e) => { const g = e.detail && e.detail.pin; if (g) bounce(g.querySelector("circle")); });
  document.addEventListener("camp:pack", () => { const b = $(".bag"); if (b) animate(b, { y: [0, -10, 0], rotate: [0, -3, 2, 0] }, { duration: 0.5, ease: EASE }); });
  document.addEventListener("camp:added", () => $$("[data-bag-count]").forEach(bounce));
  document.addEventListener("camp:grid", () => {
    const cards = $$("[data-card]");
    animate(cards, { opacity: [0, 1], y: [16, 0] }, { duration: 0.32, delay: stag(0.04), ease: EASE });
  });
}

function start() {
  printPoster();
  if (!ok) return;
  goldenHour();
  sections();
  ui();
}

if (root.hasAttribute("data-rendered")) start();
else document.addEventListener("camp:rendered", start, { once: true });
