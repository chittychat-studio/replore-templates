/*
  street.js: the motion. Runs only when motion is allowed (the head script adds .motion-ok).
  - Hero (anime.js 4.5.0 timeline): the stencil lines land, the painted truck rolls in from the left with its wheels
    turning, settles on its springs, the hatch swings up, and today's sticker is slapped on.
  - Signature, "the truck drives to the pitch" (anime.js): pick a day and the truck marker drives along the streets
    of the drawn map to that day's pitch, turning with the road. The first time the map comes into view it drives
    from the kitchen (Sunday) to today's pitch.
  - Steps reveal (engine reveal styles, Motion inView decides when); menu posters are pasted on as they arrive
    (Motion inView).
  - Scroll (Motion scroll, js/scroll-motion.js): the truck drives off to the right as the hero leaves; the map
    straightens on the wall as it comes up; each price sticker spins onto its poster; the bowl tips toward
    you; the step numbers climb past their photos; the booking card squares up; the footer tag slides in.
  Wall-clock timing throughout; reduced motion and file:// leave everything in place (site.js jumps the marker).
  Original work for Cardzo. MIT licence.
*/
import { animate, createTimeline, stagger } from "../engine/vendor/anime/anime.esm.min.js";
import { reveals, rise, linked } from "./scroll-motion.js";

const ok = document.documentElement.classList.contains("motion-ok");
reveals();

if (ok) {
  /* ---------- hero entrance ---------- */
  const svg = document.querySelector(".nr-truck__svg");
  if (svg) {
    const tl = createTimeline({ delay: 150 });
    tl.add(".nr-hero__title .nr-line", { opacity: [0, 1], y: ["0.25em", "0em"], duration: 260, delay: stagger(140), ease: "outQuad" }, 0)
      .add(svg, { x: ["-70%", "0%"], duration: 1150, ease: "outCubic" }, 120)
      .add(".nr-wheel", { rotate: [-540, 0], duration: 1150, ease: "outCubic" }, 120)
      .add(".nr-truck__body", { y: [0, 7, -2, 0], duration: 460, ease: "outQuad" }, 1180)
      .add(".nr-hatch", { scaleY: [-1, 1], duration: 300, ease: "outBack(1.4)" }, 1420)
      .add("[data-sticker]", { opacity: [0, 1], scale: [1.7, 1], rotate: [-28, -10], duration: 240, ease: "outQuad" }, 1760);
    // steam keeps rising (transform and opacity only), started once the hatch is up
    setTimeout(() => {
      document.querySelectorAll(".nr-steam path").forEach((p, i) => {
        animate(p, { y: [0, -26], opacity: [0, 0.9, 0], duration: 1800, delay: i * 520, loop: true, ease: "outSine" });
      });
    }, 1700);
  }

  /* ---------- the truck drives the map ---------- */
  const route = document.getElementById("nr-route");
  const marker = document.querySelector("[data-marker]");
  const rot = document.querySelector("[data-marker-rot]");
  const spots = (window.NR && window.NR.spots) || [];
  if (route && marker && spots.length) {
    const total = route.getTotalLength();
    // where each pitch sits along the route
    const at = spots.map((s) => {
      let best = 0, d = Infinity;
      for (let l = 0; l <= total; l += 2) {
        const p = route.getPointAtLength(l), dd = (p.x - s.x) ** 2 + (p.y - s.y) ** 2;
        if (dd < d) { d = dd; best = l; }
      }
      return best;
    });
    let pos = at[new Date().getDay()], driving = null;
    const put = (l) => {
      const L = ((l % total) + total) % total;
      const p = route.getPointAtLength(L), q = route.getPointAtLength(Math.min(total, L + 3));
      const a = Math.atan2(q.y - p.y, q.x - p.x) * 180 / Math.PI;
      marker.setAttribute("transform", `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`);
      rot.setAttribute("transform", `rotate(${a.toFixed(1)})`);
    };
    window.NR_DRIVE = (from, to) => {
      if (driving) driving.pause();
      let target = at[to];
      while (target < pos) target += total;     // always drive forward round the loop, like the real week
      const dist = target - pos;
      const state = { l: pos };
      driving = animate(state, {
        l: target, duration: Math.max(500, Math.min(2400, dist * 2.2)), ease: "inOutQuad",
        onUpdate: () => put(state.l),
        onComplete: () => { pos = target % total; driving = null; }
      });
    };
    // first view: from the kitchen (Sunday's spot) to today
    const map = document.querySelector("[data-map]");
    const today = new Date().getDay();
    if (map && "IntersectionObserver" in window && today !== 0) {
      pos = at[0]; put(pos);
      const io = new IntersectionObserver((es) => {
        if (es.some((e) => e.isIntersecting)) { io.disconnect(); window.NR_DRIVE(0, today); }
      }, { threshold: 0.45 });
      io.observe(map);
    } else put(pos);
  }
}

/* posters are pasted onto the wall as they reach the screen (Motion 14.6.0: UI motion) */
if (ok && window.Motion && window.Motion.inView) {
  const M = window.Motion;
  document.querySelectorAll(".nr-poster").forEach((p) => {
    if (p.getBoundingClientRect().top < innerHeight) return;   // already on screen: leave it
    p.style.opacity = "0";
    M.inView(p, () => {
      M.animate(p, { opacity: [0, 1], scale: [1.06, 1] }, { duration: 0.28, ease: [0.22, 1, 0.36, 1] });
    }, { amount: 0.25 });
  });
}

/* Scroll story: one scroll behaviour per section (Motion). Never on what anime.js (truck svg, wheels, hatch,
   marker), the poster paste-on or the step reveal move: the truck's figure, the map figure, the sticker, the
   number. Static CSS rotations are kept in the keyframes. */
const hero = document.querySelector(".nr-hero");
if (hero) linked(".nr-truck", { x: [0, 140] }, { target: hero, offset: ["center start", "end start"] });
rise(".nr-where .nr-kicker, .nr-where .nr-h2, .nr-head, .nr-bowl .nr-kicker, .nr-bowl .nr-h2, .nr-pull > .nr-wrap > .nr-kicker, .nr-pull .nr-h2, .nr-book .nr-kicker, .nr-book .nr-h2, .nr-terms", { y: 20 });
linked(".nr-map", { rotate: [-3, 0], y: [40, 0] }, { target: ".nr-where", offset: ["start end", "center center"] });
linked(".nr-price", { rotate: [-30, 12] }, { each: true, offset: ["start end", "center center"] });
linked(".nr-bowlart svg", { rotate: [-8, 3] }, { target: ".nr-bowl" });
linked(".nr-step__num", { y: [40, -12] }, { each: true });
linked(".nr-form", { rotate: [-4, -1], y: [40, 0] }, { target: ".nr-book", offset: ["start end", "center center"] });
linked(".nr-foot__tag", { x: [-90, 0], rotate: [-3, -3] }, { target: ".nr-foot", offset: ["start end", "end end"] });
