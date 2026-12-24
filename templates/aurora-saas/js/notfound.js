/*
  notfound.js: the 404 sky. Every ray starts dark; "Roll it out anyway" lights them all.
  Original work for Cardzo. MIT licence.
*/
import { buildRays, lightRays } from "./rays.js";
const el = document.querySelector("[data-nf-rays]");
const rays = buildRays(el);
lightRays(rays, 0, true);
const btn = document.querySelector("[data-nf-roll]");
btn.addEventListener("click", () => {
  lightRays(rays, rays.length);
  document.querySelector("[data-nf-text]").textContent = "Lit, but still empty: there is nothing at this address. The home page has everything that is rolled out.";
  btn.disabled = true;
});
