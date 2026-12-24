/*
  enhance.js: motion and the beat previews, on top of a page that reads in full without them.
  An ES module, so it is skipped when the page is opened from disk; everything still shows.

  Motion budget:
    - signature, the shutter goes up (anime.js timeline): a steel roll-down shutter with "14.11" sprayed on it
      covers the hero, judders once and rolls up; the red drips run down under the title (SVG draw), the
      yellow sticker slaps onto the sleeve and the ghost tag fades in behind;
    - tour posters are pasted up as they reach the screen (Motion inView + animate): each one lands flat from a
      slight curl and settles at its own angle;
    - setlist, credits, video, merch and story rise in once (Motion inView + CSS transition);
    - the tape band scrolls slowly (CSS), hovers and presses are CSS;
    - scroll (Motion scroll, js/scroll-motion.js): the sleeve lifts off the wall as the hero leaves; the tape
      band slides across as it passes; section heads rise once; the "Pressed" sticker twists as the credits
      pass; the video screen grows to full size as it arrives; the poster wall drifts sideways like a wall
      you walk past; each merch drawing swings on its hanger; the spray quote sprays in from the left; the
      list form rises into the strip; the footer tag slides in. Tour page: dates rise in, sold-out stamps
      punch in, the title lifts away. 404: the ghost tag drifts down.
  One tool per job: anime.js for the hero sequence and drips, Motion for scroll arrivals.
  Beat previews: Web Audio makes a two-bar drum loop at each track's tempo; the row's bar fills as it plays.
  Transform and opacity only. Wall-clock timing. Reduced motion: no shutter, no travel, everything in place.
  Original work for Cardzo. MIT licence.
*/
import { createTimeline, svg } from "../engine/vendor/anime/anime.esm.min.js";
import { animate, inView } from "./motion.js";
import { rise, linked } from "./scroll-motion.js";

const root = document.documentElement;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

function shutterUp() {
  const shutter = document.querySelector("[data-shutter]");
  const drips = document.querySelector("[data-drips]");
  const sticker = document.querySelector("[data-sticker]");
  const ghost = document.querySelector("[data-ghost]");
  if (!shutter) { root.classList.add("motion-done"); return; }
  const paths = drips ? svg.createDrawable(drips.querySelectorAll("path")) : [];
  const tl = createTimeline({ defaults: { ease: "outCubic" }, onComplete: () => root.classList.add("motion-done") });
  tl.add(shutter, { translateY: [0, -14, 0], duration: 360, ease: "inOutQuad" }, 250)          // the judder as the lock lets go
    .add(shutter, { translateY: ["0%", "-104%"], duration: 900, ease: "inOutCubic" }, 650);   // and up it goes
  if (paths.length) {
    tl.set(paths, { draw: "0 0" }, 0);
    tl.add(paths[0], { draw: ["0 0", "0 1"], duration: 420, ease: "outQuad" }, 1350);
    tl.add(paths.slice(1), { draw: ["0 0", "0 1"], duration: 700, ease: "inQuad", delay: (_, i) => i * 70 }, 1650);
  }
  if (sticker) tl.add(sticker, { opacity: [0, 1], scale: [1.6, 1], rotate: [-10, 0], duration: 280, ease: "outBack(1.6)" }, 1500);
  if (ghost) tl.add(ghost, { opacity: [0, 0.16], duration: 600, ease: "linear" }, 1600);
}

