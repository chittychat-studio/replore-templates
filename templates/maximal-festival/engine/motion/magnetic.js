/*
  magnetic.js: a control leans a little toward the pointer, then settles back when it leaves.
  For one or two primary actions per page, not for every link.

    <a class="button" data-magnetic href="#book">Book a table</a>
    <a class="button" data-magnetic><span data-magnetic-inner>Label</span></a>   label moves a bit further

    import { magnetic, cleanup } from "./motion/magnetic.js";
    const stop = magnetic("[data-magnetic]", { strength: 0.3, max: 12 });

  - Fine pointer only: does nothing on touch screens (hover: hover and pointer: fine).
  - Off under reduced motion, and switches off live if the setting changes.
  - Writes transform straight onto the element (no inherited CSS variables), eased toward the
    target each frame, and the loop stops as soon as it has settled.
  Original work for the Cardzo template engine. MIT licence.
*/
import { isBrowser, toElements, prefersReducedMotion, hasFinePointer, onReducedMotionChange, registry } from "./env.js";

const reg = registry();

export function magnetic(target = "[data-magnetic]", options = {}) {
  if (!isBrowser() || !hasFinePointer() || prefersReducedMotion()) return () => {};
  // rate: how fast it follows, per second on the wall clock (about 90% of the way in 190ms).
  const { strength = 0.3, max = 12, innerFactor = 1.6, rate = 12 } = options;
  const items = [];

  for (const el of toElements(target)) {
    const inner = el.querySelector("[data-magnetic-inner]");
    const state = { x: 0, y: 0, tx: 0, ty: 0, raf: 0, last: 0 };

    const tick = (now) => {
      const dt = Math.min(0.1, Math.max(0, (now - (state.last || now)) / 1000)) || 1 / 60;
      state.last = now;
      const k = 1 - Math.exp(-rate * dt);
      state.x += (state.tx - state.x) * k;
      state.y += (state.ty - state.y) * k;
      const settled = Math.abs(state.tx - state.x) < 0.05 && Math.abs(state.ty - state.y) < 0.05;
      if (settled) { state.x = state.tx; state.y = state.ty; }
      el.style.transform = state.x || state.y ? `translate3d(${state.x.toFixed(2)}px, ${state.y.toFixed(2)}px, 0)` : "";
      if (inner) inner.style.transform = state.x || state.y ? `translate3d(${(state.x * (innerFactor - 1)).toFixed(2)}px, ${(state.y * (innerFactor - 1)).toFixed(2)}px, 0)` : "";
      state.raf = settled ? 0 : requestAnimationFrame(tick);
      if (settled) state.last = 0;
    };
    const kick = () => { if (!state.raf) state.raf = requestAnimationFrame(tick); };

    const move = (e) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      state.tx = Math.max(-max, Math.min(max, dx * strength));
      state.ty = Math.max(-max, Math.min(max, dy * strength));
      kick();
    };
    const leave = () => { state.tx = 0; state.ty = 0; kick(); };

    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    items.push({ el, inner, state, move, leave });
  }

  const off = () => {
    for (const { el, inner, state, move, leave } of items) {
      cancelAnimationFrame(state.raf);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      el.style.transform = "";
      if (inner) inner.style.transform = "";
    }
  };
  const unwatch = onReducedMotionChange((reduced) => { if (reduced) off(); });

  return reg.add(() => { unwatch(); off(); });
}

/** Stop every magnetic control on this page and reset them. */
export function cleanup() { reg.cleanupAll(); }

export default magnetic;
