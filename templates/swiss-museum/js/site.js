/*
  site.js: behaviour and motion for Formhaus (Raster template). Every word comes from content.js.

  Motion budget (one purposeful behaviour per section)
    - Hero (anime.js, then Motion scroll): the four numerals of the year rise out of a baseline one by one, the
      green full stop lands last; as you scroll away the digits part at four different speeds, like type sliding
      out of a forme, and the gallery photograph drifts inside its frame.
    - Floor plan (Motion scroll, pinned; anime.js drawable): the visitor route draws itself across the plan as you
      scroll, each room fills green while you are in it and greys once passed, the room list and the
      "room 03 of 05, 30 min in" line follow.
    - What's on (Motion inView): each black rule draws from left to right, rows rise in turn; the tabs refilter the
      table and the rows rise again; hovering a row shows its photograph beside the pointer.
    - Collection (Motion scroll): the asymmetric grid's objects drift at three speeds; each opens its record.
    - Visit: today's row marked from the visitor's clock; timed tickets with days, full slots, steppers, total,
      errors and a held state.
    - Membership (Motion scroll): the bar under the green band fills as you pass it.
  Transform and opacity only (the plan route uses anime.js line drawing). Reduced motion: every state shows at once,
  nothing pins.
  Original work for Cardzo. MIT licence.
*/
import { initThemeToggle } from "../engine/motion/view-transitions.js";
import { animate as anime, svg, stagger as aStagger } from "../engine/vendor/anime/anime.esm.min.js";

const C = window.CONTENT;
const M = window.Motion;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const narrow = () => matchMedia("(max-width: 860px)").matches;
const EASE = [0.22, 1, 0.36, 1];
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const clamp01 = (x) => Math.min(1, Math.max(0, x));
const chf = (n) => "CHF " + n.toFixed(2);
const pad2 = (n) => String(n).padStart(2, "0");
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

if (!M) document.documentElement.classList.add("no-motion");
const live = !!M && !reduced;

function rise(root, items, opts = {}) {
  const r = typeof root === "string" ? $(root) : root;
  if (!r || !live) return;
  const els = (typeof items === "string" ? $$(items, r) : items).filter(Boolean);
  els.forEach((el) => el.setAttribute("data-rise", ""));
  M.inView(r, () => {
    M.animate(els, { opacity: [0, 1], transform: ["translateY(20px)", "translateY(0px)"] }, { duration: 0.42, ease: EASE, delay: M.stagger(opts.stagger || 0.06) });
  }, { amount: opts.amount || 0.15 });
}

/* Opening status from the visitor's clock ---------------------------------------------------- */
function status(now = new Date()) {
  const h = C.hours, d = now.getDay(), mins = now.getHours() * 60 + now.getMinutes();
  const toMin = (t) => { const [a, b] = t.split(":").map(Number); return a * 60 + b; };
  const today = h[d];
  if (today.open && mins < toMin(today.close)) {
    const before = mins < toMin(today.open);
    return { open: !before, label: before ? "Opens today" : "Open today", time: `${today.open} to ${today.close}`, note: before ? `Doors at ${today.open}` : today.note ? `${today.note}: until ${today.close}` : `Last entry ${String(toMin(today.close) / 60 - 1).padStart(2, "0")}:00` };
  }
  for (let i = 1; i < 8; i++) {
    const n = h[(d + i) % 7];
    if (n.open) return { open: false, label: today.open ? "Closed now" : "Closed today", time: `${n.open} to ${n.close}`, note: i === 1 ? "Open tomorrow" : `Open ${n.day}` };
  }
  return { open: false, label: "Closed", time: "", note: "" };
}

