/*
  enhance.js: the pebble and the motion, on top of a page that reads in full without them.

  Motion budget:
    - signature, the pebble (three.js, js/scene-pebble.js): a clear sea-glass pebble settles onto the corner of the
      app card, rocks gently like something in shallow water and tilts toward the pointer;
    - the payday fill (anime.js timeline, once on load): the app card rises in, then the three pot bars fill from
      empty one after another, like a payday being sorted;
    - the flow diagram draws its three lines from payday into the pots when it comes into view (anime.js svg draw);
    - cards arrive once as they reach the screen (Motion inView, CSS transitions);
    - the colour fields drift slowly behind the glass (CSS, off under reduced motion); switches slide (CSS).
    - scroll (Motion scroll, js/scroll-motion.js): the pebble rolls over and the hero text lifts off as the
      hero leaves; section heads rise in; the step numbers climb; the spending donut turns into place; each
      goal ring winds round as it comes up; the card and start text rise in. Help: the title lifts away
      and the contact card rises. 404: the numerals drift.
  One tool per job: three.js for 3D, anime.js for the sequences, Motion's inView for arrivals.
  Transform and opacity only (and SVG line drawing). Wall-clock timing. Reduced motion: everything in place.
  Original work for Cardzo. MIT licence.
*/
import { mountScene } from "../engine/three/runner.js";
import { createTimeline, animate as aAnimate, svg, stagger } from "../engine/vendor/anime/anime.esm.min.js";
import { inView } from "./motion.js";
import { rise, linked, sceneProgress } from "./scroll-motion.js";

const root = document.documentElement;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

function pebble() {
  const fig = document.querySelector("[data-pebble]");
  if (!fig) return;
  const h = mountScene(fig, { scene: () => import("./scene-pebble.js"), options: { quality: "auto" }, rootMargin: "200px 0px" });
  sceneProgress((p) => h.setProgress(p), ".hero");
}

function payday() {
  const app = document.querySelector(".hero .app");
  if (!app) return;
  const bars = [...app.querySelectorAll("[data-bar]")];
  const tl = createTimeline({ defaults: { ease: "outCubic" } });
  tl.add(app, { opacity: [0, 1], translateY: [28, 0], duration: 620 }, 0);
  bars.forEach((b, i) => {
    const v = parseFloat(b.style.getPropertyValue("--v")) || 1;
    tl.add(b, { scaleX: [0, v], duration: 700, ease: "outQuart" }, 450 + i * 260);
  });
}

function flow() {
  const lines = document.querySelectorAll("[data-flow]");
  if (!lines.length) return;
  const d = svg.createDrawable(lines);
  aAnimate(d, { draw: "0 0", duration: 0 });
  inView(lines[0].closest("svg"), () => {
    aAnimate(d, { draw: ["0 0", "0 1"], duration: 900, delay: stagger(180), ease: "inOutSine" });
  }, { margin: "0px 0px -20% 0px" });
}

function arrivals() {
  root.classList.add("arrive-on");
  const vh = innerHeight;
  document.querySelectorAll("[data-arrive]").forEach((el) => {
    if (el.getBoundingClientRect().top < vh * 0.92) { el.setAttribute("data-in", ""); return; }
    inView(el, () => { el.setAttribute("data-in", ""); }, { margin: "0px 0px -8% 0px" });
  });
}

/* Scroll story: one scroll behaviour per section (Motion). Never on what anime.js (app card, bars, flow) or
   the arrivals (CSS translate on [data-arrive]) move: the text, the numbers, the svg inside a card. */
function scrollStory() {
  const hero = document.querySelector(".hero");
  if (hero) linked(".hero__text", { y: [0, -60], opacity: [1, 0.3] }, { target: hero, offset: ["center start", "end start"] });
  rise(".section.center > .kicker, .section.center > h2, .section.center > .lede, .split > div:not([data-arrive]) > *, .final > *, .faq details, .contact, .footer__row", { y: 18 });
  linked(".steps .n", { y: [26, -6] }, { each: true, offset: ["start end", "center center"] });
  linked(".donut svg", { rotate: [-160, -90] }, { target: ".donut", offset: ["start end", "center center"] });
  linked(".goal .ring", { rotate: [-120, 0] }, { each: true, offset: ["start end", "center center"] });
  const head = document.querySelector(".page-head");
  if (head) linked(".page-head .display", { y: [0, -40], opacity: [1, 0.4] }, { target: head, offset: ["start start", "end start"] });
  linked(".lost .big", { y: [-16, 24] }, { target: ".lost" });
}

try { pebble(); } catch (e) { console.error(e); }
if (!reduced) {
  try { payday(); flow(); arrivals(); scrollStory(); } catch (e) {
    document.querySelectorAll("[data-arrive]").forEach((el) => el.setAttribute("data-in", ""));
    console.error(e);
  }
}
