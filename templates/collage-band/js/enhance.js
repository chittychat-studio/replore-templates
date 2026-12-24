/*
  enhance.js: the motion, added on top of pages that read in full without it.
  An ES module, so browsers skip it when a page is opened from disk; everything still shows.

  Motion budget:
    - signature, the cut-up (anime.js timeline, on load): the four photo strips of the sleeve slide in from
      alternating sides and land out of register, SALTMARSH and RADIO are slapped down on their paper strips,
      the tape goes on, the ticket stub drops in and the pen arrow draws itself to the sleeve;
    - the re-cut (Motion animate): choosing a song slides the old strips out sideways and the song's own strips
      in from the other side, at new offsets; the lyric scrap lifts and settles;
    - arrivals (engine reveal styles, Motion inView decides when): tour strips, band photos and merch
      rise in once;
    - scroll (Motion inView + scroll, js/scroll-motion.js): section heads rise once; the radio scrap and
      the blue paper sink at different depths as the hero leaves; the mic photo drifts inside its torn
      edge; the record sleeve slides past the tracklist; the live clip settles from a close crop; band
      photos drift off their coloured backing papers; merch price tags swing as they pass; the stamp
      presses onto the envelope; the footer name strips slide in from both sides. Tour page: the title
      strip slides off as you read. 404: the torn 4, 0, 4 drift apart.
    - the live clip plays (muted) only while it is on screen, and never under reduced motion.
  One tool per job: anime.js for the load sequence and the line drawing, Motion for the re-cut and scroll.
  Transform and opacity only (plus the arrow's stroke). Wall-clock timing. Reduced motion: no travel,
  strips swap instantly, the clip waits for its button.
  Original work for Cardzo. MIT licence.
*/
import { createTimeline, createDrawable } from "../engine/vendor/anime/anime.esm.min.js";
import { animate, inView } from "./motion.js";
import { reveals, rise, linked } from "./scroll-motion.js";

const root = document.documentElement;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const rot = (el) => parseFloat(el.dataset.rot || "0");

function cutUp() {
  const sleeve = document.querySelector("[data-hero-sleeve]");
  if (!sleeve) { root.classList.add("motion-done"); return; }
  const strips = [...sleeve.querySelectorAll("[data-strip]")];
  const bit = (k) => [...document.querySelectorAll(`[data-hero-bit="${k}"]`)];
  const tl = createTimeline({ defaults: { ease: "outCubic" }, onComplete: () => root.classList.add("motion-done") });
  // 1. the strips slide in from alternating sides and stop a little out of line
  strips.forEach((el, i) => {
    const dx = parseFloat(getComputedStyle(el).getPropertyValue("--dx")) || 0;
    tl.add(el, { opacity: [0, 1], x: [i % 2 ? 260 : -260, dx], rotate: [i % 2 ? 4 : -4, 0], duration: 520, ease: "outQuart" }, i * 110);
  });
  // 2. the name strips are slapped down
  const t1 = 420;
  bit("name-a").forEach((el) => tl.add(el, { opacity: [0, 1], y: [-28, 0], rotate: [rot(el) - 5, rot(el)], scale: [1.08, 1], duration: 420, ease: "outBack(1.3)" }, t1));
  bit("name-b").forEach((el) => tl.add(el, { opacity: [0, 1], y: [28, 0], rotate: [rot(el) + 5, rot(el)], scale: [1.08, 1], duration: 420, ease: "outBack(1.3)" }, t1 + 200));
  // 3. tape, stub and note
  bit("tape").forEach((el, i) => tl.add(el, { opacity: [0, 1], scale: [1.4, 1], rotate: [rot(el), rot(el)], duration: 240 }, t1 + 520 + i * 90));
  bit("stub").forEach((el) => tl.add(el, { opacity: [0, 1], y: [60, 0], rotate: [rot(el) - 12, rot(el)], duration: 460, ease: "outBack(1.2)" }, t1 + 640));
  bit("note").forEach((el) => tl.add(el, { opacity: [0, 1], rotate: [rot(el), rot(el)], duration: 320 }, t1 + 820));
  // 4. the pen arrow draws itself toward the sleeve
  const arrow = document.querySelector("[data-hero-arrow]");
  if (arrow) {
    arrow.querySelectorAll("path").forEach((p, i) => {
      p.style.strokeDasharray = ""; p.style.strokeDashoffset = "";
      const [d] = createDrawable(p);
      tl.add(d, { draw: ["0 0", "0 1"], duration: i ? 220 : 520, ease: "inOutQuad" }, t1 + 900 + i * 520);
    });
  }
}

