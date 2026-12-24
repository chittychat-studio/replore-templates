/*
  enhance.js: the motion, added on top of pages that read in full without it.
  An ES module, so browsers skip it when a page is opened from disk; everything still shows.

  Motion budget:
    - signature, the calibration lock (anime.js timeline, on load): the camera frame draws its corners, a lime scan
      line sweeps the picture, the target brackets fly in from wide and lock onto the gripper, the six joint
      readouts count up to their angles and the status flips from Calibrating to Locked; afterwards the readouts
      drift a few tenths of a degree and the pick counter ticks, on the wall clock, only while on screen;
    - What it sees (three.js, js/cloud.js): the point cloud with its sweeping scan line, lazy loaded;
    - one night (Motion): the bars rise from the floor of the chart in order when it comes into view;
    - install (Motion): the lime track runs from day 1 to day 9 and each day's pin lands as the line reaches it;
    - arrivals (engine reveal styles, Motion inView decides when): parts, steps, plans and questions fade in once.
    - scroll (Motion scroll, js/scroll-motion.js): the wrist camera lifts away as the hero leaves; the point
      cloud turns with the page as you pass the shelf; the cell photo rises against its parts list; the aisle
      photo drifts behind the night chart; the install track slides into place; the questions heading
      floats beside the list; the address card squares up; the footer word slides in. Spec sheet: the title
      lifts away. 404: the numerals sink in the monitor.
  One tool per job: anime.js for the load sequence, Motion for the chart, three.js for the 3D.
  Transform and opacity only (plus the SVG corner strokes). Reduced motion: the video waits, everything is shown
  in its final state, and the point cloud is a single still frame.
  Original work for Cardzo. MIT licence.
*/
import { createTimeline } from "../engine/vendor/anime/anime.esm.min.js";
import { animate, inView } from "./motion.js";
import { reveals, rise, linked, sceneProgress } from "./scroll-motion.js";

const root = document.documentElement;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const C = window.CORVID || { joints: [] };

function video() {
  const v = document.querySelector("[data-video]");
  if (!v || reduced) return;
  inView(v, () => { v.play().catch(() => {}); return () => v.pause(); }, { amount: 0.2 });
}

function calibrate() {
  const frame = [...document.querySelectorAll("[data-hud-frame] path")];
  const target = document.querySelector("[data-hud-target]");
  const scan = document.querySelector("[data-hud-scan]");
  const status = document.querySelector("[data-hud-status]");
  const joints = [...document.querySelectorAll("[data-joint]")];
  if (!target) { root.classList.add("motion-done"); return; }
  const vals = joints.map(() => ({ v: 0 }));
  const tl = createTimeline({ defaults: { ease: "outCubic" }, onComplete: () => { root.classList.add("motion-done"); if (status) status.textContent = "Locked"; idle(); } });
  frame.forEach((p, i) => tl.add(p, { strokeDashoffset: [80, 0], duration: 420 }, i * 80));
  if (scan) tl.add(scan, { y1: [0, 600], y2: [0, 600], opacity: [0, 0.9, 0], duration: 900, ease: "inOutSine" }, 260);
  tl.add(target, { opacity: [0, 1], scale: [1.55, 1], duration: 560, ease: "outBack(1.15)" }, 900);
  joints.forEach((el, i) => {
    const to = C.joints[i] || 0;
    tl.add(vals[i], { v: [0, to], duration: 900, ease: "outQuart", onUpdate: () => { el.textContent = vals[i].v.toFixed(1); } }, 700 + i * 60);
  });
  target.style.transformOrigin = "570px 180px";
  target.style.transformBox = "view-box";
}

function idle() {
  const joints = [...document.querySelectorAll("[data-joint]")];
  const picks = document.querySelector("[data-picks]");
  const mon = document.querySelector("[data-monitor]");
  if (!mon) return;
  let on = false, timer = 0, lastPick = performance.now(), n = parseInt(picks ? picks.textContent : "412", 10);
  const tick = () => {
    joints.forEach((el, i) => { const base = C.joints[i] || 0; el.textContent = (base + (Math.random() - 0.5) * 0.6).toFixed(1); });
    const now = performance.now();
    if (picks && now - lastPick > 6600) { lastPick = now; n = n >= 540 ? 412 : n + 1; picks.textContent = String(n).padStart(4, "0"); }
  };
  inView(mon, () => { on = true; timer = setInterval(tick, 1200); return () => { on = false; clearInterval(timer); }; });
}

