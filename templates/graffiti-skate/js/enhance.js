/*
  enhance.js: the motion, on top of pages that already work without it (ES module: skipped from disk).

  Motion budget:
    - signature, the spray-up (anime.js timeline): the lime disc and its ring punch in, the deck slides in and
      leans on the wall, the tape slaps on, the stickers pop on at their own angles, then the lime spray
      stroke is painted under "pavement" from left to right and the drips run down after it;
    - "Tag the wall" sprays a sample tag by itself when it first comes into view (js/tagwall.js, canvas);
    - products, spots and the crew card arrive once as they reach the screen (Motion inView, CSS transitions);
    - the orange ticker scrolls (CSS, paused on hover and focus); buttons press, product cards straighten on hover;
    - scroll (Motion scroll, js/scroll-motion.js): as the hero leaves, the deck and disc lift off and the ghost
      lettering slides; section heads rise once; the drop rail rolls sideways; the field-test shot opens to
      full size; the can rack swings onto the wall; each spot map zooms to fit; the crew title slides in; the
      footer mark rolls in. Shop: the title lifts away and each price sticker slaps straight. 404: the paint
      can disc turns like a wheel.
  One tool per job: anime.js for the sequence and the spray strokes, Motion's inView for the arrivals.
  Transform and opacity only. Wall-clock timing. Reduced motion: nothing moves, everything is in place.
  Original work for Cardzo. MIT licence.
*/
import { createTimeline, svg } from "../engine/vendor/anime/anime.esm.min.js";
import { inView } from "./motion.js";
import { rise, linked } from "./scroll-motion.js";

const root = document.documentElement;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const deg = (el) => parseFloat(getComputedStyle(el).getPropertyValue("--r")) || 0;

function sprayUp() {
  const hero = document.querySelector(".hero");
  if (!hero) { root.classList.add("motion-done"); return; }
  const q = (s) => hero.querySelector(s);
  const spray = svg.createDrawable(hero.querySelector("[data-spray]"));
  const drips = svg.createDrawable(hero.querySelectorAll("[data-drip]"));
  const tl = createTimeline({ defaults: { ease: "outCubic" }, onComplete: () => root.classList.add("motion-done") });
  tl.set([...spray, ...drips], { draw: "0 0" }, 0);
  const disc = q(".disc"), ring = q(".ring"), deck = q(".hero__deck"), tape = q(".hero__art .tape");
  if (ring) tl.add(ring, { opacity: [0, 0.55], scale: [0.7, 1], duration: 480 }, 0);
  if (disc) tl.add(disc, { opacity: [0, 1], scale: [0.82, 1], duration: 520, ease: "outBack(1.4)" }, 60);
  if (deck) tl.add(deck, { opacity: [0, 1], translateX: [160, 0], rotate: [34, 18], duration: 600, ease: "outBack(1.1)" }, 280);
  if (tape) tl.add(tape, { opacity: [0, 1], scaleX: [0.2, 1], rotate: [deg(tape), deg(tape)], duration: 220 }, 820);
  hero.querySelectorAll(".sticker[data-hero]").forEach((s, i) => {
    const r = deg(s);
    tl.add(s, { opacity: [0, 1], scale: [1.35, 1], rotate: [r - 10, r], duration: 320, ease: "outBack(1.8)" }, 900 + i * 140);
  });
  tl.add(spray, { draw: ["0 0", "0 1"], duration: 620, ease: "inOutQuad" }, 700);
  tl.add(drips, { draw: ["0 0", "0 1"], duration: 520, delay: (_, i) => i * 90, ease: "inQuad" }, 1250);
}

function arrivals() {
  root.classList.add("arrive-on");
  const vh = innerHeight;
  document.querySelectorAll("[data-arrive]").forEach((el) => {
    if (el.getBoundingClientRect().top < vh * 0.92) { el.setAttribute("data-in", ""); return; }
    inView(el, () => { el.setAttribute("data-in", ""); }, { margin: "0px 0px -8% 0px" });
  });
}

/* Scroll story (Motion): one scroll behaviour per section, never on an element anime.js, the arrivals
   (translate) or a CSS hover transition already moves. The tag canvas itself never moves (pointer drawing). */
function scrollStory() {
  rise(".head, .look__meta", { children: true, y: 20, stagger: 0.07 });
  const hero = document.querySelector(".hero");
  if (hero) {
    const leave = { target: hero, offset: ["start start", "end start"] };
    linked(".hero__art", { y: [0, -70] }, leave);
    linked(".hero__ghost", { x: [0, -120] }, leave);
  }
  linked(".rail", { x: [36, -36] }, { target: "#drop" });
  linked(".look__frame", { scale: [0.93, 1] }, { target: "#edit", offset: ["start end", "center center"] });
  if (matchMedia("(min-width: 761px)").matches) linked(".panel", { rotate: [7, 1.5], y: [40, 0] }, { target: "#tag", offset: ["start end", "center center"] });
  linked(".spot__map svg", { scale: [0.86, 1] }, { each: true, offset: ["start end", "center center"] });
  linked("#crew-title", { x: [-48, 0] }, { target: "#crew", offset: ["start end", "center center"] });
  linked(".footer__mark", { x: [-80, 0] }, { target: ".footer", offset: ["start end", "end end"] });
  const head = document.querySelector(".shop-head");
  if (head) {
    linked("#shop-title", { y: [0, 40] }, { target: "#shop-title", offset: ["start 30%", "end start"] });
    linked(".grid-shop .price", { rotate: [-14, -4] }, { each: true, offset: ["start end", "center center"] });
  }
  linked(".lost__art .disc", { rotate: [0, 40] }, { target: ".lost", offset: ["start start", "end start"] });
}

if (!reduced) {
  try {
    sprayUp();
    arrivals();
    scrollStory();
  } catch (err) {
    root.classList.add("motion-done");
    document.querySelectorAll("[data-arrive]").forEach((el) => el.setAttribute("data-in", ""));
    console.error(err);
  }
}
