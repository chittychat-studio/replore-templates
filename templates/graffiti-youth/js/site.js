/*
  site.js: behaviour and motion for Open Wall (Fresh Coat template). Every word comes from js/content.js.

  Motion budget (one purposeful behaviour per section)
    - Hero (signature, anime.js timeline): a paint roller sweeps a fresh yellow coat across the wall from left to
      right, then the headline is sprayed on letter by letter (each letter fades up from a soft scale, like paint
      landing), and the free sticker slaps on. As you scroll away the poster
      drifts up and turns a little (Motion scroll, CSS translate and rotate so it never fights the entrance).
    - Tonight (Motion scroll): a green court line paints itself under the heading; rows rise in (Motion inView).
    - Rooms (Motion scroll): each paste-up starts tilted and settles flat at its own rate as it crosses the screen.
    - Wall rota (Motion inView): painted panels are rollered in one by one (a cover slides off), free panels can
      be picked and claimed; a claimed panel turns yellow and is remembered in this browser.
    - This week: the age switch refilters the slips and their sessions rise in again (Motion).
    - Parents and join: blocks rise once; the join form flips between young person and parent.
  Transform and opacity only. Reduced motion: the wall is already painted, the headline is on, nothing moves.
  Original work for Cardzo. MIT licence.
*/
import { initThemeToggle } from "../engine/motion/view-transitions.js";
import { animate as anime, createTimeline, stagger as aStagger } from "../engine/vendor/anime/anime.esm.min.js";

const W = window.OPENWALL;
const M = window.Motion;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const narrow = () => matchMedia("(max-width: 860px)").matches;
const EASE = [0.22, 1, 0.36, 1];
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const KEY = "openwall-panels";
const PAINT = { yellow: "#FFD23F", tar: "#161616", coral: "#FF6B4A", white: "#EDEBE6", green: "#1F9E61", sky: "#8FD0F5" };
const AGE = { "11-14": "11 to 14", "15-18": "15 to 18", all: "All ages" };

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
const store = {
  get() { try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; } },
  set(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); return true; } catch { return false; } },
};

/* Shared --------------------------------------------------------------------------------------- */
function shared() {
  $$("[data-hours]").forEach((el) => { el.textContent = `${W.open} to ${W.close}`; });
  $$("[data-address]").forEach((el) => { el.textContent = W.address; });
  $$("[data-phone]").forEach((el) => { el.textContent = W.phone; });
  $$("[data-phone-link]").forEach((el) => { el.href = "tel:" + W.phone.replace(/\s/g, ""); });
  $$("[data-email]").forEach((el) => { el.textContent = W.email; });
  $$("[data-email-link]").forEach((el) => { el.href = "mailto:" + W.email; });
  $$("[data-footnote]").forEach((el) => { el.textContent = W.footnote; });
  initThemeToggle($("[data-theme-toggle]"));
  const links = $$(".nav a[href^='#']");
  if (links.length && M) links.forEach((a) => {
    const sec = $(a.getAttribute("href"));
    if (sec) M.inView(sec, () => { links.forEach((l) => l.removeAttribute("aria-current")); a.setAttribute("aria-current", "true"); return () => a.removeAttribute("aria-current"); }, { amount: 0.25 });
  });
  rise(".foot", ".foot__grid > *, .foot__note");
}