/* Shared --------------------------------------------------------------------------------------- */
function shared() {
  const m = C.museum;
  $$("[data-name]").forEach((el) => { el.textContent = m.name; });
  $$("[data-place]").forEach((el) => { el.textContent = m.place; });
  $$("[data-address]").forEach((el) => { el.innerHTML = m.address.map(esc).join("<br>"); });
  $$("[data-building]").forEach((el) => { el.textContent = m.building; });
  $$("[data-admission]").forEach((el) => { el.innerHTML = C.admission.map((a) => `${esc(a.short)}: ${a.price ? "CHF " + a.price : "free"}`).join("<br>"); });
  $$("[data-from]").forEach((el) => { el.textContent = "CHF " + Math.max(...C.admission.map((a) => a.price)); });
  $$("[data-footnote]").forEach((el) => { el.textContent = m.footnote; });
  $$("[data-email]").forEach((el) => { el.textContent = m.email; });
  $$("[data-email-link]").forEach((el) => { el.href = "mailto:" + m.email; });
  const st = status();
  $$("[data-today-line]").forEach((el) => { el.textContent = `${st.label}${st.time ? ", " + st.time : ""}`; });
  initThemeToggle($("[data-theme-toggle]"));

  const links = $$(".nav a[href^='#']");
  if (links.length && M) links.forEach((a) => {
    const sec = $(a.getAttribute("href"));
    if (sec) M.inView(sec, () => { links.forEach((l) => l.removeAttribute("aria-current")); a.setAttribute("aria-current", "true"); return () => a.removeAttribute("aria-current"); }, { amount: 0.3 });
  });

  const news = $("[data-news]");
  if (news) news.addEventListener("submit", (e) => {
    e.preventDefault();
    const inp = $("input", news), msg = $("[data-news-msg]", news);
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inp.value.trim());
    msg.classList.toggle("is-bad", !ok);
    inp.setAttribute("aria-invalid", ok ? "false" : "true");
    msg.textContent = ok ? "Signed up. The next letter goes out on the first of the month. Sample: nothing was sent." : "That email address looks incomplete.";
    if (ok) news.reset();
  });
}

/* Year numerals ---------------------------------------------------------------------------------- */
function year(el, text) {
  el.innerHTML = [...text].map((d) => `<span class="year__d"><span class="year__i">${esc(d)}</span></span>`).join("") + `<span class="year__dot" aria-hidden="true"></span>`;
  return $$(".year__d, .year__dot", el);
}

function hero() {
  const root = $("[data-hero]");
  if (!root) return;
  const cur = C.current;
  const parts = year($("[data-year]", root), cur.year);
  $("[data-year-text]", root).textContent = cur.year + ".";
  $("[data-title]", root).textContent = cur.title;
  $("[data-dates]", root).textContent = cur.dates;
  $("[data-intro]", root).textContent = cur.intro;
  const st = status(), box = $("[data-status]", root);
  box.classList.toggle("is-closed", !st.open);
  $("[data-status-label]", root).textContent = st.label;
  $("[data-status-time]", root).textContent = st.time;
  $("[data-status-note]", root).textContent = st.note;

  if (!live) return;
  const digits = parts.slice(0, -1), dot = parts[parts.length - 1];
  const inner = digits.map((d) => d.firstElementChild);
  inner.forEach((d) => { d.style.transform = "translateY(105%)"; });
  dot.style.opacity = "0";
  anime(inner, { translateY: ["105%", "0%"], duration: 620, delay: aStagger(110, { start: 120 }), ease: "outExpo" });
  anime(dot, { opacity: [0, 1], scale: [0.2, 1], duration: 360, delay: 120 + 110 * digits.length + 260, ease: "outBack(2)" });
  rise(root, [$(".hero__title", root), $(".chip", root), $(".hero__intro", root), $(".hero__cta", root)], { amount: 0.05 });

  // leaving: the digits part at four speeds, the photograph drifts in its frame
  const img = $("[data-hero-img] img", root);
  const speeds = [-0.9, -0.45, -1.2, -0.25];
  let started = false;
  setTimeout(() => { started = true; }, 1400);
  M.scroll((p) => {
    if (!started) return;
    digits.forEach((d, i) => { d.style.transform = `translateY(${speeds[i % 4] * p * 120}px)`; });
    img.style.transform = `translateY(${-10 * p}%)`;
  }, { target: root, offset: ["start start", "end start"] });
}

