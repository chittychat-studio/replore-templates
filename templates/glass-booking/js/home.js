/*
  home.js: the home page (ES module).
  - Search: start hut, first night, nights and walkers build the trip; "Check bunks" fills Night by night.
  - The traverse (signature): an elevation profile drawn from content.js; the section pins and a walker follows
    your scroll along the trail (Motion scroll), the walked path lights in apricot and the hut card switches as each
    hut is reached. Click a hut to read it any time.
  - Night by night and the dorm plan: pick a night, then pick a bunk for each walker; full nights offer a waitlist.
    The bar below keeps the running total and sends the request to plan.html.
  - Motion (house rule, scroll-driven): hero photo drifts and settles as you leave it; nights slide in, bunks pop in
    by tier, included rows rise, the window photo moves inside its frame, tariff rows arrive, the closing photo
    settles. anime.js runs the hero intro once.
  Reduced motion: no pinning (the walker sits at the hut you choose), no parallax, no intro.
  Original work for Cardzo. MIT licence.
*/
import { createTimeline, stagger } from "../engine/vendor/anime/anime.esm.min.js";
import "../engine/vendor/motion/motion.js";

const M = globalThis.Motion;
const SB = window.SB, X = window.SBX;
const root = document.documentElement;
const motionOk = root.classList.contains("motion-ok");
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const ease = [0.22, 1, 0.36, 1];

const T = X.trip();
let legs = X.legs(T);
let active = 0;
const save = () => X.save(T);

/* hero intro ----------------------------------------------------------------------------- */
function intro() {
  if (!motionOk) { root.classList.add("motion-done"); return; }
  createTimeline({ defaults: { ease: "outExpo" }, onComplete: () => root.classList.add("motion-done") })
    .add("[data-hero-photo]", { scale: [1.06, 1], opacity: [0.6, 1], duration: 1600 }, 0)
    .add("[data-hero-in]", { opacity: [0, 1], translateY: [24, 0], duration: 900, delay: stagger(90) }, 150)
    .add(".chips li", { opacity: [0, 1], translateY: [10, 0], duration: 600, delay: stagger(50) }, 700);
}

/* search ---------------------------------------------------------------------------------- */
function search() {
  const s = $("[data-s-start]"), d = $("[data-s-date]"), n = $("[data-s-nights]"), w = $("[data-s-walkers]");
  SB.huts.forEach((h, i) => s.append(new Option(`${h.name} (${X.nf.format(h.alt)} m)`, String(i))));
  for (let i = 1; i <= 6; i++) w.append(new Option(`${i} walker${i > 1 ? "s" : ""}`, String(i)));
  d.min = SB.season.opens; d.max = SB.season.closes;
  const fillNights = () => {
    const max = SB.huts.length - (+s.value);
    const keep = Math.min(+n.value || T.nights, max);
    n.textContent = "";
    for (let i = 1; i <= max; i++) n.append(new Option(i === max && +s.value === 0 ? `${i} nights (full traverse)` : `${i} night${i > 1 ? "s" : ""}`, String(i)));
    n.value = String(keep);
  };
  s.value = String(T.start); d.value = T.date; w.value = String(T.walkers); n.value = String(T.nights);
  fillNights();
  s.addEventListener("change", fillNights);
  const chips = $("[data-chips]");
  SB.huts.forEach((h, i) => {
    const li = el("li"), b = el("button"); b.type = "button";
    b.append(document.createTextNode(h.name + " "), el("span", null, `${X.nf.format(h.alt)} m`));
    b.setAttribute("aria-pressed", String(i === T.start));
    b.addEventListener("click", () => { s.value = String(i); fillNights(); markChips(); showHut(i); });
    li.append(b); chips.append(li);
  });
  const markChips = () => $$("button", chips).forEach((b, i) => b.setAttribute("aria-pressed", String(i === +s.value)));
  s.addEventListener("change", markChips);
  $("[data-search]").addEventListener("submit", (e) => {
    e.preventDefault();
    let date = d.value || SB.defaultStart;
    if (date < SB.season.opens) date = SB.season.opens;
    if (date > SB.season.closes) date = SB.season.closes;
    d.value = date;
    const changed = T.start !== +s.value || T.date !== date || T.nights !== +n.value;
    T.start = +s.value; T.date = date; T.nights = +n.value; T.walkers = +w.value;
    if (changed) { T.picks = {}; T.wait = []; }
    Object.keys(T.picks).forEach((k) => { T.picks[k] = T.picks[k].slice(0, T.walkers); });
    legs = X.legs(T); active = 0; save();
    renderNights(); renderDorm(); renderSum(); showHut(T.start);
    document.getElementById("nights").scrollIntoView({ behavior: motionOk ? "smooth" : "auto", block: "start" });
  });
}

