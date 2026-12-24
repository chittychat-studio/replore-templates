/*
  site.js: behaviour and motion for Loudmouth (served pages only; every page shows its art and copy
  without it, because the drawings are written into the HTML by scripts/render-art.mjs).

  Motion budget
    - Signature (anime.js timeline): the colourway flip. Pick a swatch and the hero repaints: a new ground
      wipes up from the floor, the hoodie flips edge-on and comes back in the new colourway, the blob
      squashes, the two words swap colours with a jolt and the price tag stamps back on. About 0.9 s.
    - Load (anime.js, once): the two words drop in at their tilts, the blob and hoodie pop, the
      countdown tiles land one by one.
    - Add to bag (Motion): the bag pill punches, a sticker toast slides in.
    - The spinning ring badge (CSS) and the lookbook strip (native scroll with drag on a mouse).
    - Scroll (Motion inView and scroll, js/scroll-motion.js): section heads and product details rise once;
      as the hero leaves the hoodie stage lifts off; price tags stamp straight as each piece passes; the
      manifesto lights up word by word; the lookbook rail slides sideways; the drop calendar deals in; the
      dibs sticker tilts on; the footer word rises. Product: the hoodie tile lifts away and the stockist
      photo opens to size. 404: the big number lifts away.
  Transform and opacity only. Reduced motion: colourway changes at once, no spin, no travel.
  Original work for Cardzo. MIT licence.
*/
import { initThemeToggle } from "../engine/motion/view-transitions.js";
import { createTimeline, stagger } from "../engine/vendor/anime/anime.esm.min.js";
import { COLOURWAYS, hoodie } from "./art.js";
import { rise, linked } from "./scroll-motion.js";

const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const M = window.Motion;
const EASE = [0.22, 1, 0.36, 1];

/* Signature: the colourway flip ------------------------------------------------------------------- */
function colourways() {
  const hero = document.querySelector("[data-hero]");
  if (!hero) return;
  const holder = hero.querySelector("[data-hoodie]");
  const wipe = hero.querySelector("[data-wipe]");
  const blobPath = hero.querySelector("[data-blob-path]");
  const blob = hero.querySelector("[data-blob]");
  const words = hero.querySelectorAll(".w");
  const tag = hero.querySelector(".hero__stage .tag");
  const nameEl = hero.querySelector("[data-cw-name]");
  const btns = hero.querySelectorAll("[data-cw]");
  let busy = false;

  const paint = (key) => {
    const cw = COLOURWAYS[key];
    document.documentElement.style.setProperty("--hero-ground", cw.ground);
    hero.style.setProperty("--w1", cw.words[0]);
    hero.style.setProperty("--w2", cw.words[1]);
    blobPath.setAttribute("fill", cw.blob);
    holder.innerHTML = hoodie(cw, { label: `Static Bloom hoodie in ${cw.name}` });
    nameEl.textContent = cw.name;
    btns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.cw === key)));
  };

  btns.forEach((b) => b.addEventListener("click", () => {
    const key = b.dataset.cw;
    if (busy || b.getAttribute("aria-pressed") === "true") return;
    if (reduced) { paint(key); return; }
    busy = true;
    const cw = COLOURWAYS[key];
    wipe.style.setProperty("--wipe", cw.ground);
    createTimeline({ defaults: { ease: "outExpo" } })
      .add(wipe, { scaleY: [0, 1], duration: 420 }, 0)
      .add(holder, { scaleX: [1, 0.04], rotate: [0, -6], duration: 180, ease: "inQuad" }, 0)
      .add(blob, { scaleX: [1, 1.12], scaleY: [1, 0.88], duration: 180, ease: "inQuad" }, 0)
      .call(() => paint(key), 190)
      .add(holder, { scaleX: [0.04, 1], rotate: [-6, 0], duration: 520, ease: "outElastic(1, .6)" }, 200)
      .add(blob, { scaleX: [1.12, 1], scaleY: [0.88, 1], duration: 520, ease: "outElastic(1, .5)" }, 200)
      .add(words, { scale: [0.94, 1], duration: 380, delay: stagger(60) }, 220)
      .add(tag, { scale: [1.5, 1], opacity: [0, 1], duration: 300, ease: "outBack" }, 420)
      .call(() => { wipe.style.transform = "scaleY(0)"; busy = false; }, 760);
  }));
}

