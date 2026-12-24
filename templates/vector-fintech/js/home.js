/*
  home.js: the home page.
  - Hero (signature): the pay envelope opens, three coins fly along their arcs into the Bills, Life and Later
    jars, each jar fills to its share, and a sapling unfurls from Later (anime.js timeline, wall clock).
    Afterwards a coin flies every few seconds; the loop pauses when the hero leaves the screen.
  - Split tool: the three sliders always add up to 100%; the jars fill to match (Motion).
  - Lesson road and jargon list: rendered from content.js; stops rise in order (Motion).
  - Patience chart: real compound maths for $100 a month at 5%; coins drop onto the stacks (Motion).
  Transform and opacity only. Reduced motion shows every final state at once.
  Original work for the Cardzo template gallery. MIT licence.
*/
import { animate, createTimeline, stagger, svg } from "../vendor/anime/anime.esm.min.js";

const S = window.SITE || {};
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const M = () => window.Motion;
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const money = (n) => "$" + Math.round(n).toLocaleString("en-US");

/* ---------- hero ---------- */
const LEVELS = [0.74, 0.46, 0.3];           // how full each hero jar ends (Bills, Life, Later)
const JAR_H = 132;

function hero() {
  const pano = document.querySelector(".pano__svg");
  if (!pano) return;
  const fills = [...pano.querySelectorAll(".jar__fill")];
  const jars = [...pano.querySelectorAll(".jar")];
  const coins = [...pano.querySelectorAll(".coin")];
  const leaves = pano.querySelectorAll(".sprout__leaf");
  const flap = pano.querySelector(".env-flap");
  const lvl = (i) => `translateY(${(JAR_H * (1 - LEVELS[i])).toFixed(1)}px)`;

  if (reduce) {
    fills.forEach((f, i) => { f.style.transform = lvl(i); });
    pano.classList.add("no-motion");
    return;
  }
  fills.forEach((f) => { f.style.transform = `translateY(${JAR_H + 4}px)`; });

  const paths = { A: svg.createMotionPath("#arcA"), B: svg.createMotionPath("#arcB"), C: svg.createMotionPath("#arcC") };
  const tl = createTimeline({ defaults: { ease: "out(3)" } });
  tl.add(".pano .pz", { opacity: [0, 1], scale: [0.6, 1], duration: 520, delay: stagger(90) }, 0)
    .add(jars, { opacity: [0, 1], translateY: [40, 0], duration: 600, delay: stagger(110) }, 180)
    .add(flap, { scaleY: [1, -1], duration: 380, ease: "inOut(2)" }, 760);

  coins.forEach((c, i) => {
    const at = 1000 + i * 520;
    tl.add(c, { ...paths[c.dataset.arc], duration: 900, ease: "inOut(1.6)" }, at)
      .add(c, { opacity: [{ to: 1, duration: 120 }, { to: 1, duration: 660 }, { to: 0, duration: 120 }] }, at)
      .add(fills[i], { translateY: [JAR_H + 4, JAR_H * (1 - LEVELS[i])], duration: 700, ease: "out(4)" }, at + 820)
      .add(jars[i], { translateY: [0, 5, 0], duration: 380, ease: "out(2)" }, at + 820);
  });
  tl.add(leaves, { scale: [0, 1], opacity: [0, 1], duration: 520, delay: stagger(140), ease: "outBack(1.6)" }, 2900);
  leaves.forEach((l) => { l.style.opacity = "0"; });

  // idle: one coin every few seconds into a random jar, paused off screen
  let timer = 0, visible = true, done = false;
  tl.then(() => { done = true; schedule(); });
  function schedule() { clearTimeout(timer); if (visible && done) timer = setTimeout(fly, 3600); }
  function fly() {
    const i = Math.floor(Math.random() * 3);
    const c = coins[i];
    createTimeline()
      .add(c, { ...paths[c.dataset.arc], duration: 1000, ease: "inOut(1.6)" }, 0)
      .add(c, { opacity: [{ to: 1, duration: 120 }, { to: 1, duration: 760 }, { to: 0, duration: 120 }] }, 0)
      .add(jars[i], { translateY: [0, 5, 0], duration: 360, ease: "out(2)" }, 920)
      .then(schedule);
  }
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) { tl.resume(); schedule(); } else { tl.pause(); clearTimeout(timer); }
  }).observe(pano);
  document.addEventListener("visibilitychange", () => { if (document.hidden) clearTimeout(timer); else schedule(); });
}

