/*
  enhance.js: the motion, added on top of pages that read in full without it.
  An ES module, so browsers skip it when a page is opened from disk; everything still shows.

  Motion budget:
    - signature, the spray pass (anime.js timeline, on load): the poster is pasted up and the stickers slapped on,
      then ARCH 9 is sprayed onto the wall in three passes of a rough-edged nozzle (an SVG mask drawn along a
      zigzag), and the drips run down under the letters;
    - load the bar (Motion): plates slide onto both sleeves with a heavy spring and slide off again, and the
      total counts up or down;
    - the membership switch counts each price to its new value (Motion);
    - arrivals (Motion inView, js/scroll-motion.js): timetable stickers, coaches, price boards and PB rows
      fade in once, and each section head rises as it enters;
    - scroll (Motion scroll): the hero copy lifts off the wall as the hero leaves; the bar rises onto the
      rack; the timetable columns drift against each other like posters on brick; each coach photo slides
      against its paint block; the "Most of us" flag swings straight; the PB board tilts level; the map
      drifts against the form; the footer tag slides in. Classes: the title lifts away, each class card's
      name drifts. 404: the sprayed 404 tilts as it scrolls.
  One tool per job: anime.js for the spray sequence and the SVG drawing, Motion for the interactive parts.
  Transform and opacity only (plus the mask stroke). Wall-clock timing. Reduced motion: the tag is shown
  painted, plates and numbers change instantly.
  Original work for Cardzo. MIT licence.
*/
import { createTimeline, createDrawable } from "../engine/vendor/anime/anime.esm.min.js";
import { animate } from "./motion.js";
import { reveals, rise, linked, parallax } from "./scroll-motion.js";

const root = document.documentElement;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const rot = (el) => parseFloat(el.dataset.rot || "0");

function sprayPass() {
  const pass = document.querySelector("[data-tag-pass]");
  if (!pass) { root.classList.add("motion-done"); return; }
  const [drawable] = createDrawable(pass);
  const bit = (k) => document.querySelector(`[data-hero-bit="${k}"]`);
  const tl = createTimeline({ defaults: { ease: "outCubic" }, onComplete: () => root.classList.add("motion-done") });
  tl.set(drawable, { draw: "0 0" }, 0);
  root.classList.add("motion-started");
  const poster = bit("poster");
  if (poster) tl.add(poster, { opacity: [0, 1], x: [80, 0], rotate: [rot(poster) + 6, rot(poster)], duration: 520, ease: "outQuart" }, 0);
  const sticker = bit("sticker");
  if (sticker) tl.add(sticker, { opacity: [0, 1], scale: [1.6, 1], rotate: [rot(sticker) - 14, rot(sticker)], duration: 300, ease: "outBack(1.6)" }, 420);
  const hours = bit("hours");
  if (hours) tl.add(hours, { opacity: [0, 1], scale: [1.4, 1], rotate: [rot(hours) + 8, rot(hours)], duration: 280, ease: "outBack(1.4)" }, 600);
  // three passes of the can, left to right, right to left, left to right
  tl.add(drawable, { draw: ["0 0", "0 1"], duration: 1500, ease: "inOutSine" }, 700);
  document.querySelectorAll("[data-drip]").forEach((d, i) => {
    tl.add(d, { scaleY: [0, 1], duration: 900 + i * 120, ease: "outQuad" }, 2050 + i * 90);
  });
}

// hooks used by render.js
function count(el, to) {
  const from = parseFloat(el.textContent) || 0;
  if (reduced || from === to) { el.textContent = String(Math.round(to * 10) / 10); return; }
  animate(from, to, { duration: 0.42, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => { el.textContent = String(Math.round(v * 2) / 2); } })
    .then(() => { el.textContent = String(Math.round(to * 10) / 10); });
}
function plateIn(a, c) {
  if (reduced) return;
  const spring = { type: "spring", stiffness: 420, damping: 30, mass: 1.4 };
  animate(a, { x: [-140, 0], opacity: [0, 1] }, spring);
  animate(c, { x: [140, 0], opacity: [0, 1] }, spring);
}
function plateOut(a, c) {
  if (reduced) { a.remove(); c.remove(); return; }
  const o = { duration: 0.2, ease: [0.5, 0, 0.75, 0] };
  Promise.all([animate(a, { x: -120, opacity: 0 }, o), animate(c, { x: 120, opacity: 0 }, o)]).then(() => { a.remove(); c.remove(); });
}
window.Arch = { count, plateIn, plateOut };

/* Scroll story (Motion): one scroll behaviour per section, never on an element anime.js, the plate
   loader or the CSS press states already move. Static CSS rotations are kept in the keyframes. */
function scrollStory() {
  rise(".loader__head, .week__head, .coaches__head, .join__head, .pbs__text, .visit > .wrap > .label, #visit-title", { y: 20, stagger: 0.07 });
  const hero = document.querySelector(".hero");
  if (hero) linked(".hero__copy", { y: [0, -60], opacity: [1, 0.4] }, { target: hero, offset: ["start start", "end start"] });
  linked(".barbell", { y: [60, 0] }, { target: "#bar", offset: ["start end", "center center"] });
  linked(".day:nth-child(odd) .day__list", { y: [24, -24] }, { target: ".timetable" });
  linked(".day:nth-child(even) .day__list", { y: [-16, 16] }, { target: ".timetable" });
  linked(".coach__photo img", { y: [18, -18] }, { each: true });
  linked(".plan__flag", { rotate: [-10, 4], y: [-14, 0] }, { each: true, offset: ["start end", "center center"] });
  linked(".board", { rotate: [-2.5, 0], y: [50, 0] }, { target: ".pbs", offset: ["start end", "center center"] });
  parallax(".map svg", { y: [28, -28], target: ".map" });
  linked(".foot__tag", { x: [-60, 0], rotate: [-2, -2] }, { target: ".foot", offset: ["start end", "end end"] });
  const head = document.querySelector(".page-head");
  if (head) linked(".page-title", { y: [0, 50] }, { target: head, offset: ["start start", "end start"] });
  linked(".type__name", { x: [-24, 0] }, { each: true, offset: ["start end", "center center"] });
  const lost = document.querySelector(".lost");
  if (lost) linked(".lost__code", { rotate: [-3, -7], y: [0, 40] }, { target: lost, offset: ["start start", "end start"] });
}

try { reveals(".slot, .coach, .plan, .pb, .type", { margin: "0px 0px -8% 0px" }); scrollStory(); } catch (err) { console.error(err); }
if (!reduced) {
  try { sprayPass(); } catch (err) { root.classList.add("motion-done"); console.error(err); }
} else {
  root.classList.add("motion-done");
}
