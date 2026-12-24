/*
  site.js: Kiki Comet's behaviour and motion, on pages that read in full without it.

  One tool per job:
    - anime.js 4.5.0 runs the sequences: the hero CD spinning up, the sparkles' twinkle, and the
      signature: the jewel case opening (lid swings on its hinge, the disc lifts out and spins,
      the liner notes slide clear), and closing again.
    - Motion 14.6.0 (window.Motion) runs UI motion: the name's first rise, entrances, the tour
      rows reflowing on a region change, the bag bump; and the scroll story (scroll,
      js/scroll-motion.js): the name lifts off the poster, the spotlight drifts in the player, the jewel
      case tilts while its stage is pinned, the tour dates slide up, the merch drawings sway, the club
      photo opens to size, the footer name slides in; the tour head lifts away; the 404 disc lifts.
  Transform and opacity only, wall-clock timing. Reduced motion: nothing spins or swings; the
  case shows open or closed straight away; the ticker stands still; the video never autoplays.
*/
import { animate as aAnimate, createTimeline, stagger as aStagger } from "../vendor/anime/anime.esm.min.js";
import { initThemeToggle } from "../engine/motion/view-transitions.js";
import { ALBUM, TOUR, STATUS } from "./content.js";
import { linked } from "./scroll-motion.js";

const M = window.Motion;
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const EASE = [0.22, 1, 0.36, 1];
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

initThemeToggle($("[data-theme-toggle]"));