/* ---------- split tool ---------- */
function splitter() {
  const form = document.getElementById("splitter");
  if (!form) return;
  const pay = form.querySelector("#pay");
  const sliders = [...form.querySelectorAll('input[type="range"]')];
  const outs = ["o-bills", "o-life", "o-later"].map((id) => document.getElementById(id));
  const jars = [...document.querySelectorAll(".bigjar")];
  const note = document.getElementById("split-note");
  const H = 176;
  let vals = sliders.map((s) => Number(s.value));

  const parsePay = () => {
    const n = Number(String(pay.value).replace(/[^0-9.]/g, ""));
    return Number.isFinite(n) ? n : 0;
  };
  function render(first) {
    const p = parsePay();
    vals.forEach((v, i) => {
      sliders[i].value = v;
      outs[i].textContent = v + "%";
      sliders[i].setAttribute("aria-valuetext", `${v}%, ${money((p * v) / 100)}`);
      const j = jars[i];
      j.querySelector("[data-amt]").textContent = money((p * v) / 100);
      const fill = j.querySelector(".bigjar__fill");
      const to = `translateY(${(H * (1 - v / 100)).toFixed(1)}px)`;
      if (first || reduce || !M()) fill.style.transform = to;
      else M().animate(fill, { transform: to }, { type: "spring", stiffness: 260, damping: 26 });
    });
    let msg = "The three jars always add up to 100%. Moving one nudges the others.";
    if (!p) msg = "Type your monthly pay to see the amounts.";
    else if (vals[2] < 10) msg = "Later is under 10%. Even a small amount each month builds the habit.";
    else if (vals[0] > 60) msg = "Bills take more than 60%. Lesson three has ideas for bringing that down.";
    else if (vals[2] >= 20) msg = `Later gets ${money((p * vals[2]) / 100)} a month. That is a safety fund in the making.`;
    note.textContent = msg;
  }
  function onSlide(e) {
    const k = Number(e.target.dataset.k);
    const v = Number(e.target.value);
    const others = [0, 1, 2].filter((i) => i !== k);
    const rest = 100 - v;
    const sum = vals[others[0]] + vals[others[1]];
    let a = sum ? Math.round((rest * vals[others[0]]) / sum / 5) * 5 : Math.round(rest / 10) * 5;
    a = Math.max(0, Math.min(rest, a));
    vals[k] = v; vals[others[0]] = a; vals[others[1]] = rest - a;
    render();
  }
  sliders.forEach((s) => s.addEventListener("input", onSlide));
  pay.addEventListener("input", () => render());
  pay.addEventListener("blur", () => { const p = parsePay(); pay.value = p ? Math.round(p).toLocaleString("en-US") : ""; render(); });
  form.addEventListener("submit", (e) => e.preventDefault());
  document.getElementById("split-reset").addEventListener("click", () => { vals = [50, 30, 20]; render(); });
  render(true);

  // first time the shelf is seen, the jars fill from empty
  if (!reduce && M()) {
    const fills = jars.map((j) => j.querySelector(".bigjar__fill"));
    fills.forEach((f) => { f.dataset.to = f.style.transform; f.style.transform = `translateY(${H}px)`; });
    M().inView(".shelf", () => {
      fills.forEach((f, i) => M().animate(f, { transform: f.dataset.to }, { duration: 0.9, delay: 0.12 * i, ease: [0.16, 1, 0.3, 1] }));
    }, { amount: 0.4 });
  }
}

