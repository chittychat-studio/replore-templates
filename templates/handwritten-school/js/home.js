/*
  home.js: the Wren Lane home page.
  - Hero (anime.js): the child's crayon drawing of the school draws itself stroke by stroke, the crayon fills
    colour in, the felt-tip ring goes round "our" and the open-morning sticky note flaps down onto the corner.
  - A day at Wren Lane (the signature, Motion scroll): a paper aeroplane flies down the dotted path through the
    school day as you scroll, leaving a blue line behind it; each stop it passes gets a sunflower dot.
  - Classes: seven coats on pegs; choosing one swings the coat and opens that class's card (Motion).
  - On the fridge, lunch, term dates, visit: one scroll-linked behaviour each (photos drift on their tape, the
    year planner's terms are coloured in with a highlighter as it passes, the visit sheet settles).
  Transform, opacity and SVG line drawing only; reduced motion shows everything finished.
*/
import { animate, createDrawable, stagger } from "../vendor/anime/anime.esm.min.js";
import { M, reduced, EASE, $, $$, esc, iso, parse, nice, watch, drawMarks } from "./site.js";
import { SCHOOL, DAY, CLASSES, LUNCH, TERMS, INSET, VISIT_DAY, VISIT_TIME } from "./content.js";
import { schoolDrawing, plane, coat, TICK } from "./drawing.js";

const today = new Date(); today.setHours(12, 0, 0, 0);
const inHoliday = (d) => {
  const t = iso(d);
  const term = TERMS.find((x) => t >= x.from && t <= x.to);
  return !term || (t >= term.half[0] && t <= term.half[1]) || INSET.includes(t);
};
/* The next open mornings: Thursdays in term time, from tomorrow. */
function openMornings(n) {
  const out = [];
  const d = new Date(today);
  for (let i = 0; i < 400 && out.length < n; i++) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() === VISIT_DAY && !inHoliday(d)) out.push(new Date(d));
  }
  return out;
}
const mornings = openMornings(4);

/* ---------- hero ---------- */
const kid = $("[data-kid]");
kid.innerHTML = schoolDrawing();
const next = mornings[0];
$("[data-next-open]").textContent = next ? `${nice(next, { weekday: "long", day: "numeric", month: "short" })}, ${VISIT_TIME}` : `Thursdays, ${VISIT_TIME}`;
(function hero() {
  const rise = $$("[data-rise]");
  const strokes = $$(".kid .cr");
  const fills = $$(".kid .cr--fill");
  const sticky = $("[data-sticky]");
  if (reduced || !M) { rise.forEach((el) => (el.style.opacity = 1)); drawMarks($$(".hero .draw")); return; }
  rise.forEach((el, i) => M.animate(el, { opacity: [0, 1], y: [18, 0] }, { duration: 0.3, delay: 0.06 + i * 0.07, ease: EASE }));
  fills.forEach((f) => (f.style.fillOpacity = 0));
  // the child draws: outline strokes in order, then colours in
  animate(createDrawable(strokes), { draw: ["0 0", "0 1"], duration: 520, delay: stagger(70, { start: 250 }), ease: "out(2)" });
  animate(fills, { fillOpacity: [0, (el) => (el.classList.contains("cr--tomato") ? 0.8 : el.classList.contains("cr--sun") ? 0.6 : 0.55)], duration: 500, delay: stagger(90, { start: 250 + strokes.length * 70 }), ease: "out(2)" });
  $$(".hero .draw").forEach((p) => p.setAttribute("data-pending", ""));
  drawMarks($$(".hero__title .draw"), { duration: 700, start: 700 });
  drawMarks($$(".hero .note .draw"), { start: 1100 });
  M.animate(sticky, { rotate: [-38, -5], y: [-30, 0], opacity: [0, 1] }, { type: "spring", stiffness: 140, damping: 9, delay: 0.25 + strokes.length * 0.07 });
  // scroll: the drawing lifts away slower than the words, the sticky note swings a little
  if (M.scroll && window.matchMedia("(min-width: 980px)").matches) {
    const hero = $(".hero");
    M.scroll(M.animate($(".hero__art"), { y: [0, 60], rotate: [1.2, -1] }, { ease: "linear" }), { target: hero, offset: ["start start", "end start"] });
    M.scroll(M.animate(sticky, { rotate: [-5, 6] }, { ease: "linear" }), { target: hero, offset: ["start start", "end start"] });
  }
})();