/* Menu ---------------------------------------------------------------------------------------- */
const menuBtn = $("[data-menu]");
if (menuBtn) {
  const nav = $(".nav");
  const set = (open) => { menuBtn.setAttribute("aria-expanded", String(open)); nav.classList.toggle("is-open", open); };
  menuBtn.addEventListener("click", () => set(menuBtn.getAttribute("aria-expanded") !== "true"));
  $$(".nav a").forEach((a) => a.addEventListener("click", () => set(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") set(false); });
}

/* Entrances (Motion) -------------------------------------------------------------------------- */
function show(el, delay = 0, y = 18) {
  el.style.animation = "none";
  if (reduced || !M) { el.style.opacity = 1; return; }
  M.animate(el, { opacity: [0, 1], y: [y, 0] }, { duration: 0.28, delay, ease: EASE });
}
$$("[data-rise]").forEach((el, i) => show(el, 0.05 + i * 0.07, el.classList.contains("poster__line") ? 40 : 16));
// Section reveals: once each, when Motion's inView sees them; without Motion or with reduced motion they just show.
$$("[data-reveal]").forEach((el) => {
  if (reduced || !M || !M.inView) return show(el);
  M.inView(el, () => { show(el); }, { margin: "0px 0px -8% 0px" });
});

/* Scroll story (Motion scroll). One behaviour per section, never on an element anime.js (the CDs, the
   case lid, the sparkles), the entrances or a CSS transition already moves. */
function scrollStory() {
  const leave = (t) => ({ target: t, offset: ["start start", "end start"] });
  const arrive = (t) => ({ target: t, offset: ["start end", "center 72%"] });
  if ($(".poster")) linked(".poster__name", { y: [0, -80] }, leave(".poster"));
  linked(".player__screen video", { scale: [1.15, 1.15], y: ["-5%", "5%"] }, { target: ".player__screen" });
  linked(".case", { rotate: [-6, 3] }, { target: "#album" });
  linked(".tour .dates", { y: [50, 0] }, arrive(".tour"));
  linked(".good__art > svg", { rotate: [-8, 6] }, { each: true });
  linked(".club__photo img", { scale: [0.93, 1] }, arrive(".club__photo"));
  linked(".footer__word", { x: [-80, 0] }, { target: ".footer", offset: ["start end", "end end"] });
  if ($(".page-head")) linked(".page-head__copy", { y: [0, -36] }, leave(".page-head"));
  if ($(".lost")) linked(".lost__art", { y: [0, -40] }, leave(".lost"));
}

/* Hero: the CD spins up, sparkles twinkle (anime.js) ------------------------------------------ */
const heroCd = $("[data-hero-cd]");
if (heroCd && !reduced) {
  aAnimate(heroCd, { opacity: [0, 1], translateX: ["30%", "0%"], rotate: [-120, 0], duration: 1100, ease: "outQuart" })
    .then(() => aAnimate(heroCd, { rotate: [0, 360], duration: 2600, ease: "linear", loop: true }));
  aAnimate(".spark", { scale: [1, 0.55, 1], rotate: [0, 45, 0], duration: 1800, delay: aStagger(450), loop: true, ease: "inOutSine" });
}

/* The single's player: play orb, scrubber, time. ----------------------------------------------- */
const player = $("[data-player]");
if (player) {
  const v = $("[data-player-video]", player), btn = $("[data-player-toggle]", player), bar = $("[data-scrub]", player), time = $("[data-player-time]", player);
  const sync = () => { btn.setAttribute("aria-pressed", String(!v.paused)); btn.setAttribute("aria-label", v.paused ? "Play the video" : "Pause the video"); };
  btn.addEventListener("click", () => { if (v.paused) v.play().catch(() => {}); else v.pause(); });
  v.addEventListener("play", sync); v.addEventListener("pause", sync);
  v.addEventListener("timeupdate", () => {
    const p = v.duration ? v.currentTime / v.duration : 0;
    bar.style.transform = `scaleX(${p})`;
    time.textContent = `0:${String(Math.floor(v.currentTime)).padStart(2, "0")}`;
  });
  if (!reduced) new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.4 }).observe(v);
}

/* Album: tracklist and the jewel case (signature). --------------------------------------------- */
const tl = $("[data-tracklist]");
if (tl) {
  tl.innerHTML = ALBUM.tracks.map((t, i) => `<li${i === 0 ? ' class="is-single"' : ""}><span class="n">${String(i + 1).padStart(2, "0")}</span><span class="t">${t[0]}${t[2] ? ` <span class="f">${t[2]}</span>` : ""}</span><time>${t[1]}</time></li>`).join("");
}
const kase = $("[data-case]");
if (kase) {
  const lid = $("[data-case-lid]"), cd = $("[data-case-cd]"), booklet = $("[data-case-booklet]"), toggle = $("[data-case-toggle]");
  let open = false, busy = false, spin = null;
  const setStatic = (o) => {
    lid.style.transform = o ? "rotateY(-100deg)" : "none";
    booklet.style.opacity = o ? 1 : 0;
    booklet.style.transform = "none";
    cd.style.transform = o ? "translateX(52%)" : "none";
  };
  async function run(o) {
    if (busy) return; busy = true; open = o;
    toggle.setAttribute("aria-pressed", String(o));
    toggle.textContent = o ? "Close the case" : "Open the case";
    if (reduced) { setStatic(o); busy = false; return; }
    if (o) {
      const t = createTimeline({ defaults: { ease: "outQuart" } });
      t.add(lid, { rotateY: [0, -100], duration: 900, ease: "inOutCubic" }, 0)
        .add(booklet, { opacity: [0, 1], duration: 500 }, 600)
        .add(cd, { translateX: ["0%", "52%"], scale: [1, 1.04, 1], duration: 800 }, 650);
      await t.then(() => {});
      spin = aAnimate(cd, { rotate: [0, 360], duration: 1800, ease: "linear", loop: true });
    } else {
      if (spin) { spin.pause(); spin = null; }
      const t = createTimeline({ defaults: { ease: "inOutCubic" } });
      t.add(cd, { translateX: "0%", rotate: 0, duration: 520 }, 0)
        .add(booklet, { opacity: 0, duration: 380 }, 0)
        .add(lid, { rotateY: 0, duration: 760 }, 260);
      await t.then(() => {});
    }
    busy = false;
  }
  toggle.addEventListener("click", () => run(!open));
  // Opens by itself once, the first time the album comes into view.
  const once = new IntersectionObserver(([e]) => { if (e.isIntersecting) { once.disconnect(); setTimeout(() => { if (!open) run(true); }, 350); } }, { threshold: 0.6 });
  once.observe(kase);
}
const presave = $("[data-presave-btn]");
if (presave) presave.addEventListener("click", (e) => {
  e.preventDefault();
  presave.textContent = "Pre-saved";
  presave.setAttribute("aria-disabled", "true");
  $("[data-presave-msg]").textContent = "[ Sample: in your site this links to your pre-save page. ]";
});

/* Tour dates (home and tour page) -------------------------------------------------------------- */
const fmt = (iso) => new Date(iso + "T12:00:00").toLocaleDateString("en-GB", { weekday: "short", day: "2-digit", month: "short" }).replace(",", "");
const row = (d) => `<li class="date" data-region="${d.region}"><p class="date__when">${fmt(d.date)}</p><p class="date__city">${d.city}</p><p class="date__venue">${d.venue}</p>
  <span class="pill pill--${d.status}">${STATUS[d.status]}</span>
  ${d.status === "sold" ? `<button type="button" class="gloss gloss--small gloss--silver" data-wait>Join waitlist</button>` : d.tickets ? `<a class="gloss gloss--small" href="${d.tickets}">Tickets</a>` : `<button type="button" class="gloss gloss--small" data-tix>Tickets</button>`}</li>`;
const dates = $("[data-dates]");
if (dates) {
  dates.innerHTML = TOUR.map(row).join("");
  $$("[data-tix]", dates).forEach((a) => a.addEventListener("click", () => { a.textContent = "Sample date"; a.disabled = true; }));
  $$("[data-wait]", dates).forEach((b) => b.addEventListener("click", () => { b.textContent = "On the waitlist"; b.disabled = true; }));
  const tabs = $$("[data-region] .tab");
  const pick = (t, focus) => {
    tabs.forEach((x) => { const on = x === t; x.setAttribute("aria-selected", String(on)); x.tabIndex = on ? 0 : -1; });
    if (focus) t.focus();
    $$(".date", dates).forEach((li, i) => {
      const on = t.dataset.r === "all" || li.dataset.region === t.dataset.r;
      li.hidden = !on;
      if (on && !reduced && M) M.animate(li, { opacity: [0, 1], x: [-10, 0] }, { duration: 0.24, delay: i * 0.03, ease: EASE });
    });
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => pick(t));
    t.addEventListener("keydown", (e) => {
      const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (k) { e.preventDefault(); pick(tabs[(i + k + tabs.length) % tabs.length], true); }
    });
  });
}

