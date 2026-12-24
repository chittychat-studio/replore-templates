/*
  squash.js: the clay press. A quick squash and spring back (Motion, transform only), skipped under
  reduced motion. Original work for the Cardzo template gallery. MIT licence.
*/
export function squash(el) {
  const M = window.Motion;
  if (!M || !el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  M.animate(el, { transform: ["scale(1,1)", "scale(1.18,0.78)", "scale(0.94,1.08)", "scale(1,1)"] }, { duration: 0.42, ease: "easeOut" });
}