/* Load sequence -------------------------------------------------------------------------------- */
function intro() {
  const hero = document.querySelector("[data-hero]");
  if (!hero || reduced) return;
  const words = hero.querySelectorAll(".w");
  const tiles = hero.querySelectorAll(".count__t");
  const tl = createTimeline({ defaults: { ease: "outExpo" } });
  tl.set(words, { opacity: 0, translateY: -80 }, 0)
    .set([hero.querySelector("[data-blob]"), hero.querySelector("[data-hoodie]")], { scale: 0.6, opacity: 0 }, 0)
    .set(tiles, { opacity: 0, translateY: 30 }, 0)
    .add(words, { opacity: 1, translateY: 0, duration: 700, delay: stagger(140), ease: "outBounce" }, 80)
    .add(hero.querySelector("[data-blob]"), { scale: 1, opacity: 1, duration: 600, ease: "outElastic(1, .6)" }, 300)
    .add(hero.querySelector("[data-hoodie]"), { scale: 1, opacity: 1, duration: 600, ease: "outElastic(1, .6)" }, 420)
    .add(tiles, { opacity: 1, translateY: 0, duration: 400, delay: stagger(70), ease: "outBack" }, 620);
}

/* Countdown to the next Friday 18:00, London time ---------------------------------------------- */
function countdown() {
  const el = document.querySelector("[data-count]");
  if (!el) return;
  const target = () => {
    const now = new Date();
    const t = new Date(now);
    t.setUTCHours(17, 0, 0, 0); // 18:00 in London during winter time; close enough for a sample drop
    const add = (5 - t.getUTCDay() + 7) % 7;
    t.setUTCDate(t.getUTCDate() + add);
    if (t <= now) t.setUTCDate(t.getUTCDate() + 7);
    return t;
  };
  const end = target();
  const pad = (n) => String(n).padStart(2, "0");
  const tick = () => {
    let s = Math.max(0, Math.floor((end - Date.now()) / 1000));
    const d = Math.floor(s / 86400); s -= d * 86400;
    const h = Math.floor(s / 3600); s -= h * 3600;
    const m = Math.floor(s / 60); s -= m * 60;
    el.querySelector("[data-d]").textContent = pad(d);
    el.querySelector("[data-h]").textContent = pad(h);
    el.querySelector("[data-m]").textContent = pad(m);
    el.querySelector("[data-s]").textContent = pad(s);
    el.setAttribute("aria-label", `Drop lands in ${d} days, ${h} hours and ${m} minutes`);
  };
  tick();
  setInterval(tick, 1000);
}

/* Bag: count, punch, toast ------------------------------------------------------------------------ */
let bagN = 0;
try { bagN = parseInt(localStorage.getItem("mudlark-bag") || "0", 10) || 0; } catch { /* storage blocked */ }
function setBag(n) {
  bagN = n;
  document.querySelectorAll("[data-bag-n]").forEach((e) => { e.textContent = n; });
  try { localStorage.setItem("mudlark-bag", String(n)); } catch { /* storage blocked */ }
}
export function addToBag(name) {
  setBag(bagN + 1);
  const pill = document.querySelector("[data-bag-btn]");
  const toast = document.querySelector("[data-toast]");
  toast.textContent = `In the bag: ${name}. Sample shop, nothing is charged.`;
  toast.hidden = false;
  if (M && !reduced) {
    M.animate(pill, { scale: [1, 1.18, 1], rotate: [0, -6, 0] }, { duration: 0.4, ease: EASE });
    M.animate(toast, { opacity: [0, 1], y: [24, 0], rotate: [4, -2] }, { duration: 0.3, ease: EASE });
  }
  clearTimeout(addToBag.t);
  addToBag.t = setTimeout(() => {
    if (M && !reduced) M.animate(toast, { opacity: 0, y: 16 }, { duration: 0.2 }).finished.then(() => { toast.hidden = true; });
    else toast.hidden = true;
  }, 2600);
}
function bag() {
  setBag(bagN);
  document.querySelectorAll("[data-add]").forEach((b) => b.addEventListener("click", () => addToBag(b.dataset.add)));
  document.querySelector("[data-bag-btn]")?.addEventListener("click", (e) => {
    e.preventDefault();
    const toast = document.querySelector("[data-toast]");
    toast.textContent = bagN ? `${bagN} in the bag. Checkout connects to your shop platform (sample).` : "Your bag is empty. Pick something loud.";
    toast.hidden = false;
    clearTimeout(addToBag.t);
    addToBag.t = setTimeout(() => { toast.hidden = true; }, 2600);
  });
}