function cloud() {
  const fig = document.querySelector("[data-cloud]");
  if (!fig) return;
  const status = document.querySelector("[data-cloud-status]");
  const buttons = [...document.querySelectorAll("[data-view]")];
  let handle = null, loading = false, last = 0.5;
  // the point cloud reads the same scroll progress as the page: it turns a little as the section passes
  sceneProgress((p) => { last = p; if (handle) handle.progress(p); }, fig, ["start end", "end start"]);
  const gl = (() => { try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { return false; } })();
  if (!gl) return;
  inView(fig, () => {
    if (handle || loading) return;
    loading = true;
    import("./cloud.js").then(({ mountCloud }) => {
      handle = mountCloud(fig, { reduced, onStatus: (s) => { if (status) status.textContent = s; } });
      if (!reduced) handle.progress(last);
    }).catch((e) => console.error(e));
  }, { margin: "300px 0px 300px 0px" });
  buttons.forEach((b) => b.addEventListener("click", () => {
    const v = b.dataset.view;
    if (v === "next") { if (handle) handle.next(); return; }
    buttons.forEach((x) => { if (x.dataset.view !== "next") x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
    if (handle) handle.view(v);
  }));
}

function chart() {
  const bars = [...document.querySelectorAll("[data-bar]")];
  const box = document.querySelector("[data-chart]");
  if (!box || !bars.length || reduced) return;
  bars.forEach((b) => { b.style.transform = "scaleY(0)"; });
  inView(box, () => {
    bars.forEach((b, i) => animate(b, { scaleY: [0, 1] }, { duration: 0.6, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }));
  }, { amount: 0.35 });
}

function track() {
  const fill = document.querySelector("[data-fill]");
  const pins = [...document.querySelectorAll("[data-pin]")].map((p) => p.parentElement);
  if (!fill || reduced) return;
  fill.style.transform = "scaleX(0)";
  pins.forEach((p) => { p.style.opacity = "0"; });
  inView(fill, () => {
    animate(fill, { scaleX: [0, 1] }, { duration: 1.6, ease: [0.65, 0, 0.35, 1] });
    pins.forEach((p, i) => animate(p, { opacity: [0, 1], scale: [0.4, 1] }, { duration: 0.3, delay: 0.15 + (parseFloat(p.style.left) / 80) * 1.45, ease: [0.22, 1, 0.36, 1] }));
  }, { amount: 0.6 });
}

/* Scroll story: one scroll behaviour per section (Motion). Never on what anime.js (the HUD), the chart and
   track (Motion) or the reveal move: the monitor box, the figure, the background, the track's box. */
function scrollStory() {
  const hero = document.querySelector(".hero");
  if (hero) linked(".hero__monitor", { y: [0, -60] }, { target: hero, offset: ["start start", "end start"] });
  rise(".sect-head, .sees__text, .visit__text > :not(.card), .fine", { y: 20 });
  linked(".cell__photo", { y: [50, -20] }, { target: ".cell__grid" });
  linked(".night__bg", { y: [-50, 50], scale: [1.18, 1.18] }, { target: ".night" });
  linked("[data-track]", { x: [70, 0] }, { target: ".install", offset: ["start end", "center center"] });
  linked(".faq__grid > div:first-child", { y: [0, 40] }, { target: ".faq" });
  linked(".visit .card", { rotate: [-2.5, 0], y: [30, 0] }, { target: ".visit", offset: ["start end", "center center"] });
  linked(".foot__word", { x: [-80, 0] }, { target: ".foot", offset: ["start end", "end end"] });
  const head = document.querySelector(".page-head");
  if (head) linked(".page-title", { y: [0, -50], opacity: [1, 0.3] }, { target: head, offset: ["start start", "end start"] });
  linked(".lost__code", { y: [-20, 30] }, { target: ".lost" });
}

try { reveals(".part, .step, .plan, .q, .opt, .sheet__group", { margin: "0px 0px -8% 0px" }); scrollStory(); } catch (e) { console.error(e); }
try { video(); cloud(); chart(); track(); } catch (e) { console.error(e); }
if (!reduced) {
  try { calibrate(); } catch (e) { root.classList.add("motion-done"); console.error(e); }
} else {
  root.classList.add("motion-done");
  const s = document.querySelector("[data-hud-status]"); if (s) s.textContent = "Locked";
}
