/*
  site.js: The Brass Chair's behaviour and motion, on top of pages that read in full without it.

  One tool per job:
    - Motion 14.6.0 (window.Motion) runs UI motion: the barber pole's turning stripes (they speed up while
      you scroll and settle back after), section entrances, tab and slot changes.
    - anime.js 4.5.0 runs the sequences: the hero headline setting line by line with the mustard swipe drawn
      under SHAVES, the door sign swinging on its string, and the signature ticket that prints out of the
      counter slot and gets stamped.
    - Scroll (Motion inView + scroll, js/scroll-motion.js): sections arrive once as they enter; the hero
      photo sinks in its pill and the pole lifts away as the hero leaves; the price columns settle onto
      the board; a colour disc drifts behind each barber; the booking step numbers swell as you reach
      them; the shave-brush snap drifts in its frame; the door sign drops on its strings; the gift line
      slides in. Services: the title lifts away, rules rise. 404: the pole floats up.
  Transform and opacity only, wall-clock timing. Reduced motion: the pole stands still, the ticket and sign
  simply appear.
*/
import { animate as aAnimate, createTimeline, stagger as aStagger } from "../vendor/anime/anime.esm.min.js";
import { initThemeToggle } from "../engine/motion/view-transitions.js";
import { rise, linked, parallax } from "./scroll-motion.js";
import { HOURS, DAY_NAMES, SERVICES, BARBERS, CURRENCY } from "./content.js";

const M = window.Motion;
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const EASE = [0.22, 1, 0.36, 1];
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const toMin = (hm) => { const [h, m] = hm.split(":").map(Number); return h * 60 + m; };
const hm = (mins) => `${String(Math.floor(mins / 60)).padStart(2, "0")}:${String(mins % 60).padStart(2, "0")}`;

initThemeToggle($("[data-theme-toggle]"));

/* Header and phone menu. ---------------------------------------------------------------------------- */
const mast = $("#masthead");
const onScroll = () => mast && mast.classList.toggle("is-solid", window.scrollY > 40);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });
const menuBtn = $("[data-menu]");
if (menuBtn) {
  const nav = $(".nav");
  const set = (open) => { menuBtn.setAttribute("aria-expanded", String(open)); nav.classList.toggle("is-open", open); };
  menuBtn.addEventListener("click", () => set(menuBtn.getAttribute("aria-expanded") !== "true"));
  $$(".nav a").forEach((a) => a.addEventListener("click", () => set(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") set(false); });
}

/* Entrances (Motion). ------------------------------------------------------------------------------- */
function show(el, delay = 0) {
  el.style.animation = "none";
  if (reduced || !M) { el.style.opacity = 1; return; }
  M.animate(el, { opacity: [0, 1], y: [18, 0] }, { duration: 0.45, delay, ease: EASE });
}
const io = M && M.inView ? null : new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } });
}, { rootMargin: "0px 0px -8% 0px" });
const watch = (root = document) => $$("[data-reveal]", root).forEach((el) => {
  if (io) io.observe(el);
  else M.inView(el, () => { show(el); }, { margin: "0px 0px -8% 0px", amount: 0 });
});
watch();

/* Open now: the strip, the door sign and the hours table, from the visitor's own clock. ------------- */
const now = new Date();
const today = now.getDay();
const nowMin = now.getHours() * 60 + now.getMinutes();
const todayHours = HOURS[today];
const isOpen = !!todayHours && nowMin >= toMin(todayHours[0]) && nowMin < toMin(todayHours[1]);
function nextOpening() {
  for (let k = 0; k < 8; k++) {
    const d = (today + k) % 7, h = HOURS[d];
    if (h && (k > 0 || nowMin < toMin(h[0]))) return `${k === 0 ? "today" : k === 1 ? "tomorrow" : DAY_NAMES[d]} at ${h[0]}`;
  }
  return "soon";
}
const strip = $("[data-openstrip]");
if (strip) {
  strip.classList.toggle("is-open", isOpen);
  $("[data-open-text]", strip).textContent = isOpen
    ? `Open now until ${todayHours[1]}. One chair kept for walk-ins.`
    : `Closed now. We open ${nextOpening()}.`;
}
const sign = $("[data-sign]");
if (sign) {
  $("[data-sign-state]").textContent = isOpen ? "Open" : "Closed";
  sign.classList.toggle("is-closed", !isOpen);
  const order = [2, 3, 4, 5, 6, 0, 1];
  $("[data-hours]").insertAdjacentHTML("beforeend", "<tbody>" + order.map((d) => {
    const h = HOURS[d];
    return `<tr class="${d === today ? "today" : ""}"><th scope="row">${DAY_NAMES[d]}</th><td>${h ? `${h[0]} to ${h[1]}` : "Closed"}</td></tr>`;
  }).join("") + "</tbody>");
  if (!reduced) {
    new IntersectionObserver(([e], obs) => {
      if (!e.isIntersecting) return;
      obs.disconnect();
      aAnimate(sign, { rotate: [7, -4.5, 2.5, -1.2, 0], duration: 2400, ease: "outQuad" });
    }, { threshold: 0.4 }).observe(sign);
  }
}