/* Floor plan (signature) --------------------------------------------------------------------------- */
function plan() {
  const root = $("[data-plan]");
  if (!root) return;
  const list = $("[data-rooms]", root);
  list.innerHTML = C.rooms.map((r) => `<li class="room"><span class="room__no lbl">${esc(r.no)}</span><p class="room__name">${esc(r.name)}</p><p class="room__text">${esc(r.text)}</p></li>`).join("");
  const rooms = $$(".room", list), fills = $$("[data-fills] rect", root), route = $("[data-route]", root);
  const nowEl = $("[data-plan-room]", root), minEl = $("[data-plan-min]", root);
  const cum = C.rooms.reduce((a, r, i) => (a.push((a[i - 1] || 0) + r.minutes), a), []);
  let cur = -1;
  const setRoom = (i) => {
    if (i === cur) return;
    cur = i;
    rooms.forEach((r, k) => r.classList.toggle("is-on", k === i));
    fills.forEach((f, k) => { f.classList.toggle("is-on", k === i); f.classList.toggle("is-done", k < i); });
    nowEl.textContent = pad2(i + 1);
    minEl.textContent = String(cum[i]);
  };
  if (!live || narrow()) { setRoom(2); return; }
  root.classList.add("is-live");
  route.classList.add("is-drawable");
  const [draw] = svg.createDrawable(route);
  draw.setAttribute("draw", "0 0");
  setRoom(0);
  M.scroll((p) => {
    const q = clamp01((p - 0.04) / 0.9);
    draw.setAttribute("draw", `0 ${q.toFixed(4)}`);
    setRoom(Math.min(C.rooms.length - 1, Math.floor(q * C.rooms.length)));
  }, { target: root, offset: ["start start", "end end"] });
}

/* What's on ---------------------------------------------------------------------------------------- */
function whatsOn() {
  const body = $("[data-on]");
  if (!body) return;
  const peek = $("[data-peek]"), pimg = $("[data-peek-img]"), sec = $("#on");
  const label = { now: "Now", next: "Next", past: "Past" };
  let drawn = false;
  const render = (f) => {
    const rows = C.exhibitions.filter((x) => f === "all" || x.status === f);
    body.innerHTML = rows.length ? rows.map((x) => {
      const tag = x.href ? "a" : "div";
      return `<${tag} class="ex" role="row"${x.href ? ` href="${esc(x.href)}"` : ""} data-img="${esc(x.img)}">
        <span class="ex__dates lbl" role="cell">${esc(x.dates)}</span>
        <span class="ex__title" role="cell">${esc(x.title)}<span class="ex__line">${esc(x.line)}</span>${x.href ? '<span class="ex__more lbl">Room guide</span>' : ""}</span>
        <span class="ex__where lbl" role="cell">${esc(x.where)}</span>
        <span class="pill pill--${esc(x.status)} lbl" role="cell">${label[x.status]}</span>
      </${tag}>`;
    }).join("") : `<p class="on__empty lbl">Nothing in this list yet.</p>`;
    if (drawn || !live) $$(".ex", body).forEach((r) => r.classList.add("is-drawn"));
    if (live) {
      const ex = $$(".ex", body);
      M.animate(ex, { opacity: [0, 1], transform: ["translateY(12px)", "translateY(0px)"] }, { duration: 0.32, ease: EASE, delay: M.stagger(0.05) });
    }
  };
  render("all");
  $$("[data-filter]").forEach((t) => t.addEventListener("click", () => {
    $$("[data-filter]").forEach((x) => x.setAttribute("aria-selected", String(x === t)));
    render(t.dataset.filter);
  }));
  // each black rule draws from left to right once as the table enters (CSS transition on the rule's scaleX)
  if (live) {
    M.inView(body, () => {
      drawn = true;
      $$(".ex", body).forEach((r, i) => { r.style.setProperty("--d", i * 70 + "ms"); r.classList.add("is-drawn"); });
    }, { amount: 0.2 });
  }
  // the photograph beside the pointer
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  let shown = false;
  body.addEventListener("pointermove", (e) => {
    const row = e.target.closest(".ex");
    if (!row) { if (shown) { peek.style.opacity = "0"; shown = false; } return; }
    if (pimg.getAttribute("src") !== row.dataset.img) pimg.src = row.dataset.img;
    const r = sec.getBoundingClientRect();
    peek.style.transform = `translate(${e.clientX - r.left + 24}px, ${e.clientY - r.top - 90}px)`;
    if (!shown) { peek.style.opacity = "1"; shown = true; }
  });
  body.addEventListener("pointerleave", () => { peek.style.opacity = "0"; shown = false; });
}

