/*
  site.js: behaviour and motion for Raster (served pages only; every page reads in full without it).

  Motion budget
    - Signature (anime.js, scroll-linked): Section A-A draws itself line by line as the Process block
      scrolls through the screen: the cut lines first, then the thin detail, the grid axes and labels;
      when the drawing is complete the low sun's light swings in through the high window and lands on
      the back wall. A caption counts the drawing from 0% to 100%.
    - Hero (anime.js timeline, once): the facade photo arrives as six vertical louvres rising in turn,
      then the stair-stepped headline lines slide in from their column.
    - Linked project plates scale their photo 3% on hover (Motion).
    - Statement lines rise once (engine split-text); plates and steps arrive once (engine reveal styles,
      Motion inView decides when).
    - Scroll (Motion scroll, js/scroll-motion.js): as the hero leaves, the facade photo lifts; every row head
      closes in on its rule (title from the left, count from the right); the current work rows rise in
      order; the full stop drops onto "Bring us the site"; the footer rises. Project page: the text columns
      climb against the lead and the particulars rise row by row. 404: the number sinks as you scroll.
  Transform and opacity only, plus SVG stroke drawing for the section. Reduced motion: the drawing is
  shown complete, the sun at rest, no louvres, no travel.
  Original work for Cardzo. MIT licence.
*/
import { revealText } from "../engine/motion/split-text.js";
import { initThemeToggle } from "../engine/motion/view-transitions.js";
import { createTimeline, createDrawable, stagger } from "../engine/vendor/anime/anime.esm.min.js";
import { reveals, rise, linked } from "./scroll-motion.js";

const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Hero: louvres, then the stepped headline ------------------------------------------------------ */
function hero() {
  const box = document.querySelector("[data-louvre]");
  const lines = document.querySelectorAll(".hl");
  if (!box || reduced) return;
  const img = box.querySelector("img");
  const N = 6;
  const strips = [];
  const build = () => {
    const w = box.clientWidth, h = box.clientHeight;
    for (let i = 0; i < N; i++) {
      const s = document.createElement("div");
      s.className = "louvre__strip";
      s.style.left = (i * 100) / N + "%";
      s.style.width = 100 / N + 0.2 + "%";
      const c = img.cloneNode();
      c.alt = "";
      c.removeAttribute("loading");
      c.style.width = w + "px";
      c.style.height = h + "px";
      c.style.left = -(i * w) / N + "px";
      s.appendChild(c);
      s.setAttribute("aria-hidden", "true");
      box.appendChild(s);
      strips.push(s);
    }
    img.style.opacity = "0";
  };
  build();
  const tl = createTimeline({ defaults: { ease: "outExpo" } });
  tl.set(strips, { translateY: "101%" }, 0)
    .set(lines, { opacity: 0, translateX: -24 }, 0)
    .add(strips, { translateY: "0%", duration: 900, delay: stagger(90, { from: "first" }) }, 150)
    .add(lines, { opacity: 1, translateX: 0, duration: 280, delay: stagger(90) }, 300)
    .then(() => { img.style.opacity = ""; strips.forEach((s) => s.remove()); });
}

/* Signature: Section A-A draws as you scroll ------------------------------------------------- */
function sectionDrawing() {
  const fig = document.querySelector("[data-section]");
  if (!fig) return;
  const sun = fig.querySelector("[data-sun]");
  const labels = fig.querySelectorAll(".labels text");
  const pct = document.querySelector("[data-sec-pct]");
  if (reduced) { if (pct) pct.textContent = "Drawn 100%"; return; }
  const cut = createDrawable(fig.querySelectorAll(".cut path"));
  const thin = createDrawable(fig.querySelectorAll(".thin path, .axes path"));
  const tl = createTimeline({ autoplay: false, defaults: { ease: "linear" } });
  tl.add(cut, { draw: ["0 0", "0 1"], duration: 400, delay: stagger(60) }, 0)
    .add(thin, { draw: ["0 0", "0 1"], duration: 300, delay: stagger(25) }, 300)
    .add(labels, { opacity: [0, 1], duration: 150, delay: stagger(30) }, 650)
    .add(sun, { opacity: [0, 1], rotate: [-16, 0], duration: 300, ease: "outCubic" }, 820);
  const total = tl.duration;
  let last = -1, ticking = false;
  const update = () => {
    ticking = false;
    const r = fig.getBoundingClientRect();
    const vh = innerHeight;
    // 0 when the drawing's top meets the bottom of the screen, 1 when its middle reaches 40% height
    // once drawn, a line stays drawn: progress only moves forward
    const p = Math.max(last, Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.6 + r.height * 0.5))));
    if (Math.abs(p - last) < 0.002) return;
    last = p;
    tl.seek(p * total);
    if (pct) pct.textContent = `Drawn ${Math.round(p * 100)}%`;
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  update();
}

/* Project plates that link somewhere lean in on hover (Motion) -------------------------------------------------- */
function plates() {
  const M = window.Motion;
  if (reduced || !M || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  document.querySelectorAll("a.plate").forEach((a) => {
    const img = a.querySelector("img");
    a.addEventListener("pointerenter", () => M.animate(img, { scale: 1.03 }, { duration: 0.3, ease: [0.22, 1, 0.36, 1] }));
    a.addEventListener("pointerleave", () => M.animate(img, { scale: 1 }, { duration: 0.3, ease: [0.22, 1, 0.36, 1] }));
  });
}

/* Scroll story (Motion scroll): one behaviour per section, never on an element anime.js (louvres, headline,
   the section drawing), Motion hover (plate photos), the reveals or a CSS transition already moves. */
function scrollStory() {
  const hero = document.querySelector(".hero");
  if (hero) linked(".hero__fig", { y: [0, -60] }, { target: hero, offset: ["start start", "end start"] });
  const head = { each: true, offset: ["start end", "center center"] };
  linked(".rowhead__t", { x: [-36, 0] }, head);
  linked(".rowhead__r", { x: [36, 0] }, head);
  rise(".position__label, .foot__in", { y: 16 });
  rise(".works tbody, .p-spec tbody", { children: true, y: 14, stagger: 0.06 });
  linked(".close__title span", { y: [-50, 0] }, { target: ".close", offset: ["start end", "center center"] });
  linked(".p-cols", { y: [50, 0] }, { target: ".p-text", offset: ["start end", "center center"] });
  linked(".lost__n", { y: [0, 40] }, { target: ".lost", offset: ["start start", "end start"] });
}

initThemeToggle(document.querySelector("[data-theme-toggle]"));
hero();
revealText(".statement", { by: "lines" });
revealText(".p-title", { on: "load", duration: 900 });
reveals();
sectionDrawing();
plates();
scrollStory();
