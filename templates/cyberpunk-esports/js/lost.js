/*
  lost.js: the 404 page's reconnect meter. Three attempts fill the bar (anime.js), then it stops and waits
  for the visitor; it never navigates on its own. Reduced motion: the bar shows full at once.
  Motion scroll: on a short screen the headline drifts up and away as you scroll to the links.
  Original work for Cardzo. MIT licence.
*/
import { animate } from "../engine/vendor/anime/anime.esm.min.js";
import "../engine/vendor/motion/motion.js";

const bar = document.querySelector("[data-bar]"), n = document.querySelector("[data-try]");
const motionOk = document.documentElement.classList.contains("motion-ok");
if (bar && n) {
  if (!motionOk) { bar.style.transform = "scaleX(1)"; n.textContent = "3"; }
  else {
    let k = 1;
    const run = () => animate(bar, { scaleX: [0, 1], duration: 1400, ease: "inOutQuad", onComplete: () => { if (k < 3) { k++; n.textContent = String(k); run(); } } });
    run();
  }
}

/* scroll-linked (Motion): the headline drifts up as the page scrolls (short screens; the bar is anime.js's) */
const M = globalThis.Motion, t = document.querySelector(".lost__t");
if (M && motionOk && t) M.scroll(M.animate(t, { transform: ["translateY(0px)", "translateY(-40px)"] }, { ease: "linear" }), { target: document.querySelector(".lost"), offset: ["start start", "end start"] });
