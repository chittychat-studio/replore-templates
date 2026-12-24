/*
  home.js: the home page (ES module).
  - The player: four sample records; switching one swaps the cover, fades the page's colour field to that
    record's light and, while playing, plays its generated loop (js/synth.js). The spectrum bars read the live
    analyser (transform only); the scrubber runs on the wall clock.
  - Motion (scroll-driven, per the house rule): every section reveals once with inView (rise 20 px, fade, 400 ms,
    children 60 ms apart); scroll() walks the lyric lines through the pinned lyrics panel and slides the library
    shelf sideways as its section passes.
  - Crossfade: the slider slides the next song's waveform under the last. Equaliser: ten real filter bands.
  - anime.js: the hero intro sequence, once.
  Reduced motion: no intro, no pinning (all lyric lines shown), the shelf stays put; audio only on request.
  Original work for Cardzo. MIT licence.
*/
import { createTimeline, stagger } from "../engine/vendor/anime/anime.esm.min.js";
import "../engine/vendor/motion/motion.js";
import { createPlayer } from "./synth.js";

const M = globalThis.Motion;
const DL = window.DL;
const root = document.documentElement;
const motionOk = root.classList.contains("motion-ok");
const player = createPlayer(DL.eq.bands);
let current = window.DLstart || 0;

/* intro ---------------------------------------------------------------------------------- */
function intro() {
  if (!motionOk) { root.classList.add("motion-done"); return; }
  createTimeline({ defaults: { ease: "outExpo" }, onComplete: () => root.classList.add("motion-done") })
    .add(".hero__text > *", { opacity: [0, 1], translateY: [22, 0], duration: 700, delay: stagger(80) }, 100)
    .add(".player", { opacity: [0, 1], translateY: [30, 0], scale: [0.98, 1], duration: 900 }, 260);
}

/* player ---------------------------------------------------------------------------------- */
const secs = (s) => { const [m, x] = s.split(":").map(Number); return m * 60 + x; };
const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
function playerUi() {
  const q = document.querySelector("[data-queue]");
  const cover = document.querySelector("[data-cover]"), title = document.querySelector("[data-title]"), artist = document.querySelector("[data-artist]");
  const tNow = document.querySelector("[data-t-now]"), tLen = document.querySelector("[data-t-len]"), prog = document.querySelector("[data-progress]");
  const playBtn = document.querySelector("[data-play]");
  const spec = document.querySelector("[data-spec]");
  const N = 36;
  const bars = Array.from({ length: N }, () => { const i = document.createElement("i"); spec.append(i); return i; });
  // a still, shaped spectrum for when nothing plays (and for reduced motion)
  const rest = bars.map((_, i) => 0.12 + 0.5 * Math.exp(-((i - 6) ** 2) / 40) + 0.18 * Math.exp(-((i - 20) ** 2) / 60));
  bars.forEach((b, i) => { b.style.transform = `scaleY(${rest[i].toFixed(3)})`; });

  DL.albums.forEach((a, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "qbtn"; b.setAttribute("aria-pressed", String(i === current));
    const img = document.createElement("img"); img.src = a.cover; img.width = 120; img.height = 120; img.alt = ""; img.loading = "lazy";
    const s = document.createElement("span"); s.textContent = a.title;
    const sm = document.createElement("small"); sm.textContent = a.artist; s.append(sm);
    b.append(img, s);
    b.addEventListener("click", () => select(i, true));
    q.append(b);
  });

  let started = 0, len = 0;
  function select(i, keepPlaying) {
    current = (i + DL.albums.length) % DL.albums.length;
    const a = DL.albums[current];
    try { localStorage.setItem("dl-record", String(current)); } catch { /* private mode */ }
    q.querySelectorAll(".qbtn").forEach((b, k) => b.setAttribute("aria-pressed", String(k === current)));
    window.DLfield(current);
    const swap = () => { cover.src = a.cover; cover.alt = `Cover of ${a.title}: abstract paint`; title.textContent = a.tracks[0][0]; artist.textContent = `${a.artist}, ${a.title}`; tLen.textContent = a.tracks[0][1]; };
    if (motionOk) {
      M.animate(cover, { opacity: [1, 0], transform: ["scale(1)", "scale(.96)"] }, { duration: 0.16 }).then(() => {
        swap();
        M.animate(cover, { opacity: [0, 1], transform: ["scale(.96)", "scale(1)"] }, { duration: 0.28, ease: [0.22, 1, 0.36, 1] });
      });
    } else swap();
    len = secs(a.tracks[0][1]); started = performance.now();
    if (keepPlaying && player.playing) player.play(a, 0);
  }
  select(current, false);

  playBtn.addEventListener("click", () => {
    if (player.playing) { player.stop(); return; }
    player.play(DL.albums[current], 0);
    started = performance.now();
  });
  document.querySelector("[data-prev]").addEventListener("click", () => select(current - 1, true));
  document.querySelector("[data-next]").addEventListener("click", () => select(current + 1, true));
  player.onChange((on) => { playBtn.setAttribute("aria-pressed", String(on)); playBtn.setAttribute("aria-label", on ? "Pause" : "Play"); if (on) loop(); });

  const data = new Uint8Array(64);
  function loop() {
    if (!player.playing) { bars.forEach((b, i) => { b.style.transform = `scaleY(${rest[i].toFixed(3)})`; }); return; }
    const an = player.analyser;
    if (an) {
      an.getByteFrequencyData(data);
      for (let i = 0; i < N; i++) bars[i].style.transform = `scaleY(${Math.max(0.04, data[i + 1] / 255).toFixed(3)})`;
    }
    const t = ((performance.now() - started) / 1000) % len;
    tNow.textContent = mmss(t);
    prog.style.transform = `scaleX(${(t / len).toFixed(4)})`;
    requestAnimationFrame(loop);
  }
}

