/*
  pinned-story.js: one held stage carries several claims. The stage stays in place (CSS sticky)
  while the steps scroll past it; the step nearest the middle of the screen is the active one,
  and the stage shows the matching frame. Progress through the whole section is reported too.

  Markup (layout in motion.css):

    <section class="pinned" data-pinned>
      <div class="pinned__stage">
        <figure data-frame="0">...</figure>
        <figure data-frame="1">...</figure>
        <figure data-frame="2">...</figure>
      </div>
      <div class="pinned__steps">
        <article data-step>...</article>
        <article data-step>...</article>
        <article data-step>...</article>
      </div>
    </section>

    import { pinnedStory, cleanup } from "./motion/pinned-story.js";
    const stop = pinnedStory("[data-pinned]", {
      onStep: (index, section) => {},
      onProgress: (p, section) => {},   // 0 to 1 across the section, once per frame at most
    });

  - Active state is written as data-active on the step and its frame, and data-step="n" on the
    section, so CSS does the crossfade (opacity and a short rise, transform only).
  - Progress is written to the stage only (--pinned-progress), never to a big parent, so style
    recalculation stays small.
  - Scroll work runs only while the section is on screen (IntersectionObserver gates the
    listener), with one read and one write per frame.
  - Reduced motion: the same states, without travel; with no script every frame is visible in order.
  - Keep a stage to about three screens (the house limit is two held stages per page).
  Original work for the Cardzo template engine. MIT licence.
*/
import { isBrowser, toElements, registry } from "./env.js";

const reg = registry();

export function pinnedStory(target = "[data-pinned]", options = {}) {
  if (!isBrowser() || !("IntersectionObserver" in window)) return () => {};
  const { onStep, onProgress, steps: stepSel = "[data-step]", frames: frameSel = "[data-frame]" } = options;
  const disposers = [];

  for (const section of toElements(target)) {
    const steps = Array.from(section.querySelectorAll(stepSel));
    const frames = Array.from(section.querySelectorAll(frameSel));
    const stage = section.querySelector(".pinned__stage") || section;
    if (!steps.length) continue;
    section.classList.add("is-pinned-ready");

    let active = -1;
    const setActive = (i) => {
      if (i === active) return;
      active = i;
      section.setAttribute("data-step", String(i));
      steps.forEach((s, n) => s.toggleAttribute("data-active", n === i));
      frames.forEach((f) => {
        const on = Number(f.getAttribute("data-frame")) === i;
        f.toggleAttribute("data-active", on);
        f.setAttribute("aria-hidden", on ? "false" : "true");
      });
      if (onStep) onStep(i, section);
    };
    setActive(0);

    // The step crossing the middle band of the viewport is the active one.
    const stepIO = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setActive(steps.indexOf(e.target));
    }, { rootMargin: "-45% 0px -45% 0px", threshold: 0 });
    steps.forEach((s) => stepIO.observe(s));

    // Section progress, only while the section is on screen.
    let raf = 0, listening = false;
    const measure = () => {
      raf = 0;
      const r = section.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
      stage.style.setProperty("--pinned-progress", p.toFixed(4));
      if (onProgress) onProgress(p, section);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(measure); };
    const gate = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !listening) {
        listening = true;
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll, { passive: true });
        onScroll();
      } else if (!e.isIntersecting && listening) {
        listening = false;
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
      }
    });
    gate.observe(section);

    disposers.push(() => {
      stepIO.disconnect();
      gate.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      section.classList.remove("is-pinned-ready");
      section.removeAttribute("data-step");
      steps.forEach((s) => s.removeAttribute("data-active"));
      frames.forEach((f) => { f.removeAttribute("data-active"); f.removeAttribute("aria-hidden"); });
      stage.style.removeProperty("--pinned-progress");
    });
  }

  return reg.add(() => disposers.forEach((d) => d()));
}

/** Stop every pinned story on this page. */
export function cleanup() { reg.cleanupAll(); }

export default pinnedStory;
