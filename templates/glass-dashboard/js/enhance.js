/*
  enhance.js: the motion, added on top of a dashboard that reads in full without it.
  An ES module, so browsers skip it when a page is opened from disk; everything still shows.

  Motion budget (one job per tool, never two tools on one element):
    - signature, the energy flow map: small dots travel along each live line of the flow map, as many and as fast as
      the megawatts on that line. Scrub the day on the chart and the flows re-route: at 13:00 the arrays feed homes,
      battery and grid; at 21:00 the battery feeds the homes; at 03:00 the grid does. Own loop on the wall clock
      (getPointAtLength, transform only), paused off screen;
    - scroll (Motion `scroll`): the field photo behind the glass drifts slower than the page (parallax) and a thin
      progress line runs along the top bar; per panel: the greeting lifts away as the first row leaves, the chart
      key and the flow readout slide in, the battery figure settles, the array cards, the queue and the members
      table rise into place; arrays page: the title lifts away and the array photo drifts in its strip; 404: the
      big number sinks;
    - sections (Motion `inView`): each glass panel rises 20 px and fades in once (400 ms), its rows and cards
      stagger 50 ms; array output bars and members' share bars grow from zero as they arrive;
    - load (anime.js timeline): the made line draws across the chart, the area fades up, the battery ring fills and
      the four totals count up.
  Reduced motion: final states, no dots travelling (the line weights still show the flows), no parallax.
  Original work for Cardzo. MIT licence.
*/
import { createTimeline, svg as asvg } from "../engine/vendor/anime/anime.esm.min.js";
import { animate, inView, scroll } from "./motion.js";

const root = document.documentElement;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const done = () => root.classList.add("motion-done");
const EASE = [0.22, 1, 0.36, 1];

// ---------- scroll: parallax backdrop and the top progress line ----------
function scrolling() {
  const photo = document.querySelector(".backdrop__photo");
  const bar = document.querySelector("[data-progress]");
  if (bar) scroll(animate(bar, { scaleX: [0, 1] }, { ease: "linear" }));
  if (photo && !reduced) scroll(animate(photo, { transform: ["translateY(0%)", "translateY(-10%)"] }, { ease: "linear" }));
}

// ---------- scroll: one linked behaviour per panel (never the panel, its staggered rows or anime.js targets) ----------
function panelScroll() {
  if (reduced) return;
  const link = (el, transform, target, offset = ["start end", "start 70%"]) => {
    if (el) scroll(animate(el, { transform }, { ease: "linear" }), { target: target || el, offset });
  };
  const now = document.querySelector(".now");
  link(document.querySelector(".now__head"), ["translateY(0px)", "translateY(-36px)"], now, ["start start", "end start"]);
  link(document.querySelector(".curve .legend"), ["translateX(32px)", "translateX(0px)"]);
  link(document.querySelector(".flow__read"), ["translateY(28px)", "translateY(0px)"]);
  link(document.querySelector(".ring__v"), ["scale(0.82)", "scale(1)"], document.querySelector(".ring"));
  link(document.querySelector(".arr-grid"), ["translateY(36px)", "translateY(0px)"]);
  link(document.querySelector(".qlist"), ["translateY(36px)", "translateY(0px)"]);
  link(document.querySelector(".mtable"), ["translateY(28px)", "translateY(0px)"]);
  const head = document.querySelector(".page-head > div");
  link(head, ["translateY(0px)", "translateY(-32px)"], head, ["start start", "end start"]);
  link(document.querySelector(".lost__code"), ["translateY(0px)", "translateY(40px)"], document.querySelector(".lost"), ["start start", "end start"]);
  // arrays page: the detail is redrawn for each array, so its photo is linked again each time
  const det = document.querySelector("[data-adetail]");
  if (det) {
    let last = null;
    const photo = () => {
      const img = det.querySelector(".adet__photo img");
      if (!img || img === last) return;
      last = img;
      scroll(animate(img, { transform: ["translateY(-16px) scale(1.18)", "translateY(16px) scale(1.18)"] }, { ease: "linear" }), { target: img.parentElement, offset: ["start end", "end start"] });
    };
    photo();
    new MutationObserver(photo).observe(det, { childList: true });
  }
}

