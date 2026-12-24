/*
  home.js: the home page (ES module).
  - Hero: the wordmark arrives as six horizontal strips from alternating sides, then one short
    cyan/red split settles (anime.js timeline, about 1.2 s wall clock, once).
  - Replay the clutch (the signature): a top-down map where both teams move through round 13. anime.js drives
    a single round clock from 0 to 100 s over 14 s; every frame places the players from content.js, fills the
    kill feed, counts who is alive and switches to the spike timer after the plant. Scrub to any second.
  - Roster crosshairs drawn from each player's settings; bracket path draws itself (anime.js svg).
  - Jersey: name and number print on the back as you type.
  - Motion: section arrivals with inView; scroll-linked: the wordmark sinks and the stage pushes in as the hero
    leaves, the kill feed docks beside the map, each crosshair zooms in, the grand final slot slides into place, the
    jersey turns, the fan panel rises, the footer wordmark slides.
  Reduced motion: no intro and no autoplay; the replay still scrubs and plays on request.
  Original work for Cardzo. MIT licence.
*/
import { animate, createTimeline, stagger, svg } from "../engine/vendor/anime/anime.esm.min.js";
import "../engine/vendor/motion/motion.js";

const M = globalThis.Motion;
const NV = window.NV;
const root = document.documentElement;
const motionOk = root.classList.contains("motion-ok");
const ns = "http://www.w3.org/2000/svg";
const mk = (tag, attrs = {}, parent) => { const e = document.createElementNS(ns, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.append(e); return e; };

/* hero wordmark ---------------------------------------------------------------------------- */
function wordmark() {
  const base = document.querySelector(".mark__base"), host = document.querySelector("[data-strips]");
  if (!base || !host) return;
  if (!motionOk) { root.classList.add("motion-done"); return; }
  const text = base.textContent, N = 6, strips = [];
  for (let i = 0; i < N; i++) {
    const s = document.createElement("span");
    s.textContent = text;
    s.style.clipPath = `inset(${(i * 100) / N}% 0 ${100 - ((i + 1) * 100) / N}% 0)`;
    host.append(s); strips.push(s);
  }
  const c = document.createElement("span"); c.className = "ghost-c"; c.textContent = text;
  const r = document.createElement("span"); r.className = "ghost-r"; r.textContent = text;
  host.append(c, r);
  const tl = createTimeline({ onComplete: () => { root.classList.add("motion-done"); host.replaceChildren(); } });
  strips.forEach((s, i) => {
    tl.add(s, { translateX: [(i % 2 ? 1 : -1) * 120, 0], opacity: [0, 1], duration: 520, ease: "outExpo" }, 80 + i * 70);
  });
  tl.add([c, r], { opacity: [0.85, 0], translateX: (el) => (el === c ? [-10, 0] : [10, 0]), duration: 420, ease: "outQuad" }, 640)
    .add(".hero__intro > *, .match", { opacity: [0, 1], translateY: [14, 0], duration: 420, ease: "outCubic", delay: stagger(70) }, 300);
}

/* replay ----------------------------------------------------------------------------------- */
function replay() {
  const map = document.querySelector("[data-map]");
  if (!map || !NV.round) return;
  const R = NV.round;
  // a faint floor grid
  const grid = map.querySelector("[data-grid]");
  for (let x = 40; x < 800; x += 40) mk("path", { d: `M${x} 20 V540` }, grid);
  for (let y = 40; y < 560; y += 40) mk("path", { d: `M20 ${y} H780` }, grid);

  const layer = map.querySelector("[data-players]");
  const side = Object.fromEntries(R.players.map((p) => [p.id, p.side]));
  const players = R.players.map((p) => {
    const g = mk("g", { class: `pl pl--${p.side}` }, layer);
    mk("circle", { r: 9 }, g);
    const t = mk("text", { x: 13, y: -10 }, g); t.textContent = p.id;
    mk("path", { class: "x", d: "M-7 -7 L7 7 M7 -7 L-7 7" }, g);
    return { ...p, g, dead: null };
  });
  const plant = map.querySelector("[data-plant]");
  plant.setAttribute("transform", `translate(${R.plant.x} ${R.plant.y})`);

  const clockEl = document.querySelector("[data-clock]"), clockBox = clockEl.closest(".clock");
  const aliveNv = document.querySelector("[data-alive-nv]"), aliveKs = document.querySelector("[data-alive-ks]");
  const feed = document.querySelector("[data-feed]");
  const scrub = document.querySelector("[data-scrub]"), play = document.querySelector("[data-play]");
  let shown = -1;

  const at = (path, t) => {
    if (t <= path[0][0]) return path[0];
    for (let i = 1; i < path.length; i++) {
      const [t1, x1, y1] = path[i - 1], [t2, x2, y2] = path[i];
      if (t <= t2) { const k = (t - t1) / (t2 - t1); return [t, x1 + (x2 - x1) * k, y1 + (y2 - y1) * k]; }
    }
    return path[path.length - 1];
  };
  const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

  const winT = (R.feed.find((f) => f.win) || { t: R.length }).t;
  function render(t) {
    let nv = 0, ks = 0;
    players.forEach((p) => {
      const tt = p.dies != null ? Math.min(t, p.dies) : t;
      const [, x, y] = at(p.path, tt);
      p.g.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
      const dead = p.dies != null && t >= p.dies;
      if (dead !== p.dead) { p.g.classList.toggle("is-dead", dead); p.dead = dead; }
      if (!dead) { if (p.side === "nv") nv++; else ks++; }
    });
    aliveNv.textContent = nv; aliveKs.textContent = ks;
    const planted = t >= R.plant.t;
    plant.style.opacity = planted ? "1" : "0";
    clockBox.classList.toggle("is-plant", planted);
    const tc = Math.min(t, winT);
    clockEl.textContent = planted ? mmss(Math.max(0, 45 - (tc - R.plant.t))) : mmss(R.length - tc);
    clockBox.classList.toggle("is-won", t >= winT);
    const n = R.feed.filter((f) => f.t <= t).length;
    if (n !== shown) {
      shown = n;
      feed.replaceChildren(...R.feed.slice(0, n).map((f) => {
        const li = document.createElement("li");
        const a = document.createElement("span"); a.className = "k-" + side[f.a]; a.textContent = f.a;
        li.append(a);
        if (f.plant) { li.classList.add("is-plant"); li.append(document.createTextNode(" planted the spike")); }
        else {
          const ar = document.createElement("span"); ar.className = "arrow"; ar.textContent = ">";
          const b = document.createElement("span"); b.className = "k-" + side[f.b]; b.textContent = f.b;
          li.append(ar, b);
          if (f.win) { li.classList.add("is-win"); }
        }
        const tt = document.createElement("span"); tt.className = "t"; tt.textContent = mmss(R.length - f.t);
        li.append(tt);
        return li;
      }));
    }
    if (document.activeElement !== scrub) scrub.value = String(t);
  }

  const clock = { t: 0 };
  const PLAY_MS = 14000;
  const anim = animate(clock, {
    t: [0, R.length], duration: PLAY_MS, ease: "linear", autoplay: false,
    onUpdate: () => render(clock.t),
    onComplete: () => { play.textContent = "Play it again"; play.setAttribute("aria-pressed", "false"); },
  });
  render(0);
  play.addEventListener("click", () => {
    const playing = play.getAttribute("aria-pressed") === "true";
    if (playing) { anim.pause(); play.textContent = "Resume"; play.setAttribute("aria-pressed", "false"); return; }
    if (clock.t >= R.length - 0.01) anim.seek(0);
    anim.play(); play.textContent = "Pause"; play.setAttribute("aria-pressed", "true");
  });
  scrub.addEventListener("input", () => {
    anim.pause(); play.textContent = "Resume"; play.setAttribute("aria-pressed", "false");
    anim.seek((+scrub.value / R.length) * PLAY_MS);
    clock.t = +scrub.value; render(clock.t);
  });
  if (motionOk) M.inView(map, () => { if (clock.t === 0) { anim.play(); play.textContent = "Pause"; play.setAttribute("aria-pressed", "true"); } }, { amount: 0.5 });
}

/* roster ----------------------------------------------------------------------------------- */
function crosshair(x, big) {
  const s = mk("svg", { viewBox: "-16 -16 32 32", "aria-hidden": "true" });
  const bars = [];
  const L = x.len, G = x.gap, T = x.thick;
  if (L > 0) bars.push([-T / 2, -G - L, T, L], [-T / 2, G, T, L], [-G - L, -T / 2, L, T], [G, -T / 2, L, T]);
  if (x.dot) bars.push([-T / 2, -T / 2, T, T]);
  bars.forEach(([bx, by, w, h]) => mk("rect", { x: bx - 0.5, y: by - 0.5, width: w + 1, height: h + 1, fill: "#000" }, s));
  bars.forEach(([bx, by, w, h]) => mk("rect", { x: bx, y: by, width: w, height: h, fill: x.color }, s));
  if (big) s.setAttribute("shape-rendering", "crispEdges");
  return s;
}
function roster() {
  const ol = document.querySelector("[data-roster]");
  if (!ol) return;
  NV.roster.forEach((p, i) => {
    const li = document.createElement("li");
    li.className = "player notch" + (p.role.includes("leader") ? " player--lead" : "");
    const inn = document.createElement("div"); inn.className = "in";
    const top = document.createElement("p"); top.className = "player__top mono";
    top.innerHTML = `<span>P${i + 1} // ${p.cc}</span><span>Sample</span>`;
    const box = document.createElement("div"); box.className = "player__xh";
    box.append(crosshair(p.xh, true));
    const real = crosshair(p.xh, false); real.classList.add("real"); box.append(real);
    const sc = document.createElement("span"); sc.className = "scale mono"; sc.textContent = "x8, and real size"; box.append(sc);
    const h = document.createElement("h3"); h.className = "player__h"; h.textContent = p.handle;
    const role = document.createElement("p"); role.className = "player__role"; role.textContent = p.role;
    const dl = document.createElement("dl"); dl.className = "player__set mono";
    [["DPI", p.dpi], ["Sens", p.sens.toFixed(2)], ["eDPI", Math.round(p.dpi * p.sens)]].forEach(([k, v]) => {
      const d = document.createElement("div"); const dt = document.createElement("dt"); dt.textContent = k; const dd = document.createElement("dd"); dd.textContent = v; d.append(dt, dd); dl.append(d);
    });
    inn.append(top, box, h, role, dl);
    const c = document.createElement("i"); c.className = "notch__c"; c.setAttribute("aria-hidden", "true");
    li.append(inn, c);
    ol.append(li);
  });
}

/* bracket path ---------------------------------------------------------------------------- */
function bracket() {
  const b = document.querySelector("[data-bracket]");
  if (!b || !motionOk) return;
  const paths = svg.createDrawable(b.querySelectorAll("[data-path]"));
  paths.forEach((p) => p.setAttribute("draw", "0 0"));
  M.inView(b, () => { animate(paths, { draw: ["0 0", "0 1"], duration: 700, delay: stagger(500), ease: "inOutQuad" }); }, { amount: 0.4 });
}

/* jersey ----------------------------------------------------------------------------------- */
function jersey() {
  const f = document.querySelector("[data-jform]");
  if (!f) return;
  const name = f.querySelector("[data-j-name]"), num = f.querySelector("[data-j-num]");
  const tName = document.querySelector("[data-jsy-name]"), tNum = document.querySelector("[data-jsy-num]");
  const err = name.closest(".fld");
  const sizes = f.querySelector("[data-sizes]");
  NV.jersey.sizes.forEach((s) => {
    const l = document.createElement("label");
    l.innerHTML = `<input type="radio" name="size" value="${s}"><span>${s}</span>`;
    sizes.append(l);
  });
  f.querySelector("[data-j-price]").textContent = NV.jersey.price;
  function paint() {
    const ok = /^[A-Za-z0-9 ]{0,10}$/.test(name.value);
    err.classList.toggle("is-bad", !ok);
    name.setAttribute("aria-invalid", String(!ok));
    const n = (ok ? name.value : name.value.replace(/[^A-Za-z0-9 ]/g, "")).toUpperCase().trim();
    tName.textContent = n || " ";
    tName.setAttribute("font-size", n.length > 8 ? "32" : "40");
    num.value = num.value.replace(/\D/g, "").slice(0, 2);
    tNum.textContent = num.value || "00";
  }
  name.addEventListener("input", paint);
  num.addEventListener("input", paint);
  paint();
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    const size = f.querySelector('input[name="size"]:checked');
    const done = f.querySelector("[data-j-done]");
    done.hidden = false;
    if (!size) { done.textContent = "Pick a size first."; done.style.color = "var(--red-text)"; sizes.querySelector("input").focus(); return; }
    done.style.color = "";
    done.textContent = `In your bag (sample): Season 4 jersey, ${size.value}, ${tName.textContent.trim() || "no name"} ${tNum.textContent}, ${NV.jersey.price} EUR.`;
  });
}

