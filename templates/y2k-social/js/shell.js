/*
  shell.js: shared by every page. The day/night switch (remembered on this device), the phone menu, and the
  shared scroll story (Motion scroll, js/scroll-motion.js): the footer word slides across as the footer
  arrives, the safety page head lifts away, the 404 auto-reply bubble tips and lifts.
  Original work for Cardzo. MIT licence.
*/
import { linked } from "./scroll-motion.js";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const root = document.documentElement;
root.classList.add("ready");

function syncTheme() {
  const night = root.dataset.theme === "dark";
  $$("[data-theme-toggle]").forEach((b) => b.setAttribute("aria-label", night ? "Switch to day mode" : "Switch to night mode"));
}
$$("[data-theme-toggle]").forEach((b) => b.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try { localStorage.setItem("gp-theme", next); } catch (e) { /* private window */ }
  syncTheme();
}));
syncTheme();

const menuBtn = $("[data-menu]");
menuBtn?.addEventListener("click", () => {
  const open = menuBtn.getAttribute("aria-expanded") !== "true";
  menuBtn.setAttribute("aria-expanded", String(open));
  $(".gp-head")?.classList.toggle("is-open", open);
});
$$("#gp-nav a").forEach((a) => a.addEventListener("click", () => {
  menuBtn?.setAttribute("aria-expanded", "false");
  $(".gp-head")?.classList.remove("is-open");
}));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menuBtn?.getAttribute("aria-expanded") === "true") { menuBtn.click(); menuBtn.focus(); }
});

/* Scroll story shared by every page (transform only; nothing under reduced motion). */
linked(".gp-foot__word", { x: [-90, 0] }, { target: ".gp-foot", offset: ["start end", "end end"] });
if ($(".gp-pagehead")) linked(".gp-pagehead .gp-shell", { y: [0, -36] }, { target: ".gp-pagehead", offset: ["start start", "end start"] });
if ($(".gp-404")) linked(".gp-404 .gp-chromebubble", { rotate: [0, -5], y: [0, -30] }, { target: ".gp-404", offset: ["start start", "end start"] });