/* Hero (signature) ------------------------------------------------------------------------------ */
function hero() {
  const root = $("[data-hero]");
  if (!root) return;
  const mine = store.get();
  const free = W.panels.filter((p) => p.status === "free" && !mine.includes(p.n)).length;
  $("[data-free-panels]", root).textContent = `${free} ${free === 1 ? "panel" : "panels"} free`;
  if (!live) return;
  const band = $("[data-band]", root), roller = $("[data-roller]", root), coat = $("[data-coat]", root);
  const title = $("[data-spray]", root), sticker = $("[data-slap]", root);
  // split the headline into letters, keeping words together
  const walk = (node) => {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((w) => {
          if (!w) return;
          if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(w)); return; }
          const word = document.createElement("span");
          word.style.whiteSpace = "nowrap";
          [...w].forEach((c) => { const s = document.createElement("span"); s.className = "ch"; s.textContent = c; word.appendChild(s); });
          frag.appendChild(word);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1) walk(n);
    });
  };
  title.setAttribute("aria-label", title.textContent.replace(/\s+/g, " ").trim());
  walk(title);
  $$(".ch, .ln", title).forEach((c) => c.setAttribute("aria-hidden", "true"));
  const chars = $$(".ch", title);
  chars.forEach((c) => { c.style.opacity = "0"; });
  band.style.transform = "scaleX(0)";
  sticker.style.opacity = "0";
  const w = coat.offsetWidth;
  roller.style.opacity = "1";
  const tl = createTimeline({ defaults: { ease: "outQuad" } });
  tl.add(band, { scaleX: [0, 1], duration: 900, ease: "inOutQuad" }, 150)
    .add(roller, { translateX: [-20, w - 40], rotate: [-8, 4], duration: 900, ease: "inOutQuad" }, 150)
    .add(roller, { opacity: [1, 0], translateY: [0, -30], duration: 260 }, 1060)
    .add(chars, { opacity: [0, 1], scale: [1.35, 1], duration: 220, delay: aStagger(28) }, 950)
    .add(sticker, { opacity: [0, 1], scale: [1.5, 1], rotate: [12, 3], duration: 320, ease: "outBack(2)" }, 950 + chars.length * 28);
  rise(root, [$(".hero__chips", root), $(".hero__foot", root), $(".hero__cta", root)], { amount: 0.05 });
  const poster = $("[data-poster]", root);
  M.scroll((p) => { poster.style.translate = `0 ${-90 * p}px`; poster.style.rotate = `${2 + 5 * p}deg`; }, { target: root, offset: ["start start", "end start"] });
}

/* Tonight -------------------------------------------------------------------------------------- */
function runRow(s, nowMin) {
  const st = W.mins(s.start), en = W.mins(s.end);
  const state = nowMin < 0 ? "" : nowMin >= en ? " is-done" : nowMin >= st ? " is-now" : "";
  return `<li class="run${state}"><span class="run__t">${esc(s.start)} to ${esc(s.end)}</span><span class="run__room">${esc(W.rooms[s.room].name)}<small>${esc(AGE[s.ages])}</small></span><p class="run__what"><b>${esc(s.title)}</b><span>${esc(s.note)}</span></p><span class="chip chip--${W.rooms[s.room].colour === "white" ? "white" : W.rooms[s.room].colour}">${esc(AGE[s.ages])}</span></li>`;
}
function tonight() {
  const root = $("[data-tonight]");
  if (!root) return;
  const t = W.tonight();
  const now = new Date(), m = now.getHours() * 60 + now.getMinutes();
  const openNow = t.when === "today" && m >= W.mins(W.open) && m < W.mins(W.close);
  $("[data-tonight-title]", root).innerHTML = t.when === "today" ? `Open <span class="hl hl--coral">tonight</span>` : `Open <span class="hl hl--coral">${esc(t.when === "tomorrow" ? "tomorrow" : t.when)}</span>`;
  $("[data-tonight-day]", root).textContent = `${W.DAYS[t.day]}${t.when === "today" ? ", today" : ""}`;
  $("[data-tonight-state]", root).textContent = openNow ? `Open now until ${W.close}` : t.when === "today" ? `Doors open ${W.open}` : `Closed now, back ${t.when === "tomorrow" ? "tomorrow" : W.DAYS[t.day]} ${W.open}`;
  const list = [...t.list].sort((a, b) => W.mins(a.start) - W.mins(b.start));
  $("[data-runs]", root).innerHTML = list.map((s) => runRow(s, t.when === "today" ? m : -1)).join("");
  rise(root, ".sec-head > .kicker, .sec-head > .h2, .sec-head__side");
  rise($("[data-runs]", root), ".run", { stagger: 0.07 });
  const line = $("[data-court-line]", root);
  if (!live) return;
  M.scroll((p) => { line.style.transform = `scaleX(${p.toFixed(3)})`; }, { target: root, offset: ["start 85%", "start 25%"] });
}

