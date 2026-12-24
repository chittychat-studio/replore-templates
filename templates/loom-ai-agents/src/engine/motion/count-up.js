/*
  count-up.js: a figure counts up once as it scrolls into view.

    <span data-count>1,240</span>                      reads the number from the text
    <span data-count data-count-to="98.6" data-count-decimals="1" data-count-suffix="%">98.6%</span>

    import { countUp, cleanup } from "./motion/count-up.js";
    const stop = countUp("[data-count]", { duration: 1400 });

  - The final figure is in the HTML, so without script (or with reduced motion) it simply shows.
  - The width is held at the final figure's width, with tabular numerals, so nothing shifts.
  - Screen readers get the final figure once, from a visually hidden copy; the counting digits
    are aria-hidden.
  - Use it for a real figure, never an invented one.
  Original work for the Cardzo template engine. MIT licence.
*/
import { isBrowser, toElements, prefersReducedMotion, registry } from "./env.js";

const reg = registry();

function parse(el) {
  const raw = el.textContent.trim();
  const m = raw.match(/^([^\d\-.]*)(-?[\d.,\s]*\d)(.*)$/);
  const toAttr = el.getAttribute("data-count-to");
  const to = toAttr != null ? parseFloat(toAttr) : m ? parseFloat(m[2].replace(/[,\s]/g, "")) : NaN;
  const decimals = el.hasAttribute("data-count-decimals")
    ? parseInt(el.getAttribute("data-count-decimals"), 10) || 0
    : m && m[2].includes(".") ? m[2].split(".")[1].length : 0;
  return {
    raw,
    to,
    from: parseFloat(el.getAttribute("data-count-from") || "0") || 0,
    decimals,
    prefix: el.getAttribute("data-count-prefix") ?? (m ? m[1] : ""),
    suffix: el.getAttribute("data-count-suffix") ?? (m ? m[3] : ""),
  };
}

export function countUp(target = "[data-count]", options = {}) {
  if (!isBrowser() || prefersReducedMotion()) return () => {};
  const { duration = 1400, locale = undefined, rootMargin = "0px 0px -10% 0px" } = options;

  const items = [];
  for (const el of toElements(target)) {
    const spec = parse(el);
    if (!Number.isFinite(spec.to)) continue;
    const fmt = new Intl.NumberFormat(locale, { minimumFractionDigits: spec.decimals, maximumFractionDigits: spec.decimals });
    const width = el.getBoundingClientRect().width;
    const visual = document.createElement("span");
    visual.setAttribute("aria-hidden", "true");
    visual.textContent = spec.raw;
    const sr = document.createElement("span");
    sr.className = "sr-only";
    sr.textContent = spec.raw;
    const original = el.textContent;
    el.textContent = "";
    el.append(visual, sr);
    el.classList.add("count-up");
    el.style.minWidth = `${Math.ceil(width)}px`;
    items.push({ el, spec, fmt, visual, original, raf: 0 });
  }

  const run = (item) => {
    const { spec, fmt, visual } = item;
    const start = performance.now();
    const step = (now) => {
      const t = Math.min(1, Math.max(0, now - start) / duration);
      const e = 1 - Math.pow(2, -10 * t); // expo out: fast start, long settle
      const v = spec.from + (spec.to - spec.from) * (t === 1 ? 1 : e);
      visual.textContent = spec.prefix + fmt.format(v) + spec.suffix;
      if (t < 1) item.raf = requestAnimationFrame(step);
      else visual.textContent = spec.raw;
    };
    visual.textContent = spec.prefix + fmt.format(spec.from) + spec.suffix;
    item.raf = requestAnimationFrame(step);
  };

  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      io.unobserve(e.target);
      const item = items.find((i) => i.el === e.target);
      if (item) run(item);
    }
  }, { rootMargin });
  for (const item of items) io.observe(item.el);

  return reg.add(() => {
    io.disconnect();
    for (const item of items) {
      cancelAnimationFrame(item.raf);
      item.el.textContent = item.original;
      item.el.classList.remove("count-up");
      item.el.style.removeProperty("min-width");
    }
  });
}

/** Stop every counter started on this page and restore the final figures. */
export function cleanup() { reg.cleanupAll(); }

export default countUp;