/* The barber pole (Motion): a slow turn that quickens while you scroll. --------------------------- */
$$("[data-stripes]").forEach((stripes) => {
  if (reduced || !M) return;
  const turn = M.animate(stripes, { y: [0, 104] }, { duration: 2.4, repeat: Infinity, ease: "linear" });
  let lastY = window.scrollY, settle;
  window.addEventListener("scroll", () => {
    const v = Math.min(6, 1 + Math.abs(window.scrollY - lastY) / 18);
    lastY = window.scrollY;
    turn.speed = v;
    clearTimeout(settle);
    settle = setTimeout(() => { turn.speed = 1; }, 160);
  }, { passive: true });
});

/* Hero (anime.js): the four lines set one after another, then the swipe is drawn under SHAVES. ------- */
const lns = $$("[data-ln]");
const rises = $$("[data-rise]");
const swipe = $(".swipe");
if (lns.length) {
  [...lns, ...rises].forEach((el) => (el.style.animation = "none"));
  if (reduced) {
    [...lns, ...rises].forEach((el) => (el.style.opacity = 1));
  } else {
    if (swipe) swipe.style.setProperty("--swipe", 0);
    const tl = createTimeline({ defaults: { ease: "outExpo" } });
    tl.add(lns, { opacity: [0, 1], translateX: ["-0.25em", 0], duration: 900, delay: aStagger(110) }, 60)
      .add(rises, { opacity: [0, 1], translateY: [16, 0], duration: 700, delay: aStagger(90) }, 520);
    if (swipe) {
      const o = { s: 0 };
      tl.add(o, { s: 1, duration: 650, ease: "outQuart", onUpdate: () => swipe.style.setProperty("--swipe", o.s.toFixed(3)) }, 700);
    }
    $$("[data-disc]").forEach((d, i) => aAnimate(d, { scale: [0.6, 1], opacity: [0, 1], duration: 900, delay: 300 + i * 120, ease: "outBack(1.4)" }));
  }
} else {
  rises.forEach((el, i) => show(el, 0.06 * i));
}

/* No. 01 The price board: one column per group, from content.js. ---------------------------------- */
const board = $("[data-board]");
if (board) {
  const groups = [...new Set(SERVICES.map((s) => s.group))];
  const tones = ["oxblood", "mustard", "teal"];
  board.innerHTML = groups.map((g, i) => `
    <div class="board-col">
      <h3 class="board-col__head"><span class="sq" style="background:var(--${tones[i % 3]})" aria-hidden="true"></span>${g}</h3>
      ${SERVICES.filter((s) => s.group === g).map((s) => `
      <div class="price"><span class="price__name">${s.name}</span><span class="price__dots" aria-hidden="true"></span><span class="price__cost">${CURRENCY}${s.price}</span><p class="price__note">${s.note} <span class="price__mins">${s.mins} min</span></p></div>`).join("")}
    </div>`).join("");
  if (!reduced && M) {
    new IntersectionObserver(([e], obs) => {
      if (!e.isIntersecting) return; obs.disconnect();
      M.animate($$(".price", board), { opacity: [0, 1], y: [10, 0] }, { duration: 0.3, delay: M.stagger(0.05), ease: EASE });
    }, { threshold: 0.2 }).observe(board);
  }
}

/* No. 02 The barbers. -------------------------------------------------------------------------------- */
const barbersEl = $("[data-barbers]");
if (barbersEl) {
  const short = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  barbersEl.innerHTML = BARBERS.map((b) => `
    <li class="barber" data-reveal>
      <div class="barber__media"><span class="disc disc--${b.tone}" style="background:var(--${b.tone})" aria-hidden="true"></span><img src="${b.img}" width="640" height="820" alt="${b.alt}" loading="lazy"></div>
      <p class="barber__chair">${b.chair}</p>
      <h3>${b.name}</h3>
      <p>${b.known}</p>
      <p class="days" aria-label="Works ${b.days.map((d) => DAY_NAMES[d]).join(", ")}">${[2, 3, 4, 5, 6].map((d) => `<span class="${b.days.includes(d) ? "on" : ""}" aria-hidden="true">${short[d]}</span>`).join("")}</p>
    </li>`).join("");
  watch(barbersEl);
}