// ---------- sections: rise and fade once, children staggered ----------
function sections() {
  const vh = innerHeight;
  document.querySelectorAll(".panel, .alist, .adetail").forEach((panel) => {
    if (reduced || panel.getBoundingClientRect().top < vh * 0.92) return;   // already on screen: leave it
    const kids = [...panel.querySelectorAll(":scope > .panel__head, .arr, .q, .mtable tbody tr, .tile, .alist li, .mini > div")];
    panel.style.opacity = "0"; panel.style.transform = "translateY(20px)";
    kids.forEach((k) => { k.style.opacity = "0"; });
    inView(panel, () => {
      animate(panel, { opacity: [0, 1], transform: ["translateY(20px)", "translateY(0px)"] }, { duration: 0.4, ease: EASE });
      kids.forEach((k, i) => animate(k, { opacity: [0, 1], transform: ["translateY(12px)", "translateY(0px)"] }, { duration: 0.36, delay: 0.08 + i * 0.05, ease: EASE }));
    }, { amount: 0.15 });
  });
  // bars grow from zero as their panel arrives (the bar spans, not the panel)
  [".arr__bar span", ".share__bar span"].forEach((sel) => {
    const bars = [...document.querySelectorAll(sel)];
    if (!bars.length || reduced) return;
    bars.forEach((b) => { b.style.transform = "scaleX(0)"; });
    inView(bars[0].closest(".panel"), () => {
      bars.forEach((b, i) => animate(b, { transform: ["scaleX(0)", "scaleX(1)"] }, { duration: 0.6, delay: 0.2 + i * 0.06, ease: EASE }));
    }, { amount: 0.3 });
  });
}

// ---------- load: chart line, ring and totals ----------
function intro() {
  const line = document.querySelector("[data-gen]");
  const area = document.querySelector("[data-area]");
  const ring = document.querySelector("[data-ring-fg]");
  const tiles = [...document.querySelectorAll("[data-tile-v]")];
  if (!line) { done(); return; }
  const tl = createTimeline({ defaults: { ease: "outCubic" }, onComplete: done });
  const [d] = asvg.createDrawable(line);
  tl.add(d, { draw: ["0 0", "0 1"], duration: 1100, ease: "inOutSine" }, 150);
  if (area) tl.add(area, { opacity: [0, 1], duration: 600 }, 700);
  if (ring) {
    const to = parseFloat(ring.style.strokeDasharray) || 0, o = { v: 0 };
    tl.add(o, { v: [0, to], duration: 900, onUpdate: () => { ring.style.strokeDasharray = o.v.toFixed(1) + " 100"; } }, 300);
  }
  tiles.forEach((el, i) => {
    const to = parseFloat(el.textContent) || 0, dec = (el.textContent.split(".")[1] || "").length, o = { v: 0 };
    tl.add(o, { v: [0, to], duration: 800, ease: "outQuart", onUpdate: () => { el.textContent = o.v.toFixed(dec); } }, 250 + i * 70);
  });
}

// ---------- signature: the flow dots ----------
function flowDots() {
  const svgEl = document.querySelector("[data-flow]");
  if (!svgEl || reduced) return;
  const layer = svgEl.querySelector("[data-dots]");
  const NS = "http://www.w3.org/2000/svg";
  const paths = [...svgEl.querySelectorAll("[data-fp]")].map((p) => ({ el: p, key: p.dataset.fp, len: p.getTotalLength(), dots: [] }));
  const day = window.SF ? window.SF.day() : [];
  let hour = window.SF ? window.SF.now().hour : 13;
  function build() {
    const f = day[hour] || {};
    paths.forEach((p) => {
      p.dots.forEach((d) => d.el.remove()); p.dots = [];
      const mw = f[p.key] || 0;
      if (mw < 0.005) return;
      const n = Math.max(2, Math.min(9, Math.round(mw * 4)));
      for (let i = 0; i < n; i++) {
        const c = document.createElementNS(NS, "circle");
        c.setAttribute("r", (2.2 + Math.min(1.6, mw)).toFixed(1));
        c.setAttribute("class", "dot dot--" + p.key);
        layer.appendChild(c);
        p.dots.push({ el: c, off: i / n });
      }
      p.speed = 0.18 + Math.min(0.5, mw * 0.22);   // laps per second
    });
  }
  let on = false, raf = 0, t0 = performance.now();
  function frame(now) {
    const t = (now - t0) / 1000;
    paths.forEach((p) => p.dots.forEach((d) => {
      const k = (d.off + t * p.speed) % 1;
      const pt = p.el.getPointAtLength(k * p.len);
      d.el.setAttribute("transform", `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`);
      d.el.style.opacity = String(Math.min(1, Math.min(k, 1 - k) * 8));
    }));
    if (on) raf = requestAnimationFrame(frame);
  }
  build();
  inView(svgEl, () => { on = true; raf = requestAnimationFrame(frame); return () => { on = false; cancelAnimationFrame(raf); }; });
  document.addEventListener("visibilitychange", () => { if (document.hidden) { on = false; cancelAnimationFrame(raf); } });
  document.addEventListener("sunfield:hour", (e) => { if (e.detail.h !== hour) { hour = e.detail.h; build(); } });
}

try { scrolling(); panelScroll(); } catch (e) { console.error(e); }
try { sections(); flowDots(); } catch (e) { console.error(e); }
if (!reduced) { try { intro(); } catch (e) { console.error(e); done(); } } else { done(); }
