/*
  home.js: Teamhouse home page.
  - Hero (anime.js timeline, once): the wall clock runs to 09:00, Rui walks in through the door to the empty desk,
    sits, and the laptop, mug, plant and badge land while the checklist beside the drawing ticks. Scrolling on lifts
    the roof off the house (Motion scroll).
  - Five files: the strike lines draw across each file name when the row arrives (Motion inView).
  - The first thirty days: pinned (CSS sticky); Motion scroll() reads the progress and fills the desk day by day.
  - Time off: a working month calendar (pick a range, working days counted, balance, request, approval stamp);
    the days settle in when the card arrives (Motion inView).
  - Team: the org chart's connectors grow from the founder down with the scroll (Motion scroll); team chips filter.
  - Payroll: the payslip prints out of the slot when the section arrives (Motion inView); a sample run steps through.
  - Pricing: per-person slider with real totals. Closing band: the door swings open with the scroll.
  Reduced motion: every part shows its final state. Transform and opacity only.
  Original work for the Cardzo template gallery. MIT licence.
*/
import { createTimeline, animate as aAnimate } from "../vendor/anime/anime.esm.min.js";

const S = window.SITE || {};
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const M = () => window.Motion;
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const $ = (q, r = document) => r.querySelector(q);
const $$ = (q, r = document) => [...r.querySelectorAll(q)];
const EASE = [0.22, 1, 0.36, 1];
const money = (n) => (n < 0 ? "-" : "") + "€" + Math.abs(n).toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const clamp01 = (v) => Math.max(0, Math.min(1, v));

/* ---------- hero ---------- */
function hero() {
  const svg = $(".house__svg");
  if (!svg) return;
  const items = $$(".item", svg);
  const seated = $(".hire-seated", svg);
  const walk = $(".hire-walk", svg);
  const walker = $(".walker", svg);
  const tag = $(".tag-monday", svg);
  const ticks = $$(".ready__list li");
  const done = (i) => ticks[i] && ticks[i].classList.add("is-done");
  const min = $(".clock-m", svg), hr = $(".clock-h", svg);
  hr.style.transform = "rotate(-88deg)";

  if (reduce) {
    walk.style.opacity = "0"; tag.style.opacity = "0";
    ticks.forEach((t) => t.classList.add("is-done"));
    return;
  }
  seated.style.opacity = "0";
  items.forEach((el) => { el.style.opacity = "0"; el.style.transform = "translateY(-34px)"; });
  min.style.transform = "rotate(-30deg)";

  const legs = $$(".leg", svg);
  legs.forEach((l) => { l.style.transformBox = "fill-box"; l.style.transformOrigin = "50% 0%"; });
  const stride = aAnimate(legs[0], { rotate: [-16, 16], duration: 300, alternate: true, loop: true, ease: "inOutSine" });
  const stride2 = aAnimate(legs[1], { rotate: [16, -16], duration: 300, alternate: true, loop: true, ease: "inOutSine" });

  const tl = createTimeline({ defaults: { ease: "outQuint" } });
  tl.add(min, { rotate: ["-30deg", "0deg"], duration: 2600, ease: "linear" }, 0)
    .call(() => done(0), 300)
    .add(walker, { translateX: [0, 384], duration: 2400, ease: "inOutSine" }, 200)
    .add(walker, { translateY: [0, -4, 0, -4, 0, -4, 0, -4, 0], duration: 2400, ease: "linear" }, 200)
    .call(() => { stride.pause(); stride2.pause(); }, 2600)
    .add(walk, { opacity: [1, 0], duration: 220 }, 2620)
    .add(seated, { opacity: [0, 1], duration: 260 }, 2640)
    .add(tag, { opacity: [1, 0], translateY: [0, 10], duration: 260 }, 2700)
    .add(items[0], { opacity: [0, 1], translateY: [-34, 0], duration: 520, ease: "outBack(1.6)" }, 2900)
    .call(() => done(1), 3150)
    .add(items[1], { opacity: [0, 1], translateY: [-34, 0], duration: 480, ease: "outBack(1.6)" }, 3120)
    .add(items[2], { opacity: [0, 1], translateY: [-34, 0], duration: 480, ease: "outBack(1.6)" }, 3320)
    .call(() => done(2), 3500)
    .add(items[3], { opacity: [0, 1], translateY: [-34, 0], duration: 520, ease: "outBack(1.6)" }, 3520)
    .call(() => done(3), 3850);

  // scroll on: the roof lifts off the house, the sky drifts slower than the floors
  const m = M();
  if (m) {
    const sec = $(".hero");
    m.scroll(m.animate($("#roof"), { transform: ["translateY(0px) rotate(0deg)", "translateY(-90px) rotate(-5deg)"] }, { ease: "linear" }), { target: sec, offset: ["start start", "end start"] });
    m.scroll(m.animate($(".floor-up", svg), { transform: ["translateY(0px)", "translateY(-26px)"] }, { ease: "linear" }), { target: sec, offset: ["start start", "end start"] });
    m.scroll(m.animate($(".sky", svg), { transform: ["translateY(0px)", "translateY(40px)"] }, { ease: "linear" }), { target: sec, offset: ["start start", "end start"] });
  }
}

