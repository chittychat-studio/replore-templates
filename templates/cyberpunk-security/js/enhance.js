/*
  enhance.js: the motion, added on top of pages that read in full without it.
  An ES module, so browsers skip it when a page is opened from disk; everything still shows.

  Motion budget:
    - signature, "the sweep finds the open door": the radar plate (three.js, js/radar.js) turns its amber sweep over
      twelve asset towers; the first time it passes the red tower the alert card cuts in beside it (anime.js), and
      marking that finding fixed in the inbox closes the tower on the radar;
    - load (anime.js timeline): the radar's corner brackets draw, the headline decodes line by line from scrambled
      glyphs (wall clock, about 0.8 s, the real text is the accessible name throughout), the readouts count up;
    - the sweep circuit (anime.js): the amber trace draws along the circuit when it scrolls in and each stage's
      node lights as the trace reaches it;
    - what it never does (anime.js): a red line strikes through each item in turn;
    - arrivals (engine reveal styles, Motion inView decides when): finding rows, log lines and table rows fade up
      once; the night video plays only on screen (Motion inView).
    - scroll (Motion inView + scroll, js/scroll-motion.js): section heads rise once; the radar plate tips toward
      you and turns as the hero leaves (three.js reads the same scroll progress); the barcode prints across; each
      sweep stage's text rises under its node; the night video drifts behind the log; the included checks tick
      in; the free-sweep console slides up; the footer hazard bar runs out. Report: the summary lifts away as
      you read. 404: the knock log drifts.
  Transform and opacity only (plus SVG stroke drawing). Reduced motion: no decode, no strike travel, the radar is
  a still frame with the alert shown, and the video waits on its poster.
  Original work for Cardzo. MIT licence.
*/
import { createTimeline, animate as aAnimate, svg, stagger } from "../engine/vendor/anime/anime.esm.min.js";
import { inView } from "./motion.js";
import { reveals, rise, linked, sceneProgress } from "./scroll-motion.js";

const root = document.documentElement;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const S = window.SENTINEL || { assets: [] };
const done = () => root.classList.add("motion-done");

function showCallout() {
  const c = document.querySelector("[data-callout]");
  if (!c || c.hasAttribute("data-shown")) return;
  c.setAttribute("data-shown", "");
  if (reduced) { c.style.opacity = "1"; return; }
  aAnimate(c, { opacity: [0, 1], translateX: [18, 0], duration: 260, ease: "outCubic" });
}

function radar() {
  const fig = document.querySelector("[data-radar]");
  if (!fig) return;
  const gl = (() => { try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { return false; } })();
  if (!gl) { showCallout(); return; }
  import("./radar.js").then(({ mountRadar }) => {
    const handle = mountRadar(fig, { assets: S.assets, reduced, onFound: showCallout });
    const hero = fig.closest(".hero");
    if (hero && handle.setProgress) sceneProgress((p) => handle.setProgress(p), hero);
    document.addEventListener("sentinel:fixed", (e) => {
      handle.setFixed(e.detail.asset, e.detail.fixed);
      const c = document.querySelector("[data-callout]");
      if (c) c.hidden = e.detail.fixed;
    });
  }).catch((e) => { console.error(e); showCallout(); });
}

const GLYPHS = "#/\\<>_[]{}=+01:;".split("");
function decode(el, delay, dur) {
  const final = el.textContent;
  const t0 = performance.now() + delay;
  return new Promise((res) => {
    (function tick(now) {
      const k = Math.max(0, Math.min(1, (now - t0) / dur));
      if (now < t0) { el.style.opacity = "0"; requestAnimationFrame(tick); return; }
      el.style.opacity = "1";
      const n = Math.floor(final.length * k);
      let s = final.slice(0, n);
      for (let i = n; i < final.length; i++) s += final[i] === " " ? " " : GLYPHS[(Math.random() * GLYPHS.length) | 0];
      el.textContent = s;
      if (k < 1) requestAnimationFrame(tick); else { el.textContent = final; res(); }
    })(performance.now());
  });
}