/* Collection --------------------------------------------------------------------------------------- */
function collection() {
  const grid = $("[data-objects]");
  if (!grid) return;
  grid.innerHTML = C.collection.map((o, i) => `<figure class="obj obj--${i}" data-obj="${i}">
      <button type="button" aria-label="Open the record for ${esc(o.title)}, ${esc(o.acc)}">
        <div class="obj__img"><img src="${esc(o.src)}" width="${o.w}" height="${o.h}" loading="lazy" alt="${esc(o.title)}"></div>
      </button>
      <figcaption class="obj__cap"><span class="obj__title">${esc(o.title)}</span><span class="obj__acc lbl">${esc(o.acc)}</span><span class="obj__meta lbl">${esc(o.room)}, ${esc(o.year)}</span></figcaption>
    </figure>`).join("");
  const dlg = $("[data-record]");
  grid.addEventListener("click", (e) => {
    const f = e.target.closest("[data-obj]");
    if (!f || !e.target.closest("button")) return;
    const o = C.collection[+f.dataset.obj];
    const im = $("[data-record-img]", dlg);
    im.src = o.src; im.alt = o.title;
    $("[data-record-acc]", dlg).textContent = `Accession ${o.acc}`;
    $("[data-record-title]", dlg).textContent = o.title;
    $("[data-record-text]", dlg).textContent = o.text;
    $("[data-record-dl]", dlg).innerHTML = [["Date", o.year], ["Material", o.material], ["Size", o.size], ["On view", o.room]].map(([k, v]) => `<dt class="lbl">${k}</dt><dd>${esc(v)}</dd>`).join("");
    dlg.showModal();
    if (live) M.animate($(".record__in", dlg), { opacity: [0, 1], transform: ["translateY(16px)", "translateY(0px)"] }, { duration: 0.28, ease: EASE });
  });
  $("[data-record-close]", dlg).addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });

  if (!live || narrow()) return;
  const rates = [-40, 50, 10, 70, -20];
  $$(".obj", grid).forEach((o, i) => {
    M.scroll((p) => { o.style.transform = `translateY(${rates[i] * (0.5 - p)}px)`; }, { target: o, offset: ["start end", "end start"] });
  });
  rise(".coll__head", ".coll__head > *");
}

/* Visit: hours, prices, tours, tickets ---------------------------------------------------------------- */
function visit() {
  const hb = $("[data-hours] tbody");
  if (!hb) return;
  const d = new Date().getDay();
  const order = [1, 2, 3, 4, 5, 6, 0];
  hb.innerHTML = order.map((i) => { const h = C.hours[i]; return `<tr class="${i === d ? "is-today" : ""}"><td>${esc(h.day)}</td><td>${h.open ? `${h.open} to ${h.close}${h.note ? " (" + esc(h.note.toLowerCase()) + ")" : ""}` : "Closed"}</td></tr>`; }).join("");
  $("[data-prices] tbody").innerHTML = C.admission.map((a) => `<tr><td>${esc(a.label)}</td><td>${a.price ? chf(a.price) : "Free"}</td></tr>`).join("");
  $("[data-tours]").innerHTML = C.tours.map((t) => `<li><span class="lbl">${esc(t.day)}</span><span class="lbl">${esc(t.time)}</span><span>${esc(t.text)}</span></li>`).join("");
  tickets();
}