/* scroll-driven motion (Motion): one reveal per section, plus one scroll-linked behaviour where it helps */
function arrivals() {
  if (!motionOk) return;
  const groups = [
    [".sec .head", ".sec .head > *, .sec .head > div > *"],
    [".replay", null], [".roster", ".roster > li"], [".bracket", null], [".fixtures", ".fixtures tbody tr"],
    [".jersey", ".jersey > *"], [".fans", ".fans > div > *, .fans form > *"],
  ];
  const pending = new Map();
  const go = (box) => {
    const kids = pending.get(box); if (!kids) return; pending.delete(box);
    M.animate(kids, { opacity: [0, 1], transform: ["translateY(20px)", "translateY(0)"] }, { duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: M.stagger(0.06) });
  };
  groups.forEach(([sel, kidSel]) => {
    document.querySelectorAll(sel).forEach((box) => {
      if (box.getBoundingClientRect().top < innerHeight) return;
      const kids = kidSel ? Array.from(box.querySelectorAll(kidSel)).filter((k) => box.contains(k)) : [box];
      if (!kids.length) return;
      kids.forEach((k) => { k.style.opacity = "0"; });
      pending.set(box, kids);
      M.inView(box, () => go(box), { amount: 0.15 });
    });
  });
  let q = false;
  addEventListener("scroll", () => {
    if (q || !pending.size) return; q = true;
    requestAnimationFrame(() => { q = false; pending.forEach((_, box) => { if (box.getBoundingClientRect().top < innerHeight * 0.9) go(box); }); });
  }, { passive: true });

  // hero: as it scrolls away the wordmark sinks into the stage and the floor pushes in
  const hero = document.querySelector(".hero");
  M.scroll(M.animate(".mark", { transform: ["translateY(0)", "translateY(18%)"], opacity: [1, 0.25] }, { ease: "linear" }), { target: hero, offset: ["start start", "end start"] });
  M.scroll(M.animate(".hero__video", { transform: ["scale(1)", "scale(1.12)"] }, { ease: "linear" }), { target: hero, offset: ["start start", "end start"] });
  // jersey: the shirt turns a few degrees toward you as the section passes
  M.scroll(M.animate(".jsy", { transform: ["perspective(900px) rotateY(-14deg) translateY(30px)", "perspective(900px) rotateY(10deg) translateY(-30px)"] }, { ease: "linear" }), { target: document.querySelector(".jersey"), offset: ["start end", "end start"] });
  // footer: the outline wordmark slides across with the last part of the page
  M.scroll(M.animate(".foot__mark", { transform: ["translateX(6%)", "translateX(-4%)"] }, { ease: "linear" }), { target: document.querySelector(".foot"), offset: ["start end", "end end"] });
  const settle = ["start end", "center center"];
  const link = (el, transform, target, offset = settle) => { if (el) M.scroll(M.animate(el, { transform }, { ease: "linear" }), { target: target || el, offset }); };
  // replay: the kill feed panel docks beside the map as the replay reaches the middle of the screen
  link(document.querySelector(".replay__side"), ["translateX(48px)", "translateX(0px)"], document.querySelector("#replay"));
  // roster: each crosshair zooms in like a scope settling on target
  document.querySelectorAll(".player__xh").forEach((el) => link(el, ["scale(0.72)", "scale(1)"]));
  // bracket: the grand final slot slides along its line into place as the bracket arrives
  link(document.querySelector("#bracket .slot--final"), ["translateX(72px)", "translateX(0px)"], document.querySelector(".bracket"));
  // fans: the sign-up panel rises into place
  link(document.querySelector(".fans"), ["translateY(56px)", "translateY(0px)"], document.querySelector("#fans"));
}

/* the stage video pauses under reduced motion */
const v = document.querySelector("[data-video]");
if (v && matchMedia("(prefers-reduced-motion: reduce)").matches) { v.removeAttribute("autoplay"); v.pause(); }

wordmark();
roster();
replay();
bracket();
jersey();
arrivals();
