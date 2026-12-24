/*
  enhance.js: the 3D car and the motion, on top of a page that reads in full without them.

  Motion budget:
    - signature, the turntable (three.js, js/scene-car.js): the Arc rises into place while its front and rear
      light bars sweep on, then turns slowly on the floor ring and leans toward the pointer; the paint
      swatches repaint it over 0.6 s while the ring pulses. Lazy loaded by the engine runner, pixel ratio
      capped at 2, paused off screen, one still frame under reduced motion, a still image otherwise;
    - the design drawings draw themselves once (anime.js svg draw) as the section arrives;
    - the charging rail fills from plug-in to 80 percent once (anime.js), the stops light in order;
    - details, the cabin photo and other blocks rise in once (Motion inView + CSS transition).
    - scroll (Motion scroll, js/scroll-motion.js): the car keeps turning on its ring as the hero leaves (and
      as you work down the configurator) while the ARC wordmark slides behind it; the range read-out rises
      to meet you; each drawing lifts at its own pace; the night road drifts behind the charging rail; the
      cabin view moves in its frame like the road ahead; the spec rows fill in; the reserve star turns.
  One tool per job: three.js for 3D, anime.js for line drawing and the rail, Motion for arrivals.
  Transform and opacity only (and SVG stroke drawing). Wall-clock timing. Reduced motion: everything in place.
  Original work for Cardzo. MIT licence.
*/
import { mountScene } from "../engine/three/runner.js";
import { animate as aAnimate, createTimeline, svg, stagger } from "../engine/vendor/anime/anime.esm.min.js";
import { inView } from "./motion.js";
import { rise, linked, parallax, sceneProgress } from "./scroll-motion.js";

const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

function car() {
  const fig = document.querySelector("[data-car]");
  if (!fig) return;
  const handle = mountScene(fig, {
    scene: () => import("./scene-car.js"),
    options: { quality: "auto", paint: fig.dataset.paint, turn: fig.dataset.turn ? +fig.dataset.turn : undefined, angle: fig.dataset.angle ? +fig.dataset.angle : undefined },
    rootMargin: "200px 0px",
  });
  // the turntable reads the same scroll progress: the hero leaving, or the whole configurator page
  if (handle) sceneProgress((p) => handle.setProgress(p), document.querySelector(".hero") ? ".hero" : null, document.querySelector(".hero") ? undefined : ["start start", "end end"]);
  const name = document.querySelector("[data-paint-name]");
  document.querySelectorAll('input[name="paint"]').forEach((r) => {
    r.addEventListener("change", () => {
      if (!r.checked) return;
      fig.dataset.paint = r.value;
      if (name) name.textContent = r.dataset.name;
      handle?.instance?.setPaint?.(r.value);
    });
  });
  document.querySelectorAll('input[name="wheels"]').forEach((r) => {
    r.addEventListener("change", () => { if (r.checked) handle?.instance?.setWheels?.(r.value); });
  });
}

function drawings() {
  document.querySelectorAll("[data-draw]").forEach((art) => {
    const lines = svg.createDrawable(art.querySelectorAll("path, circle"));
    if (reduced) return;
    aAnimate(lines, { draw: "0 0", duration: 0 });
    inView(art, () => {
      aAnimate(lines, { draw: ["0 0", "0 1"], duration: 1100, ease: "inOutSine", delay: stagger(90) });
    }, { margin: "0px 0px -15% 0px" });
  });
}

function rail() {
  const box = document.querySelector("[data-timeline]");
  if (!box || reduced) return;
  const fill = box.querySelector("[data-fill]");
  const stops = [...box.querySelectorAll(".timeline__stops li")];
  fill.style.transform = "scaleX(0)";
  stops.forEach((s) => { s.style.opacity = "0.35"; });
  inView(box, () => {
    const tl = createTimeline({ defaults: { ease: "outCubic" } });
    tl.add(fill, { scaleX: [0, 0.5], duration: 900, ease: "inOutQuad" }, 0)
      .add(fill, { scaleX: [0.5, 1], duration: 1100, ease: "outQuad" }, 900);
    stops.forEach((s, i) => tl.add(s, { opacity: [0.35, 1], duration: 260 }, [0, 850, 1950][i]));
  }, { margin: "0px 0px -25% 0px" });
}

function rises() {
  const vh = innerHeight;
  document.querySelectorAll("[data-rise]").forEach((el) => {
    if (el.getBoundingClientRect().top < vh * 0.9) return;
    el.setAttribute("data-rise-state", "pending");
    inView(el, () => el.setAttribute("data-rise-state", "in"), { margin: "0px 0px -8% 0px" });
  });
}

/* Scroll story: one scroll behaviour per section (Motion). Never on what anime.js (drawings, rail) or the
   arrivals (CSS translate on [data-rise]) move: the svg box, the photo inside the frame, the read-out. */
function scrollStory() {
  const hero = document.querySelector(".hero");
  if (hero) linked(".hero .wordmark", { x: [0, -140] }, { target: hero, offset: ["start start", "end start"] });
  rise(".sec-head, .models__row, .reserve .terms, .lost__inner", { y: 20 });
  linked(".gauge__read", { y: [50, 0], opacity: [0.4, 1] }, { target: "#range", offset: ["start end", "center center"] });
  linked(".detail__art", { y: [30, -10] }, { each: true });
  linked(".band__bg", { y: [-60, 60], scale: [1.16, 1.16] }, { target: "#charging" });
  linked(".cabin__frame img", { y: [-28, 28], scale: [1.1, 1.1] }, { target: ".cabin__frame" });
  linked("#reserve .star", { rotate: [0, 180] }, { target: "#reserve" });
  linked(".cfg__stage .wordmark", { x: [40, -60] }, { target: ".cfg", offset: ["start start", "end end"] });
  linked(".lost .wordmark", { x: [0, -80] }, { target: ".lost", offset: ["start start", "end start"] });
}

try { car(); } catch (err) { console.error(err); }
try { drawings(); rail(); if (!reduced) rises(); scrollStory(); } catch (err) {
  document.querySelectorAll("[data-rise-state]").forEach((el) => el.removeAttribute("data-rise-state"));
  console.error(err);
}
