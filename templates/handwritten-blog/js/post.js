/*
  post.js: the essay page. The margin arrows and the photo tape draw themselves once each as they reach the
  screen (anime.js stroke drawing); taped photos settle from a slight tilt (Motion). Reduced motion: all drawn.
  Original work for the Cardzo template gallery. MIT licence.
*/
import { animate, stagger, svg } from "../vendor/anime/anime.esm.min.js";

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduce && window.Motion) {
  document.querySelectorAll(".aside svg").forEach((s) => {
    const d = svg.createDrawable([...s.querySelectorAll(".mark")]);
    animate(d, { draw: "0 0", duration: 0 });
    window.Motion.inView(s, () => { animate(d, { draw: ["0 0", "0 1"], duration: 700, delay: stagger(200), ease: "inOut(2)" }); }, { amount: 0.8 });
  });
  document.querySelectorAll(".article .taped").forEach((f) => {
    const end = getComputedStyle(f).transform;
    window.Motion.inView(f, () => { window.Motion.animate(f, { opacity: [0, 1], transform: ["rotate(-7deg) translateY(30px)", end === "none" ? "rotate(0deg)" : end] }, { duration: 0.9, ease: [0.16, 1, 0.3, 1] }); }, { amount: 0.3 });
  });
}
