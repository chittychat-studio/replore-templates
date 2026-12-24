/*
  scroll-story.js: the scroll-driven motion on every Far Margins page (Motion inView + scroll, through
  js/scroll-motion.js). One purposeful behaviour per section, tied to what is in it:
    - home: the train ticket and the luggage tag drift off the map as the hero leaves; the postcard's
      postmark thumps down as the card reaches the middle; the trip tags swing on the string as it
      passes; each journal date slides in as its page reaches the middle; the packing slip slides down
      into its envelope; the tape presses onto the club card; the footer name rises into the kraft paper.
    - story: section rows and the day list rise once; the side photo and the pair of photos drift in their
      paper borders; the pull quote rises (the reading line is in story.js).
    - 404: the departures board rises and the ticket drifts off it.
  Section heads rise once. Never on an element anime.js, the engine reveal, a CSS transition or the
  postcard turn already moves: the link inside a trip tag swings, not the tag; the date, not the entry.
  CSS tilts are read and carried in the keyframes, since an inline transform replaces them.
  Reduced motion or no Motion: nothing here runs and every page shows its final state.
  Original work for Cardzo. MIT licence.
*/
import { rise, linked } from "./scroll-motion.js";

const $$ = (s) => [...document.querySelectorAll(s)];
const tiltOf = (el) => { const t = getComputedStyle(el).transform; if (!t || t === "none") return 0; const m = new DOMMatrix(t); return Math.atan2(m.b, m.a) * 180 / Math.PI; };
const mid = ["start end", "center center"];

function home() {
  const hero = document.querySelector(".fm-hero");
  if (hero) {
    const off = { target: hero, offset: ["start start", "end start"] };
    $$(".fm-collage .fm-ticket").forEach((el) => { const r = tiltOf(el); linked(el, { y: [0, -50], rotate: [r, r + 4] }, off); });
    $$(".fm-collage .fm-tag").forEach((el) => { const r = tiltOf(el); linked(el, { y: [0, 70], rotate: [r, r - 6] }, off); });
  }
  const card = document.querySelector("[data-postcard]");
  if (card) $$(".fm-postmark--card").forEach((el) => { const r = tiltOf(el); linked(el, { scale: [1.35, 1], rotate: [r - 12, r] }, { target: card, offset: mid }); });
  $$(".fm-ltag > a").forEach((el, i) => { el.style.transformOrigin = "50% 0"; linked(el, { rotate: i % 2 ? [-3, 2.5] : [3, -2.5] }, { target: ".fm-line" }); });
  $$(".fm-entry__date").forEach((el) => linked(el, { x: [-24, 0], opacity: [0.35, 1] }, { each: true, offset: mid }));
  $$(".fm-slip").forEach((el) => { const r = tiltOf(el); linked(el, { y: [-70, 0], rotate: [r - 2, r] }, { target: el.closest(".fm-envelope"), offset: mid }); });
  $$(".fm-tape--club").forEach((el) => { const r = tiltOf(el); linked(el, { scale: [1.35, 1], rotate: [r + 8, r], opacity: [0.3, 1] }, { target: ".fm-club__card", offset: mid }); });
}

function story() {
  rise(".fm-days__list, .fm-next", { children: true, y: 20, stagger: 0.05 });
  rise(".fm-pull, .fm-receipt", { y: 24 });
  linked(".fm-side-photo img", { y: [18, -18] }, { each: true });
  $$(".fm-pair img").forEach((el, i) => linked(el, { y: i ? [30, -30] : [-16, 16] }, { each: true }));
}

function lost() {
  rise(".fm-board", { y: 24 });
  const main = document.querySelector(".fm-lost");
  if (main) linked(".fm-lost .fm-ticket", { y: [0, -36] }, { target: main, offset: ["start start", "end start"] });
}

function footer() {
  linked(".fm-foot__name", { y: [60, 0] }, { target: ".fm-foot", offset: ["start end", "end end"] });
}

try {
  rise(".fm-sechead", { children: true, y: 20, stagger: 0.06 });
  home(); story(); lost(); footer();
} catch (err) { console.error(err); }