/* ---------- five files ---------- */
function files() {
  const el = $("[data-files]");
  if (!el || !S.files) return;
  const short = { doc: "DOC", sheet: "XLS", pdf: "PDF", mail: "MAIL" };
  el.innerHTML = S.files.map((f) => `<li class="file"><span class="file__kind file__kind--${f.kind}" aria-hidden="true">${short[f.kind]}</span><span class="file__name">${esc(f.name)}<span class="file__strike" aria-hidden="true"></span></span></li>`).join("")
    + `<li class="files__done">All of it lives in Teamhouse now.</li>`;
  const m = M();
  const strikes = $$(".file__strike", el);
  const last = $(".files__done", el);
  if (reduce || !m) return;
  $$(".file", el).forEach((f) => { f.style.opacity = "0"; f.style.transform = "translateY(18px)"; });
  last.style.opacity = "0";
  m.inView(el, () => {
    $$(".file", el).forEach((f, i) => m.animate(f, { opacity: 1, transform: "translateY(0px)" }, { duration: 0.4, delay: i * 0.06, ease: EASE }));
    strikes.forEach((s, i) => m.animate(s, { transform: ["scaleX(0)", "scaleX(1)"] }, { duration: 0.42, delay: 0.5 + i * 0.16, ease: EASE }));
    m.animate(last, { opacity: [0, 1], transform: ["translateY(10px)", "translateY(0px)"] }, { duration: 0.4, delay: 0.5 + strikes.length * 0.16 + 0.2, ease: EASE });
  }, { margin: "0px 0px -20% 0px" });
}

/* ---------- the first thirty days (pinned) ---------- */
function month() {
  const sec = $("#month");
  const list = $("[data-month]");
  if (!sec || !list || !S.month) return;
  list.innerHTML = S.month.map((s, i) => `<li class="step" data-i="${i}"><span class="step__day">${esc(s.day)}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`).join("");
  const steps = $$(".step", list);
  const items = $$(".m-item", sec);
  const dayText = $(".m-day", sec);
  const fill = $(".month__fill", sec);
  const days = [1, 3, 10, 30];
  const pinned = () => window.matchMedia("(min-width: 901px)").matches;
  let cur = -1;
  const set = (idx) => {
    if (idx === cur) return;
    cur = idx;
    steps.forEach((s, i) => { s.classList.toggle("is-on", i === idx); s.classList.toggle("is-past", i < idx); });
    dayText.textContent = String(days[idx]);
    const m = M();
    items.forEach((it) => {
      const on = Number(it.dataset.at) <= idx;
      if (reduce || !m || !pinned()) { it.style.opacity = on ? "1" : "0"; it.style.transform = "none"; return; }
      m.animate(it, on ? { opacity: 1, transform: "translateY(0px)" } : { opacity: 0, transform: "translateY(-24px)" }, { duration: on ? 0.42 : 0.2, ease: on ? [0.34, 1.56, 0.64, 1] : EASE });
    });
  };
  if (!pinned() || reduce) {
    steps.forEach((s) => s.classList.add("is-on"));
    items.forEach((it) => { it.style.opacity = "1"; it.style.transform = "none"; });
    dayText.textContent = "30";
    return;
  }
  set(0);
  const m = M();
  if (!m) return;
  m.scroll((p) => {
    fill.style.transform = `scaleX(${Math.max(0.02, p)})`;
    set(Math.min(3, Math.floor(p * 4 + 0.08)));
  }, { target: sec, offset: ["start start", "end end"] });
}