/* Rooms ---------------------------------------------------------------------------------------- */
function rooms() {
  const box = $("[data-rooms]");
  if (!box) return;
  box.innerHTML = W.roomInfo.map((r) => `<article class="pasteup" data-room="${esc(r.id)}"><span class="tape" aria-hidden="true"></span><div class="pasteup__img"><img src="${esc(r.img)}" width="${r.w}" height="${r.h}" loading="lazy" alt="${esc(r.alt)}"></div><span class="pasteup__tag">${esc(r.tag)}</span><h3>${esc(r.name)}</h3><p>${esc(r.text)}</p></article>`).join("");
  rise("#rooms .sec-head", ".sec-head > *");
  if (!live) return;
  const tilts = [-7, 6, -5, 8];
  $$(".pasteup", box).forEach((el, i) => {
    M.scroll((p) => { el.style.transform = `rotate(${(tilts[i] * (1 - p)).toFixed(2)}deg) translateY(${(40 * (1 - p)).toFixed(1)}px)`; }, { target: el, offset: ["start end", `center ${55 + i * 5}%`] });
  });
}

/* Wall rota ------------------------------------------------------------------------------------ */
function art(p) {
  const [a, b] = (p.colours || ["yellow", "tar"]).map((c) => PAINT[c]);
  const g = [
    `<rect width="100" height="110" fill="${a}"/><path d="M14 74 C14 40 30 30 40 50 C48 30 64 28 66 52 C70 34 88 36 86 60 C86 84 58 90 50 74 C40 92 14 92 14 74Z" fill="${b}"/><path d="M20 96 h60" stroke="${b}" stroke-width="6" stroke-linecap="round"/>`,
    `<rect width="100" height="110" fill="${b}"/><path d="M50 10 L60 40 L92 40 L66 58 L76 90 L50 70 L24 90 L34 58 L8 40 L40 40Z" fill="${a}" stroke="#161616" stroke-width="3"/>`,
    `<rect width="100" height="110" fill="${b}"/><circle cx="50" cy="55" r="22" fill="${a}" stroke="#161616" stroke-width="3"/>${[0, 1, 2, 3, 4, 5, 6, 7].map((k) => `<path d="M50 55 L${(50 + 44 * Math.cos(k * Math.PI / 4)).toFixed(1)} ${(55 + 44 * Math.sin(k * Math.PI / 4)).toFixed(1)}" stroke="${a}" stroke-width="6"/>`).join("")}`,
    `<rect width="100" height="110" fill="${a}"/>${[0, 1, 2, 3].map((k) => `<rect x="${16 + k * 18}" y="20" width="10" height="70" fill="${b}"/>`).join("")}<rect x="10" y="48" width="80" height="14" fill="#161616"/>`,
    `<rect width="100" height="110" fill="${b}"/><path d="M0 30 L20 50 L40 30 L60 50 L80 30 L100 50 V70 L80 50 L60 70 L40 50 L20 70 L0 50Z" fill="${a}"/><path d="M0 70 L20 90 L40 70 L60 90 L80 70 L100 90" fill="none" stroke="#161616" stroke-width="5"/>`,
    `<rect width="100" height="110" fill="${b}"/><path d="M10 20 H90 V50 C90 50 84 50 84 70 C84 78 78 78 78 70 V54 H60 V86 C60 96 52 96 52 86 V54 H30 V66 C30 74 24 74 24 66 V54 H10Z" fill="${a}" stroke="#161616" stroke-width="3"/>`,
  ][p.art % 6];
  return `<svg viewBox="0 0 100 110" preserveAspectRatio="none" aria-hidden="true">${g}</svg>`;
}
function rota() {
  const list = $("[data-panels]");
  if (!list) return;
  const form = $("[data-claim]"), pick = $("[data-claim-pick]", form), msg = $("[data-claim-msg]", form), err = $("[data-claim-err]", form);
  $("[data-claim-date]", form).innerHTML = W.wallDates(6).map((d) => `<option>${esc(d)}</option>`).join("");
  let chosen = null;
  const render = () => {
    const mine = store.get();
    list.innerHTML = W.panels.map((p) => {
      const isMine = mine.includes(p.n);
      if (isMine) return `<li class="panel panel--mine"><span class="panel__no">${String(p.n).padStart(2, "0")}</span><span class="panel__state">Booked<br>by you</span></li>`;
      if (p.status === "painted") return `<li class="panel panel--painted" aria-label="Panel ${p.n}, painted by ${esc(p.by)}"><span class="panel__no">${String(p.n).padStart(2, "0")}</span><div class="panel__art">${art(p)}</div><span class="panel__cover" aria-hidden="true"></span><span class="panel__by">${esc(p.by)}</span></li>`;
      if (p.status === "booked") return `<li class="panel panel--booked"><span class="panel__no">${String(p.n).padStart(2, "0")}</span><span class="panel__state">Booked</span><span class="panel__by">${esc(p.by)}</span></li>`;
      return `<li class="panel panel--free${chosen === p.n ? " is-picked" : ""}"><span class="panel__no">${String(p.n).padStart(2, "0")}</span><button type="button" data-panel="${p.n}" aria-pressed="${chosen === p.n}"><span>Free<br>pick me</span></button></li>`;
    }).join("");
  };
  render();
  const covers = () => $$(".panel__cover", list);
  if (live) {
    covers().forEach((c) => { c.style.transform = "scaleX(1)"; });
    M.inView(list, () => { M.animate(covers(), { transform: ["scaleX(1)", "scaleX(0)"] }, { duration: 0.45, ease: [0.65, 0, 0.35, 1], delay: M.stagger(0.12) }); }, { amount: 0.3 });
  } else covers().forEach((c) => { c.style.transform = "scaleX(0)"; });
  list.addEventListener("click", (e) => {
    const b = e.target.closest("[data-panel]");
    if (!b) return;
    chosen = +b.dataset.panel;
    $$(".panel--free", list).forEach((li) => { const btn = $("button", li); const on = +btn.dataset.panel === chosen; li.classList.toggle("is-picked", on); btn.setAttribute("aria-pressed", String(on)); });
    pick.textContent = `Panel ${String(chosen).padStart(2, "0")} picked.`;
    pick.classList.add("is-set");
    if (live) M.animate(pick, { transform: ["scale(1.06)", "scale(1)"] }, { duration: 0.25 });
    if (narrow()) form.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const crew = $("input[name=crew]", form), idea = $("textarea[name=idea]", form);
    crew.setAttribute("aria-invalid", String(!crew.value.trim()));
    idea.setAttribute("aria-invalid", String(!idea.value.trim()));
    const m = !chosen ? "Pick a free panel on the wall first." : !crew.value.trim() ? "Add your name or crew." : !idea.value.trim() ? "Tell us in a line what you'll paint." : "";
    err.hidden = !m; err.textContent = m; msg.textContent = "";
    if (m) return;
    const mine = store.get(); mine.push(chosen); const saved = store.set(mine);
    msg.textContent = `Panel ${String(chosen).padStart(2, "0")} is yours: ${$("[data-claim-date]", form).value}. A youth worker will have your cans ready.${saved ? "" : " (Not saved in this browser.)"} Sample booking.`;
    chosen = null; form.reset(); pick.textContent = "Pick another free panel, or come and paint."; pick.classList.remove("is-set");
    render();
    covers().forEach((c) => { c.style.transform = "scaleX(0)"; });
    const mineEl = $(".panel--mine:last-of-type", list);
    if (live && mineEl) M.animate($$(".panel--mine", list), { transform: ["scale(0.8)", "scale(1)"] }, { duration: 0.3, ease: [0.34, 1.56, 0.64, 1] });
  });
  rise("#rota .sec-head", ".sec-head > *");
}

