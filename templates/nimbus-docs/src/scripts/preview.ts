/*
  preview.ts: motion for the docs-shell preview on the home page (src/components/DocsPreview.astro).

  One tool per job:
    - Motion (`animate` + `scroll`): the frame tilts flat as it scrolls into view. Scroll-linked,
      transform and opacity only, on the frame element alone.
    - anime.js (`createTimeline`): the reading loop inside the frame. The search palette opens,
      the query is typed, results arrive and the highlight moves; then the article scrolls
      heading by heading while the "On this page" marker follows. Timelines run on the wall
      clock, so a slow device skips frames instead of stretching the sequence.

  The loop pauses when the preview is off screen, when the tab is hidden, while the pointer or
  focus is on it, and with the Pause button. Reduced motion: nothing moves; the frame shows the
  page with the palette closed, which is also what you see without script.
*/
import { animate, scroll } from "motion";
import { createTimeline, stagger, type Timeline } from "animejs";

const stage = document.querySelector<HTMLElement>("[data-peek]");
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

if (stage && !reduced.matches) start(stage);

function start(stage: HTMLElement) {
  const frame = stage.querySelector<HTMLElement>("[data-peek-frame]")!;
  const scroller = stage.querySelector<HTMLElement>("[data-peek-scroll]")!;
  const marker = stage.querySelector<HTMLElement>("[data-peek-marker]")!;
  const palette = stage.querySelector<HTMLElement>("[data-peek-palette]")!;
  const queryEl = stage.querySelector<HTMLElement>("[data-peek-query]")!;
  const hitBg = stage.querySelector<HTMLElement>("[data-peek-hitbg]")!;
  const hits = Array.from(stage.querySelectorAll<HTMLElement>("[data-peek-hit]"));
  const anchors = Array.from(stage.querySelectorAll<HTMLElement>("[data-peek-anchor]"));
  const tocItems = Array.from(stage.querySelectorAll<HTMLElement>("[data-peek-toc]"));
  const pauseBtn = stage.querySelector<HTMLButtonElement>("[data-peek-pause]");
  const word = queryEl.dataset.text ?? "";

  /* Motion: scroll-linked entrance of the frame. */
  const stopScroll = scroll(
    animate(frame, { rotateX: [12, 0], scale: [0.94, 1], opacity: [0.55, 1] }, { ease: "linear" }),
    { target: frame, offset: ["start end", "start 0.5"] },
  );

  /* anime.js: the reading loop. Offsets use offsetTop (each measured element sits in a
     positioned box), so the Motion tilt and scale on the frame never skew them. */
  let tl: Timeline | null = null;

  function build() {
    tl?.revert();
    const article = scroller.parentElement!;
    const maxScroll = Math.max(0, scroller.offsetHeight - article.clientHeight);
    const offsets = anchors.map((a) => Math.min(maxScroll, Math.max(0, a.offsetTop - 20)));
    const tocY = tocItems.map((t) => t.offsetTop);
    const visibleToc = tocItems.length > 0 && tocItems[0]!.offsetParent !== null;
    if (tocItems[0]) marker.style.height = `${tocItems[0].offsetHeight}px`;
    const hitStep = hits[1] ? hits[1].offsetTop - hits[0]!.offsetTop : 0;
    if (hits[0]) hitBg.style.height = `${hits[0].offsetHeight}px`;

    const t = createTimeline({ autoplay: false, loop: true, loopDelay: 900, defaults: { ease: "outQuart", duration: 260 } });

    // Reset at the start of every loop.
    t.set(palette, { opacity: 0, scale: 0.98, translateY: -6 }, 0)
      .set(hits, { opacity: 0, translateY: 6 }, 0)
      .set(hitBg, { opacity: 0, translateY: 0 }, 0)
      .set(scroller, { translateY: 0 }, 0)
      .set(marker, { translateY: tocY[0] ?? 0 }, 0)
      .call(() => { queryEl.textContent = ""; palette.classList.add("is-shown"); }, 1);

    // The palette opens and the query is typed, one key every 95 ms.
    t.add(palette, { opacity: 1, scale: 1, translateY: 0, duration: 240 }, 500);
    const typeAt = 820;
    for (let i = 1; i <= word.length; i++) {
      t.call(() => { queryEl.textContent = word.slice(0, i); }, typeAt + i * 95);
    }
    const results = typeAt + word.length * 95 + 160;
    t.add(hits, { opacity: 1, translateY: 0, delay: stagger(60) }, results)
      .add(hitBg, { opacity: 1, duration: 160 }, results + 320);
    if (hitStep) t.add(hitBg, { translateY: hitStep, duration: 220 }, results + 1300);
    const close = results + 2300;
    t.add(palette, { opacity: 0, scale: 0.98, duration: 200 }, close)
      .call(() => palette.classList.remove("is-shown"), close + 220);

    // Reading: the article moves to each heading and the marker follows it.
    let at = close + 500;
    for (let k = 1; k < offsets.length; k++) {
      t.add(scroller, { translateY: -offsets[k]!, duration: 720, ease: "inOutQuad" }, at);
      if (visibleToc && tocY[k] !== undefined) t.add(marker, { translateY: tocY[k]!, duration: 300 }, at + 260);
      at += 1700;
    }
    t.add(scroller, { translateY: 0, duration: 800, ease: "inOutQuad" }, at)
      .add(marker, { translateY: tocY[0] ?? 0, duration: 300 }, at + 300);

    tl = t;
    sync();
  }

  /* Pausing. */
  let onScreen = false;
  let hovered = false;
  let userPaused = false;
  function sync() {
    if (!tl) return;
    const run = onScreen && !hovered && !userPaused && !document.hidden;
    if (run) tl.resume(); else tl.pause();
  }

  const io = new IntersectionObserver(([e]) => { onScreen = !!e?.isIntersecting; sync(); }, { threshold: 0.15 });
  io.observe(frame);
  document.addEventListener("visibilitychange", sync);
  stage.addEventListener("pointerenter", () => { hovered = true; sync(); });
  stage.addEventListener("pointerleave", () => { hovered = false; sync(); });
  if (pauseBtn) {
    pauseBtn.hidden = false;
    pauseBtn.addEventListener("click", () => {
      userPaused = !userPaused;
      pauseBtn.setAttribute("aria-pressed", String(userPaused));
      pauseBtn.textContent = userPaused ? "Play preview" : "Pause preview";
      sync();
    });
  }

  // Measure after the fonts settle, and again when the width changes.
  const ready = document.fonts?.ready ?? Promise.resolve();
  ready.then(build);
  let width = window.innerWidth;
  let timer = 0;
  window.addEventListener("resize", () => {
    if (window.innerWidth === width) return;
    width = window.innerWidth;
    window.clearTimeout(timer);
    timer = window.setTimeout(build, 200);
  });

  // Turning reduced motion on mid-visit stops everything and restores the still frame.
  reduced.addEventListener("change", (e) => {
    if (!e.matches) return;
    io.disconnect();
    stopScroll();
    tl?.revert();
    tl = null;
    frame.style.transform = "";
    frame.style.opacity = "";
    palette.classList.remove("is-shown");
    if (pauseBtn) pauseBtn.hidden = true;
  });
}