/* No. 03 Book a chair, and the ticket that prints (the signature). ------------------------------------ */
const booker = $("[data-booker]");
if (booker) {
  const svcBox = $("[data-pick-service]"), barberBox = $("[data-pick-barber]"), dayBox = $("[data-pick-day]"), timeBox = $("[data-pick-time]");
  const note = $("[data-slot-note]"), msg = $("[data-book-msg]");
  const pick = (name, value, label, sub = "", checked = false) =>
    `<label class="pick"><input type="radio" name="${name}" value="${value}" ${checked ? "checked" : ""}><b>${label}</b>${sub ? `<small>${sub}</small>` : ""}</label>`;
  const popular = ["cut", "fade", "shave", "beard", "kids"];
  svcBox.innerHTML = SERVICES.filter((s) => popular.includes(s.id)).map((s, i) => pick("service", s.id, s.name, `${s.mins} min, ${CURRENCY}${s.price}`, i === 0)).join("");
  barberBox.innerHTML = pick("barber", "any", "Whoever is free", "", true) + BARBERS.map((b) => pick("barber", b.id, b.name, b.chair)).join("");

  // A small, stable "taken" pattern so the grid looks like a real week (sample data, not a live diary).
  const taken = (key) => { let h = 0; for (const c of key) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h % 5 === 0 || h % 7 === 0; };
  const days = [];
  for (let k = 0; k < 10 && days.length < 6; k++) {
    const d = new Date(now); d.setDate(now.getDate() + k);
    if (HOURS[d.getDay()]) days.push(d);
  }
  const val = (n) => (booker.elements[n] && booker.elements[n].value) || "";

  const paintDays = () => {
    const b = val("barber");
    const keep = val("day");
    dayBox.innerHTML = days.map((d, i) => {
      const works = b === "any" || BARBERS.find((x) => x.id === b).days.includes(d.getDay());
      const key = d.toISOString().slice(0, 10);
      return `<label class="pick"><input type="radio" name="day" value="${key}" ${works ? "" : "disabled"} ${key === keep && works ? "checked" : ""}><b>${d.toLocaleDateString("en-GB", { weekday: "short" })}</b><small>${d.getDate()} ${d.toLocaleDateString("en-GB", { month: "short" })}</small></label>`;
    }).join("");
    if (!val("day")) { const first = $("input:not(:disabled)", dayBox); if (first) first.checked = true; }
  };
  const paintTimes = () => {
    const key = val("day"); const svc = SERVICES.find((s) => s.id === val("service"));
    if (!key || !svc) { timeBox.innerHTML = ""; return; }
    const d = new Date(key + "T12:00:00");
    const [o, c] = HOURS[d.getDay()].map(toMin);
    const isToday = d.toDateString() === now.toDateString();
    let html = "", free = 0;
    for (let t = o; t + svc.mins <= c; t += 30) {
      const gone = (isToday && t <= nowMin + 30) || taken(`${key}${t}${val("barber")}`);
      if (!gone) free++;
      html += `<label class="pick"><input type="radio" name="time" value="${t}" ${gone ? "disabled" : ""}><b>${hm(t)}</b></label>`;
    }
    timeBox.innerHTML = html;
    note.textContent = free ? "Crossed-out times are taken (sample diary)." : "Nothing left that day. Try another day, or walk in.";
    if (!reduced && M) M.animate($$(".pick", timeBox), { opacity: [0, 1], scale: [0.96, 1] }, { duration: 0.22, delay: M.stagger(0.012), ease: EASE });
  };
  paintDays(); paintTimes();
  booker.addEventListener("change", (e) => {
    if (e.target.name === "barber") { paintDays(); paintTimes(); }
    if (e.target.name === "day" || e.target.name === "service") paintTimes();
    msg.textContent = ""; msg.classList.remove("is-error");
  });

  const ticket = $("[data-ticket]"), empty = $("[data-ticket-empty]");
  booker.addEventListener("submit", (e) => {
    e.preventDefault();
    const who = booker.elements.who;
    if (!val("time")) { msg.textContent = "Pick a time first."; msg.classList.add("is-error"); timeBox.querySelector("input:not(:disabled)")?.focus(); return; }
    if (!who.value.trim()) { msg.textContent = "Add your first name so we know who to call."; msg.classList.add("is-error"); who.setAttribute("aria-invalid", "true"); who.focus(); return; }
    who.removeAttribute("aria-invalid");
    const svc = SERVICES.find((s) => s.id === val("service"));
    const b = val("barber");
    const d = new Date(val("day") + "T12:00:00");
    const t = Number(val("time"));
    $("[data-t-what]").textContent = svc.name;
    $("[data-t-with]").textContent = b === "any" ? "Whoever is free" : BARBERS.find((x) => x.id === b).name;
    $("[data-t-day]").textContent = d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
    $("[data-t-time]").textContent = `${hm(t)} to ${hm(t + svc.mins)}`;
    $("[data-t-price]").textContent = `${CURRENCY}${svc.price}, pay in the shop`;
    $("[data-t-name]").textContent = `For ${who.value.trim()}`;
    $("[data-t-ref]").textContent = `No. ${String(1000 + ((t * 7 + d.getDate() * 13) % 9000)).padStart(4, "0")}`;
    msg.textContent = "Printed. See you in the chair.";
    printTicket();
  });

  function printTicket() {
    empty.hidden = true;
    ticket.hidden = false;
    const stamp = $("[data-t-stamp]");
    if (reduced) { stamp.style.opacity = 1; return; }
    stamp.style.opacity = 0;
    const tl = createTimeline();
    tl.add(ticket, { translateY: ["-104%", "-62%"], duration: 520, ease: "outQuad" })
      .add(ticket, { translateY: ["-62%", "-30%"], duration: 380, ease: "outQuad" }, "+=120")
      .add(ticket, { translateY: ["-30%", "0%"], duration: 560, ease: "outBack(1.2)" }, "+=110")
      .add(stamp, { opacity: [0, 1], scale: [1.8, 1], rotate: [-20, -12], duration: 360, ease: "outQuart" }, "+=140");
  }
}

