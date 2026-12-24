/*
  split-text.js: headings and statements that arrive word by word or line by line, as set type
  rising from behind its own baseline. Accessible: the readable text is never broken up for
  screen readers.

    import { splitText, revealText, cleanup } from "./motion/split-text.js";

    // Split only (you animate .st-wi yourself):
    const s = splitText(document.querySelector("h1"), { by: "lines" });
    s.lines;     // [[wordEl, ...], ...]
    s.revert();  // original markup back

    // Split and play once when it scrolls into view (or at once with { on: "load" }):
    const stop = revealText("[data-split]", { by: "lines", on: "view" });

  Markup attributes (optional): data-split="lines|words|chars".

  Accessibility:
    - an existing aria-label on the element is kept as it is;
    - otherwise the split copy is aria-hidden and the original text goes into a visually hidden
      span, so a screen reader reads one clean sentence, not one word per item;
    - when the element holds a link or button, nothing is hidden (their names must stay), the
      words are only wrapped.
  Motion: transform only, ease-out, each piece 280ms; lines stagger 60ms, words 20ms within a
  line, and the whole stagger is squeezed into maxSpread (480ms) so long headings stay quick.
  Reduced motion: no split travel; the element fades in over 200ms instead.
  Characters are for headings of one to three words only.
  Original work for the Cardzo template engine. MIT licence.
*/
import { isBrowser, toElements, prefersReducedMotion, registry, EASE } from "./env.js";

const reg = registry();
const INTERACTIVE = "a, button, input, select, textarea, [tabindex]";

export function splitText(el, { by = "words" } = {}) {
  if (!isBrowser() || !el) return { el, words: [], lines: [], chars: [], revert() {} };
  if (el.__split) el.__split.revert();

  const originalHTML = el.innerHTML;
  const originalLabel = el.getAttribute("aria-label");
  const text = el.textContent.replace(/\s+/g, " ").trim();
  const interactive = !!el.querySelector(INTERACTIVE);

  const words = [];
  const chars = [];
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode);

  for (const node of textNodes) {
    const parts = node.nodeValue.split(/(\s+)/);
    const frag = document.createDocumentFragment();
    for (const part of parts) {
      if (!part) continue;
      if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); continue; }
      const w = document.createElement("span");
      w.className = "st-w";
      const inner = document.createElement("span");
      inner.className = "st-wi";
      if (by === "chars") {
        for (const ch of Array.from(part)) {
          const c = document.createElement("span");
          c.className = "st-c";
          c.textContent = ch;
          inner.appendChild(c);
          chars.push(c);
        }
      } else {
        inner.textContent = part;
      }
      w.appendChild(inner);
      frag.appendChild(w);
      words.push(w);
    }
    node.parentNode.replaceChild(frag, node);
  }

  let srCopy = null;
  if (!interactive && !originalLabel) {
    for (const w of words) w.setAttribute("aria-hidden", "true");
    srCopy = document.createElement("span");
    srCopy.className = "sr-only";
    srCopy.textContent = text;
    el.appendChild(srCopy);
  }
  if (originalLabel) for (const w of words) w.setAttribute("aria-hidden", "true");
  el.classList.add("st", `st--${by}`);

  const result = { el, words, chars, lines: [], revert, measure };

  function measure() {
    // Group words into lines by their rendered top edge. Cheap: one read pass, one write pass.
    const tops = words.map((w) => Math.round(w.offsetTop));
    const lines = [];
    let current = null, lastTop = null;
    tops.forEach((top, i) => {
      if (lastTop === null || Math.abs(top - lastTop) > 2) { current = []; lines.push(current); lastTop = top; }
      current.push(words[i]);
    });
    lines.forEach((line, li) => line.forEach((w, wi) => {
      w.style.setProperty("--line", String(li));
      w.style.setProperty("--word", String(wi));
    }));
    result.lines = lines;
    return lines;
  }
  if (by === "lines") measure();

  let ro = null, lastWidth = el.clientWidth;
  if (by === "lines" && "ResizeObserver" in window) {
    let raf = 0;
    ro = new ResizeObserver(() => {
      if (el.clientWidth === lastWidth) return;
      lastWidth = el.clientWidth;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measure);
    });
    ro.observe(el);
  }

  function revert() {
    if (ro) ro.disconnect();
    el.innerHTML = originalHTML;
    el.classList.remove("st", `st--${by}`);
    if (srCopy) srCopy = null;
    delete el.__split;
  }
  el.__split = result;
  return result;
}

/**
 * Split and play once. on: "view" (when it scrolls in) or "load" (now).
 * Returns a cleanup that stops observers and restores the original markup.
 */
export function revealText(target = "[data-split]", options = {}) {
  if (!isBrowser()) return () => {};
  const {
    by: byOption,
    on = "view",
    duration = 280,
    delay = 0,
    lineStagger = 60,
    wordStagger = 20,
    charStagger = 18,
    maxSpread = 480,
    rootMargin = "0px 0px -10% 0px",
  } = options;

  const els = toElements(target);
  const splits = [];
  const animations = [];
  const reduced = prefersReducedMotion();
  const canAnimate = "animate" in Element.prototype;

  const play = (s) => {
    s.el.removeAttribute("data-split-state");
    if (!canAnimate) return;
    if (reduced) {
      animations.push(s.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: EASE.out }));
      return;
    }
    const targets = s.chars.length ? s.chars : s.words.map((w) => w.firstElementChild);
    const offsets = targets.map((t, i) => {
      const w = s.chars.length ? t.closest(".st-w") : t.parentElement;
      const line = Number(w.style.getPropertyValue("--line") || 0);
      const word = Number(w.style.getPropertyValue("--word") || i);
      return s.chars.length ? i * charStagger
        : s.lines.length ? line * lineStagger + word * wordStagger * 0.4
        : i * wordStagger;
    });
    const last = Math.max(0, ...offsets);
    const squeeze = last > maxSpread ? maxSpread / last : 1;
    targets.forEach((t, i) => {
      animations.push(t.animate(
        [{ transform: "translateY(110%)" }, { transform: "translateY(0)" }],
        { duration, delay: delay + offsets[i] * squeeze, easing: EASE.out, fill: "backwards" }
      ));
    });
  };

  const io = on === "view" && "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          io.unobserve(e.target);
          const s = splits.find((x) => x.el === e.target);
          if (s) play(s);
        }
      }, { rootMargin })
    : null;

  for (const el of els) {
    const by = byOption || el.getAttribute("data-split") || "lines";
    const s = splitText(el, { by: by === "" ? "lines" : by });
    splits.push(s);
    if (io) {
      // Hold the start pose only for what is still below the fold, so nothing on screen flashes.
      const r = el.getBoundingClientRect();
      if (r.top > window.innerHeight && !reduced) el.setAttribute("data-split-state", "pending");
      io.observe(el);
    } else {
      play(s);
    }
  }

  return reg.add(() => {
    if (io) io.disconnect();
    for (const a of animations) a.cancel();
    for (const s of splits) { s.el.removeAttribute("data-split-state"); s.revert(); }
  });
}

/** Stop every split started on this page and restore the original markup. */
export function cleanup() { reg.cleanupAll(); }

export default revealText;
