/*
  smooth-anchor.js: in-page links glide to their section, land below a fixed header, and move
  keyboard focus there so the next Tab continues from the section, not from the link.

    import { smoothAnchors, cleanup } from "./motion/smooth-anchor.js";
    const stop = smoothAnchors({ offset: () => document.querySelector("header").offsetHeight + 16 });

  - One delegated click listener, no scroll listener.
  - Reduced motion: jumps instantly (still lands correctly and still moves focus).
  - Updates the address bar with the hash (pushState), so Back returns to where you were.
  - Ignores links with modifier keys, other pages, and href="#" alone.
  - CSS alternative for plain sites: base.css already sets scroll-padding-top and smooth
    scrolling under no-preference; use this helper when you also want the focus handling.
  Original work for the Cardzo template engine. MIT licence.
*/
import { isBrowser, prefersReducedMotion, registry } from "./env.js";

const reg = registry();

export function smoothAnchors(options = {}) {
  if (!isBrowser()) return () => {};
  const { root = document, offset = 0, selector = 'a[href*="#"]' } = options;
  const getOffset = () => (typeof offset === "function" ? offset() : offset) || 0;

  const onClick = (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const link = e.target.closest && e.target.closest(selector);
    if (!link || link.target === "_blank") return;
    const url = new URL(link.href, location.href);
    if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash || url.hash === "#") return;
    let target;
    try { target = document.getElementById(decodeURIComponent(url.hash.slice(1))); } catch { target = null; }
    if (!target) return;

    e.preventDefault();
    const top = target.getBoundingClientRect().top + window.scrollY - getOffset();
    window.scrollTo({ top: Math.max(0, top), behavior: prefersReducedMotion() ? "auto" : "smooth" });
    if (location.hash !== url.hash) history.pushState(null, "", url.hash);

    if (!target.matches("a, button, input, select, textarea, [tabindex]")) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
  };

  root.addEventListener("click", onClick);
  return reg.add(() => root.removeEventListener("click", onClick));
}

/** Remove every smooth-anchor listener on this page. */
export function cleanup() { reg.cleanupAll(); }

export default smoothAnchors;