/* ---------- a day at Wren Lane: the aeroplane ---------- */
(function day() {
  const ol = $("[data-stops]");
  ol.innerHTML = DAY.map((s, i) => `<li class="stop" data-i="${i}"><span class="stop__dot" aria-hidden="true"></span>
    <div class="stop__card"><span class="stop__t">${esc(s.t)}</span><h3 class="stop__title">${esc(s.title)}</h3><p class="stop__text">${esc(s.text)}</p></div></li>`).join("");
  const track = $(".day__track"), svg = $("[data-day-svg]"), line = $("[data-day-line]"), done = $("[data-day-done]"), pl = $("[data-plane]");
  pl.innerHTML = plane();
  const stops = $$(".stop", ol);
  let len = 0, marks = [];
  const build = () => {
    const tb = track.getBoundingClientRect();
    svg.setAttribute("viewBox", `0 0 ${tb.width} ${tb.height}`);
    const pts = stops.map((s) => { const r = $(".stop__dot", s).getBoundingClientRect(); return [r.left + r.width / 2 - tb.left, r.top + r.height / 2 - tb.top]; });
    const first = [pts[0][0], 0], last = [pts[pts.length - 1][0], tb.height];
    const all = [first, ...pts, last];
    let d = `M${all[0][0]} ${all[0][1]}`;
    const wide = window.matchMedia("(min-width: 900px)").matches;
    for (let i = 1; i < all.length; i++) {
      const [x0, y0] = all[i - 1], [x1, y1] = all[i];
      const sway = wide ? (i % 2 ? 90 : -90) : (i % 2 ? 22 : -22); // loops out to the side between stops
      d += `C${x0 + sway} ${y0 + (y1 - y0) * 0.35} ${x1 + sway} ${y1 - (y1 - y0) * 0.35} ${x1} ${y1}`;
    }
    line.setAttribute("d", d); done.setAttribute("d", d);
    len = line.getTotalLength();
    done.style.strokeDasharray = `${len} ${len}`;
    // where along the path each stop sits, so the plane can light them as it passes
    marks = pts.map(([x, y]) => { let best = 0, bd = Infinity; for (let l = 0; l <= len; l += 6) { const p = line.getPointAtLength(l); const dd = (p.x - x) ** 2 + (p.y - y) ** 2; if (dd < bd) { bd = dd; best = l; } } return best; });
  };
  const place = (p) => {
    if (!len) return;
    const at = Math.max(0.5, Math.min(len - 0.5, p * len));
    const a = line.getPointAtLength(at), b = line.getPointAtLength(Math.min(len, at + 2));
    const ang = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
    pl.style.transform = `translate(${a.x}px, ${a.y}px) rotate(${ang}deg)`;
    done.style.strokeDashoffset = String(len - at);
    let now = -1;
    stops.forEach((s, i) => { const past = at >= marks[i] - 4; s.classList.toggle("is-past", past); if (past) now = i; });
    stops.forEach((s, i) => s.classList.toggle("is-now", i === now));
  };
  build();
  window.addEventListener("resize", () => { build(); place(lastP); });
  let lastP = reduced ? 1 : 0;
  if (reduced || !M || !M.scroll) { place(1); pl.style.display = "none"; return; }
  place(0);
  M.scroll((p) => { lastP = p; place(p); }, { target: track, offset: ["start 70%", "end 60%"] });
})();

/* ---------- classes: the pegs ---------- */
(function classes() {
  const rail = $("[data-pegs]"), card = $("[data-classcard]");
  rail.innerHTML = CLASSES.map((c, i) => `<button class="peg" type="button" role="tab" id="peg-${c.id}" aria-controls="classcard" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" style="--coat:${c.coat}" data-id="${c.id}">
    ${coat()}<span class="peg__tag">${esc(c.name)}</span><span class="peg__year">${esc(c.year)}</span></button>`).join("");
  card.id = "classcard";
  const show = (id, swing) => {
    const c = CLASSES.find((x) => x.id === id);
    $$(".peg", rail).forEach((b) => { const on = b.dataset.id === id; b.setAttribute("aria-selected", String(on)); b.tabIndex = on ? 0 : -1; });
    card.setAttribute("aria-labelledby", "peg-" + id);
    card.innerHTML = `<div><p class="classcard__year">${esc(c.year)}</p><h3>${esc(c.name)}</h3><p class="classcard__teacher">Class teacher: ${esc(c.teacher)}</p>
      <p class="classcard__topic"><span>This term's topic</span>${esc(c.topic)}</p></div>
      <ul class="learn" role="list"><li class="learn__k">Three things we are learning</li>${c.learn.map((l) => `<li>${TICK}<span>${esc(l)}</span></li>`).join("")}</ul>`;
    $$(".draw", card).forEach((p) => p.setAttribute("data-pending", ""));
    drawMarks($$(".draw", card), { duration: 380, each: 160, start: 120 });
    if (swing && M && !reduced) {
      const c2 = $(`.peg[data-id="${id}"] .coat`, rail);
      M.animate(c2, { rotate: [0, 9, -6, 3, -3] }, { duration: 0.9, ease: "easeOut" });
      M.animate(card, { opacity: [0.4, 1], y: [8, 0] }, { duration: 0.24, ease: EASE });
    }
  };
  rail.addEventListener("click", (e) => { const b = e.target.closest(".peg"); if (b) show(b.dataset.id, true); });
  rail.addEventListener("keydown", (e) => {
    const pegs = $$(".peg", rail), i = pegs.indexOf(document.activeElement);
    if (i < 0) return;
    const k = { ArrowRight: 1, ArrowLeft: -1, Home: -i, End: pegs.length - 1 - i }[e.key];
    if (k === undefined) return;
    e.preventDefault();
    const t = pegs[(i + k + pegs.length) % pegs.length]; t.focus(); show(t.dataset.id, true);
  });
  show(CLASSES[0].id, false);
})();