/* Merch bag ------------------------------------------------------------------------------------- */
let bag = 0;
$$("[data-add]").forEach((b) => b.addEventListener("click", () => {
  const on = b.getAttribute("aria-pressed") === "true";
  b.setAttribute("aria-pressed", String(!on));
  b.textContent = on ? "Add to bag" : "In your bag";
  bag += on ? -1 : 1;
  const n = $("[data-bag]"); n.textContent = bag;
  if (!reduced && M) M.animate(n.parentElement, { scale: [1, 1.12, 1] }, { duration: 0.28, ease: EASE });
}));

/* Comet Club form: validation, sending and done states (demo, nothing is sent). ---------------- */
const join = $("[data-join]");
if (join) {
  const msg = $("[data-join-msg]", join), btn = $("button[type=submit]", join);
  join.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#j-name"), email = $("#j-email");
    const okName = name.value.trim().length > 0, okEmail = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value.trim());
    name.setAttribute("aria-invalid", String(!okName)); email.setAttribute("aria-invalid", String(!okEmail));
    if (!okName || !okEmail) {
      msg.className = "join__msg is-error";
      msg.textContent = !okName ? "We need a first name for your card." : "That email is missing an @ or a dot.";
      (!okName ? name : email).focus(); return;
    }
    btn.disabled = true; btn.textContent = "Joining";
    setTimeout(() => {
      btn.textContent = "You're in";
      msg.className = "join__msg is-ok";
      msg.textContent = `Welcome to the Comet Club, ${name.value.trim()}. (Sample: nothing was sent.)`;
    }, 700);
  });
}

/* 404: the hidden track's CD turns slowly. ------------------------------------------------------ */
const lostCd = $("[data-lost-cd]");
if (lostCd && !reduced) aAnimate(lostCd, { rotate: [0, 360], duration: 9000, ease: "linear", loop: true });
scrollStory();
