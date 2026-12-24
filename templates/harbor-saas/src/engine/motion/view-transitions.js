/*
  view-transitions.js: theme switching and page hand-offs with the View Transitions API.
  Every function works without the API (the change simply happens at once).

  Theme
    import { initThemeToggle, setTheme, getTheme, themeBootScript, cleanup } from "./motion/view-transitions.js";

    // A two-state toggle. The new theme opens as a circle from the press point.
    const stop = initThemeToggle(document.querySelector("[data-theme-toggle]"));

    // Or set it yourself: "light", "dark" or "system".
    await setTheme("dark", { origin: event });

    // Avoid a flash of the wrong theme: put this in <head> before the stylesheets.
    //   <script>{themeBootScript()}</script>          (or copy the string it returns)

  Page hand-off (multi-page sites, Chrome and Safari with cross-document view transitions)
    enableCrossDocument();                      // opts the page in (both pages need it)
    handOff("a.card", ".card__image", "hero");  // the clicked card's image becomes the next
                                                 // page's element named "hero"
    // On the next page: give the receiving element style="view-transition-name: hero".

  Same-document updates (a filter, a tab, a list re-order)
    await transition(() => renderNewState());

  Reduced motion: no transition at all; the state changes instantly.
  Original work for the Cardzo template engine. MIT licence.
*/
import { isBrowser, prefersReducedMotion, registry, EASE } from "./env.js";

const reg = registry();
const KEY = "theme";

const canTransition = () =>
  isBrowser() && typeof document.startViewTransition === "function" && !prefersReducedMotion();

let styleInjected = false;
function injectRootStyle() {
  if (styleInjected || !isBrowser()) return;
  styleInjected = true;
  const s = document.createElement("style");
  s.setAttribute("data-engine", "view-transitions");
  // The circle is drawn by script, so switch off the default crossfade for the root.
  s.textContent = `
    html[data-vt="theme"]::view-transition-old(root),
    html[data-vt="theme"]::view-transition-new(root) { animation: none; mix-blend-mode: normal; }
    html[data-vt="theme"]::view-transition-old(root) { z-index: 0; }
    html[data-vt="theme"]::view-transition-new(root) { z-index: 1; }
  `;
  document.head.appendChild(s);
}

/** Run a DOM update inside a view transition when allowed. Resolves when finished. */
export async function transition(update) {
  if (!canTransition()) { await update(); return; }
  const vt = document.startViewTransition(update);
  try { await vt.finished; } catch { /* skipped transitions are fine */ }
}

export function getTheme() {
  if (!isBrowser()) return "system";
  return document.documentElement.getAttribute("data-theme") || "system";
}

/** The theme that is actually showing: "light" or "dark". */
export function resolvedTheme() {
  const t = getTheme();
  if (t !== "system") return t;
  return isBrowser() && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function store(theme) {
  try {
    if (theme === "system") localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, theme);
  } catch { /* private mode or blocked storage: the theme still applies for this visit */ }
}

/**
 * Set "light", "dark" or "system". origin: a pointer event or { x, y } in viewport pixels;
 * without it the circle opens from the centre.
 */
export async function setTheme(theme, { origin, remember = true, duration = 520 } = {}) {
  if (!isBrowser()) return;
  const root = document.documentElement;
  const apply = () => {
    if (theme === "system") root.removeAttribute("data-theme");
    else root.setAttribute("data-theme", theme);
    if (remember) store(theme);
  };
  if (!canTransition()) { apply(); return; }

  injectRootStyle();
  const x = origin && "clientX" in origin ? origin.clientX : origin?.x ?? window.innerWidth / 2;
  const y = origin && "clientY" in origin ? origin.clientY : origin?.y ?? window.innerHeight / 2;
  const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

  root.setAttribute("data-vt", "theme");
  const vt = document.startViewTransition(apply);
  try {
    await vt.ready;
    root.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
      { duration, easing: EASE.inOut, pseudoElement: "::view-transition-new(root)" }
    );
    await vt.finished;
  } catch { /* the update still applied */ }
  root.removeAttribute("data-vt");
}

/**
 * Wire a button as a light/dark toggle. It gets aria-pressed (pressed = dark) and keeps it in
 * sync if the theme changes elsewhere. Returns a cleanup.
 */
export function initThemeToggle(button, options = {}) {
  if (!isBrowser() || !button) return () => {};
  const sync = () => button.setAttribute("aria-pressed", resolvedTheme() === "dark" ? "true" : "false");
  const onClick = (e) => {
    const next = resolvedTheme() === "dark" ? "light" : "dark";
    // A keyboard press has no pointer position: open from the button's centre.
    let origin = e;
    if (!e.clientX && !e.clientY) {
      const b = button.getBoundingClientRect();
      origin = { x: b.left + b.width / 2, y: b.top + b.height / 2 };
    }
    setTheme(next, { ...options, origin }).then(sync);
  };
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  const mo = new MutationObserver(sync);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  mq.addEventListener("change", sync);
  button.addEventListener("click", onClick);
  sync();
  return reg.add(() => {
    button.removeEventListener("click", onClick);
    mq.removeEventListener("change", sync);
    mo.disconnect();
  });
}

/** A tiny inline script for <head> that applies the remembered theme before first paint. */
export function themeBootScript(key = KEY) {
  return `try{var t=localStorage.getItem(${JSON.stringify(key)});if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}`;
}

/** Opt this page into cross-document view transitions (same-origin navigations). */
export function enableCrossDocument() {
  if (!isBrowser()) return () => {};
  const s = document.createElement("style");
  s.setAttribute("data-engine", "cross-document");
  s.textContent = `@view-transition { navigation: auto; }
  @media (prefers-reduced-motion: reduce) { @view-transition { navigation: none; } }`;
  document.head.appendChild(s);
  return reg.add(() => s.remove());
}

/**
 * When a link matching linkSelector is followed, the element matching partSelector inside it
 * gets view-transition-name = name for the outgoing snapshot, so the next page can receive it.
 */
export function handOff(linkSelector, partSelector, name = "hand-off") {
  if (!isBrowser()) return () => {};
  let named = null;
  const onClick = (e) => {
    const link = e.target.closest && e.target.closest(linkSelector);
    if (!link || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    if (named) named.style.viewTransitionName = "";
    named = link.querySelector(partSelector) || link;
    named.style.viewTransitionName = name;
  };
  // Back/forward cache: clear the name when the page is shown again.
  const onShow = () => { if (named) named.style.viewTransitionName = ""; named = null; };
  document.addEventListener("click", onClick);
  window.addEventListener("pageshow", onShow);
  return reg.add(() => {
    document.removeEventListener("click", onClick);
    window.removeEventListener("pageshow", onShow);
    onShow();
  });
}

/** Remove every listener and style these helpers added. */
export function cleanup() { reg.cleanupAll(); }