/* ---------- lesson road ---------- */
const STOPS = [[110, 70], [330, 70], [560, 70], [780, 70], [820, 330], [600, 330], [380, 330], [420, 590], [700, 590], [1000, 590]];
function road() {
  const ol = document.getElementById("road-stops");
  if (!ol || !S.lessons) return;
  ol.innerHTML = S.lessons.map((l, i) => {
    const [x, y] = STOPS[i] || [0, 0];
    return `<li class="stop${l.card ? " stop--card" : ""}" style="--x:${(x / 12).toFixed(3)}%;--y:${(y / 7).toFixed(3)}%">
      <span class="stop__n" aria-hidden="true">${String(l.n).padStart(2, "0")}</span>
      <p class="stop__t"><span class="sr-only">Lesson ${l.n}: </span>${esc(l.title)}</p>
      <p class="stop__time">${esc(l.time)}</p>
      ${l.card ? `<p class="stop__note">${esc(l.note)}</p>` : ""}
    </li>`;
  }).join("");
  if (reduce || !M()) return;
  const items = [...ol.children];
  items.forEach((el) => { el.style.opacity = "0"; });
  M().inView("#road", () => {
    items.forEach((el, i) => {
      const n = el.querySelector(".stop__n");
      M().animate(el, { opacity: [0, 1] }, { duration: 0.3, delay: 0.09 * i });
      M().animate(n, { transform: ["scale(0.4)", "scale(1)"] }, { type: "spring", stiffness: 380, damping: 18, delay: 0.09 * i });
    });
  }, { amount: 0.25 });
}

/* ---------- jargon ---------- */
function jargon() {
  const dl = document.getElementById("terms");
  if (!dl || !S.jargon) return;
  dl.innerHTML = S.jargon.map((t) => `<div class="term" data-rise><dt>${esc(t.word)}</dt><dd>${esc(t.plain)}</dd></div>`).join("");
  const lens = document.querySelector(".lens");
  if (!lens || reduce) return;
  const a = animate(lens, { translateX: [0, -70, -20, 0], translateY: [0, -40, -66, 0], duration: 7000, ease: "inOut(2)", loop: true });
  new IntersectionObserver(([e]) => (e.isIntersecting ? a.resume() : a.pause())).observe(lens.ownerSVGElement);
}

/* ---------- patience chart ---------- */
function patience() {
  const box = document.getElementById("stacks");
  if (!box) return;
  const btns = [...document.querySelectorAll(".yr")];
  const per = 100, rate = 0.05 / 12, COIN = 1500;
  function fv(years) { const n = years * 12; return per * ((Math.pow(1 + rate, n) - 1) / rate); }
  function draw(years, animateIt) {
    const total = fv(years), put = per * years * 12, grow = total - put;
    const vals = { in: put, grow, total };
    for (const k of Object.keys(vals)) {
      box.querySelector(`[data-out="${k}"]`).textContent = money(vals[k]);
      const col = box.querySelector(`[data-part="${k}"]`);
      if (k === "total") {
        const a = Math.max(1, Math.round(put / COIN)), g = Math.max(1, Math.round(grow / COIN));
        col.innerHTML = '<span class="coin-b"></span>'.repeat(a) + '<span class="coin-b is-grow"></span>'.repeat(g);
      } else {
        col.innerHTML = '<span class="coin-b"></span>'.repeat(Math.max(1, Math.round(vals[k] / COIN)));
      }
      if (animateIt && !reduce && M()) {
        M().animate(col.children, { opacity: [0, 1], transform: ["translateY(-36px)", "translateY(0px)"] }, { duration: 0.28, delay: M().stagger(0.025), ease: [0.22, 1, 0.36, 1] });
      }
    }
    btns.forEach((b) => b.setAttribute("aria-pressed", String(Number(b.dataset.years) === years)));
  }
  btns.forEach((b) => b.addEventListener("click", () => draw(Number(b.dataset.years), true)));
  draw(20, false);
  if (!reduce && M()) {
    [...box.querySelectorAll(".coin-b")].forEach((c) => { c.style.opacity = "0"; });
    M().inView(box, () => draw(20, true), { amount: 0.4 });
  }
}

hero();
splitter();
road();
jargon();
patience();
