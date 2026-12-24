/*
  env.js: small shared checks for the motion helpers. Safe to import during server rendering
  (nothing touches window until a function is called).
  Original work for the Cardzo template engine. MIT licence.
*/

export const isBrowser = () => typeof window !== "undefined" && typeof document !== "undefined";

const query = (q) => (isBrowser() && window.matchMedia ? window.matchMedia(q) : null);

/** True when the visitor asked the system for less motion. */
export function prefersReducedMotion() {
  const mq = query("(prefers-reduced-motion: reduce)");
  return mq ? mq.matches : false;
}

/** True on a mouse or trackpad (hover plus a fine pointer), false on touch. */
export function hasFinePointer() {
  const mq = query("(hover: hover) and (pointer: fine)");
  return mq ? mq.matches : false;
}

/** Calls fn(reduced) whenever the reduced-motion preference changes. Returns an unsubscribe. */
export function onReducedMotionChange(fn) {
  const mq = query("(prefers-reduced-motion: reduce)");
  if (!mq) return () => {};
  const handler = () => fn(mq.matches);
  mq.addEventListener("change", handler);
  return () => mq.removeEventListener("change", handler);
}

/** True when the browser runs CSS scroll-driven animations (animation-timeline: view()). */
export function supportsScrollTimeline() {
  return isBrowser() && typeof CSS !== "undefined" && CSS.supports && CSS.supports("animation-timeline: view()");
}

/** Resolve a selector, an element, or a list into an array of elements. */
export function toElements(target, root) {
  if (!isBrowser() || target == null) return [];
  if (typeof target === "string") return Array.from((root || document).querySelectorAll(target));
  if (target instanceof Element) return [target];
  return Array.from(target);
}

/** Motion tokens, kept in step with tokens/base.css. */
export const EASE = {
  out: "cubic-bezier(0.22, 1, 0.36, 1)",
  expo: "cubic-bezier(0.16, 1, 0.3, 1)",
  inOut: "cubic-bezier(0.76, 0, 0.24, 1)",
  exit: "cubic-bezier(0.55, 0.055, 0.675, 0.19)",
};

/** A tiny registry so every helper module can offer a cleanup() for all its instances. */
export function registry() {
  const live = new Set();
  return {
    add(dispose) {
      let done = false;
      const once = () => { if (done) return; done = true; live.delete(once); dispose(); };
      live.add(once);
      return once;
    },
    cleanupAll() { for (const d of Array.from(live)) d(); },
  };
}
