/*
  enhance.js: the motion, added on top of pages that read in full without it.
  An ES module, so browsers skip it when a page is opened from disk; everything still shows.

  Motion budget:
    - signature, the mend (anime.js timeline, on load): the torn pocket's two halves slide back together along
      their jagged seam, three strips of tape press on one after another, an orange zigzag stitch sews the tear
      from top to bottom, and the next cafe's ticket drops on its string and swings to rest;
    - the chosen tag (Motion animate): picking an amount swings that manila tag forward on its string;
    - the verdict stamp (Motion animate): "Yes, bring it" presses down like a rubber stamp;
    - scroll (Motion inView + scroll, js/scroll-motion.js), one behaviour per section: section heads rise once;
      the mended pocket sinks and the ticket sways as the hero leaves; the ticket strip feeds out of the left
      margin; the six repair pieces drift at different depths; the stitch line sews itself across the four steps
      while a needle rides the curve; the tag bundle sways on its nail; the volunteer sheet straightens as it
      arrives; the pinned notes drift apart; the footer name slides together from both sides. Calendar page:
      ticket rows deal in, the title slides as you read, the drawn map drifts. 404: the torn digits are sewn back
      together on load (anime.js).
  One tool per job: anime.js for the load sequence and the line drawing, Motion for UI and scroll.
  Transform and opacity only (plus the stitch's stroke). Wall-clock timing. Reduced motion: nothing travels.
  Original work for Cardzo. MIT licence.
*/
import { createTimeline, createDrawable } from "../engine/vendor/anime/anime.esm.min.js";
import { animate, scroll } from "./motion.js";
import { ok, reveals, rise, linked, parallax } from "./scroll-motion.js";

const root = document.documentElement;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const EASE = [0.22, 1, 0.36, 1];

function mend() {
  const fig = $("[data-hero-mend]");
  if (!fig || reduced) { root.classList.add("motion-done"); return; }
  const [l, r] = [$('[data-half="l"]', fig), $('[data-half="r"]', fig)];
  const tapes = $$("[data-tape]", fig);
  const stitch = $("[data-stitch]", fig);
  const hang = $("[data-hang]", fig);
  const rotOf = (el) => getComputedStyle(el).getPropertyValue("--r").trim() || "0deg";
  const tl = createTimeline({ defaults: { ease: "outQuart" }, onComplete: () => root.classList.add("motion-done") });
  // 1. the halves slide back together and bump once at the seam
  tl.add(l, { x: [-96, 0], y: [10, 0], rotate: [-2.4, 0], duration: 620 }, 150);
  tl.add(r, { x: [96, 0], y: [-8, 0], rotate: [2.2, 0], duration: 620 }, 150);
  const seam = $("[data-seam]", fig);
  if (seam) tl.add(seam, { opacity: [0, 0.85], duration: 200 }, 700);
  // 2. tape presses on, top to bottom
  tapes.forEach((t, i) => tl.add(t, { opacity: [0, 1], scale: [1.35, 1], rotate: [rotOf(t), rotOf(t)], duration: 220, ease: "outCubic" }, 760 + i * 130));
  // 3. the stitch sews the tear
  if (stitch) {
    const [d] = createDrawable(stitch);
    tl.add(stitch, { opacity: [0, 1], duration: 1 }, 1180);
    tl.add(d, { draw: ["0 0", "0 1"], duration: 1300, ease: "inOutSine" }, 1180);
  }
  // 4. the ticket drops on its string and swings to rest
  if (hang) {
    tl.add(hang, { opacity: [0, 1], y: [-70, 0], duration: 360, ease: "outCubic" }, 1500);
    tl.add(hang, { rotate: [9, -5.5, 3, -1.2, 0], duration: 1400, ease: "outSine" }, 1700);
  }
}

function heroScroll() {
  linked(".mend-frame", { y: [0, 70] }, { target: ".hero", offset: ["start start", "end start"] });
  linked(".ticket--hang", { rotate: [0, 7] }, { target: ".hero", offset: ["start start", "end start"] });
}