function pasteUp() {
  const vh = innerHeight;
  document.querySelectorAll("[data-paste]").forEach((el, i) => {
    if (el.getBoundingClientRect().top < vh * 0.92) return;
    el.setAttribute("data-pin-state", "pending");
    inView(el, () => {
      el.removeAttribute("data-pin-state");
      animate(el, { opacity: [0, 1], scale: [1.08, 1], y: [-18, 0] }, { duration: 0.3, ease: [0.22, 1, 0.36, 1], delay: (i % 4) * 0.06 });
    }, { margin: "0px 0px -10% 0px" });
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

/* Beat previews ------------------------------------------------------------------------------ */
function beats() {
  const list = document.querySelector("[data-tracks]");
  if (!list || !(window.AudioContext || window.webkitAudioContext)) return;
  let ctx = null, current = null, stopTimer = null, nodes = [];
  const noiseBuf = () => {
    const b = ctx.createBuffer(1, ctx.sampleRate * 0.3, ctx.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return b;
  };
  let noise = null;
  const kick = (t) => {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.18);
    g.gain.setValueAtTime(0.9, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.32);
    o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + 0.34); nodes.push(o);
  };
  const hit = (t, freq, dur, vol, type) => {
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = noise; f.type = type; f.frequency.value = freq;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    s.connect(f).connect(g).connect(ctx.destination); s.start(t); s.stop(t + dur + 0.02); nodes.push(s);
  };
  const stop = () => {
    nodes.forEach((n) => { try { n.stop(); } catch (_) {} }); nodes = [];
    clearTimeout(stopTimer);
    if (current) {
      current.classList.remove("playing");
      const bar = current.querySelector(".bar"); bar.style.transition = "none"; bar.style.transform = "scaleX(0)";
      const btn = current.querySelector(".play"); btn.setAttribute("aria-label", btn.getAttribute("aria-label").replace("Stop the beat preview of", "Play a beat preview of"));
    }
    current = null;
  };
  list.addEventListener("click", (e) => {
    const btn = e.target.closest(".play");
    if (!btn) return;
    const li = btn.closest("li");
    if (current === li) { stop(); return; }
    stop();
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === "suspended") ctx.resume();
    noise = noise || noiseBuf();
    const bpm = +li.dataset.bpm || 90, step = 60 / bpm / 4, bars = 2, t0 = ctx.currentTime + 0.05;
    const half = bpm >= 120; // 140 bpm tracks are written in half time
    const seed = [...li.querySelector(".t").textContent].reduce((a, c) => a + c.charCodeAt(0), 0);
    for (let s = 0; s < 16 * bars; s++) {
      const t = t0 + s * step, k = s % 16;
      const kicks = half ? [0, 10, 11] : [0, 6, 8, 10];
      if (kicks.includes(k) || (k === 14 && seed % 3 === 0)) kick(t);
      if ((half && k === 8) || (!half && (k === 4 || k === 12))) hit(t, 1800, 0.18, 0.5, "bandpass");
      if (k % 2 === 0 || (half && seed % 2 && k % 4 === 3)) hit(t, 8000, 0.04, k % 4 === 0 ? 0.22 : 0.12, "highpass");
    }
    const len = 16 * bars * step;
    current = li; li.classList.add("playing");
    btn.setAttribute("aria-label", btn.getAttribute("aria-label").replace("Play a beat preview of", "Stop the beat preview of"));
    const bar = li.querySelector(".bar");
    bar.style.transition = "none"; bar.style.transform = "scaleX(0)";
    requestAnimationFrame(() => requestAnimationFrame(() => {
      bar.style.transition = reduced ? "none" : `transform ${len}s linear`;
      bar.style.transform = "scaleX(1)";
    }));
    stopTimer = setTimeout(stop, len * 1000 + 120);
  });
}

/* Scroll story (Motion): one scroll behaviour per section, never on an element anime.js, the paste-up
   or the pin arrivals already move (those use the translate property; these use transform on others). */
function scrollStory() {
  rise(".head", { children: true, y: 20, stagger: 0.07 });
  const hero = document.querySelector(".hero");
  if (hero) linked(".hero__art", { y: [0, -70] }, { target: hero, offset: ["start start", "end start"] });
  linked(".tape-band", { x: [60, -60] }, { target: "self" });
  linked(".sticker--flat", { rotate: [-10, 6] }, { each: true });
  linked("#video .wrap", { scale: [0.92, 1] }, { target: "#video", offset: ["start end", "center center"] });
  linked(".posters", { x: [40, -40] }, { target: "#tour" });
  linked(".item__art", { rotate: [-3, 3] }, { each: true });
  linked(".spray-quote", { x: [-48, 0], opacity: [0.3, 1] }, { each: true, offset: ["start end", "center center"] });
  linked(".list-strip__form", { y: [36, 0] }, { target: "#list", offset: ["start end", "center center"] });
  linked(".foot__tag", { x: [-80, 0] }, { target: ".foot", offset: ["start end", "end end"] });
  rise(".date", { y: 20 });
  linked(".date__gone", { scale: [1.35, 1], opacity: [0.35, 1] }, { each: true, offset: ["start end", "center center"] });
  const head = document.querySelector(".page-head");
  if (head) linked(".page-head h1", { y: [0, 40] }, { target: head, offset: ["start start", "end start"] });
  const lost = document.querySelector(".lost");
  if (lost) linked(".lost .ghost-tag", { y: [0, 80] }, { target: lost, offset: ["start start", "end start"] });
}

try { beats(); } catch (err) { console.error(err); }
try { scrollStory(); } catch (err) { console.error(err); }
if (!reduced) {
  try { shutterUp(); pasteUp(); pins(); } catch (err) {
    root.classList.add("motion-done");
    document.querySelectorAll("[data-pin-state]").forEach((el) => el.removeAttribute("data-pin-state"));
    console.error(err);
  }
} else {
  root.classList.add("motion-done");
}
