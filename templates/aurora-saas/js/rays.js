/*
  rays.js: the ray meter. N thin rays with a curtain-like skyline; each lit ray is a share of users.
  Motion (window.Motion) staggers rays on and off; transform and opacity only.
  Original work for Cardzo. MIT licence.
*/
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const M = () => window.Motion;

export function buildRays(el) {
  const n = +el.dataset.rays;
  let seed = n * 7 + 3;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  const frag = document.createDocumentFragment();
  for (let i = 0; i < n; i++) {
    const s = document.createElement("i");
    const wave = 0.62 + 0.22 * Math.sin(i * 0.21) + 0.16 * Math.sin(i * 0.057 + 1.3);
    s.style.setProperty("--h", (wave * (0.72 + rnd() * 0.28)).toFixed(3));
    frag.appendChild(s);
  }
  el.appendChild(frag);
  return Array.from(el.children);
}
export function lightRays(rays, count, instant) {
  rays.forEach((r, i) => r.classList.toggle("is-lit", i < count));
  if (instant || reduced || !M()) {
    rays.forEach((r, i) => { r.dataset.on = i < count ? "1" : "0"; r.style.opacity = ""; r.style.transform = ""; });
    return;
  }
  const lit = rays.slice(0, count).filter((r) => r.dataset.on !== "1");
  const off = rays.slice(count).filter((r) => r.dataset.on === "1");
  lit.forEach((r) => (r.dataset.on = "1"));
  off.forEach((r) => (r.dataset.on = "0"));
  if (lit.length) M().animate(lit, { opacity: [0.25, 1], transform: ["scaleY(0.35)", "scaleY(1)"] }, { duration: 0.26, ease: [0.22, 1, 0.36, 1], delay: M().stagger(Math.min(0.006, 0.5 / lit.length)) });
  if (off.length) M().animate(off.reverse(), { opacity: [1, 0.25], transform: ["scaleY(1)", "scaleY(0.35)"] }, { duration: 0.22, ease: [0.22, 1, 0.36, 1], delay: M().stagger(Math.min(0.006, 0.4 / off.length)) });
}