// The stitch line across the four steps: a cover slides off the dashed curve and a needle rides it.
function route() {
  const wrap = $("[data-route]");
  if (!wrap) return;
  const cover = $("[data-route-cover]", wrap);
  const needle = $("[data-route-needle]", wrap);
  const path = $(".route__dash", wrap);
  if (!ok || getComputedStyle(cover).display === "none") return;
  cover.style.transformOrigin = "100% 50%";
  const len = path.getTotalLength();
  const svg = path.ownerSVGElement;
  scroll((p) => {
    const t = Math.min(1, Math.max(0, p));
    cover.style.transform = `scaleX(${1 - t})`;
    const box = svg.getBoundingClientRect(), host = wrap.getBoundingClientRect();
    const a = path.getPointAtLength(len * t), b = path.getPointAtLength(Math.min(len, len * t + 2));
    const sx = box.width / 1200, sy = box.height / 120;
    const ang = Math.atan2((b.y - a.y) * sy, (b.x - a.x) * sx) * 180 / Math.PI;
    needle.style.transform = `translate(${box.left - host.left + a.x * sx - 104}px, ${box.top - host.top + a.y * sy - 12}px) rotate(${ang}deg)`;
    needle.style.opacity = t > 0.002 && t < 0.998 ? "1" : "0";
  }, { target: wrap, offset: ["start 85%", "end 45%"] });
}

function tags() {
  linked("[data-tags]", { rotate: [-2.5, 2] }, { target: "#give", offset: ["start end", "end start"] });
  document.addEventListener("mend:gift", (e) => {
    const t = e.detail && e.detail.tag;
    if (!t || reduced) return;
    animate(t, { rotate: [0, -7, 4, -1.5, 0], y: [0, -10, 0] }, { duration: 0.9, ease: "easeOut" });
  });
}

function verdict() {
  document.addEventListener("mend:verdict", (e) => {
    const s = e.detail && e.detail.el && e.detail.el.querySelector(".check__stamp");
    if (!s || reduced) return;
    animate(s, { scale: [1.6, 0.94, 1], opacity: [0, 1, 1], rotate: [-10, -4, -4] }, { duration: 0.32, ease: EASE });
  });
}

function sections() {
  rise("[data-sec-head]", { y: 22, children: true, stagger: 0.06 });
  linked("[data-strip]", { x: [-70, 0] }, { target: "#next", offset: ["start end", "start 30%"] });
  // the six pieces drift at different depths; their photo and ticket rise once inside
  $$("[data-piece]").forEach((p, i) => linked(p, { y: [[30, -40, 50, -20, 40, -30][i % 6], [-30, 40, -50, 20, -40, 30][i % 6]] }, { target: p }));
  rise("[data-piece]", { y: 24, children: true, stagger: 0.08 });
  rise(".step", { y: 20 });
  rise(".check", { y: 18 });
  rise(".give__card", { y: 20 });
  linked("[data-sheet]", { rotate: [-2.6, 0], y: [40, 0] }, { target: "#volunteer", offset: ["start end", "start 25%"] });
  $$(".note[data-depth]").forEach((n) => parallax(n, { y: [-parseFloat(n.dataset.depth), parseFloat(n.dataset.depth)] }));
  linked('[data-foot-word="a"]', { x: [-140, 0] }, { target: ".foot", offset: ["start end", "end end"] });
  linked('[data-foot-word="b"]', { x: [140, 0] }, { target: ".foot", offset: ["start end", "end end"] });
  // calendar page
  linked("[data-cal-title]", { x: [0, -60] }, { target: ".cal-hero", offset: ["start start", "end start"] });
  rise("[data-cal] > li", { y: 18 });
  rise(".cannot li", { y: 16 });
  linked("[data-access-map]", { y: [30, -30] }, { target: "[data-access-map]" });
}

function lost() {
  const bits = $$("[data-lost-bit]");
  const st = $("[data-lost-stitch]");
  if (!bits.length || reduced) return;
  const tl = createTimeline({ defaults: { ease: "outBack(1.4)" } });
  bits.forEach((b, i) => tl.add(b, { opacity: [0, 1], y: [i % 2 ? 50 : -50, 0], rotate: [i % 2 ? 12 : -12, 0], duration: 460 }, i * 120));
  if (st) {
    const [d] = createDrawable(st);
    tl.add(st, { opacity: [0, 1], duration: 1 }, 520);
    tl.add(d, { draw: ["0 0", "0 1"], duration: 900, ease: "inOutSine" }, 520);
  }
}

function start() {
  mend();
  lost();
  if (!ok) return;
  reveals();
  heroScroll();
  route();
  tags();
  verdict();
  sections();
}

if (root.hasAttribute("data-rendered")) start();
else document.addEventListener("mend:rendered", start, { once: true });