/* ---------- time off ---------- */
function timeoff() {
  const T = S.timeoff;
  const grid = $("[data-days]");
  if (!T || !grid) return;
  const first = new Date(T.year, T.month, 1);
  const count = new Date(T.year, T.month + 1, 0).getDate();
  const lead = (first.getDay() + 6) % 7; // Monday first
  const monthName = first.toLocaleString("en-GB", { month: "short" });
  const hol = new Map(T.holidays.map((h) => [h.d, h.name]));
  const awayOn = (d) => T.away.find((a) => d >= a.from && d <= a.to);
  const dow = (d) => (new Date(T.year, T.month, d).getDay() + 6) % 7;
  const isWork = (d) => dow(d) < 5 && !hol.has(d);
  const label = (d) => new Date(T.year, T.month, d).toLocaleString("en-GB", { weekday: "short", day: "numeric", month: "short" });
  let html = "";
  for (let i = 0; i < lead; i++) html += `<span class="day day--blank" aria-hidden="true"></span>`;
  for (let d = 1; d <= count; d++) {
    const a = awayOn(d);
    const cls = ["day"];
    if (dow(d) >= 5) cls.push("day--weekend");
    if (hol.has(d)) cls.push("day--holiday");
    if (a) cls.push("day--away");
    const note = [hol.get(d), a ? a.who + " is away" : ""].filter(Boolean).join(", ");
    html += `<button type="button" class="${cls.join(" ")}" data-d="${d}" ${a ? `style="--c:var(--${a.tone})"` : ""} aria-label="${esc(label(d))}${note ? ". " + esc(note) : ""}" aria-pressed="false" ${dow(d) >= 5 ? "disabled" : ""}>${d}</button>`;
  }
  grid.innerHTML = html;
  $("[data-away]").innerHTML = T.away.map((a) => `<li><span class="dot" style="background:var(--${a.tone})" aria-hidden="true"></span>${esc(a.who)} is away ${a.from} to ${a.to} ${monthName}</li>`).join("")
    + T.holidays.map((h) => `<li><span class="dot" style="background:var(--sky)" aria-hidden="true"></span>${h.d} ${monthName}: ${esc(h.name)}, not counted</li>`).join("");

  const left0 = T.allowance - T.taken;
  const sum = $("[data-sum]"), send = $("[data-send]"), stamp = $("[data-stamp]"), hint = $("[data-cal-hint]");
  $("[data-allow]").textContent = T.allowance;
  $("[data-taken]").textContent = T.taken;
  $("[data-left]").textContent = left0;
  let a = null, b = null, taken = T.taken, sent = false;
  const work = () => { if (a == null) return 0; const e = b ?? a; let n = 0; for (let d = Math.min(a, e); d <= Math.max(a, e); d++) if (isWork(d)) n++; return n; };
  const paint = () => {
    const lo = a == null ? null : Math.min(a, b ?? a), hi = a == null ? null : Math.max(a, b ?? a);
    $$(".day[data-d]", grid).forEach((el) => {
      const d = Number(el.dataset.d);
      const inR = lo != null && d >= lo && d <= hi && isWork(d);
      el.classList.toggle("is-in", inR);
      el.classList.toggle("is-edge", d === lo || d === hi);
      el.setAttribute("aria-pressed", String(inR));
    });
    const n = work();
    const left = T.allowance - taken - n;
    $("[data-left]").textContent = left;
    if (a == null) { sum.textContent = "No days picked yet."; send.disabled = true; return; }
    const hNote = lo != null ? [...hol.keys()].filter((d) => d >= lo && d <= hi).map((d) => ` (${d} ${monthName} is ${hol.get(d).toLowerCase()})`).join("") : "";
    sum.textContent = n === 0 ? "No working days in that range." : `${label(lo)}${hi !== lo ? " to " + label(hi) : ""}: ${n} working day${n === 1 ? "" : "s"}${hNote}.`;
    send.disabled = n === 0 || left < 0 || sent;
    if (left < 0) sum.textContent = `That is ${-left} day${left === -1 ? "" : "s"} more than Rui has left.`;
  };
  grid.addEventListener("click", (e) => {
    const el = e.target.closest(".day[data-d]");
    if (!el || el.disabled) return;
    if (sent) { sent = false; stamp.style.opacity = "0"; }
    const d = Number(el.dataset.d);
    if (a == null || b != null) { a = d; b = null; hint.textContent = "Now pick the last day."; }
    else { b = d; hint.textContent = "Pick again to start over."; }
    paint();
  });
  send.addEventListener("click", () => {
    const n = work();
    if (!n) return;
    sent = true; send.disabled = true;
    stamp.textContent = "Sent to Joel"; stamp.classList.add("is-pending");
    const m = M();
    const show = () => reduce || !m ? (stamp.style.opacity = "1", stamp.style.transform = "rotate(-10deg) scale(1)") : m.animate(stamp, { opacity: [0, 1], transform: ["rotate(-10deg) scale(1.4)", "rotate(-10deg) scale(1)"] }, { duration: 0.28, ease: EASE });
    show();
    sum.textContent = `Request sent: ${n} working day${n === 1 ? "" : "s"}. Waiting for Joel (sample).`;
    setTimeout(() => {
      stamp.textContent = "Approved"; stamp.classList.remove("is-pending");
      show();
      taken += n; a = null; b = null;
      $("[data-taken]").textContent = taken;
      paint();
      sum.textContent = `Approved by Joel. ${T.allowance - taken} days left this year (sample).`;
      send.disabled = true;
    }, 1500);
  });
  paint();
  // the days settle in as the card arrives
  const m = M();
  if (m && !reduce) {
    const days = $$(".day", grid);
    days.forEach((d) => { d.style.opacity = "0"; d.style.transform = "translateY(-10px)"; });
    m.inView(grid, () => days.forEach((d, i) => m.animate(d, { opacity: 1, transform: "translateY(0px)" }, { duration: 0.3, delay: i * 0.014, ease: EASE })), { margin: "0px 0px -15% 0px" });
  }
}

