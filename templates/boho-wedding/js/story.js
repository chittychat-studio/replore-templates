/*
  story.js: the wedding story page and the 404 page. The story photograph drifts inside its arch (site.js
  parallax) and its blocks rise in; the 404 page grows one sprig (anime.js) from js/botanics.js.
  Original work for the Cardzo template gallery. MIT licence.
*/
import { reduce, ready } from "./site.js";
import { sprig } from "./botanics.js";
import { animate, stagger } from "../vendor/anime/anime.esm.min.js";

const svg = document.querySelector("[data-sprig]");
if (svg) {
  svg.innerHTML = sprig();
  if (!reduce) {
    const stems = svg.querySelectorAll(".b-stem");
    const leaves = svg.querySelectorAll(".b-leaf");
    stems.forEach((s) => { s.style.strokeDasharray = "1"; s.style.strokeDashoffset = "1"; });
    leaves.forEach((l) => { l.style.transform = "scale(0)"; });
    animate(stems, { strokeDashoffset: [1, 0], duration: 900, ease: "inOutSine" });
    animate(leaves, { scale: [0, 1], duration: 500, delay: stagger(90, { start: 400 }), ease: "outBack(1.4)" });
  }
}
ready();
