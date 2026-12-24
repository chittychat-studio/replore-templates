/*
  site.ts: the script every page loads. Theme toggle, the small-screen navigation, entrances,
  the live fire status, today's row in the hours, and the hearth scene where a page has one.
  Everything here enhances: with script off, every word and link is already on the page.
*/
import { initThemeToggle } from "../engine/motion/view-transitions.js";
import { reveal } from "../engine/motion/reveal.js";
import { revealText } from "../engine/motion/split-text.js";
import { initFireStatus, markToday } from "./fire-status";

const tz = document.documentElement.dataset.tz || "UTC";

/* Theme ------------------------------------------------------------------------------------ */
const toggle = document.querySelector<HTMLButtonElement>("[data-theme-toggle]");
if (toggle) initThemeToggle(toggle);

/* Navigation on small screens: a disclosure, closed by Escape, outside click or a link. -------- */
const navButton = document.querySelector<HTMLButtonElement>("[data-nav-toggle]");
const nav = document.querySelector<HTMLElement>("[data-site-nav]");
if (navButton && nav) {
  const setOpen = (open: boolean, returnFocus = false) => {
    navButton.setAttribute("aria-expanded", String(open));
    nav.toggleAttribute("data-open", open);
    document.documentElement.toggleAttribute("data-nav-open", open);
    if (!open && returnFocus) navButton.focus();
  };
  navButton.addEventListener("click", () => setOpen(navButton.getAttribute("aria-expanded") !== "true"));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navButton.getAttribute("aria-expanded") === "true") setOpen(false, true);
  });
  document.addEventListener("click", (e) => {
    const t = e.target as Node;
    if (navButton.getAttribute("aria-expanded") === "true" && !nav.contains(t) && !navButton.contains(t)) setOpen(false);
  });
  nav.addEventListener("click", (e) => { if ((e.target as Element).closest("a")) setOpen(false); });
  matchMedia("(min-width: 60em)").addEventListener("change", (e) => { if (e.matches) setOpen(false); });
}

/* Motion: one line rise for the page title, once-only entrances for the rest. --------------- */
revealText("[data-split]", { by: "lines", on: "load" });
reveal();

/* The live fire status and today's hours --------------------------------------------------- */
initFireStatus();
try { markToday(tz); } catch { /* an unknown time zone: leave the rows unmarked */ }

/* The hearth scene (home page only). Loaded when it nears the viewport, never before. -------- */
const sceneEl = document.querySelector<HTMLElement>("[data-scene]");
if (sceneEl) {
  import("../engine/three/runner.js").then(({ mountScene }) => {
    const handle = mountScene(sceneEl, { scene: sceneEl.dataset.scene });
    // ?capture keeps the handle on window so the lead can take the fallback still
    // (see engine/three/tools/render-fallback.md, method B).
    if (new URLSearchParams(location.search).has("capture")) {
      (window as unknown as { hearth: unknown }).hearth = handle;
    }
  });
}