/* This week ------------------------------------------------------------------------------------ */
function sesHtml(s) { return `<div class="ses"><i>${esc(s.start)} to ${esc(s.end)}</i><b>${esc(s.title)}</b><span class="ses__room ses__room--${esc(s.room)}">${esc(W.rooms[s.room].name)}</span><span>${esc(AGE[s.ages])}</span></div>`; }
function week() {
  const box = $("[data-slips]");
  if (!box) return;
  const today = new Date().getDay();
  let age = "all";
  const render = (anim) => {
    box.innerHTML = [1, 2, 3, 4, 5].map((d) => {
      const list = W.on(d).filter((s) => age === "all" || s.ages === age || s.ages === "all").sort((a, b) => W.mins(a.start) - W.mins(b.start));
      return `<li class="slip${d === today ? " is-today" : ""}"><span class="tape" aria-hidden="true"></span><h3>${W.DAYS[d].slice(0, 3)}${d === today ? "<small>Today</small>" : ""}</h3>${list.length ? list.map(sesHtml).join("") : `<p class="slip__none">Nothing just for this age today. Everyone sessions are on the other days.</p>`}</li>`;
    }).join("");
    if (anim && live) M.animate($$(".ses", box), { opacity: [0, 1], transform: ["translateY(10px)", "translateY(0px)"] }, { duration: 0.28, ease: EASE, delay: M.stagger(0.025) });
  };
  render(false);
  $("[data-ages]").addEventListener("click", (e) => {
    const b = e.target.closest("[data-age]");
    if (!b) return;
    age = b.dataset.age;
    $$("[data-age]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    render(true);
  });
  rise("#week .sec-head", ".sec-head > *");
  rise(box, ".slip", { stagger: 0.08 });
}

/* Parents ------------------------------------------------------------------------------------- */
function parents() {
  const f = $("[data-facts]");
  if (!f) return;
  f.innerHTML = W.facts.map((x) => `<li class="fact"><span class="fact__n">${esc(x.n)}</span><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></li>`).join("");
  $("[data-desk-sub]").textContent = `Monday to Friday, ${W.open} to ${W.close}. ${W.address}. Sample number.`;
  rise("#parents .sec-head", ".sec-head > *");
  rise(f, ".fact", { stagger: 0.08 });
  rise("#parents", ".desk", { amount: 0.4 });
}

/* Join ---------------------------------------------------------------------------------------- */
function join() {
  const form = $("[data-join]");
  if (!form) return;
  $("[data-join-age]", form).innerHTML = `<option value="">Choose</option>` + Array.from({ length: 8 }, (_, i) => `<option>${11 + i}</option>`).join("");
  $("[data-join-rooms]", form).innerHTML = W.roomInfo.map((r) => `<label><input type="checkbox" name="rooms" value="${esc(r.id)}">${esc(r.name)}</label>`).join("");
  let who = "young";
  const setWho = (w) => {
    who = w;
    $$("[data-who-btn]", form).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.whoBtn === w)));
    $("[data-lbl-name]", form).textContent = w === "young" ? "Your first name" : "Your young person's first name";
    $("[data-lbl-contact]", form).textContent = w === "young" ? "An adult we can call" : "Your phone number";
    $$("[data-only=parent]", form).forEach((el) => { el.hidden = true; });
  };
  $("[data-who]", form).addEventListener("click", (e) => { const b = e.target.closest("[data-who-btn]"); if (b) setWho(b.dataset.whoBtn); });
  const err = $("[data-join-err]", form), done = $("[data-join-done]", form), go = $("[data-join-go]", form);
  const parts = $$(".who, .jgrid, .jform__small", form).concat(go);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("input[name=name]", form), ageS = $("select[name=age]", form), contact = $("input[name=contact]", form);
    const okN = !!name.value.trim(), okA = !!ageS.value, okC = contact.value.replace(/\D/g, "").length >= 10;
    name.setAttribute("aria-invalid", String(!okN)); ageS.setAttribute("aria-invalid", String(!okA)); contact.setAttribute("aria-invalid", String(!okC));
    const m = !okN ? "Add a first name." : !okA ? "Choose an age from 11 to 18." : !okC ? "Add a phone number with at least 10 digits." : "";
    err.hidden = !m; err.textContent = m;
    if (m) { (!okN ? name : !okA ? ageS : contact).focus(); return; }
    go.setAttribute("aria-busy", "true"); go.textContent = "Making your pass";
    setTimeout(() => {
      go.removeAttribute("aria-busy"); go.textContent = "Get my pass";
      const rs = $$("input[name=rooms]:checked", form).map((x) => W.rooms[x.value].name);
      $("[data-pass-no]", form).textContent = "OW-" + String(Math.floor(1000 + Math.random() * 9000));
      $("[data-pass-text]", form).textContent = `${name.value.trim()}, age ${ageS.value}. ${rs.length ? "Into " + rs.join(", ") + ". " : ""}Say this number at the door from ${W.open}. ${who === "parent" ? "We'll text you when they sign in for the first time. " : ""}Sample pass: nothing was sent.`;
      parts.forEach((p) => { p.hidden = true; }); err.hidden = true;
      done.hidden = false; done.focus();
      if (live) M.animate(done, { opacity: [0, 1], transform: ["rotate(-6deg) scale(0.9)", "rotate(-1deg) scale(1)"] }, { duration: 0.35, ease: [0.34, 1.56, 0.64, 1] });
    }, 800);
  });
  $("[data-join-again]", form).addEventListener("click", () => { form.reset(); parts.forEach((p) => { p.hidden = false; }); done.hidden = true; setWho(who); });
  rise("#join .sec-head", ".sec-head > *");
}

