/*
  motion.js: the one door to the vendored Motion library (motion.dev, MIT, 14.6.0).
  Motion ships its single-file build as UMD (vendor/motion/motion.js), which sets
  globalThis.Motion when loaded; this module loads it once and re-exports what Kite uses, so the
  rest of the code imports { animate, scroll } like any ES module. No CDN, no build step.
  Original work for Cardzo's Kite template. MIT licence.
*/
import "../vendor/motion/motion.js";

const M = globalThis.Motion;
export const animate = M.animate;
export const scroll = M.scroll;
export const inView = M.inView;