function tickets() {
  const form = $("[data-tix]");
  if (!form) return;
  const days = [], start = new Date(); start.setHours(0, 0, 0, 0);
  for (let i = 0; days.length < 6 && i < 14; i++) {
    const dt = new Date(start); dt.setDate(start.getDate() + i);
    if (C.hours[dt.getDay()].open) days.push(dt);
  }
  const daysEl = $("[data-days]", form), slotsEl = $("[data-slots]", form), qtyEl = $("[data-qty]", form);
  daysEl.innerHTML = days.map((dt, i) => `<span class="opt"><input type="radio" name="day" id="d${i}" value="${i}"${i === 0 ? " checked" : ""}><label for="d${i}">${DAYS[dt.getDay()]} ${dt.getDate()}<small>${MONTHS[dt.getMonth()]}${i === 0 && dt.getTime() === start.getTime() ? ", today" : ""}</small></label></span>`).join("");
  const counts = Object.fromEntries(C.admission.map((a) => [a.id, a.id === "adult" ? 1 : 0]));
  qtyEl.innerHTML = C.admission.map((a) => `<div class="qty__row"><p class="qty__name">${esc(a.label)}<span class="qty__price lbl">${a.price ? chf(a.price) : "Free"}</span></p>
    <div class="step" role="group" aria-label="${esc(a.label)} tickets"><button type="button" data-dec="${a.id}" aria-label="One fewer">-</button><output data-n="${a.id}" aria-live="polite">${counts[a.id]}</output><button type="button" data-inc="${a.id}" aria-label="One more">+</button></div></div>`).join("");

  // a deterministic "full" pattern per day, so the sample looks lived in
  const slotsFor = (dt) => {
    const h = C.hours[dt.getDay()], open = +h.open.slice(0, 2), close = +h.close.slice(0, 2);
    const now = new Date(), isToday = dt.toDateString() === now.toDateString();
    const out = [];
    for (let t = open; t < close; t++) {
      const seed = (dt.getDate() * 7 + t * 3) % 11;
      const past = isToday && t <= now.getHours();
      out.push({ t: pad2(t) + ":00", full: seed === 2 || seed === 7, past, left: 4 + ((seed * 5) % 17) });
    }
    return out;
  };
  const renderSlots = () => {
    const dt = days[+$("input[name=day]:checked", form).value];
    const s = slotsFor(dt);
    const firstFree = s.findIndex((x) => !x.full && !x.past);
    slotsEl.innerHTML = s.map((x, i) => `<span class="opt"><input type="radio" name="slot" id="s${i}" value="${x.t}"${x.full || x.past ? " disabled" : ""}${i === firstFree ? " checked" : ""}><label for="s${i}">${x.t}<small>${x.past ? "Past" : x.full ? "Full" : x.left + " left"}</small></label></span>`).join("") || `<p class="lbl muted">No times left on this day.</p>`;
  };
  const total = () => C.admission.reduce((s, a) => s + a.price * counts[a.id], 0);
  const sync = () => {
    C.admission.forEach((a) => {
      $(`[data-n="${a.id}"]`, form).textContent = counts[a.id];
      $(`[data-dec="${a.id}"]`, form).disabled = counts[a.id] === 0;
      $(`[data-inc="${a.id}"]`, form).disabled = counts[a.id] >= 8;
    });
    $("[data-tix-sum]", form).textContent = chf(total());
  };
  renderSlots(); sync();
  daysEl.addEventListener("change", renderSlots);
  qtyEl.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const id = b.dataset.inc || b.dataset.dec;
    counts[id] = Math.max(0, Math.min(8, counts[id] + (b.dataset.inc ? 1 : -1)));
    sync();
    if (live) M.animate($(`[data-n="${id}"]`, form), { transform: ["translateY(-4px)", "translateY(0px)"], opacity: [0.4, 1] }, { duration: 0.2, ease: EASE });
  });
  const err = $("[data-tix-err]", form), done = $("[data-tix-done]", form), go = $("[data-tix-go]", form);
  const sets = $$(".tix__set, .tix__total", form);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const slot = $("input[name=slot]:checked", form);
    const grown = counts.adult + counts.reduced, people = grown + counts.child;
    let msg = "";
    if (!slot) msg = "Choose an arrival time.";
    else if (!people) msg = "Add at least one ticket.";
    else if (counts.child && !grown) msg = "Children under 16 visit with an adult.";
    err.hidden = !msg; err.textContent = msg;
    if (msg) return;
    go.textContent = "Holding"; go.setAttribute("aria-busy", "true");
    setTimeout(() => {
      go.removeAttribute("aria-busy"); go.textContent = "Hold these tickets"; go.hidden = true;
      const dt = days[+$("input[name=day]:checked", form).value];
      $("[data-tix-ref]", form).textContent = "FH-" + pad2(dt.getDate()) + slot.value.replace(":", "") + "-" + people;
      $("[data-tix-summary]", form).textContent = `${DAYS[dt.getDay()]} ${dt.getDate()} ${MONTHS[dt.getMonth()]}, arrive at ${slot.value}. ${people} ${people === 1 ? "ticket" : "tickets"}, ${chf(total())}. Pay at the desk or online.`;
      sets.forEach((s) => { s.hidden = true; });
      $("[data-tix-step]", form).textContent = "2";
      done.hidden = false; done.focus();
      if (live) M.animate(done, { opacity: [0, 1], transform: ["translateY(10px)", "translateY(0px)"] }, { duration: 0.28, ease: EASE });
    }, 700);
  });
  $("[data-tix-again]", form).addEventListener("click", () => {
    sets.forEach((s) => { s.hidden = false; }); done.hidden = true; go.hidden = false; err.hidden = true;
    $("[data-tix-step]", form).textContent = "1";
  });
}

