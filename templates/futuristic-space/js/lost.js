/*
  lost.js: the 404 page's scroll motion (Motion, js/scroll-motion.js). The orbit drawing turns a little as
  the page moves and the text block settles. Transform and opacity only; nothing under reduced motion.
  Original work for Cardzo. MIT licence.
*/
import { linked } from "./scroll-motion.js";

linked(".lost__art", { rotate: [-8, 8], y: [0, 24] }, { target: ".lost" });