/* ---------- team ---------- */
const SKIN = ["#9C6644", "#F2CDA9", "#6B4428", "#E8B48F", "#C68B5E"];
function avatar(p, i) {
  const skin = SKIN[i % SKIN.length];
  return `<svg class="avatar" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="23.5" fill="var(--${p.tone})" stroke="var(--line)" stroke-width="2.5"/><path d="M11 44a15 13 0 0 1 30 0" fill="var(--wall)" stroke="var(--line)" stroke-width="2.5"/><circle cx="26" cy="22" r="8.5" fill="${skin}" stroke="var(--line)" stroke-width="2.5"/><path d="M17.5 22a8.5 8.5 0 0 1 17 0z" fill="var(--line)"/></svg>`;
}
function team() {
  const org = $("[data-org]");
  if (!org || !S.team) return;
  const P = S.team;
  const kids = (id) => P.filter((p) => p.parent === id);
  const idx = (p) => P.indexOf(p);
  const card = (p) => `<button type="button" class="pcard" data-id="${p.id}" data-team="${p.team}" aria-pressed="false">${p.isNew ? '<span class="pcard__new">New</span>' : ""}${avatar(p, idx(p))}<span class="pcard__name">${esc(p.name)}</span><span class="pcard__role">${esc(p.role)}</span></button>`;
  const root = P.find((p) => !p.parent);
  org.innerHTML = `<div class="org__lines" aria-hidden="true"></div><div>${card(root)}</div><div class="org__row">${kids(root.id).map((k) => `<div class="org__branch">${card(k)}<div class="org__kids">${kids(k.id).map(card).join("")}</div></div>`).join("")}</div>`;

  // connectors, measured from the cards
  const lines = $(".org__lines", org);
  let segs = [];
  const draw = () => {
    lines.innerHTML = "";
    segs = [];
    if (!window.matchMedia("(min-width: 1001px)").matches) return;
    const o = org.getBoundingClientRect();
    const box = (id) => { const r = $(`.pcard[data-id="${id}"]`, org).getBoundingClientRect(); return { cx: r.left - o.left + r.width / 2, top: r.top - o.top, bottom: r.bottom - o.top }; };
    const add = (cls, x, y, w, h, depth) => { const s = document.createElement("span"); s.className = "seg " + cls; Object.assign(s.style, { left: x + "px", top: y + "px", width: w + "px", height: h + "px" }); s.dataset.depth = depth; lines.appendChild(s); segs.push(s); };
    const link = (pid, depth) => {
      const ks = kids(pid);
      if (!ks.length) return;
      const pb = box(pid);
      const kb = ks.map((k) => box(k.id));
      const midY = (pb.bottom + kb[0].top) / 2;
      add("seg--v", pb.cx - 1.5, pb.bottom, 3, midY - pb.bottom, depth);
      const l = Math.min(...kb.map((k) => k.cx)), r = Math.max(...kb.map((k) => k.cx));
      if (r > l) add("seg--h", l, midY - 1.5, r - l + 3, 3, depth + 0.33);
      kb.forEach((k) => add("seg--v", k.cx - 1.5, midY, 3, k.top - midY, depth + 0.66));
      ks.forEach((k) => link(k.id, depth + 1));
    };
    link(root.id, 0);
    grow(lastP);
  };
  let lastP = reduce ? 1 : 0;
  const grow = (p) => {
    lastP = p;
    segs.forEach((s) => {
      const d = Number(s.dataset.depth);
      const t = reduce ? 1 : clamp01((p * 2.4) - d * 0.55);
      s.style.transform = s.classList.contains("seg--h") ? `scaleX(${t})` : `scaleY(${t})`;
    });
  };
  requestAnimationFrame(draw);
  window.addEventListener("resize", () => requestAnimationFrame(draw));
  document.fonts && document.fonts.ready.then(draw);
  const m = M();
  if (m && !reduce) m.scroll((p) => grow(p), { target: org, offset: ["start end", "center center"] });

  // filter chips
  const chips = $("[data-chips]");
  chips.innerHTML = S.teams.map((t, i) => `<button type="button" class="chip" data-t="${t.id}" aria-pressed="${i === 0}">${esc(t.label)}</button>`).join("");
  chips.addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (!b) return;
    $$(".chip", chips).forEach((c) => c.setAttribute("aria-pressed", String(c === b)));
    const t = b.dataset.t;
    $$(".pcard", org).forEach((c) => c.classList.toggle("is-dim", t !== "all" && c.dataset.team !== t && c.dataset.team !== "lead"));
  });

  // person detail
  const panel = $("[data-person]");
  const show = (id) => {
    const p = P.find((x) => x.id === id);
    const mgr = P.find((x) => x.id === p.parent);
    $$(".pcard", org).forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.id === id)));
    panel.innerHTML = `${avatar(p, idx(p))}<div><p class="person__name">${esc(p.name)}</p><p class="small muted">${esc(p.role)}</p></div><dl style="grid-column:1/-1"><div><dt>Reports to</dt><dd>${mgr ? esc(mgr.name.split(" ")[0]) : "Board"}</dd></div><div><dt>Since</dt><dd>${esc(p.since)}</dd></div><div><dt>Works from</dt><dd>${esc(p.place)}</dd></div></dl>`;
  };
  org.addEventListener("click", (e) => { const c = e.target.closest(".pcard"); if (c) show(c.dataset.id); });
  show("rui");
}

