/*
  site.js: the Inkwell and Ivy's behaviour and motion, on pages that read in full without it.

  One tool per job:
    - anime.js 4.5.0 runs the signature: the pages of the open book turn on the spine (each leaf
      swings 180 degrees, its shading deepening as it lifts), forward and back, and the fallen
      book on the 404 page tipping over.
    - Motion 14.6.0 (window.Motion) runs UI motion: first rise, entrances (inView), the index card swap,
      and the scroll story (scroll, js/scroll-motion.js): the book lifts off the desk as the hero leaves,
      the new shelf slides up, the three plates drift at two depths, the programme and the letter settle
      straight, the back-room photograph opens to size, the bookplate turns level; the catalogue head and
      the 404 shelf lift away.
  Transform and opacity only, wall-clock timing. Reduced motion: the pages change at once; the
  card and entrances simply appear.
*/
import { animate as aAnimate } from "../vendor/anime/anime.esm.min.js";
import { initThemeToggle } from "../engine/motion/view-transitions.js";
import { BOOKS, SUBJECTS } from "./content.js";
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
function show(el, delay = 0) {
  el.style.animation = "none";
  if (reduced || !M) { el.style.opacity = 1; return; }
  M.animate(el, { opacity: [0, 1], y: [14, 0] }, { duration: 0.28, delay, ease: EASE });
}
$$("[data-rise]").forEach((el, i) => show(el, 0.08 + i * 0.06));
// Section reveals wait on Motion's inView (once each); without Motion or with reduced motion they just show.
if (M && M.inView && !reduced) $$("[data-reveal]").forEach((el) => M.inView(el, () => { show(el); }, { margin: "0px 0px -8% 0px" }));
else $$("[data-reveal]").forEach((el) => show(el));

/* Scroll story (Motion scroll). One behaviour per section, never on an element anime.js, the entrances,
   the card swap or a CSS transform already moves. */
function scrollStory() {
  const desk = $(".desk");
  if (desk) linked(".book", { y: [0, -50] }, { target: desk, offset: ["start start", "end start"] });
  linked(".shelf-sec .shelf", { y: [50, 0] }, { target: "#shelf", offset: ["start end", "center center"] });
  linked(".plate:not(.plate--mid) figure", { y: [40, -20] }, { target: "#rare" });
  linked(".plate--mid figure", { y: [90, -50] }, { target: "#rare" });
  linked(".programme", { rotate: [-2.5, 0], y: [50, 0] }, { target: "#room", offset: ["start end", "center center"] });
  linked(".letter", { rotate: [-3.5, -0.6], y: [50, 0] }, { target: "#find", offset: ["start end", "center center"] });
  linked(".visit__photo img", { scale: [0.93, 1] }, { target: "#visit", offset: ["start end", "center center"] });
  linked(".bookplate", { rotate: [-4, 0], y: [30, 0] }, { target: ".footer", offset: ["start end", "end end"] });
  const cat = $(".cat-head");
  if (cat) linked(cat, { y: [0, -40] }, { target: cat, offset: ["start start", "end start"] });
  const lost = $(".misshelved");
  if (lost) linked(".misshelved .shelf", { y: [0, -50] }, { target: lost, offset: ["start start", "end start"] });
}
scrollStory();