/* ---------- on the fridge: each piece drifts a little on its tape as you scroll ---------- */
if (M && M.scroll && !reduced) {
  $$("[data-snap]").forEach((el, i) => {
    const r = parseFloat(getComputedStyle(el).rotate) || 0;
    M.scroll(M.animate(el, { y: [24 + (i % 3) * 12, -(16 + (i % 2) * 14)], rotate: [r - 1.2, r + 1.2] }, { ease: "linear" }), { target: $(".fridge__board"), offset: ["start end", "end start"] });
  });
}

/* ---------- lunch ---------- */
(function lunch() {
  const tabs = $("[data-lunch-tabs]"), card = $("[data-lunch-card]");
  const dow = today.getDay();
  const start = dow >= 1 && dow <= 5 ? dow - 1 : 0;
  tabs.innerHTML = LUNCH.map((l, i) => `<button class="menu__tab" type="button" role="tab" id="lunch-${l.d}" aria-selected="${i === start}" tabindex="${i === start ? 0 : -1}" data-i="${i}">${l.d}${i === dow - 1 ? "<small>today</small>" : ""}</button>`).join("");
  card.id = "lunch-card";
  const show = (i, anim) => {
    const l = LUNCH[i];
    $$(".menu__tab", tabs).forEach((b, k) => { b.setAttribute("aria-selected", String(k === i)); b.tabIndex = k === i ? 0 : -1; b.setAttribute("aria-controls", "lunch-card"); });
    card.setAttribute("aria-labelledby", "lunch-" + l.d);
    card.innerHTML = `<div class="dish"><span class="dish__k">main</span><p>${esc(l.main)}</p></div>
      <div class="dish"><span class="dish__k">or</span><p class="dish__v"><span class="veg" aria-hidden="true">v</span>${esc(l.v)}<span class="visually-hidden">(vegetarian)</span></p></div>
      <div class="dish"><span class="dish__k">pudding</span><p>${esc(l.pud)}</p></div>
      <div class="dish"><span class="dish__k">always</span><p>Bread, salad bar, fruit and water</p></div>`;
    if (anim && M && !reduced) M.animate($$(".dish", card), { opacity: [0, 1], x: [-8, 0] }, { duration: 0.24, delay: M.stagger(0.05) });
  };
  tabs.addEventListener("click", (e) => { const b = e.target.closest(".menu__tab"); if (b) show(Number(b.dataset.i), true); });
  tabs.addEventListener("keydown", (e) => {
    const all = $$(".menu__tab", tabs), i = all.indexOf(document.activeElement);
    const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (i < 0 || !k) return;
    e.preventDefault(); const n = (i + k + all.length) % all.length; all[n].focus(); show(n, true);
  });
  show(start, false);
})();