/* What's on page ------------------------------------------------------------------------------ */
function whatsOn() {
  const root = $("[data-whatson]");
  if (!root) return;
  const f = { day: "all", room: "all", age: "all" };
  const seg = (key, opts) => `<div class="seg" role="group" aria-label="${key}">${opts.map(([v, l], i) => `<button type="button" data-f="${key}" data-v="${esc(v)}" aria-pressed="${i === 0}">${esc(l)}</button>`).join("")}</div>`;
  $("[data-filters]", root).innerHTML = seg("day", [["all", "All week"], ...[1, 2, 3, 4, 5].map((d) => [String(d), W.DAYS[d].slice(0, 3)])]) + seg("room", [["all", "All rooms"], ...Object.entries(W.rooms).map(([k, r]) => [k, r.name.replace("The ", "")])]) + seg("age", [["all", "Any age"], ["11-14", "11 to 14"], ["15-18", "15 to 18"]]);
  const list = $("[data-wo-list]", root), today = new Date().getDay(), nowM = new Date().getHours() * 60 + new Date().getMinutes();
  const render = () => {
    const days = [1, 2, 3, 4, 5].filter((d) => f.day === "all" || String(d) === f.day);
    let html = "";
    days.forEach((d) => {
      const ss = W.on(d).filter((s) => (f.room === "all" || s.room === f.room) && (f.age === "all" || s.ages === f.age || s.ages === "all")).sort((a, b) => W.mins(a.start) - W.mins(b.start));
      if (!ss.length) return;
      html += `<section class="wo__day"><h2>${W.DAYS[d]}${d === today ? "<small>Today</small>" : ""}</h2>${ss.map((s) => {
        const on = d === today && nowM >= W.mins(s.start) && nowM < W.mins(s.end);
        return `<div class="wo__row${on ? " run is-now" : ""}"><span class="run__t">${esc(s.start)} to ${esc(s.end)}</span><span class="ses__room ses__room--${esc(s.room)}">${esc(W.rooms[s.room].name)}</span><p class="run__what"><b>${esc(s.title)}</b><span class="muted">${esc(s.note)}</span></p><span class="wo__age">${esc(AGE[s.ages])}</span></div>`;
      }).join("")}</section>`;
    });
    list.innerHTML = html || `<div class="wo__empty"><p>Nothing matches all three. Try another room or day.</p><button class="btn btn--tar" type="button" data-reset>Show everything</button></div>`;
    if (live) M.animate($$(".wo__day, .wo__empty", list), { opacity: [0, 1], transform: ["translateY(14px)", "translateY(0px)"] }, { duration: 0.3, ease: EASE, delay: M.stagger(0.05) });
  };
  render();
  root.addEventListener("click", (e) => {
    const b = e.target.closest("[data-f]");
    if (b) {
      f[b.dataset.f] = b.dataset.v;
      $$(`[data-f="${b.dataset.f}"]`, root).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      render(); return;
    }
    if (e.target.closest("[data-reset]")) { Object.keys(f).forEach((k) => { f[k] = "all"; }); $$("[data-f]", root).forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.v === "all"))); render(); }
  });
}

function lost() {
  const buff = $("[data-buff]");
  if (!buff || !live) return;
  // the council's roller buffs the 404 white, then it gets painted back, on a loop
  anime(buff, { scaleX: [0, 1, 1, 0], duration: 4200, delay: 800, loop: true, loopDelay: 900, ease: "inOutQuad" });
}

shared();
hero();
tonight();
rooms();
rota();
week();
parents();
join();
whatsOn();
lost();