/* The book: turning pages (signature, anime.js). --------------------------------------------- */
const book = $("[data-book]");
if (book) {
  const leaves = $$(".leaf", book);
  const n = $("[data-spread-n]");
  const back = $('[data-turn="-1"]'), next = $('[data-turn="1"]'), home = $("[data-turn-home]");
  let spread = 0, busy = false;
  const stackZ = () => leaves.forEach((l, i) => { l.style.zIndex = i < spread ? 10 + i : leaves.length - i + 1; });
  const links = () => {
    // Only the visible pages' links are reachable by keyboard.
    $$("a, button", book).forEach((el) => el.setAttribute("tabindex", "-1"));
    const vis = [];
    if (spread === 0) vis.push($(".leaf__front", leaves[0]));
    if (spread === 1) vis.push($(".leaf__back", leaves[0]), $(".leaf__front", leaves[1]));
    if (spread === 2) vis.push($(".leaf__back", leaves[1]), $(".page--base", book));
    vis.forEach((v) => v && $$("a, button", v).forEach((el) => el.removeAttribute("tabindex")));
    $(".page--base", book).setAttribute("aria-hidden", String(spread !== 2));
  };
  const sync = () => { n.textContent = spread + 1; back.disabled = spread === 0; next.disabled = spread === leaves.length; stackZ(); links(); };

  function turn(dir) {
    const to = spread + dir;
    if (busy || to < 0 || to > leaves.length) return Promise.resolve();
    const leaf = leaves[dir > 0 ? spread : spread - 1];
    spread = to;
    if (reduced) { leaf.style.transform = dir > 0 ? "rotateY(-180deg)" : "none"; sync(); return Promise.resolve(); }
    busy = true;
    leaf.style.zIndex = 30;
    return aAnimate(leaf, {
      rotateY: dir > 0 ? [0, -180] : [-180, 0],
      duration: 1000, ease: "inOutCubic",
    }).then(() => { busy = false; sync(); });
  }
  back.addEventListener("click", () => turn(-1));
  next.addEventListener("click", () => turn(1));
  home.addEventListener("click", async () => { while (spread > 0) await turn(-1); });
  book.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); turn(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); turn(-1); }
  });
  sync();
}

/* I. The shelf: spines and the index card. ----------------------------------------------------- */
const shelf = $("[data-shelf]");
if (shelf) {
  shelf.innerHTML = BOOKS.map((b, i) => `<button type="button" class="spine" role="option" aria-selected="${i === 0}" id="sp-${b.id}" data-i="${i}" style="--cloth:${b.cloth};--h:${b.h}" aria-label="${b.title} by ${b.author}"><span class="spine__t" aria-hidden="true">${b.title}</span></button>`).join("");
  const card = $("[data-card]");
  let cur = 0;
  const fill = (i) => {
    const b = BOOKS[i]; cur = i;
    $("[data-c-subject]").textContent = b.subject;
    $("[data-c-title]").textContent = b.title;
    $("[data-c-author]").textContent = b.author;
    $("[data-c-year]").textContent = b.year;
    $("[data-c-kind]").textContent = b.kind;
    $("[data-c-grade]").textContent = b.grade;
    $("[data-c-price]").textContent = "£" + b.price;
    $("[data-c-msg]").textContent = "";
    const r = $("[data-reserve]"); r.textContent = "Put it aside for me"; r.disabled = false;
    $$(".spine", shelf).forEach((s, k) => s.setAttribute("aria-selected", String(k === i)));
    shelf.setAttribute("aria-activedescendant", "sp-" + b.id);
    if (!reduced && M) M.animate(card, { opacity: [0.3, 1], y: [8, 0] }, { duration: 0.24, ease: EASE });
  };
  $$(".spine", shelf).forEach((s) => s.addEventListener("click", () => fill(+s.dataset.i)));
  shelf.addEventListener("keydown", (e) => {
    const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (k) { e.preventDefault(); const i = (cur + k + BOOKS.length) % BOOKS.length; fill(i); $$(".spine", shelf)[i].focus(); }
  });
  $("[data-reserve]").addEventListener("click", (e) => {
    e.currentTarget.textContent = "Put aside"; e.currentTarget.disabled = true;
    $("[data-c-msg]").textContent = `We'll keep ${BOOKS[cur].title} behind the counter for three days. (Sample: nothing was reserved.)`;
  });
  fill(0);
}

/* III. Keep me a chair. ------------------------------------------------------------------------- */
$$("[data-seat]").forEach((b) => b.addEventListener("click", () => {
  const on = b.getAttribute("aria-pressed") === "true";
  b.setAttribute("aria-pressed", String(!on));
  b.textContent = on ? "Keep me a chair" : "A chair is kept for you";
}));