/* Membership -------------------------------------------------------------------------------------- */
function friends() {
  const t = $("[data-tiers]");
  if (!t) return;
  t.innerHTML = C.friends.map((f) => `<div class="tier"><p class="tier__name">${esc(f.name)}</p><p class="tier__price">CHF ${f.price}<small>${esc(f.per)}</small></p><ul role="list">${f.items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul><a class="btn" href="mailto:${esc(C.museum.email)}?subject=${encodeURIComponent("Membership: " + f.name)}">Join as ${esc(f.name.toLowerCase())}</a></div>`).join("");
  rise("[data-friends]", ".friends__head > *, .tier");
  const bar = $("[data-friends-bar]");
  if (live) M.scroll((p) => { bar.style.transform = `scaleX(${Math.max(0.02, p)})`; }, { target: $("[data-friends]"), offset: ["start end", "end end"] });
  else bar.style.transform = "scaleX(1)";
}

/* Exhibition page: the room guide ------------------------------------------------------------------- */
function guide() {
  const list = $("[data-guide]");
  if (!list) return;
  const cur = C.current;
  year($("[data-year]"), cur.year);
  $$("[data-title]").forEach((el) => { el.textContent = cur.title; });
  $$("[data-dates]").forEach((el) => { el.textContent = cur.dates; });
  $$("[data-intro]").forEach((el) => { el.textContent = cur.intro; });
  $$("[data-cat]").forEach((el) => { el.textContent = cur.catalogue; });
  const objs = C.collection;
  const byRoom = (no) => objs.filter((o) => o.room === "Room " + no);
  list.innerHTML = C.rooms.map((r) => {
    const o = byRoom(r.no)[0];
    return `<article class="gr" data-gr="${esc(r.no)}">
      <p class="gr__hd lbl"><span>Room ${esc(r.no)}</span><span>About ${r.minutes} min</span></p>
      <h2>${esc(r.name)}</h2>
      <p>${esc(r.text)}</p>
      ${!o && r.img ? `<figure class="gr__fig"><div class="obj__img"><img src="${esc(r.img)}" alt="${esc(r.cap)}" loading="lazy"></div><figcaption class="obj__cap"><span class="obj__title">${esc(r.cap)}</span><span class="obj__acc lbl">Room ${esc(r.no)}</span></figcaption></figure>` : ""}
      ${o ? `<figure class="gr__fig"><div class="obj__img"><img src="${esc(o.src)}" alt="${esc(o.title)}" loading="lazy"></div><figcaption class="obj__cap"><span class="obj__title">${esc(o.title)}</span><span class="obj__acc lbl">${esc(o.acc)}</span><span class="obj__meta lbl">${esc(o.year)}, ${esc(o.material)}</span></figcaption></figure>` : ""}
    </article>`;
  }).join("");
  $("[data-tours-x]").innerHTML = C.tours.map((t) => `<li><span class="lbl">${esc(t.day)}</span><span class="lbl">${esc(t.time)}</span><span>${esc(t.text)}</span></li>`).join("");
  const no = $("[data-guide-no]"), bar = $("[data-guide-bar]"), nm = $("[data-guide-name]");
  const arts = $$(".gr", list);
  const setNo = (i) => { no.textContent = C.rooms[i].no; nm.textContent = C.rooms[i].name; };
  setNo(0);
  if (!M) return;
  arts.forEach((a, i) => M.inView(a, () => setNo(i), { amount: 0.5 }));
  if (live) {
    M.scroll((p) => { bar.style.transform = `scaleX(${p})`; }, { target: list, offset: ["start center", "end center"] });
    arts.forEach((a) => rise(a, [...a.children]));
    const ds = $$(".year__i");
    anime(ds, { translateY: ["105%", "0%"], duration: 600, delay: aStagger(100), ease: "outExpo" });
  } else bar.style.transform = "scaleX(1)";
}

function lost() {
  const y = $("[data-lost]");
  if (!y) return;
  year(y, "404");
  y.querySelector(".year__dot").remove();
  const ds = $$(".year__i", y);
  if (!live) return;
  // the numerals try to take their places, one is missing: the 0 keeps falling back
  anime(ds, { translateY: ["105%", "0%"], duration: 600, delay: aStagger(120), ease: "outExpo" });
  anime(ds[1], { translateY: ["0%", "105%", "0%"], duration: 1800, delay: 1600, loop: true, loopDelay: 1400, ease: "inOutQuad" });
}

shared();
hero();
plan();
whatsOn();
collection();
visit();
friends();
guide();
lost();
rise("#on .on__head", ".on__head > *");
rise(".visit", ".visit__head > *, .visit__info > *, .tix");
rise(".foot", ".foot__grid > *");
rise(".plan__head", ".plan__head > *");