/* ---------- payroll ---------- */
function payroll() {
  const slip = $("[data-slip]");
  const P = S.payslip;
  if (!slip || !P) return;
  const net = P.lines.reduce((s, l) => s + l.amount, 0);
  slip.innerHTML = `<div class="slip__top"><span class="slip__k">Payslip, sample</span><span class="slip__k">${esc(P.period)}</span></div><p class="slip__who">${esc(P.name)}</p>
    <table><tbody>${P.lines.map((l) => `<tr><td>${esc(l.label)}</td><td>${money(l.amount)}</td></tr>`).join("")}<tr class="net"><td>Net pay</td><td>${money(net)}</td></tr></tbody></table>
    <p class="small" style="margin-top:.6rem">Paid ${esc(P.payday)}</p>`;
  const wrap = document.createElement("div");
  wrap.className = "slip-clip";
  slip.parentNode.insertBefore(wrap, slip);
  wrap.appendChild(slip);
  const m = M();
  if (m && !reduce) {
    // the payslip prints out of the slot in three short feeds, like a real printer, when the section arrives
    slip.style.transform = "translateY(-82%)";
    m.inView($("#payroll"), () => {
      m.animate(slip, { transform: ["translateY(-82%)", "translateY(-56%)", "translateY(-56%)", "translateY(-28%)", "translateY(-28%)", "translateY(0%)"] },
        { duration: 1.6, times: [0, 0.22, 0.38, 0.6, 0.76, 1], ease: "easeOut" });
    }, { margin: "0px 0px -25% 0px" });
  }

  const steps = $$("[data-run]");
  const btn = $("[data-runbtn]"), status = $("[data-runstatus]");
  let running = false;
  btn.addEventListener("click", () => {
    if (running) return;
    running = true;
    steps.forEach((s) => s.classList.remove("is-done"));
    status.textContent = "Building the draft from November's changes...";
    const texts = ["Draft ready: 9 people, 1 new starter.", "Checked by Lea, approved by Ines.", `Paid on ${P.payday} (sample). Rui's net pay ${money(net)}. Nothing was sent.`];
    steps.forEach((s, i) => setTimeout(() => {
      s.classList.add("is-done");
      status.textContent = texts[i];
      if (m && !reduce) m.animate(s, { transform: ["translateX(0px)", "translateX(8px)", "translateX(0px)"] }, { duration: 0.3, ease: EASE });
      if (i === steps.length - 1) { running = false; btn.textContent = "Run it again"; }
    }, reduce ? 0 : 650 * (i + 1)));
  });
}