/* IV. The letter: validation, posting and posted (demo, nothing is sent). ------------------------ */
const letter = $("[data-letter]");
if (letter) {
  const today = $("[data-today]");
  today.textContent = "Candle Row, " + new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  const msg = $("[data-letter-msg]"), btn = $("button[type=submit]", letter);
  letter.addEventListener("submit", (e) => {
    e.preventDefault();
    const t = $("#l-title"), em = $("#l-email"), nm = $("#l-name");
    const checks = [[t, t.value.trim().length > 1, "Tell us at least part of the title."],
      [em, /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em.value.trim()), "We need an email address to write back to."],
      [nm, nm.value.trim().length > 0, "Sign the letter, so we know whom to write to."]];
    checks.forEach(([el, ok]) => el.setAttribute("aria-invalid", String(!ok)));
    const bad = checks.find(([, ok]) => !ok);
    if (bad) { msg.className = "letter__msg is-error"; msg.textContent = bad[2]; bad[0].focus(); return; }
    btn.disabled = true; btn.textContent = "Posting";
    setTimeout(() => { btn.textContent = "Posted"; msg.className = "letter__msg is-ok"; msg.textContent = `Thank you, ${nm.value.trim()}. We have added it to the list and will write when we find a copy. (Sample: nothing was sent.)`; }, 800);
  });
}

/* The catalogue page: subject, kind, search, sort, count, empty state. ---------------------------- */
const entries = $("[data-entries]");
if (entries) {
  const q = $("#cat-q"), subj = $("#cat-subject"), kind = $("#cat-kind"), sort = $("#cat-sort");
  subj.innerHTML = `<option value="all">Every subject</option>` + SUBJECTS.map((s) => `<option>${s}</option>`).join("");
  const render = () => {
    const term = q.value.trim().toLowerCase();
    let list = BOOKS.filter((b) => (subj.value === "all" || b.subject === subj.value) && (kind.value === "all" || b.kind === kind.value)
      && (!term || (b.title + " " + b.author).toLowerCase().includes(term)));
    if (sort.value === "low") list = [...list].sort((a, b) => a.price - b.price);
    if (sort.value === "high") list = [...list].sort((a, b) => b.price - a.price);
    if (sort.value === "year") list = [...list].sort((a, b) => a.year - b.year);
    entries.innerHTML = list.map((b) => `<li class="entry"><div><h2>${b.title}</h2><p><i>${b.author}</i>, ${b.year}. ${b.subject}. ${b.kind}; ${b.grade.toLowerCase()}.</p>
      <button type="button" class="btn btn--line btn--small" data-aside>Put it aside</button></div><p class="entry__price">&pound;${b.price}</p></li>`).join("");
    $$("[data-aside]", entries).forEach((b) => b.addEventListener("click", () => { b.textContent = "Put aside for three days"; b.disabled = true; }));
    $("[data-cat-count]").textContent = `${list.length} ${list.length === 1 ? "book" : "books"}`;
    $("[data-cat-empty]").hidden = list.length > 0;
    if (!reduced && M) $$(".entry", entries).forEach((li, i) => M.animate(li, { opacity: [0, 1], y: [8, 0] }, { duration: 0.24, delay: Math.min(i, 8) * 0.04, ease: EASE }));
  };
  [q, subj, kind, sort].forEach((el) => el.addEventListener("input", render));
  $("[data-cat-reset]").addEventListener("click", () => { q.value = ""; subj.value = "all"; kind.value = "all"; render(); });
  render();
}

/* 404: the misshelved book tips over, once. ------------------------------------------------------ */
const fallen = $("[data-fallen]");
if (fallen && !reduced) aAnimate(fallen, { rotate: [0, -24], duration: 900, delay: 500, ease: "outBounce" });
