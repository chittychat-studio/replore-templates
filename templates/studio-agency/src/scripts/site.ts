/*
  site.ts: runs on every page.
  - light/dark switch (circle opening from the press point where View Transitions exist)
  - headings that rise line by line as they arrive, and once-only reveals for the rest
  - the primary buttons lean toward a mouse pointer (never on touch, never with reduced motion)
  - the phone menu
  - project pictures that carry into the case study (cross-document view transitions)
  Content is visible if any of this fails to run.
*/
import { initThemeToggle, handOff } from "../engine/motion/view-transitions.js";
import { revealText } from "../engine/motion/split-text.js";
import { reveal } from "../engine/motion/reveal.js";
import { magnetic } from "../engine/motion/magnetic.js";

/* Theme ------------------------------------------------------------------------------------ */
const toggle = document.querySelector<HTMLButtonElement>("[data-theme-toggle]");
if (toggle) initThemeToggle(toggle);

/* Motion ----------------------------------------------------------------------------------- */
// The hero heading plays on load; every other split heading plays as it scrolls in.
revealText(".hero [data-split]", { on: "load", delay: 120 });
revealText("[data-split]:not(.hero [data-split])", { on: "view" });
reveal();
magnetic("[data-magnetic]", { strength: 0.25, max: 10 });

/* Project hand-off --------------------------------------------------------------------------- */
// Only the clicked card's picture gets the shared name, so nothing else is snapshotted.
handOff("a[data-handoff]", "[data-handoff-media]", "project-media");

/* Phone menu --------------------------------------------------------------------------------- */
const menuButton = document.querySelector<HTMLButtonElement>("[data-menu-toggle]");
const menu = document.querySelector<HTMLElement>("[data-menu]");

if (menuButton && menu) {
  let closeTimer = 0;

  const open = () => {
    window.clearTimeout(closeTimer);
    menu.hidden = false;
    menuButton.setAttribute("aria-expanded", "true");
    document.documentElement.classList.add("menu-open");
    // Next frame, so the opening transition runs from the closed state.
    requestAnimationFrame(() => {
      menu.setAttribute("data-open", "");
      menu.querySelector<HTMLAnchorElement>("a")?.focus();
    });
    document.addEventListener("keydown", onKey);
  };

  const close = (returnFocus = true) => {
    menu.removeAttribute("data-open");
    menuButton.setAttribute("aria-expanded", "false");
    document.documentElement.classList.remove("menu-open");
    document.removeEventListener("keydown", onKey);
    closeTimer = window.setTimeout(() => { menu.hidden = true; }, 170);
    if (returnFocus) menuButton.focus();
  };

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Escape") { e.preventDefault(); close(); return; }
    // Keep Tab inside the open menu and its button.
    if (e.key !== "Tab") return;
    const items = [menuButton, ...Array.from(menu.querySelectorAll<HTMLElement>("a"))];
    const first = items[0]!;
    const last = items[items.length - 1]!;
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  };

  menuButton.addEventListener("click", () => {
    if (menuButton.getAttribute("aria-expanded") === "true") close();
    else open();
  });
  // A link in the menu that only changes the hash should still close it.
  menu.addEventListener("click", (e) => {
    if ((e.target as HTMLElement).closest("a")) close(false);
  });
  // Growing past the phone layout closes it.
  window.matchMedia("(min-width: 48em)").addEventListener("change", (e) => {
    if (e.matches && menuButton.getAttribute("aria-expanded") === "true") close(false);
  });
}