// The re-cut: render.js calls this when a song is chosen.
const offsets = (n) => [0, 1, 2, 3].map((k) => (((n * 7 + k * 13) % 31) - 15));
function preload(src) { return new Promise((res) => { const im = new Image(); im.onload = im.onerror = res; im.src = src; }); }
let busy = Promise.resolve();
function recut(fig, track, lyric) {
  const strips = [...fig.querySelectorAll("[data-strip]")];
  const srcs = track.strips.map((s) => `assets/img/strip-${s}.webp`);
  const dxs = offsets(parseInt(track.n, 10));
  if (reduced) { strips.forEach((img, i) => { img.src = srcs[i]; img.style.setProperty("--dx", dxs[i] + "px"); }); return; }
  busy = busy.then(async () => {
    await Promise.all(srcs.map(preload));
    const ease = [0.22, 1, 0.36, 1];
    await Promise.all(strips.map((img, i) => animate(img, { x: i % 2 ? 340 : -340, opacity: 0 }, { duration: 0.22, delay: i * 0.04, ease: [0.5, 0, 0.75, 0] })));
    strips.forEach((img, i) => { img.src = srcs[i]; img.style.setProperty("--dx", dxs[i] + "px"); });
    const words = lyric && lyric.querySelector("[data-lyric-words]");
    if (words) animate(words, { y: [10, 0], opacity: [0.3, 1] }, { duration: 0.28, ease });
    await Promise.all(strips.map((img, i) => animate(img, { x: [i % 2 ? -340 : 340, dxs[i]], opacity: [0, 1] }, { duration: 0.3, delay: i * 0.05, ease })));
  }).catch(() => {
    strips.forEach((img, i) => { img.src = srcs[i]; img.style.opacity = ""; });
  });
}
window.CutUp = { recut };

function film() {
  const v = document.querySelector("[data-film]");
  if (!v || reduced) return;
  inView(v, () => {
    if (!v.dataset.userPaused) v.play().catch(() => {});
    return () => v.pause();
  }, { amount: 0.35 });
}

/* Scroll story: one purposeful scroll behaviour per section (Motion). Never on an element anime.js, the
   re-cut, the reveal or a CSS hover already moves: the photo inside a frame, not the revealed frame. The
   element's own CSS tilt is read and carried in the keyframes, since an inline transform replaces it. */
const tiltOf = (el) => { const t = getComputedStyle(el).transform; if (!t || t === "none") return 0; const m = new DOMMatrix(t); return Math.atan2(m.b, m.a) * 180 / Math.PI; };
function scrollStory() {
  rise(".tour__intro > :not(.scrap), .record__text > .label, #record-title, .live__head, .band__head, .merch__head, .letters__text, .page-head, .past > .label, #past-title", { children: false, y: 20 });
  const hero = document.querySelector(".hero");
  if (hero) {
    const off = { target: hero, offset: ["start start", "end start"] };
    document.querySelectorAll(".hero__radio, .hero__paper").forEach((el, i) => {
      const r = tiltOf(el);
      linked(el, { y: [0, i ? 40 : 90], rotate: [r, r + (i ? -2 : 5)] }, off);
    });
  }
  linked(".scrap--mic > img", { scale: [1.12, 1.12], y: [-14, 14] }, { each: true });
  linked(".record__art", { y: [48, -48] }, { target: ".record" });
  linked(".film__video", { scale: [1.14, 1] }, { target: ".film", offset: ["start end", "center center"] });
  document.querySelectorAll(".member__photo img").forEach((el, i) => linked(el, { x: i % 2 ? [-8, 6] : [8, -6], y: [14, -14] }, { each: true }));
  document.querySelectorAll(".item .tag").forEach((el) => { const r = tiltOf(el); linked(el, { rotate: [r - 4, r + 4] }, { each: true }); });
  document.querySelectorAll(".envelope__stamp").forEach((el) => { const r = tiltOf(el); linked(el, { scale: [1.3, 1], rotate: [r - 12, r] }, { target: el.closest(".envelope"), offset: ["start end", "center center"] }); });
  document.querySelectorAll(".foot__name .namestrip").forEach((el, i) => { const r = tiltOf(el); linked(el, { x: [i ? 70 : -70, 0], rotate: [r, r] }, { target: ".foot", offset: ["start end", "end end"] }); });
  document.querySelectorAll(".namestrip--page").forEach((el) => { const r = tiltOf(el); linked(el, { x: [0, -48], rotate: [r, r - 2] }, { target: ".page-head", offset: ["start start", "end start"] }); });
  document.querySelectorAll(".lost__code span").forEach((el, i) => { const r = tiltOf(el); linked(el, { y: [0, [-30, 24, -12][i] || 0], rotate: [r, r + [-4, 5, -3][i]] }, { target: ".lost", offset: ["start start", "end start"] }); });
}

try { reveals(".date, .member, .item, .scrap, .setlist, .envelope, .pstub", { margin: "0px 0px -8% 0px" }); } catch (err) { console.error(err); }
try { scrollStory(); } catch (err) { console.error(err); }
try { film(); } catch (err) { console.error(err); }
if (!reduced) {
  try { cutUp(); } catch (err) { root.classList.add("motion-done"); console.error(err); }
} else {
  root.classList.add("motion-done");
}