/* lyrics: scroll() walks the current line through the pinned panel ------------------------ */
function lyrics() {
  const ol = document.querySelector("[data-lyrics]");
  DL.lyrics.forEach((l, i) => {
    const li = document.createElement("li");
    const t = document.createElement("time"); t.textContent = mmss(12 + i * 13);
    const s = document.createElement("span"); s.textContent = l;
    li.append(t, s); ol.append(li);
  });
  if (!motionOk) return;
  const lines = [...ol.children];
  lines[0].classList.add("is-now");
  let last = -1;
  M.scroll((p) => {
    const k = Math.min(lines.length - 1, Math.max(0, Math.floor(p * lines.length)));
    if (k === last) return; last = k;
    lines.forEach((li, i) => { li.classList.toggle("is-now", i === k); li.classList.toggle("is-past", i < k); });
  }, { target: document.querySelector(".lyr"), offset: ["start start", "end end"] });
}

/* crossfade ------------------------------------------------------------------------------- */
function waves() {
  const rnd = (seed) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  document.querySelectorAll("[data-wave]").forEach((svg) => {
    const r = rnd(svg.dataset.wave === "a" ? 11 : 29);
    const ns = "http://www.w3.org/2000/svg";
    for (let i = 0; i < 120; i++) {
      const env = svg.dataset.wave === "a" ? Math.min(1, (120 - i) / 30) : Math.min(1, i / 30);
      const h = Math.max(3, (0.25 + 0.75 * r()) * 56 * (0.35 + 0.65 * env));
      const rect = document.createElementNS(ns, "rect");
      rect.setAttribute("x", String(i * 5)); rect.setAttribute("width", "3"); rect.setAttribute("y", String(30 - h / 2)); rect.setAttribute("height", String(h));
      svg.append(rect);
    }
  });
  const xf = document.querySelector("[data-xf]"), out = document.querySelector("[data-xf-out]"), note = document.querySelector("[data-xf-note]");
  const row = document.querySelector("[data-xf-b]");
  const box = document.querySelector("[data-xf-box]"), markT = document.querySelector("[data-xf-mark-t]");
  const set = () => {
    const v = +xf.value;
    out.textContent = `${v} s`;
    row.style.setProperty("--xf", String(v));
    box.style.setProperty("--xf", String(v));
    markT.textContent = v === 0 ? "Gapless" : `Overlap ${v} s`;
    note.textContent = v === 0 ? "Gapless: The Long Table starts the instant Patina ends." : `The Long Table starts ${v} second${v === 1 ? "" : "s"} before Patina ends.`;
  };
  xf.addEventListener("input", set); set();
}