function intro() {
  const h1 = document.querySelector("[data-glitch]");
  if (!h1) { done(); return; }
  h1.setAttribute("aria-label", h1.textContent.replace(/\s+/g, " ").trim());
  const lines = [...h1.querySelectorAll(".hero__line")];
  lines.forEach((l) => l.setAttribute("aria-hidden", "true"));
  const brackets = [...document.querySelectorAll(".radar__brackets path")];
  const tl = createTimeline({ defaults: { ease: "outCubic" }, onComplete: done });
  brackets.forEach((p, i) => tl.add(p, { strokeDashoffset: [12, 0], duration: 360 }, 120 + i * 70));
  document.querySelectorAll("[data-count]").forEach((el, i) => {
    const to = parseInt(el.textContent, 10) || 0, o = { v: 0 };
    tl.add(o, { v: [0, to], duration: 700, ease: "outQuart", modifier: Math.round, onUpdate: () => { el.textContent = String(Math.round(o.v)); } }, 500 + i * 80);
  });
  Promise.all(lines.map((l, i) => decode(l, 80 + i * 170, 560))).then(() => lines.forEach((l) => l.removeAttribute("aria-hidden")));
}

function circuit() {
  const path = document.querySelector("[data-circuit-path]");
  const dots = [...document.querySelectorAll("[data-node-dot]")];
  if (!path || reduced) return;
  const [d] = svg.createDrawable(path);
  aAnimate(d, { draw: "0 0", duration: 0 });
  dots.forEach((n) => { n.style.opacity = "0.25"; });
  inView(path.closest(".circuit"), () => {
    aAnimate(d, { draw: ["0 0", "0 1"], duration: 1600, ease: "inOutSine" });
    dots.forEach((n, i) => aAnimate(n, { opacity: [0.25, 1], scale: [0.6, 1], rotate: 45, duration: 260, delay: 120 + i * 400, ease: "outBack(1.6)" }));
  }, { amount: 0.5 });
}

function never() {
  const items = [...document.querySelectorAll("[data-never] li span")];
  if (!items.length || reduced) return;
  items.forEach((s) => s.style.setProperty("--strike", "0"));
  inView(items[0].closest("ul"), () => {
    aAnimate(items, { "--strike": [0, 1], duration: 320, delay: stagger(140, { start: 150 }), ease: "inOutQuad" });
  }, { amount: 0.4 });
}

function video() {
  const v = document.querySelector("[data-video]");
  if (!v || reduced) return;
  inView(v, () => { v.play().catch(() => {}); return () => v.pause(); }, { amount: 0.15 });
}

/* Scroll story: one purposeful scroll behaviour per section (Motion). Never on an element anime.js or the
   reveal already moves: the node text, not the node (its dot sits on the circuit). */
function scrollStory() {
  const mid = ["start end", "center center"];
  rise(".tonight__head, .sect-head, .night__head, .price__head, .never__grid > div:first-child, .free__head", { children: true, y: 20, stagger: 0.06 });
  document.querySelectorAll(".barcode, .foot__bar").forEach((el) => { el.style.transformOrigin = "0 50%"; });
  linked(".barcode", { scaleX: [0.2, 1] }, { target: ".tonight", offset: ["start end", "start start"] });
  linked(".node > :not(.node__dot)", { y: [22, 0], opacity: [0.4, 1] }, { each: true, offset: mid });
  linked(".night__video", { y: [-50, 50], scale: [1.15, 1.15] }, { target: ".night" });
  linked(".meter__list li", { x: [-18, 0], opacity: [0.4, 1] }, { each: true, offset: mid });
  linked(".console", { y: [44, 0] }, { target: ".free", offset: mid });
  linked(".foot__bar", { scaleX: [0, 1] }, { target: ".foot", offset: ["start end", "end end"] });
  linked(".page-head .summary", { y: [0, -36], opacity: [1, 0.5] }, { target: ".page-head", offset: ["start start", "end start"] });
  const lost = document.querySelector(".lost");
  if (lost) linked(".lost__term", { y: [0, 40] }, { target: lost, offset: ["start start", "end start"] });
}

try { reveals(".find, .log li, .ctable tbody tr, .rtable tbody tr", { margin: "0px 0px -6% 0px" }); } catch (e) { console.error(e); }
try { scrollStory(); } catch (e) { console.error(e); }
try { radar(); circuit(); never(); video(); setTimeout(showCallout, 6000); } catch (e) { console.error(e); }
if (!reduced) { try { intro(); } catch (e) { console.error(e); done(); } } else { done(); }
