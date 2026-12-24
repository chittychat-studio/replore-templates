/*
  notfound.js: the 404 page. CONTINUE? counts down from 9 in one-second steps (anime.js-free: a plain timer is
  the honest tool for a clock), then stops on 0 and leaves the buttons to you. Nothing redirects on its own.
  Reduced motion: the number stays at 9. Scroll: GAME OVER lifts away in 4px steps (shell.js pixelScroll).
  Original work for Cardzo. MIT licence.
*/
import { $, reduced, pixelScroll, snap } from "./shell.js";
const out = $("[data-count]");
if (out && !reduced) {
  let n = 9;
  const t = setInterval(() => { n -= 1; out.textContent = String(n); if (n <= 0) { clearInterval(t); out.textContent = "0"; } }, 1000);
}
pixelScroll("#nf-title", (p) => `translateY(${snap(p * -48)}px)`, { target: ".pa-404", offset: ["start start", "end start"] });