/* ---------- term dates: the planner ---------- */
(function planner() {
  const box = $("[data-planner]");
  const months = ["Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"];
  const y0 = 2026;
  const pos = (s) => { // 0..1 across September 2026 to July 2027, month by month
    const d = parse(s);
    const mi = (d.getFullYear() - y0) * 12 + d.getMonth() - 8;
    const dim = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    return Math.max(0, Math.min(1, (mi + (d.getDate() - 1) / dim) / months.length));
  };
  const pct = (x) => (x * 100).toFixed(2) + "%";
  box.innerHTML = `<div class="planner__grid"><span></span>${months.map((m) => `<span class="planner__m">${m}</span>`).join("")}
    ${TERMS.map((t) => {
      const a = pos(t.from), b = pos(t.to), h0 = pos(t.half[0]), h1 = pos(t.half[1]);
      return `<span class="planner__name">${esc(t.name)}</span><div class="planner__lane">
        <span class="planner__band" style="left:${pct(a)};width:${pct(b - a)}"></span>
        <svg class="planner__half" style="left:calc(${pct(h0)} - 14px);width:calc(${pct(h1 - h0)} + 28px)" viewBox="0 0 100 46" preserveAspectRatio="none" aria-hidden="true"><path class="ft ft--blue draw" pathLength="1" d="M10 26C4 10 40 3 60 4s38 10 34 24-40 16-62 14S2 32 20 10"/></svg>
      </div>`;
    }).join("")}
    ${(() => { const t = iso(today); if (t < "2026-09-01" || t > "2027-07-31") return ""; return `<span class="planner__today" style="left:calc(var(--name-w) + (100% - var(--name-w)) * ${pos(t).toFixed(4)})"><span>today</span></span>`; })()}
  </div>
  <p class="planner__key"><span><i></i>in school</span><span><em></em>half-term holiday, ringed</span><span>Training days (no children): ${INSET.map((d) => nice(parse(d), { day: "numeric", month: "short" })).join(", ")}</span></p>`;
  // key dates and the next break
  const keys = [];
  TERMS.forEach((t) => { keys.push([t.from, `${t.name} starts`]); keys.push([t.half[0], "Half term begins"]); keys.push([t.to, `${t.name} ends`]); });
  const upcoming = keys.filter(([d]) => d >= iso(today)).slice(0, 4);
  $("[data-keydates]").innerHTML = (upcoming.length ? upcoming : keys.slice(-4)).map(([d, w]) => `<li data-reveal><b>${nice(parse(d), { weekday: "short", day: "numeric", month: "long" })}</b><span>${esc(w)}</span></li>`).join("");
  const nb = TERMS.flatMap((t) => [[t.half[0], t.half[1]], [t.to, null]]).find(([d]) => d >= iso(today));
  const nbEl = $("[data-next-break]");
  if (nb) {
    const days = Math.round((parse(nb[0]) - today) / 864e5);
    nbEl.textContent = days <= 0 ? "it is the holiday: enjoy it" : `${days} day${days === 1 ? "" : "s"} until the next holiday`;
  }
  // the highlighter colours each term in when the planner arrives, then the half terms are ringed (anime.js);
  // scrolling on, the key-date cards rise at slightly different speeds (Motion scroll)
  const bands = $$(".planner__band", box);
  if (reduced || !M) return;
  bands.forEach((b) => (b.style.transform = "scaleX(0)"));
  M.inView(box, () => {
    animate(bands, { scaleX: [0, 1], duration: 700, delay: stagger(220), ease: "inOut(2)" });
    drawMarks($$(".planner__half .draw", box), { duration: 500, each: 250, start: 800 });
  }, { amount: 0.4 });
  if (M.scroll) $$(".keydates li").forEach((li, i) => M.scroll(M.animate(li, { y: [30 + i * 10, 0] }, { ease: "linear" }), { target: $(".keydates"), offset: ["start end", "start 60%"] }));
})();

/* ---------- visit ---------- */
(function visit() {
  const f = $("[data-visit]");
  $("[data-address]").innerHTML = `${SCHOOL.address.map(esc).join("<br>")}<br>${esc(SCHOOL.phone)} (sample number)`;
  $("[data-mornings]").innerHTML = mornings.map((d, i) => `<label><input type="radio" name="morning" value="${iso(d)}"${i === 0 ? " checked" : ""}><span>${nice(d, { weekday: "short", day: "numeric", month: "short" })}</span></label>`).join("");
  const msg = $("[data-visit-msg]"), done = $("[data-visit-done]");
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(f);
    const name = String(fd.get("name") || "").trim(), email = String(fd.get("email") || "").trim(), start = String(fd.get("start") || "");
    const ok = { name: !!name, email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), start: !!start };
    ["name", "email", "start"].forEach((k) => f.elements[k].setAttribute("aria-invalid", String(!ok[k])));
    const bad = ["name", "email", "start"].find((k) => !ok[k]);
    if (bad) { msg.textContent = { name: "Your name, please.", email: "That email address looks incomplete.", start: "Which year would your child start in?" }[bad]; f.elements[bad].focus(); return; }
    msg.textContent = "";
    const d = parse(fd.get("morning"));
    $("[data-visit-summary]").textContent = `See you on ${nice(d)} at ${VISIT_TIME}, ${name}. Come to the front office; a confirmation goes to ${email}.`;
    f.hidden = true; done.hidden = false;
    if (M && !reduced) M.animate($(".sticker", done), { scale: [1.8, 1], rotate: [-40, -10], opacity: [0, 1] }, { type: "spring", stiffness: 260, damping: 14 });
    $("[data-visit-again]").focus();
  });
  $("[data-visit-again]").addEventListener("click", () => { f.hidden = false; done.hidden = true; f.elements.name.focus(); });
  if (M && M.scroll && !reduced) M.scroll(M.animate($(".sheet"), { rotate: [-2, -0.6], y: [40, 0] }, { ease: "linear" }), { target: $(".sheet"), offset: ["start end", "start 45%"] });
})();

watch();
