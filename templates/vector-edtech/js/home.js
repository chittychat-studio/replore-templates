/*
  home.js: the signature moment and the home page motion.
  - Hero: the classroom drawing assembles piece by piece (anime.js timeline), then the floating
    shapes drift on a slow loop. Paused when the hero leaves the screen.
  - Tracks: the algebra balance settles level, the ramp cart rolls into place (anime.js, once in view).
  - Parent report: the meters fill from the left (Motion, once in view).
  - Fraction lesson preview: js/fractions.js.
  Reduced motion: everything is drawn in its final state; nothing moves.
  Original work for the Cardzo template gallery. MIT licence.
*/
import { animate, createTimeline, stagger } from "../vendor/anime/anime.esm.min.js";
import { mountLesson } from "./fractions.js";

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

document.querySelectorAll("[data-lesson]").forEach(mountLesson);

const hero = $(".hero-svg");
if (hero && !reduce) {
  const pieces = (n) => $$(".hs-" + n, hero);
  const tl = createTimeline({ defaults: { ease: "out(4)" } });
  tl.add(pieces("desk"), { opacity: [0, 1], translateY: [40, 0], duration: 520 }, 0)
    .add(pieces("kid"), { opacity: [0, 1], translateY: [60, 0], duration: 620, ease: "outBack(1.3)" }, 160)
    .add(pieces("plant"), { opacity: [0, 1], scale: [0.4, 1], duration: 480, ease: "outBack(1.6)" }, 420)
    .add([...pieces("sun"), ...pieces("tri"), ...pieces("planet"), ...pieces("orb"), ...pieces("ruler")], {
      opacity: [0, 1], scale: [0.2, 1], rotate: [-25, 0], duration: 640, ease: "outBack(1.7)", delay: stagger(90)
    }, 520)
    .add([...pieces("card1"), ...pieces("card2"), ...pieces("dots")], { opacity: [0, 1], translateY: [24, 0], duration: 460, delay: stagger(110) }, 980);

  // after the build, the loose shapes drift; each on its own period so the loop never syncs up
  const drifters = [
    [".hs-orb", { translateY: [-6, 8], rotate: [-4, 4] }, 3400],
    [".hs-tri", { translateY: [6, -8], rotate: [3, -3] }, 4100],
    [".hs-sun", { scale: [1, 1.05] }, 3800],
    [".hs-card1", { translateY: [-5, 5] }, 3000],
    [".hs-card2", { translateY: [5, -6] }, 3600],
    [".hs-ruler", { rotate: [-3, 3] }, 4600]
  ];
  let loops = [];
  const startDrift = () => {
    loops = drifters.map(([sel, props, d]) => animate($(sel, hero), { ...props, duration: d, ease: "inOutSine", loop: true, alternate: true }));
  };
  setTimeout(startDrift, 1700);
  new IntersectionObserver(([e]) => loops.forEach((l) => (e.isIntersecting ? l.play() : l.pause()))).observe(hero);
}

// tracks: settle the balance and roll the cart, once each
const once = (el, fn) => {
  if (!el) return;
  if (reduce) return;
  fn(true);
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); fn(false); } }, { rootMargin: "0px 0px -15% 0px" });
  io.observe(el);
};
once($(".balance__beam"), (prep) => {
  const beam = $(".balance__beam");
  if (prep) { beam.style.transform = "rotate(-9deg)"; return; }
  animate(beam, { rotate: [-9, 0], duration: 1400, ease: "outElastic(1, .45)" });
});
once($(".ramp__cart"), (prep) => {
  const cart = $(".ramp__cart");
  if (prep) { cart.style.transform = "translate(-110px, 36px)"; cart.style.opacity = "0"; return; }
  animate(cart, { translateX: [-110, 0], translateY: [36, 0], opacity: [0, 1], duration: 1100, ease: "out(3)" });
});

// parent report meters (Motion: UI motion)
const M = window.Motion;
const meters = $$("[data-report] .meter span");
if (M && !reduce && meters.length) {
  meters.forEach((m) => { m.style.transform = "scaleX(0)"; });
  M.inView("[data-report]", () => {
    meters.forEach((m, i) => M.animate(m, { transform: "scaleX(1)" }, { duration: 0.7, delay: 0.1 + i * 0.08, ease: [0.16, 1, 0.3, 1] }));
  });
}