/* equaliser ------------------------------------------------------------------------------- */
function equaliser() {
  const host = document.querySelector("[data-bands]"), pre = document.querySelector("[data-presets]"), curve = document.querySelector("[data-curve]");
  const fmt = (f) => (f >= 1000 ? `${f / 1000}k` : String(f));
  const inputs = DL.eq.bands.map((f, i) => {
    const d = document.createElement("div"); d.className = "band";
    const b = document.createElement("b"); b.textContent = "0";
    const inp = document.createElement("input"); inp.type = "range"; inp.min = "-12"; inp.max = "12"; inp.step = "1"; inp.value = "0";
    inp.setAttribute("aria-label", `${fmt(f)} Hz band, decibels`);
    const s = document.createElement("span"); s.textContent = fmt(f);
    d.append(b, inp, s); host.append(d);
    inp.addEventListener("input", () => { mark(null); apply(); });
    return { inp, b };
  });
  function apply() {
    const g = inputs.map((x) => +x.inp.value);
    inputs.forEach((x, i) => { x.b.textContent = (g[i] > 0 ? "+" : "") + g[i]; });
    player.setEq(g);
    const pts = g.map((v, i) => [50 + i * 100, 80 - v * 5.5]);
    let d = `M0 ${pts[0][1]} L${pts[0][0]} ${pts[0][1]}`;
    for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; const cx = (x0 + x1) / 2; d += ` C${cx} ${y0} ${cx} ${y1} ${x1} ${y1}`; }
    d += ` L1000 ${pts[pts.length - 1][1]}`;
    curve.setAttribute("d", d);
  }
  const btns = Object.keys(DL.eq.presets).map((name) => {
    const b = document.createElement("button"); b.type = "button"; b.className = "preset"; b.textContent = name; b.setAttribute("aria-pressed", String(name === "Flat"));
    b.addEventListener("click", () => { DL.eq.presets[name].forEach((v, i) => { inputs[i].inp.value = String(v); }); mark(name); apply(); });
    pre.append(b); return b;
  });
  function mark(name) { btns.forEach((b) => b.setAttribute("aria-pressed", String(b.textContent === name))); }
  apply();
}

/* library shelf: built from content, slides sideways with scroll ------------------------- */
function shelf() {
  const ol = document.querySelector("[data-shelf]");
  DL.shelf.forEach((s) => {
    const li = document.createElement("li");
    const a = document.createElement("a"); a.href = "album.html";
    const img = document.createElement("img"); img.src = s.cover; img.width = 720; img.height = 720; img.alt = `Cover of ${s.title}`; img.loading = "lazy";
    const t = document.createElement("p"); t.className = "shelf__t"; t.textContent = s.title;
    const ar = document.createElement("p"); ar.className = "shelf__a"; ar.textContent = s.artist;
    const f = document.createElement("span"); f.className = "shelf__f"; f.textContent = s.fmt;
    a.append(img, t, ar, f); li.append(a); ol.append(li);
  });
  if (!motionOk) return;
  const rail = document.querySelector(".shelf__rail");
  M.scroll((p) => {
    const over = Math.max(0, ol.scrollWidth - rail.clientWidth);
    ol.style.transform = `translateX(${(-over * p).toFixed(1)}px)`;
  }, { target: document.querySelector(".shelf"), offset: ["start end", "end start"] });
}

/* section reveals ------------------------------------------------------------------------- */
function reveals() {
  if (!motionOk) return;
  const groups = [
    ["#lyrics .lyr__text", ".lyr__text > *"], ["#crossfade", ".sec__head > *, .xf"], ["#eq", ".sec__head > *, .eq"],
    ["#library", ".sec__head > div > *, .sec__head > .lede, .shelf__rail"], ["#plans", ".sec__head > *, .plan"], ["#get", ".get"], [".foot", ".foot__row"],
  ];
  const pending = new Map();
  const go = (box) => {
    const kids = pending.get(box); if (!kids) return; pending.delete(box);
    M.animate(kids, { opacity: [0, 1], transform: ["translateY(20px)", "translateY(0)"] }, { duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: M.stagger(0.06) });
  };
  groups.forEach(([sel, kidSel]) => {
    const box = document.querySelector(sel); if (!box || box.getBoundingClientRect().top < innerHeight) return;
    const kids = [...box.querySelectorAll(kidSel)];
    kids.forEach((k) => { k.style.opacity = "0"; });
    pending.set(box, kids);
    M.inView(box, () => go(box), { amount: 0.12 });
  });
  let q = false;
  addEventListener("scroll", () => {
    if (q || !pending.size) return; q = true;
    requestAnimationFrame(() => { q = false; pending.forEach((_, box) => { if (box.getBoundingClientRect().top < innerHeight * 0.9) go(box); }); });
  }, { passive: true });
}

intro();
playerUi();
lyrics();
waves();
equaliser();
shelf();
reveals();
