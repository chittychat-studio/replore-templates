/*
  story.js: reading progress line (Motion scroll) and the reveals on the story page (engine reveal styles,
  Motion inView decides when); the other scroll behaviours are in scroll-story.js.
  Original work for Cardzo. MIT licence.
*/
import { reveals } from "./scroll-motion.js";
import "./scroll-story.js";

reveals();
const bar = document.querySelector("[data-progress]");
if (bar && window.Motion && window.Motion.scroll) {
  window.Motion.scroll((p) => { bar.style.transform = "scaleX(" + p.toFixed(4) + ")"; });
} else if (bar) {
  const set = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = "scaleX(" + (h > 0 ? scrollY / h : 0) + ")";
  };
  addEventListener("scroll", set, { passive: true });
  set();
}
