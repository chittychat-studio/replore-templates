/*
  site.ts: behaviour on every page. The light and dark switch, the phone menu, the version
  menu, once-only reveals on the home page, and the search dialog. Everything works without it.
*/
import { initThemeToggle } from "../engine/motion/view-transitions.js";
import { reveal } from "../engine/motion/reveal.js";
import "./search";

const themeButton = document.querySelector<HTMLButtonElement>("[data-theme-toggle]");
if (themeButton) initThemeToggle(themeButton);

/* Phone menu: a disclosure, not a modal. Escape and outside clicks close it; focus returns. */
const menuButton = document.querySelector<HTMLButtonElement>("[data-menu-toggle]");
const nav = document.getElementById("site-nav");
if (menuButton && nav) {
  const setOpen = (open: boolean, returnFocus = false) => {
    menuButton.setAttribute("aria-expanded", String(open));
    nav.toggleAttribute("data-open", open);
    if (open) nav.querySelector<HTMLAnchorElement>("a")?.focus({ preventScroll: true });
    else if (returnFocus) menuButton.focus();
  };
  menuButton.addEventListener("click", () => setOpen(menuButton.getAttribute("aria-expanded") !== "true"));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.hasAttribute("data-open")) setOpen(false, true);
  });
  document.addEventListener("click", (e) => {
    const t = e.target as Node;
    if (nav.hasAttribute("data-open") && !nav.contains(t) && !menuButton.contains(t)) setOpen(false);
  });
  window.matchMedia("(min-width: 64em)").addEventListener("change", (e) => { if (e.matches) setOpen(false); });
}

/* Version menu: a <details>; close it on Escape and on a click elsewhere. */
const version = document.querySelector<HTMLDetailsElement>("[data-version]");
if (version) {
  document.addEventListener("click", (e) => {
    if (version.open && !version.contains(e.target as Node)) version.open = false;
  });
  version.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && version.open) { version.open = false; version.querySelector("summary")?.focus(); }
  });
}

reveal();
