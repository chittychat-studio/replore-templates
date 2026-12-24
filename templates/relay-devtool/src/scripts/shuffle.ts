/*
  shuffle.ts: the quotes deck, as a card shuffle. The deck fans out, holds, closes, then the top
  card slides off to the side and tucks under the deck, three times, and the cycle repeats.
  Timings are wall clock (ms): fan 700, hold 900, close 550, gap 650, slide 420, tuck 480.
  Built on Motion's animate(); only transform animates, and the stacking order changes as a step.

  The loop pauses when the tab is hidden, the deck is off screen, the pointer is over the
  section, focus is inside it, or the Pause button is pressed. Previous and Next always work
  (Previous brings the bottom card back on top from the other side). Under reduced motion there is
  no loop and no fan: Previous and Next swap the top card at once, and Pause is hidden.
  Only the top card is exposed to assistive technology; the deck announces changes politely.
  The resting stack is drawn by CSS from --d and --n, so it shows before this script runs.
*/
import { animate } from "motion";

type Ease = [number, number, number, number];
interface Options { reduced: boolean; ease: Ease }

const T = { fan: 700, hold: 900, close: 550, slide: 420, tuck: 480, gap: 650 };
const TUCKS_PER_CYCLE = 3;

// One function list for every pose, so each pair interpolates function by function.
const pose = (x: string, y: string, s: number, r: number) => `translate(${x}, ${y}) scale(${s}) rotate(${r}deg)`;
const rest = (depth: number) => pose("0px", `${depth * 8}px`, 1 - depth * 0.035, 0);
const fan = (depth: number, n: number) => {
  const spread = Math.min(44, 11 * (n - 1));
  const angle = -spread / 2 + (spread / Math.max(1, n - 1)) * (n - 1 - depth);
  return pose("0px", `${depth * 4}px`, 1 - depth * 0.02, angle);
};
const OUT_NEXT = pose("110%", "-4%", 1, 6);
const OUT_PREV = pose("-110%", "-4%", 1, -6);

const wait = (ms: number) => new Promise<void>((r) => window.setTimeout(r, ms));

export function startShuffle(root: HTMLElement, { reduced, ease }: Options) {
  const deck = root.querySelector<HTMLElement>("[data-shuffle-deck]");
  if (!deck) return;
  let order = Array.from(deck.querySelectorAll<HTMLElement>("[data-card]")); // order[0] is on top
  if (order.length < 2) return;
  const prev = root.querySelector<HTMLButtonElement>("[data-shuffle-prev]");
  const next = root.querySelector<HTMLButtonElement>("[data-shuffle-next]");
  const toggle = root.querySelector<HTMLButtonElement>("[data-shuffle-toggle]");

  const layer = () =>
    order.forEach((c, i) => {
      c.style.zIndex = String(order.length - i);
      if (i) c.setAttribute("aria-hidden", "true");
      else c.removeAttribute("aria-hidden");
    });
  const settle = () => {
    layer();
    order.forEach((c, i) => { c.style.transform = rest(i); });
  };
  const run = async (el: HTMLElement, from: string, to: string, ms: number) => {
    await animate(el, { transform: [from, to] }, { duration: ms / 1000, ease });
    el.style.transform = to;
  };

  async function fanOutAndClose() {
    const n = order.length;
    await Promise.all(order.map((c, i) => run(c, rest(i), fan(i, n), T.fan)));
    await wait(T.hold);
    await Promise.all(order.map((c, i) => run(c, fan(i, n), rest(i), T.close)));
  }

  async function tuck(dir: 1 | -1) {
    if (dir < 0) {
      const c = order.pop()!;
      await run(c, rest(order.length), OUT_PREV, T.slide);
      order.unshift(c);
      layer();
      await Promise.all(order.map((card, i) => run(card, card === c ? OUT_PREV : rest(i - 1), rest(i), T.tuck)));
      return;
    }
    const top = order[0]!;
    await run(top, rest(0), OUT_NEXT, T.slide);
    order.push(order.shift()!);
    layer(); // now underneath: a z-index step, not an animation
    await Promise.all(order.map((c, i) => run(c, c === top ? OUT_NEXT : rest(i + 1), rest(i), T.tuck)));
  }

  let paused = false;
  let hover = false;
  let focus = false;
  let visible = false;
  let busy = false;
  const canRun = () => !reduced && !paused && !hover && !focus && visible && !document.hidden;

  root.addEventListener("pointerenter", () => { hover = true; });
  root.addEventListener("pointerleave", () => { hover = false; });
  root.addEventListener("focusin", () => { focus = true; });
  root.addEventListener("focusout", (e) => { if (!root.contains(e.relatedTarget as Node | null)) focus = false; });
  new IntersectionObserver(([e]) => { visible = !!e?.isIntersecting; }).observe(deck);

  const step = async (fn: () => Promise<void> | void) => {
    if (busy) return;
    busy = true;
    try { await fn(); } finally { busy = false; }
  };

  next?.addEventListener("click", () =>
    step(() => (reduced ? (order.push(order.shift()!), settle()) : tuck(1))),
  );
  prev?.addEventListener("click", () =>
    step(() => (reduced ? (order.unshift(order.pop()!), settle()) : tuck(-1))),
  );
  if (toggle) {
    toggle.hidden = reduced;
    toggle.setAttribute("aria-pressed", "false");
    toggle.addEventListener("click", () => {
      paused = !paused;
      toggle.textContent = paused ? "Play" : "Pause";
      toggle.setAttribute("aria-pressed", String(paused));
    });
  }

  settle();
  root.setAttribute("data-shuffle-ready", "");
  if (reduced) return;

  (async function loop() {
    for (;;) {
      if (!canRun() || busy) { await wait(250); continue; }
      await step(fanOutAndClose);
      for (let i = 0; i < TUCKS_PER_CYCLE; i++) {
        await wait(T.gap);
        if (!canRun()) break;
        await step(() => tuck(1));
      }
      await wait(T.gap);
    }
  })();
}
