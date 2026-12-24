/*
  deck.js: the features deck, the card shuffle. The deck fans out, closes, then the top card
  slides off and tucks under the deck, three times, then fans again, in a calm loop.
  Driven by Motion's animate() (vendored, see js/motion.js). Transform only, wall-clock timing.

  Pauses when the tab is hidden, the deck is off screen, the pointer is over the section or focus
  is inside it, and with the Pause button. Previous and Next always work; the index beside the
  deck brings any card to the top. Reduced motion: no loop and no fan, the top card swaps at once.
  Only the top card is exposed to assistive tech; the deck is aria-live="polite".
  Timings follow the Cardzo card-shuffle pattern.
  Original work for Cardzo's Kite template. MIT licence.
*/
import { animate } from "./motion.js";

const T = { fan: 0.7, hold: 900, close: 0.55, slide: 0.42, tuck: 0.48, gap: 650 }; // s for moves, ms for waits
const EASE = [0.22, 1, 0.36, 1];
const TUCKS_PER_CYCLE = 3;

const rest = (d) => `translate(0px, ${d * 10}px) scale(${1 - d * 0.035}) rotate(0deg)`;
const fanPose = (d, n) => {
  const spread = Math.min(36, 10 * (n - 1));
  const angle = -spread / 2 + (spread / Math.max(1, n - 1)) * (n - 1 - d);
  return `translate(0px, ${d * 4}px) scale(${1 - d * 0.02}) rotate(${angle}deg)`;
};
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export function mountDeck(section) {
  const deck = section.querySelector("[data-deck]");
  if (!deck || deck.__deck) return () => {};
  const cards = [...deck.querySelectorAll("[data-deck-card]")];
  if (cards.length < 2) return () => {};
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const controls = section.querySelector("[data-deck-controls]");
  const toggle = section.querySelector("[data-deck-toggle]");
  const picks = [...section.querySelectorAll("[data-deck-pick]")];
  let order = cards.slice(); // order[0] is the top card
  let alive = true;

  const layer = () => {
    order.forEach((c, i) => {
      c.style.zIndex = String(order.length - i);
      c.setAttribute("aria-hidden", i ? "true" : "false");
      c.inert = i !== 0;
    });
    const top = order[0].getAttribute("data-deck-card");
    picks.forEach((p) => {
      if (p.getAttribute("data-deck-pick") === top) p.setAttribute("aria-current", "true");
      else p.removeAttribute("aria-current");
    });
  };
  const settle = () => { layer(); order.forEach((c, i) => { c.style.transform = rest(i); }); };
  const run = (el, from, to, duration) =>
    Promise.resolve(animate(el, { transform: [from, to] }, { duration, ease: EASE })).then(() => { el.style.transform = to; });

  async function fanOutAndClose() {
    const n = order.length;
    await Promise.all(order.map((c, i) => run(c, rest(i), fanPose(i, n), T.fan)));
    await wait(T.hold);
    await Promise.all(order.map((c, i) => run(c, fanPose(i, n), rest(i), T.close)));
  }

  async function tuck(dir) {
    if (reduce) {
      if (dir < 0) order.unshift(order.pop()); else order.push(order.shift());
      settle();
      return;
    }
    if (dir < 0) {
      const c = order.pop();
      const out = "translate(-110%, -4%) rotate(-6deg)";
      await run(c, rest(order.length), out, T.slide);
      order.unshift(c);
      layer();
      await Promise.all(order.map((card, i) => run(card, card === c ? out : rest(i - 1), rest(i), T.tuck)));
      return;
    }
    const top = order[0];
    const out = "translate(110%, -4%) rotate(6deg)";
    await run(top, rest(0), out, T.slide);
    order.push(order.shift());
    layer(); // now underneath: a z-index step, not an animation
    await Promise.all(order.map((c, i) => run(c, c === top ? out : rest(i + 1), rest(i), T.tuck)));
  }

  // Bring one card to the top: the cards above it tuck under in one move.
  async function bringToTop(index) {
    const target = cards[index];
    const at = order.indexOf(target);
    if (at <= 0) return;
    const from = order.map((c, i) => rest(i));
    const before = order.slice();
    order = order.slice(at).concat(order.slice(0, at));
    layer();
    if (reduce) { settle(); return; }
    await Promise.all(before.map((c, i) => run(c, from[i], rest(order.indexOf(c)), T.tuck)));
  }

  let paused = false, hover = false, focus = false, visible = false, busy = false;
  const canRun = () => alive && !reduce && !paused && !hover && !focus && visible && !document.hidden;
  const onEnter = () => { hover = true; };
  const onLeave = () => { hover = false; };
  const onFocusIn = () => { focus = true; };
  const onFocusOut = (e) => { if (!section.contains(e.relatedTarget)) focus = false; };
  section.addEventListener("pointerenter", onEnter);
  section.addEventListener("pointerleave", onLeave);
  section.addEventListener("focusin", onFocusIn);
  section.addEventListener("focusout", onFocusOut);
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.25 });
  io.observe(deck);

  const step = async (fn) => { if (busy) return; busy = true; try { await fn(); } finally { busy = false; } };
  const onClick = (e) => {
    const t = e.target.closest("button");
    if (!t || !section.contains(t)) return;
    if (t.hasAttribute("data-deck-next")) step(() => tuck(1));
    else if (t.hasAttribute("data-deck-prev")) step(() => tuck(-1));
    else if (t.hasAttribute("data-deck-pick")) step(() => bringToTop(Number(t.getAttribute("data-deck-pick"))));
    else if (t === toggle) {
      paused = !paused;
      toggle.textContent = paused ? toggle.dataset.play : toggle.dataset.pause;
      toggle.setAttribute("aria-pressed", String(paused));
    }
  };
  section.addEventListener("click", onClick);

  if (controls) controls.hidden = false;
  if (toggle && reduce) toggle.hidden = true;
  section.setAttribute("data-deck-ready", "");
  deck.__deck = true;
  settle();

  // Reduced motion: no loop at all; the buttons and the index step the deck.
  if (!reduce) (async function loop() {
    while (alive) {
      if (!canRun() || busy) { await wait(250); continue; }
      await step(fanOutAndClose);
      for (let i = 0; i < TUCKS_PER_CYCLE && alive; i++) {
        await wait(T.gap);
        if (!canRun()) break;
        await step(() => tuck(1));
      }
      await wait(T.gap);
    }
  })();

  return () => {
    alive = false;
    io.disconnect();
    section.removeEventListener("pointerenter", onEnter);
    section.removeEventListener("pointerleave", onLeave);
    section.removeEventListener("focusin", onFocusIn);
    section.removeEventListener("focusout", onFocusOut);
    section.removeEventListener("click", onClick);
    section.removeAttribute("data-deck-ready");
    delete deck.__deck;
    cards.forEach((c) => { c.style.transform = ""; c.style.zIndex = ""; c.removeAttribute("aria-hidden"); c.inert = false; });
  };
}
