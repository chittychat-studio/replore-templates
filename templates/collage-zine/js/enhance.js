/*
  enhance.js: the motion and the spread viewer, added on top of pages that read in full without them.
  An ES module, so browsers skip it when a page is opened from disk; everything still shows.

  Motion budget:
    - signature, the cut-and-stamp masthead (anime.js timeline): on load the eight ransom letters of
      FOLDOVER drop onto the cover one at a time (after the crosswalk scrap and the bus ticket slide in), each landing with its own tilt; then the tape goes on
      and the pink "Issue 07" stamp thumps down, nudging the cover;
    - the spread viewer (Motion animate): Previous and Next turn to another spread: the old one slides
      off with a small page-turn tilt, the new one slides in; arrow keys and swipes work too;
    - arrivals (Motion inView + CSS transition): sheets, slips, covers and stockists rise in once;
    - hover and press states are CSS (covers straighten and lift, buttons press flat onto their shadow).
    - scroll (Motion inView + scroll, js/scroll-motion.js): section heads rise once; the cover sinks and
      the reading slip lifts as the hero leaves; the spread viewer rises past you; the contents rows
      print in one by one; the back issues bob at different depths along the shelf (and drift on
      the archive); the tape presses onto the rules sheet; each stockist's issue numbers slide
      in; the Best value stamp thumps down; the FOLDOVER masthead rises into the footer. 404: the loose page slips and tilts as you scroll.
    The tilts here are the CSS rotate property, so Motion's transform never replaces them. Never on an
    element anime.js, the viewer or a [data-pin] arrival already moves: a child or wrapper instead.
  One tool per job: anime.js for the masthead sequence, Motion for the viewer, arrivals and scroll.
  Transform and opacity only. Wall-clock timing. Reduced motion: no travel, the viewer swaps instantly.
  Original work for Cardzo. MIT licence.
*/
import { createTimeline } from "../engine/vendor/anime/anime.esm.min.js";
import { animate, inView } from "./motion.js";
import { rise, linked } from "./scroll-motion.js";

const root = document.documentElement;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

function masthead() {
  const cover = document.querySelector("[data-cover]");
  if (!cover) { root.classList.add("motion-done"); return; }
  const letters = [...cover.querySelectorAll("[data-letter]")];
  const [tape, stamp] = [...cover.querySelectorAll("[data-cover-bit]")];
  const tl = createTimeline({ defaults: { ease: "outBack(1.4)" }, onComplete: () => root.classList.add("motion-done") });
  // the loose scraps around the cover are laid down first: the yellow crosswalk print, then the ticket
  const loose = [...document.querySelectorAll(".hero__cover > [data-cover-bit]")];
  loose.forEach((el, i) => {
    tl.add(el, { opacity: [0, 1], translateX: [i ? 40 : -40, 0], translateY: [-20, 0], rotate: [i ? 12 : -10, 0], duration: 460, ease: "outCubic" }, i * 160);
  });
  letters.forEach((el, i) => {
    // the letter's resting tilt is the CSS rotate property (--r); the timeline only adds the extra spin
    tl.add(el, { opacity: [0, 1], translateY: [-70, 0], rotate: [i % 2 ? 24 : -24, 0], scale: [1.5, 1], duration: 420 }, 380 + i * 95);
  });
  const t = 380 + letters.length * 95 + 200;
  if (tape) tl.add(tape, { opacity: [0, 1], scaleX: [0.3, 1], duration: 260, ease: "outCubic" }, t);
  if (stamp) {
    tl.add(stamp, { opacity: [0, 1], scale: [1.8, 1], duration: 300, ease: "outQuad" }, t + 260);
    tl.add(cover, { translateY: [0, 6, 0], duration: 320, ease: "outQuad" }, t + 500);
  }
}