/* ---------- pricing ---------- */
function pricing() {
  const el = $("[data-plans]");
  if (!el || !S.plans) return;
  const seats = $("[data-seats]"), out = $("[data-seats-out]");
  let yearly = false;
  el.innerHTML = S.plans.map((p) => `<article class="plan${p.featured ? " plan--featured" : ""}" data-plan="${p.id}">
    <h3 class="plan__name">${esc(p.name)}</h3><p class="plan__blurb">${esc(p.blurb)}</p>
    <p class="plan__price" data-total>€0</p><p class="plan__per" data-per></p>
    <ul class="plan__items" role="list">${p.items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
    <a class="button${p.featured ? "" : " button--quiet"}" href="onboarding.html" data-press>Start thirty days free</a></article>`).join("");
  const fmt = (n) => "€" + n.toLocaleString("en-GB", { maximumFractionDigits: n % 1 ? 2 : 0, minimumFractionDigits: n % 1 ? 2 : 0 });
  const update = () => {
    const n = Number(seats.value);
    out.textContent = n;
    S.plans.forEach((p) => {
      const card = $(`[data-plan="${p.id}"]`, el);
      const per = yearly ? Math.round(p.price * 10 / 12 * 100) / 100 : p.price;
      const total = Math.round(per * n * 100) / 100;
      $("[data-total]", card).innerHTML = `${fmt(total)}<small> a month</small>`;
      $("[data-per]", card).textContent = `${fmt(per)} per person a month for ${n} people${yearly ? ", billed yearly at " + fmt(p.price * n * 10) : ""}.`;
    });
  };
  seats.addEventListener("input", update);
  $$("[data-bill]").forEach((b) => b.addEventListener("click", () => {
    yearly = b.dataset.bill === "year";
    $$("[data-bill]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    update();
  }));
  update();
}

/* ---------- closing band ---------- */
function door() {
  const m = M();
  const leaf = $(".door__leaf");
  if (!leaf) return;
  if (reduce || !m) { leaf.style.transform = "scaleX(0.16)"; return; }
  m.scroll(m.animate(leaf, { transform: ["scaleX(1) skewY(0deg)", "scaleX(0.16) skewY(-10deg)"] }, { ease: "linear" }), { target: $(".close"), offset: ["start end", "center center"] });
}

hero();
files();
month();
timeoff();
team();
payroll();
pricing();
door();