/* the traverse ---------------------------------------------------------------------------- */
const trail = SB.trail, total = trail[trail.length - 1][0];
let ascent = 0, descent = 0;
for (let i = 1; i < trail.length; i++) { const dz = trail[i][1] - trail[i - 1][1]; if (dz > 0) ascent += dz; else descent -= dz; }
const altAt = (km) => {
  for (let i = 1; i < trail.length; i++) if (km <= trail[i][0]) { const [k0, a0] = trail[i - 1], [k1, a1] = trail[i]; return a0 + (a1 - a0) * ((km - k0) / (k1 - k0)); }
  return trail[trail.length - 1][1];
};
let prof = null;
function profile() {
  const svg = $("[data-profile]");
  $("[data-p-sum]").textContent = `${total.toFixed(1)} km, up ${X.nf.format(ascent)} m, down ${X.nf.format(descent)} m`;
  $("[data-p-start]").textContent = `Start: ${SB.start.name} (${X.nf.format(SB.start.alt)} m)`;
  $("[data-p-finish]").textContent = `Finish: ${SB.finish.name} (${X.nf.format(SB.finish.alt)} m)`;
  const ns = "http://www.w3.org/2000/svg";
  const mk = (t, a) => { const e = document.createElementNS(ns, t); for (const k in a) e.setAttribute(k, a[k]); return e; };
  function draw() {
    const W = Math.max(320, svg.clientWidth), H = Math.max(200, svg.clientHeight);
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
    const padL = 46, padR = 18, top = 34, bottom = 18;
    const lo = 1150, hi = 3150;
    const x = (km) => padL + (km / total) * (W - padL - padR);
    const y = (a) => top + (1 - (a - lo) / (hi - lo)) * (H - top - bottom);
    const grid = $("[data-p-grid]"); grid.textContent = "";
    [1500, 2000, 2500, 3000].forEach((a) => {
      grid.append(mk("line", { x1: padL, x2: W - padR, y1: y(a), y2: y(a) }));
      const t = mk("text", { x: 0, y: y(a) + 4 }); t.textContent = `${X.nf.format(a)} m`; grid.append(t);
    });
    const pts = trail.map(([k, a]) => [x(k), y(a)]);
    let d = `M${pts[0][0]} ${pts[0][1]}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
    }
    $("[data-p-line]").setAttribute("d", d);
    $("[data-p-line2]").setAttribute("d", d);
    $("[data-p-area]").setAttribute("d", `${d} L${x(total)} ${H} L${x(0)} ${H} Z`);
    const clip = $("[data-p-clip]"); clip.setAttribute("width", String(W)); clip.setAttribute("height", String(H));
    // a lookup of the drawn curve so the walker sits exactly on it
    const line = $("[data-p-line]"), len = line.getTotalLength(), look = [];
    for (let i = 0; i <= 600; i++) { const p = line.getPointAtLength((i / 600) * len); look.push([p.x, p.y]); }
    const huts = $("[data-p-huts]"); huts.textContent = "";
    SB.huts.forEach((h, i) => {
      const g = mk("g", { class: "hut-mk", transform: `translate(${x(h.km)} ${y(h.alt)})`, tabindex: "0", role: "button", "aria-label": `${h.name}, ${X.nf.format(h.alt)} m` });
      g.append(mk("circle", { r: 7 }));
      const t = mk("text", { y: -16 }); t.textContent = `${i + 1}`; g.append(t);
      g.addEventListener("click", () => showHut(i));
      g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); showHut(i); } });
      huts.append(g);
    });
    prof = { x, y, look, W };
  }
  draw();
  let rq = 0;
  new ResizeObserver(() => { cancelAnimationFrame(rq); rq = requestAnimationFrame(() => { draw(); walk(lastKm); }); }).observe(svg);
}
let lastKm = 0, shownHut = -1;
function pointAt(px) {
  const L = prof.look; let lo = 0, hi = L.length - 1;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (L[m][0] < px) lo = m; else hi = m; }
  const a = L[lo], b = L[hi], t = b[0] === a[0] ? 0 : (px - a[0]) / (b[0] - a[0]);
  return [px, a[1] + (b[1] - a[1]) * t];
}
function walk(km) {
  if (!prof) return;
  lastKm = km;
  const [px, py] = pointAt(prof.x(km));
  $("[data-walker]").setAttribute("transform", `translate(${px.toFixed(1)} ${py.toFixed(1)})`);
  $("[data-p-clip]").style.transform = `scaleX(${(px / prof.W).toFixed(4)})`;
  $("[data-p-km]").textContent = km.toFixed(1);
  $("[data-p-alt]").textContent = X.nf.format(Math.round(altAt(km) / 10) * 10);
  let reached = -1;
  SB.huts.forEach((h, i) => { if (km >= h.km - 0.05) reached = i; });
  $$(".hut-mk").forEach((g, i) => g.classList.toggle("is-reached", i <= reached));
  if (motionOk) showHut(Math.max(0, reached), true);
}
function showHut(i, fromScroll) {
  if (i === shownHut) return;
  shownHut = i;
  const h = SB.huts[i], card = $("[data-hutcard]");
  const leg = legs.find((l) => l.hut === i);
  const iso = leg ? leg.date : X.addDays(T.date, Math.max(0, i - T.start));
  const dm = leg ? leg.dorm : X.dorm(i, iso);
  const fill = () => {
    $("[data-h-night]").textContent = `Night ${i + 1} of 5`;
    $("[data-h-km]").textContent = `km ${h.km.toFixed(1)}`;
    $("[data-h-name]").textContent = h.name;
    $("[data-h-note]").textContent = h.note;
    $("[data-h-alt]").textContent = `${X.nf.format(h.alt)} m`;
    $("[data-h-free]").textContent = dm.free ? `${dm.free} on ${X.shortDate(iso)}` : `Full ${X.shortDate(iso)}`;
    $("[data-h-price]").textContent = X.money(X.price(i, T.member));
    $("[data-h-next]").textContent = h.next;
    $("[data-h-via]").textContent = h.nextVia;
    $("[data-h-warden]").textContent = h.warden;
    $("[data-h-go]").textContent = `Pick bunks at ${h.name}`;
  };
  if (motionOk && fromScroll) {
    M.animate(card.children, { opacity: [1, 0.25] }, { duration: 0.12 }).then(() => { fill(); M.animate(card.children, { opacity: [0.25, 1], transform: ["translateY(6px)", "translateY(0)"] }, { duration: 0.28, ease, delay: M.stagger(0.025) }); });
  } else fill();
  if (!motionOk && prof) walk(h.km);
}
function traverse() {
  profile();
  $("[data-h-go]").addEventListener("click", () => {
    const k = legs.findIndex((l) => l.hut === shownHut);
    if (k < 0) { // that hut is outside the trip: start the trip there
      T.start = shownHut; T.nights = Math.min(T.nights, SB.huts.length - shownHut); T.picks = {}; T.wait = [];
      legs = X.legs(T); save(); $("[data-s-start]").value = String(T.start); $("[data-s-start]").dispatchEvent(new Event("change"));
      renderNights(); active = 0;
    } else active = k;
    renderNights(); renderDorm(); renderSum();
    document.getElementById("bunks").scrollIntoView({ behavior: motionOk ? "smooth" : "auto", block: "start" });
  });
  if (motionOk) {
    M.scroll((p) => walk(Math.min(total, Math.max(0, (p * 1.08 - 0.02) * total))), { target: $(".trav"), offset: ["start start", "end end"] });
  } else { showHut(T.start); }
}

/* nights ---------------------------------------------------------------------------------- */
function renderNights() {
  const ol = $("[data-nights]"); ol.textContent = "";
  $("[data-n-lede]").textContent = `${legs.length} night${legs.length > 1 ? "s" : ""} from ${SB.huts[T.start].name}, ${X.longDate(T.date)}. Pick a night to choose its bunks; a full hut offers its waitlist.`;
  legs.forEach((l, k) => {
    const h = SB.huts[l.hut], full = l.dorm.free === 0;
    const li = el("li"), b = el("button", `night pane${full ? " is-full" : ""}`); b.type = "button";
    b.setAttribute("aria-pressed", String(k === active));
    const top = el("span", "night__top"); top.append(el("span", null, `Night ${k + 1}`), el("span", null, X.shortDate(l.date)));
    const picked = (T.picks[k] || []).length;
    const free = full ? "Full, waitlist open" : `${l.dorm.free} bunks free${picked ? `, ${picked} yours` : ""}`;
    const foot = el("span", "night__foot");
    foot.append(el("span", "night__state", full ? (T.wait.includes(k) ? "On waitlist" : "Waitlist") : picked >= Math.min(T.walkers, l.dorm.free) ? "Bunks picked" : "Available"), el("span", null, X.money(X.price(l.hut, T.member))));
    b.append(el("span", "night__badge", "Selected"), top, el("span", "night__name", h.name), el("span", "night__alt", `${X.nf.format(h.alt)} m`), el("span", "night__free", free), foot);
    b.addEventListener("click", () => { active = k; renderNights(); renderDorm(); });
    li.append(b); ol.append(li);
  });
}

/* dorm ------------------------------------------------------------------------------------ */
function renderDorm() {
  const l = legs[active]; if (!l) return;
  const h = SB.huts[l.hut], need = Math.min(T.walkers, l.dorm.free);
  const mine = T.picks[active] || (T.picks[active] = []);
  $("[data-d-name]").textContent = `${h.name}, night ${active + 1}`;
  $("[data-d-sub]").textContent = `${h.dorm}. ${X.longDate(l.date)}.`;
  $("[data-d-need]").textContent = String(need || T.walkers);
  $("[data-d-count]").textContent = String(mine.length);
  const full = $("[data-d-full]");
  full.hidden = l.dorm.free >= T.walkers;
  if (l.dorm.free === 0) {
    full.textContent = "";
    full.append(document.createTextNode("This night is full. Join the waitlist and the hut offers you the first bunks that come free. "));
    const wb = el("button", "btn btn--glass btn--small", T.wait.includes(active) ? "Leave the waitlist" : "Join the waitlist"); wb.type = "button";
    wb.addEventListener("click", () => { T.wait = T.wait.includes(active) ? T.wait.filter((x) => x !== active) : [...T.wait, active]; save(); renderDorm(); renderNights(); renderSum(); });
    full.append(wb);
  } else if (l.dorm.free < T.walkers) {
    full.textContent = `Only ${l.dorm.free} bunks are free this night. Pick them, and the hut puts your other walkers on its waitlist.`;
  }
  [0, 1].forEach((tier) => {
    const box = $(`[data-tier="${tier}"]`); box.textContent = "";
    for (let n = tier * 6 + 1; n <= tier * 6 + 6; n++) {
      const taken = l.dorm.taken.includes(n), idx = mine.indexOf(n);
      const b = el("button", "bunk"); b.type = "button"; b.disabled = taken;
      b.setAttribute("aria-pressed", String(idx >= 0));
      b.setAttribute("aria-label", `Bunk ${n}, ${taken ? "taken" : idx >= 0 ? `yours, walker ${idx + 1}` : "free"}`);
      b.append(el("span", "bunk__n", String(n).padStart(2, "0")), el("span", "bunk__s", taken ? "Taken" : idx >= 0 ? `Walker ${idx + 1}` : "Free"));
      b.addEventListener("click", () => {
        const at = mine.indexOf(n);
        if (at >= 0) mine.splice(at, 1); else { if (mine.length >= need) mine.shift(); mine.push(n); }
        save(); renderDorm(); renderNights(); renderSum();
        const again = $(`[data-tier="${tier}"]`).children[n - tier * 6 - 1]; if (again) again.focus();
        if (motionOk && at < 0 && again) M.animate(again, { transform: ["scale(.94)", "scale(1)"] }, { duration: 0.26, ease });
      });
      box.append(b);
    }
  });
}

/* summary bar ----------------------------------------------------------------------------- */
function renderSum() {
  const box = $("[data-sum-nights]"); box.textContent = "";
  let sum = 0;
  legs.forEach((l, k) => {
    sum += X.price(l.hut, T.member) * T.walkers;
    const got = (T.picks[k] || []).length, need = Math.min(T.walkers, l.dorm.free);
    const s = el("span", null, l.dorm.free === 0 ? `N${k + 1} ${T.wait.includes(k) ? "waitlist" : "full"}` : `N${k + 1} ${got}/${need}`);
    if (l.dorm.free > 0 && got >= need) s.classList.add("is-done");
    if (l.dorm.free === 0) s.classList.add("is-wait");
    box.append(s);
  });
  $("[data-sum-walkers]").textContent = String(T.walkers);
  $("[data-sum-total]").textContent = X.money(sum);
  $("[data-sum-go]").onclick = () => save();
}

/* included, tariffs, questions ------------------------------------------------------------ */
function included() {
  const ol = $("[data-included]");
  SB.included.forEach(([t, p]) => { const li = el("li"); li.append(el("h3", null, t), el("p", null, p)); ol.append(li); });
}
function tariffs() {
  const tb = $("[data-tariffs]"), sw = $("[data-member]");
  sw.checked = T.member;
  const draw = () => {
    tb.textContent = "";
    SB.huts.forEach((h, i) => {
      const tr = el("tr");
      tr.append(el("td", null, h.name), el("td", "mono", `${X.nf.format(h.alt)} m`),
        el("td", `mono${T.member ? "" : " is-off"}`, X.money(h.price[0])), el("td", `mono${T.member ? " is-off" : ""}`, X.money(h.price[1])), el("td", "mono pay", X.money(X.price(i, T.member))));
      tb.append(tr);
    });
  };
  draw();
  sw.addEventListener("change", () => { T.member = sw.checked; save(); draw(); renderNights(); renderSum(); const k = shownHut; shownHut = -1; showHut(k); });
}
function faq() {
  const box = $("[data-faq]");
  SB.faq.forEach(([q, a], i) => { const d = el("details", "pane"); if (i === 0) d.open = true; d.append(el("summary", null, q), el("p", null, a)); box.append(d); });
}

/* scroll-driven motion -------------------------------------------------------------------- */
function scrollMotion() {
  if (!motionOk) return;
  const photo = $("[data-hero-photo]"), inner = $(".hero__inner");
  M.scroll((p) => {
    photo.style.transform = `translateY(${(p * 12).toFixed(2)}%) scale(${(1 + p * 0.08).toFixed(4)})`;
    inner.style.transform = `translateY(${(p * -40).toFixed(1)}px)`;
    inner.style.opacity = String(Math.max(0, 1 - p * 1.4).toFixed(3));
  }, { target: $(".hero"), offset: ["start start", "end start"] });
  const img = $("[data-inc-img]");
  M.scroll((p) => { img.style.transform = `translateY(${(-14 + p * 12).toFixed(2)}%)`; }, { target: $(".inc__fig"), offset: ["start end", "end start"] });
  const end = $("[data-end-img]");
  M.scroll((p) => { end.style.transform = `scale(${(1.14 - p * 0.14).toFixed(4)})`; }, { target: $(".end"), offset: ["start end", "end end"] });

  const once = (sel, fn, amount = 0.2) => { const box = $(sel); if (!box || box.getBoundingClientRect().top < innerHeight) return; fn.prep(box); M.inView(box, () => fn.go(box), { amount }); };
  const hide = (els) => els.forEach((e) => { e.style.opacity = "0"; });
  once("#nights", { prep: (b) => hide($$(".head > *, .nights > li", b)), go: (b) => {
    M.animate($$(".head > *", b), { opacity: [0, 1], transform: ["translateY(20px)", "none"] }, { duration: 0.4, ease, delay: M.stagger(0.06) });
    M.animate($$(".nights > li", b), { opacity: [0, 1], transform: ["translateX(28px)", "none"] }, { duration: 0.45, ease, delay: M.stagger(0.07, { startDelay: 0.12 }) });
  } });
  once("#bunks", { prep: (b) => hide($$(".head > *, .dorm", b)), go: (b) => {
    M.animate($$(".head > *, .dorm", b), { opacity: [0, 1], transform: ["translateY(20px)", "none"] }, { duration: 0.4, ease, delay: M.stagger(0.06) });
    M.animate($$(".bunk", b), { opacity: [0, 1], transform: ["scale(.92)", "scale(1)"] }, { duration: 0.32, ease, delay: M.stagger(0.035, { startDelay: 0.2 }) });
  } });
  once("#included", { prep: (b) => hide($$(".inc__text > .eyebrow, .inc__text > .h2, .inc__list li, .inc__cap", b)), go: (b) => {
    M.animate($$(".inc__text > .eyebrow, .inc__text > .h2, .inc__list li", b), { opacity: [0, 1], transform: ["translateY(18px)", "none"] }, { duration: 0.4, ease, delay: M.stagger(0.06) });
    M.animate($(".inc__cap", b), { opacity: [0, 1], transform: ["translateX(-20px)", "none"] }, { duration: 0.5, ease, delay: 0.4 });
  } });
  once("#tariffs", { prep: (b) => hide($$(".head > *, .table", b)), go: (b) => {
    M.animate($$(".head > *, .table", b), { opacity: [0, 1], transform: ["translateY(20px)", "none"] }, { duration: 0.4, ease, delay: M.stagger(0.06) });
    M.animate($$("tbody tr", b), { opacity: [0, 1], transform: ["translateY(10px)", "none"] }, { duration: 0.35, ease, delay: M.stagger(0.05, { startDelay: 0.2 }) });
  } });
  once("#questions", { prep: (b) => hide($$(".faqgrid > div > *, .faq details", b)), go: (b) => {
    M.animate($$(".faqgrid > div:first-child > *, .faq details", b), { opacity: [0, 1], transform: ["translateY(18px)", "none"] }, { duration: 0.4, ease, delay: M.stagger(0.05) });
  } });
  once(".end", { prep: (b) => hide([$(".end__panel", b)]), go: (b) => {
    M.animate($(".end__panel", b), { opacity: [0, 1], transform: ["translateY(28px) scale(.98)", "translateY(0px) scale(1)"] }, { duration: 0.6, ease });
  } }, 0.35);
}

search();
intro();
traverse();
renderNights();
renderDorm();
renderSum();
included();
tariffs();
faq();
scrollMotion();
