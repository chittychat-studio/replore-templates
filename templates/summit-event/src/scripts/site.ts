/*
  site.ts: behaviour on every page. The light and dark switch, the phone menu, and once-only
  reveals for the few blocks that use them. Everything works without it.
*/
// @ts-ignore: engine modules are plain JavaScript
import { initThemeToggle } from "../engine/motion/view-transitions.js";
// @ts-ignore: engine modules are plain JavaScript
import { reveal } from "../engine/motion/reveal.js";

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
  // Leaving the phone layout closes it, so the desktop bar never inherits an open state.
  window.matchMedia("(min-width: 64em)").addEventListener("change", (e) => {
    if (e.matches) setOpen(false);
  });
}

reveal();