function viewer() {
  const box = document.querySelector("[data-viewer]");
  if (!box) return;
  const spreads = [...box.querySelectorAll("[data-spread]")];
  const bar = box.querySelector("[data-viewer-bar]");
  const count = box.querySelector("[data-count]");
  if (spreads.length < 2 || !bar) return;
  box.classList.add("js-viewer");
  bar.hidden = false;
  let i = 0, busy = false;
  spreads.forEach((s, k) => { if (k) { s.setAttribute("data-off", ""); s.setAttribute("aria-hidden", "true"); } });
  const label = () => { count.textContent = `Spread ${i + 1} of ${spreads.length}`; };
  label();

  async function go(dir) {
    if (busy) return;
    const from = spreads[i];
    i = (i + dir + spreads.length) % spreads.length;
    const to = spreads[i];
    to.removeAttribute("data-off"); to.removeAttribute("aria-hidden");
    from.setAttribute("aria-hidden", "true");
    label();
    if (reduced) { from.setAttribute("data-off", ""); return; }
    busy = true;
    try {
      await Promise.all([
        animate(from, { opacity: [1, 0], x: [0, -60 * dir], rotateY: [0, -10 * dir] }, { duration: 0.26, ease: [0.22, 1, 0.36, 1] }),
        animate(to, { opacity: [0, 1], x: [60 * dir, 0], rotateY: [10 * dir, 0] }, { duration: 0.3, ease: [0.22, 1, 0.36, 1], delay: 0.05 }),
      ]);
    } finally {
      from.setAttribute("data-off", "");
      from.style.opacity = ""; from.style.transform = "";
      busy = false;
    }
  }
  box.querySelector("[data-prev]").addEventListener("click", () => go(-1));
  box.querySelector("[data-next]").addEventListener("click", () => go(1));
  box.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
  });
  // swipe on touch screens
  let x0 = null;
  const stage = box.querySelector("[data-stage]");
  stage.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") x0 = e.clientX; });
  stage.addEventListener("pointerup", (e) => {
    if (x0 === null) return;
    const dx = e.clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
  });
}

function pins() {
  const vh = innerHeight;
  document.querySelectorAll("[data-pin]").forEach((el) => {
    if (el.getBoundingClientRect().top < vh * 0.9) return;
    el.setAttribute("data-pin-state", "pending");
    inView(el, () => { el.setAttribute("data-pin-state", "in"); }, { margin: "0px 0px -8% 0px" });
  });
}

/* Scroll story: one purposeful scroll behaviour per section (Motion). */
function scrollStory() {
  const mid = ["start end", "center center"];
  rise(".block__head", { children: true, y: 20, stagger: 0.06 });
  rise(".toc tbody", { children: true, y: 16, stagger: 0.05 });
  const hero = document.querySelector(".hero");
  if (hero) {
    const off = { target: hero, offset: ["start start", "end start"] };
    linked(".hero__cover", { y: [0, 70] }, off);
    linked(".hero__slip", { y: [0, -36] }, off);
  }
  linked(".viewer__stage", { y: [48, -24] }, { target: "#inside" });
  document.querySelectorAll(".shelf .mini > a").forEach((el, i) => linked(el, { y: i % 2 ? [-14, 14] : [22, -22] }, { target: ".shelf" }));
  linked(".issue > .mini__cover", { y: [18, -18] }, { each: true });
  linked(".sheet--rules .tape", { scaleX: [0.35, 1], opacity: [0.3, 1] }, { target: ".sheet--rules", offset: mid });
  linked(".stock__has", { x: [24, 0], opacity: [0.35, 1] }, { each: true, offset: mid });
  linked(".stamp--small", { scale: [1.7, 1] }, { target: ".slip--year", offset: mid });
  linked(".foot__mast", { y: [60, 0] }, { target: ".foot", offset: ["start end", "end end"] });
  const lost = document.querySelector(".lost");
  if (lost) linked(".lost__page", { y: [0, 44], rotate: [0, -4] }, { target: lost, offset: ["start start", "end start"] });
}

try { viewer(); } catch (err) { console.error(err); }
if (!reduced) {
  try { masthead(); pins(); scrollStory(); } catch (err) {
    root.classList.add("motion-done");
    document.querySelectorAll("[data-pin]").forEach((el) => el.removeAttribute("data-pin-state"));
    console.error(err);
  }
} else {
  root.classList.add("motion-done");
}
