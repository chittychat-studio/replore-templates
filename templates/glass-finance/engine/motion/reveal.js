/*
  reveal.js: parts of a section arrive once as they scroll into view.

  Markup (styles in motion.css):
    <h2 data-reveal>Heading</h2>                     rise 24px with opacity (default)
    <p data-reveal="fade">Text</p>                   opacity only
    <figure data-reveal="mask">...</figure>          opens from the bottom edge (clip-path)
    <figure data-reveal="scale">...</figure>         settles from 96% with opacity
    <ul data-reveal-group> <li data-reveal>...       children stagger 50ms in reading order (each 280ms)
    <div data-reveal data-reveal-delay="120">        extra delay in ms
    <img data-reveal-scrub>                          linked to scroll with CSS animation-timeline;
                                                      falls back to a once reveal where unsupported

  JS:
    import { reveal, cleanup } from "./motion/reveal.js";
    const stop = reveal();              // all [data-reveal] and [data-reveal-scrub] in the document
    stop();                             // or cleanup() for every instance

  Rules kept:
    - content is visible if this script never runs (the hidden state is set by the script);
    - elements already on screen when it starts are left alone, so nothing flashes;
    - each element reveals once (unobserve after), never with a scroll listener;
    - reduced motion keeps a short fade and drops the travel (see motion.css).
  Original work for the Cardzo template engine. MIT licence.
*/
import { isBrowser, toElements, supportsScrollTimeline, registry } from "./env.js";

const reg = registry();

export function reveal(target = "[data-reveal], [data-reveal-scrub]", options = {}) {
  if (!isBrowser() || !("IntersectionObserver" in window)) return () => {};
  const {
    root = document,
    rootMargin = "0px 0px -12% 0px",
    threshold = 0.1,
    animateVisible = false, // true: also hide and reveal what is already on screen (use for a load sequence)
  } = options;

  const els = toElements(target, root);
  const scrub = supportsScrollTimeline();
  const viewH = window.innerHeight || document.documentElement.clientHeight;

  // Stagger index within each group, in document order.
  for (const group of toElements("[data-reveal-group]", root)) {
    let i = 0;
    for (const child of group.querySelectorAll("[data-reveal]")) child.style.setProperty("--reveal-i", String(i++));
  }

  const arrive = (entries, observer) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      show(e.target);
      observer.unobserve(e.target);
    }
  };
  const io = new IntersectionObserver(arrive, { rootMargin, threshold });
  // A masked box is clipped to a 1px sliver at its top, so it can never reach the threshold. Any part of
  // the sliver counts, and one already above the screen (after a jump) counts too.
  const [, right = "0px", bottom = "0px", left = right] = rootMargin.trim().split(/\s+/);
  const ioMask = new IntersectionObserver(arrive, { rootMargin: `99999px ${right} ${bottom} ${left}`, threshold: 0 });

  const touched = [];
  for (const el of els) {
    if (el.hasAttribute("data-reveal-scrub") && scrub) {
      el.classList.add("is-scrubbed"); // motion.css drives it from the scroll position
      touched.push(el);
      continue;
    }
    const delay = el.getAttribute("data-reveal-delay");
    if (delay) el.style.setProperty("--reveal-delay", `${parseFloat(delay) || 0}ms`);
    const r = el.getBoundingClientRect();
    const onScreen = r.top < viewH && r.bottom > 0;
    if (onScreen && !animateVisible) continue;
    el.setAttribute("data-reveal-state", "pending");
    touched.push(el);
    (el.dataset.reveal === "mask" ? ioMask : io).observe(el);
  }

  function show(el) {
    // Two frames so the pending style is committed before the transition starts.
    requestAnimationFrame(() => requestAnimationFrame(() => el.setAttribute("data-reveal-state", "in")));
  }

  return reg.add(() => {
    io.disconnect();
    ioMask.disconnect();
    for (const el of touched) {
      el.removeAttribute("data-reveal-state");
      el.classList.remove("is-scrubbed");
      el.style.removeProperty("--reveal-delay");
    }
  });
}

/** Stop every reveal started on this page and show all content. */
export function cleanup() { reg.cleanupAll(); }

export default reveal;