/* Film: plays only on screen, never under reduced motion. --------------------------------------------- */
const video = $("[data-video]");
if (video && !reduced) {
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { video.preload = "auto"; video.play().catch(() => {}); } else video.pause();
  }, { rootMargin: "200px 0px" }).observe(video);
}

/* Gift card form. ---------------------------------------------------------------------------------------- */
const gift = $("[data-gift]");
if (gift) {
  const input = $("input", gift), msg = $("[data-gift-msg]");
  gift.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!input.value.trim() || !input.checkValidity()) { input.setAttribute("aria-invalid", "true"); msg.textContent = "That email does not look right yet."; input.focus(); return; }
    input.removeAttribute("aria-invalid");
    msg.textContent = "Done. In a real shop the card would arrive in a minute. (Sample form, nothing was sent.)";
    gift.reset();
  });
}

/* Services page: full tables from content.js. ------------------------------------------------------------- */
const svcPage = $("[data-svc-tables]");
if (svcPage) {
  const groups = [...new Set(SERVICES.map((s) => s.group))];
  svcPage.innerHTML = groups.map((g) => `
    <table class="svc-table" data-reveal><caption>${g}</caption>
      <thead><tr><th scope="col">Service</th><th scope="col">What happens</th><th scope="col">Time</th><th scope="col">Price</th></tr></thead>
      <tbody>${SERVICES.filter((s) => s.group === g).map((s) => `<tr><th scope="row">${s.name}</th><td>${s.note}</td><td>${s.mins} min</td><td>${CURRENCY}${s.price}</td></tr>`).join("")}</tbody>
    </table>`).join("");
  watch(svcPage);
}
const footHours = $("[data-foot-hours]");
if (footHours) footHours.textContent = isOpen ? `Open now until ${todayHours[1]}. Tuesday to Saturday, closed Sunday and Monday.` : `Closed now, open ${nextOpening()}. Tuesday to Saturday.`;

/* Scroll story (Motion scroll): one behaviour per section, never on an element anime.js, the reveal or a
   CSS transform already moves (the photo inside the pill moves, not the pill; the wrap, not the sign). */
function scrollStory() {
  rise(".sec-head .tag, .sec-head__aside, .book .tag, .steps-sec .tag, .visit .tag", { y: 18 });
  rise(".page-head p", { y: 18, stagger: 0.06 });
  const hero = $(".hero");
  if (hero) {
    linked(".hero .pill img", { y: [0, 56], scale: [1.08, 1.08] }, { target: hero, offset: ["start start", "end start"] });
    linked("[data-pole]", { y: [0, -70] }, { target: hero, offset: ["start start", "end start"] });
  }
  linked(".board-col", { y: [48, 0] }, { each: true, offset: ["start end", "center center"] });
  linked(".barber__media .disc", { y: [36, -36] }, { each: true });
  linked(".step__n", { scale: [0.7, 1] }, { each: true, offset: ["start end", "start 60%"] });
  linked(".snap img", { y: [-24, 24], scale: [1.14, 1.14] }, { target: ".snap" });
  linked(".sign-wrap", { y: [-56, 0] }, { target: ".visit", offset: ["start end", "start 30%"] });
  linked(".gift h2", { x: [-48, 0] }, { target: ".gift", offset: ["start end", "center center"] });
  linked(".page-head h1", { y: [0, -48] }, { target: ".page-head", offset: ["start start", "end start"] });
  linked(".lost .pole", { y: [24, -24] }, { target: ".lost" });
}
scrollStory();
