/*
  motion.js: the one door to the vendored Motion library (motion.dev, MIT, 14.6.0).
  The single-file build is UMD (engine/vendor/motion/motion.js) and sets globalThis.Motion when loaded;
  this module loads it once and re-exports what the template uses. No CDN, no build step.
  Original work for Cardzo. MIT licence.
*/
import "../engine/vendor/motion/motion.js";

const M = globalThis.Motion;
export const animate = M.animate;
export const scroll = M.scroll;
export const inView = M.inView;
export const stagger = M.stagger;