/* First dibs form ---------------------------------------------------------------------------- */
function dibs() {
  const f = document.querySelector("[data-dibs]");
  if (!f) return;
  const input = f.querySelector("input"), msg = f.querySelector("[data-dibs-msg]");
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    const v = input.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { msg.textContent = v ? "That address is missing something. Check it?" : "Pop your email in first."; input.focus(); return; }
    msg.textContent = "Done. You will hear from us ten minutes before Drop 04. (Sample form, nothing sent.)";
    input.value = "";
    if (M && !reduced) M.animate(msg, { opacity: [0, 1], x: [-10, 0] }, { duration: 0.24, ease: EASE });
  });
}

/* Lookbook: drag to scroll with a mouse; the scallop clip path ------------------------------------- */
function strip() {
  const p = document.querySelector("[data-scallop]");
  if (p) {
    const n = 14, r = 0.5, bump = 0.045;
    let d = "";
    for (let i = 0; i <= n * 8; i++) {
      const a = (i / (n * 8)) * Math.PI * 2;
      const rr = r - bump + bump * Math.abs(Math.cos((a * n) / 2));
      d += (i ? "L" : "M") + (0.5 + rr * Math.cos(a)).toFixed(4) + " " + (0.5 + rr * Math.sin(a)).toFixed(4);
    }
    p.setAttribute("d", d + "Z");
  }
  const s = document.querySelector("[data-strip]");
  if (!s || !matchMedia("(pointer: fine)").matches) return;
  let down = false, x0 = 0, l0 = 0;
  s.addEventListener("pointerdown", (e) => { down = true; x0 = e.clientX; l0 = s.scrollLeft; s.setPointerCapture(e.pointerId); });
  s.addEventListener("pointermove", (e) => { if (down) s.scrollLeft = l0 - (e.clientX - x0); });
  s.addEventListener("pointerup", () => { down = false; });
  s.addEventListener("pointercancel", () => { down = false; });
}

/* Product page: size picker ---------------------------------------------------------------------- */
function sizes() {
  const pick = document.querySelector("[data-sizes]");
  if (!pick) return;
  const add = document.querySelector("[data-pdp-add]");
  const msg = document.querySelector("[data-pdp-msg]");
  let size = null;
  pick.addEventListener("click", (e) => {
    const b = e.target.closest(".sz");
    if (!b || b.disabled) return;
    size = b.textContent.trim();
    pick.querySelectorAll(".sz").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    msg.textContent = `Size ${size} picked.`;
  });
  add.addEventListener("click", () => {
    if (!size) {
      msg.textContent = "Pick a size first.";
      if (M && !reduced) M.animate(pick, { x: [0, -8, 8, -5, 5, 0] }, { duration: 0.35 });
      return;
    }
    addToBag(`Static Bloom hoodie, size ${size}`);
    msg.textContent = `Added, size ${size}.`;
  });
}

/* Scroll story (Motion): one behaviour per section, never on an element anime.js (words, blob, hoodie,
   tiles, hero tag), the bag punch, the ring spin or a hover/press transition moves. Static CSS rotations
   are kept in the keyframes. */
function scrollStory() {
  rise(".sec-head", { children: true, y: 22, stagger: 0.07 });
  rise(".good__info, .sizetable", { y: 18 });
  const hero = document.querySelector("[data-hero]");
  if (hero) linked(".hero__stage", { y: [0, -70] }, { target: hero, offset: ["start start", "end start"] });
  linked(".good > .tag--price", { rotate: [-18, -6], scale: [1.25, 1] }, { each: true, offset: ["start end", "center 60%"] });
  linked(".mw", { opacity: [0.25, 1] }, { each: true, offset: ["start 90%", "start 55%"] });
  linked(".strip", { x: [60, -30] }, { target: ".look" });
  linked(".tickets", { x: [-50, 0] }, { target: ".tickets", offset: ["start end", "center center"] });
  linked(".dibs__t .serif", { rotate: [-14, -5] }, { target: ".dibs", offset: ["start end", "center center"] });
  linked(".foot__word", { y: [40, 0] }, { target: ".foot", offset: ["start end", "end end"] });
  linked(".pdp__art", { y: [0, 50] }, { target: ".pdp", offset: ["start start", "end start"] });
  linked(".pdp__shot", { scale: [0.93, 1] }, { target: ".pdp__shot", offset: ["start end", "center center"] });
  linked(".lost__n", { y: [0, -50] }, { target: ".lost", offset: ["start start", "end start"] });
}

initThemeToggle(document.querySelector("[data-theme-toggle]"));
intro();
scrollStory();
colourways();
countdown();
bag();
dibs();
strip();
sizes();
