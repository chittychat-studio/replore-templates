/*
  enhance.js: the mask and the motion, on top of a page that reads in full without them.

  Motion budget:
    - signature, the mask (three.js, js/scene-mask.js): a faceted chrome mask in front of the giant word; it turns
      in from the side, its eye slit flickers on once, then it breathes and follows the pointer. Lazy loaded,
      pixel ratio capped at 2, paused off screen, one still frame under reduced motion, a still image otherwise;
    - the boot (anime.js timeline, once on load): one scanline sweep runs down the HUD frame, the giant word
      steps in with a short sideways split, the HUD text and panel fade up; no constant glitching;
    - devlog cards, the band, the studio and the press kit arrive once (Motion inView, CSS transitions);
    - the trailer only plays when asked (js/player.js).
    - scroll (Motion inView + scroll, js/scroll-motion.js): the mask reads the hero's scroll progress and turns
      away and lifts as the hero leaves; section heads rise once; the rain street drifts inside its notched
      frame; the trailer screen powers up to full size as it reaches the middle; each devlog title slides up
      on its card; the open roles and the press facts list in one by one; the newsletter panel rises; the
      outlined footer word rises. Devlog page: the photos drift in their frames and each heading rises once.
      404: the big 404 sinks as you scroll.
  One tool per job: three.js for 3D, anime.js for the boot, Motion for arrivals and scroll.
  Transform and opacity only. Wall-clock timing. Reduced motion: no boot, no travel, the mask is a still.
  Original work for Cardzo. MIT licence.
*/
import { mountScene } from "../engine/three/runner.js";
import { createTimeline, steps } from "../engine/vendor/anime/anime.esm.min.js";
import { inView } from "./motion.js";
import { rise, linked, sceneProgress } from "./scroll-motion.js";
import { scrollState } from "./scroll-state.js";

const root = document.documentElement;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

function mask() {
  const fig = document.querySelector("[data-mask]");
  if (fig) mountScene(fig, { scene: () => import("./scene-mask.js"), options: { quality: "auto" }, rootMargin: "200px 0px" });
}

function boot() {
  const hud = document.querySelector("[data-hud]");
  if (!hud) return;
  const word = hud.querySelector(".word");
  const sweep = hud.querySelector("[data-sweep]");
  const bits = hud.querySelectorAll(".hud__top, .hud__date, .hud__intro, .hud__panel");
  // the sweep ends hidden, which its CSS already is: hand it back to the stylesheet when the boot is done
  const tl = createTimeline({ defaults: { ease: "outCubic" }, onComplete: () => { if (sweep) { sweep.style.opacity = ""; sweep.style.transform = ""; } } });
  tl.add(sweep, { opacity: [0, 1, 1, 0], translateY: ["-100%", "460%"], duration: 1100, ease: "inOutSine" }, 0);
  tl.add(word, { opacity: [0, 1], translateX: [-18, 8, -4, 0], duration: 520, ease: steps(4) }, 120);
  tl.add(bits, { opacity: [0, 1], translateY: [10, 0], duration: 420, delay: (_, i) => i * 90 }, 520);
}

function arrivals() {
  root.classList.add("arrive-on");
  const vh = innerHeight;
  document.querySelectorAll("[data-arrive]").forEach((el) => {
    if (el.getBoundingClientRect().top < vh * 0.92) { el.setAttribute("data-in", ""); return; }
    inView(el, () => { el.setAttribute("data-in", ""); }, { margin: "0px 0px -8% 0px" });
  });
}

/* Scroll story: one purposeful scroll behaviour per section (Motion). Never on an element anime.js, a
   [data-arrive] arrival or a hover transition moves: the image inside the band, the title inside the card. */
function scrollStory() {
  const mid = ["start end", "center 72%"];
  const hero = document.querySelector(".hero");
  if (hero && document.querySelector("[data-mask]")) sceneProgress((p) => { scrollState.hero = p; }, hero);
  rise(".head", { children: true, y: 20, stagger: 0.06 });
  rise(".roles tbody, .facts", { children: true, y: 16, stagger: 0.05 });
  rise(".article > h2, .article > p", { y: 18 });
  linked(".band img", { y: [-30, 30], scale: [1.12, 1.12] }, { target: ".band" });
  linked(".player", { scale: [0.93, 1], opacity: [0.55, 1] }, { target: ".player", offset: mid });
  linked(".post h3", { y: [18, 0], opacity: [0.5, 1] }, { each: true, offset: mid });
  linked(".drop", { y: [44, 0] }, { target: ".drop", offset: mid });
  linked(".article figure img", { y: [-24, 24], scale: [1.1, 1.1] }, { each: true });
  const lost = document.querySelector(".lost");
  if (lost) linked(".lost .big", { y: [0, 48] }, { target: lost, offset: ["start start", "end start"] });
  linked(".footer__word", { y: [60, 0] }, { target: ".footer", offset: ["start end", "end end"] });
}

try { mask(); } catch (e) { console.error(e); }
if (!reduced) {
  try { boot(); arrivals(); scrollStory(); } catch (e) {
    document.querySelectorAll("[data-arrive]").forEach((el) => el.setAttribute("data-in", ""));
    console.error(e);
  }
}
