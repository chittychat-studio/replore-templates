/*
  site.js: the glintpal home page.
    - three.js (engine runner): the chrome speech bubble in the hero, see bubble-scene.js.
    - anime.js 4.5.0: sequences. The headline lines rise in, the sparkles turn, friends sign on one by one,
      the strike lines draw across the left-out words.
    - Motion 14.6.0 (window.Motion): UI motion. Profile and chat entrances, the nudge shake, the preview pop,
      plan prices, section entrances, and the scroll story (scroll, js/scroll-motion.js): the chrome bubble
      (three.js) rises and turns and the away card lifts as the hero leaves, the buddy window grows to
      size, the preview avatar rolls in, the sticker turns on the poster, the room footage drifts in its
      frame, the plans slide up, the questions heading drifts beside the answers, the sign-up slides in
      (the footer word: js/shell.js).
  Transform and opacity only, wall-clock timing. Reduced motion: everything is shown in its end state, the hero
  card shows one message, the video stays on its poster and the bubble draws one still frame.
  Original work for Cardzo. MIT licence.
*/
import { animate as aAnimate, stagger as aStagger, createTimeline } from "../engine/vendor/anime/anime.esm.min.js";
import { mountScene } from "../engine/three/runner.js";
import { HERO_MESSAGES, GROUPS, MOODS, UNTIL, PLANS, FAQ } from "./content.js";
import "./shell.js";
import { rise, linked, sceneProgress } from "./scroll-motion.js";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const M = () => window.Motion;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private window */ } }
};
const clock = (d = new Date()) => `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
const FRIENDS = GROUPS.flatMap((g) => g.friends);
const byId = Object.fromEntries(FRIENDS.map((f) => [f.id, f]));
const moodOf = (id) => MOODS.find((m) => m.id === id) || MOODS[0];

/* ---------- hero: the chrome bubble ---------- */
const sceneEl = $("[data-scene-bubble]");
const heroScroll = { p: 0 };
if (sceneEl) mountScene(sceneEl, { scene: () => import("./bubble-scene.js"), options: { quality: "auto", scroll: heroScroll } });
// the three.js bubble reads the same scroll progress as the page (Motion scroll; 0 under reduced motion)
if (sceneEl) sceneProgress((p) => { heroScroll.p = p; }, ".gp-hero");

/* ---------- hero: headline and sparkles ---------- */
if (!reduced) {
  const lines = $$("[data-hero-title] > span");
  lines.forEach((l) => (l.style.opacity = "0"));
  createTimeline({ delay: 120 })
    .add(lines, { opacity: [0, 1], translateY: ["0.4em", "0em"], duration: 620, ease: "outBack(1.6)", delay: aStagger(110) });
  $$(".gp-sparkle").forEach((s, i) => {
    aAnimate(s, { rotate: [0, 90], scale: [1, 0.72, 1], duration: 3200 + i * 700, ease: "inOutSine", loop: true, delay: i * 400 });
  });
}

/* ---------- hero: the away message types itself, then the bubble "sends" ---------- */
const heroText = $("[data-hero-text]"), heroWho = $("[data-hero-who]"), heroTime = $("[data-hero-time]");
const heroMsgs = HERO_MESSAGES.slice();
const mine = store.get("gp-away", null);
if (mine && mine.text) heroMsgs.unshift({ who: "you", text: mine.text });
if (heroText && !reduced) {
  let i = 0, visible = true, timer = 0;
  new IntersectionObserver((e) => { visible = e[0].isIntersecting; }).observe($(".gp-hero"));
  const wait = (ms) => new Promise((r) => { timer = setTimeout(r, ms); });
  const run = async () => {
    for (;;) {
      const m = heroMsgs[i % heroMsgs.length];
      heroWho.textContent = m.who;
      heroTime.textContent = m.who === "you" ? clock() : (byId[m.who]?.since || clock());
      // type at a human pace from the wall clock, so a slow frame never stretches it
      const start = performance.now();
      let n = 0;
      while (n < m.text.length) {
        await wait(16);
        if (!visible) continue;
        n = Math.min(m.text.length, Math.floor((performance.now() - start) / 38));
        heroText.textContent = m.text.slice(0, n);
      }
      window.dispatchEvent(new CustomEvent("gp:sent"));
      await wait(3400);
      i += 1;
    }
  };
  heroText.textContent = "";
  run();
} else if (heroText) {
  heroText.textContent = heroMsgs[0].text;
  heroWho.textContent = heroMsgs[0].who;
}

/* ---------- [01] buddy list ---------- */
const listEl = $("[data-buddy-list]"), profEl = $("[data-profile]"), win = $("[data-window]");
const chats = {};
let current = "mo", lastNudge = 0;
const statusWord = { on: "online", away: "away", off: "signed off" };
function renderList() {
  listEl.innerHTML = GROUPS.map((g) => {
    const on = g.friends.filter((f) => f.status !== "off").length;
    return `<details class="gp-group" open><summary>${esc(g.name)} <small>${on} of ${g.friends.length} on</small></summary>
      <ul role="list">${g.friends.map((f) => `<li><button type="button" class="gp-friend${f.status === "off" ? " is-off" : ""}" data-friend="${f.id}" aria-pressed="${f.id === current}">
        <span class="gp-dot gp-dot--${f.status}" aria-hidden="true"></span>
        <span class="gp-friend__name">${esc(f.name)} <span class="sr-only">, ${statusWord[f.status]}</span></span>
        <span class="gp-friend__since">${f.since}</span>
        <span class="gp-friend__away">${esc(f.away)}</span></button></li>`).join("")}</ul></details>`;
  }).join("");
}
function chatHTML(id) {
  return (chats[id] || []).map((m) => `<p class="gp-msg gp-msg--${m.k}">${m.html}</p>`).join("");
}
function renderProfile(animateIn) {
  const f = byId[current], mood = moodOf(f.mood);
  profEl.innerHTML = `
    <div class="gp-profile__top">
      <span class="gp-avatar" style="--av:${mood.color}" aria-hidden="true">${esc(f.name[0])}</span>
      <div><h3 class="gp-profile__name">${esc(f.name)}</h3>
      <p class="gp-profile__state"><span class="gp-dot gp-dot--${f.status}" aria-hidden="true"></span> ${statusWord[f.status]} since ${f.since}</p></div>
    </div>
    ${f.away ? `<p class="gp-profile__away"><small>away message</small>${esc(f.away)}</p>` : ""}
    <dl class="gp-profile__facts">
      <dt>Mood</dt><dd><span class="gp-orb" style="--c:${mood.color}" aria-hidden="true"></span> ${mood.label}</dd>
      <dt>Song</dt><dd>${esc(f.song)}</dd>
      <dt>Top 3</dt><dd>${f.top.map((t) => esc(byId[t]?.name || t)).join(", ")}</dd>
    </dl>
    <div class="gp-chat">
      <div class="gp-chat__log" data-chat-log aria-live="polite">${chatHTML(current)}</div>
      <form class="gp-chat__form" data-chat-form>
        <label class="sr-only" for="chat-in">Message ${esc(f.name)}</label>
        <input id="chat-in" name="m" autocomplete="off" maxlength="120" placeholder="Say something to ${esc(f.name)}">
        <button class="gp-gloss gp-send" type="submit">Send</button>
      </form>
      <div class="gp-chat__row"><button class="gp-nudge" type="button" data-nudge>Nudge ${esc(f.name)}</button><span class="gp-friend__since">Sample chat. Nothing leaves this page.</span></div>
    </div>`;
  if (animateIn && !reduced && M()) M().animate(profEl.children, { opacity: [0, 1], transform: ["translateY(10px)", "none"] }, { duration: 0.24, delay: M().stagger(0.04), ease: [0.22, 1, 0.36, 1] });
}
function pushMsg(id, k, html) {
  (chats[id] ||= []).push({ k, html });
  if (id !== current) return;
  const log = $("[data-chat-log]", profEl);
  log.insertAdjacentHTML("beforeend", `<p class="gp-msg gp-msg--${k}">${html}</p>`);
  // each new line slides in from its own side (CSS keyframes in site.css, off under reduced motion)
  log.lastElementChild.classList.add("is-new");
  log.scrollTop = log.scrollHeight;
}
const REPLIES = ["ha, yes", "omw in 10", "wait what", "same", "tell me everything later"];
if (listEl) {
  renderList(); renderProfile(false);
  listEl.addEventListener("click", (e) => {
    const b = e.target.closest("[data-friend]");
    if (!b) return;
    current = b.dataset.friend;
    $$("[data-friend]", listEl).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    renderProfile(true);
  });
  profEl.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = $("input", e.target), text = input.value.trim(), f = byId[current], id = current;
    if (!text) { input.focus(); return; }
    input.value = "";
    pushMsg(id, "me", esc(text));
    if (f.status === "away") setTimeout(() => pushMsg(id, "them", `<b>Auto-reply from ${esc(f.name)}:</b> ${esc(f.away)}`), 500);
    else if (f.status === "off") setTimeout(() => pushMsg(id, "sys", `${esc(f.name)} is signed off and sees this when they sign on.`), 400);
    else setTimeout(() => pushMsg(id, "them", esc(REPLIES[(chats[id].length + id.length) % REPLIES.length])), 1100);
  });
  profEl.addEventListener("click", (e) => {
    if (!e.target.closest("[data-nudge]")) return;
    const f = byId[current], now = Date.now();
    if (now - lastNudge < 5000) { pushMsg(current, "sys", "Easy. One nudge every few seconds."); return; }
    lastNudge = now;
    pushMsg(current, "sys", `You nudged ${esc(f.name)} at ${clock()}.`);
    if (!reduced && M()) M().animate(win, { transform: ["translateX(0)", "translateX(-10px) rotate(-.4deg)", "translateX(9px) rotate(.4deg)", "translateX(-6px)", "translateX(4px)", "translateX(0)"] }, { duration: 0.42, ease: "easeOut" });
  });
  // friends sign on one by one the first time the window comes into view
  if (!reduced) {
    const rows = $$(".gp-friend", listEl), dots = $$(".gp-friend .gp-dot", listEl);
    rows.forEach((r) => (r.style.opacity = "0"));
    const io = new IntersectionObserver((en) => {
      if (!en[0].isIntersecting) return;
      io.disconnect();
      createTimeline()
        .add(rows, { opacity: [0, 1], translateX: [-14, 0], duration: 260, ease: "outCubic", delay: aStagger(90) })
        .add(dots, { scale: [0, 1.5, 1], duration: 420, ease: "outBack(2)", delay: aStagger(90) }, 120);
    }, { threshold: 0.25 });
    io.observe(win);
  }
}

/* ---------- [02] the away message composer ---------- */
const form = $("[data-compose]");
if (form) {
  const msg = $("[data-compose-msg]"), count = $("[data-compose-count]"), status = $("[data-compose-status]");
  const pText = $("[data-preview-text]"), pAuto = $("[data-preview-auto]"), pMood = $("[data-preview-mood]"), pOrb = $("[data-preview-orb]"), pUntil = $("[data-preview-until]"), pTime = $("[data-preview-time]"), bubble = $("[data-preview-bubble]");
  const saved = store.get("gp-away", { text: "", mood: "sunny", until: "Tonight" });
  let mood = saved.mood, until = saved.until;
  const radios = (wrap, items, key, cur, label) => {
    wrap.innerHTML = items.map((it) => {
      const id = typeof it === "string" ? it : it.id, on = id === cur;
      return `<button type="button" role="radio" aria-checked="${on}" tabindex="${on ? 0 : -1}" class="${key === "mood" ? "gp-moodbtn" : "gp-chip"}" data-${key}="${esc(id)}">${key === "mood" ? `<span class="gp-orb" style="--c:${it.color}" aria-hidden="true"></span>${it.label}` : esc(it)}</button>`;
    }).join("");
    wrap.setAttribute("role", "radiogroup"); wrap.setAttribute("aria-label", label);
  };
  radios($("[data-moods]"), MOODS, "mood", mood, "Mood");
  radios($("[data-until]"), UNTIL, "until", until, "Show it until");
  const paint = () => {
    const t = msg.value.trim() || "at the cinema, back by 11", m = moodOf(mood);
    pText.textContent = t; pAuto.textContent = t; pMood.textContent = m.label; pOrb.style.setProperty("--c", m.color); pUntil.textContent = until.toLowerCase(); pTime.textContent = clock();
    count.textContent = `${msg.value.length} / 80`;
    count.classList.toggle("is-near", msg.value.length >= 70);
  };
  msg.value = saved.text || "";
  paint();
  msg.addEventListener("input", () => { status.textContent = ""; status.className = "gp-form__msg"; paint(); });
  const pick = (attr) => (e) => {
    const b = e.target.closest(`[data-${attr}]`);
    if (!b) return;
    const wrap = b.parentElement;
    $$("[role=radio]", wrap).forEach((x) => { const on = x === b; x.setAttribute("aria-checked", String(on)); x.tabIndex = on ? 0 : -1; });
    if (attr === "mood") mood = b.dataset.mood; else until = b.dataset.until;
    paint();
    if (!reduced && M()) M().animate(bubble, { transform: ["scale(.96)", "scale(1.02)", "scale(1)"] }, { duration: 0.28, ease: [0.22, 1, 0.36, 1] });
  };
  const keys = (e) => {
    if (!["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"].includes(e.key)) return;
    const all = $$("[role=radio]", e.currentTarget), i = all.indexOf(document.activeElement);
    if (i < 0) return;
    e.preventDefault();
    const n = all[(i + (e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : all.length - 1)) % all.length];
    n.focus(); n.click();
  };
  ["mood", "until"].forEach((a) => { const w = $(`[data-${a === "mood" ? "moods" : "until"}]`); w.addEventListener("click", pick(a)); w.addEventListener("keydown", keys); });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = msg.value.trim();
    if (!text) { status.textContent = "Write something first, even just brb."; status.className = "gp-form__msg is-error"; msg.focus(); return; }
    store.set("gp-away", { text, mood, until });
    status.textContent = `Set at ${clock()}. Saved on this device only: this is a sample, nothing is posted.`;
    status.className = "gp-form__msg is-ok";
    if (!reduced && M()) M().animate(bubble, { transform: ["scale(1)", "scale(1.05) rotate(-1deg)", "scale(1)"] }, { duration: 0.3, ease: [0.22, 1, 0.36, 1] });
  });
  $("[data-compose-clear]").addEventListener("click", () => {
    msg.value = ""; store.set("gp-away", null); status.textContent = "Cleared. You show as online."; status.className = "gp-form__msg"; paint(); msg.focus();
  });
}

/* ---------- [03] strike lines draw across the left-out words ---------- */
const struck = $$("[data-struck] s");
if (struck.length && !reduced) {
  struck.forEach((s) => s.style.setProperty("--strike", "0"));
  const io = new IntersectionObserver((en) => {
    if (!en[0].isIntersecting) return;
    io.disconnect();
    aAnimate(struck, { "--strike": [0, 1], duration: 380, ease: "outQuad", delay: aStagger(170, { start: 200 }) });
  }, { threshold: 0.35 });
  io.observe($("[data-struck]"));
}

/* ---------- [04] the room video: plays on screen, never under reduced motion ---------- */
const video = $("[data-video]"), vToggle = $("[data-video-toggle]");
if (video) {
  let userPaused = reduced;
  const sync = () => { vToggle.textContent = video.paused ? "Play" : "Pause"; vToggle.setAttribute("aria-pressed", String(!video.paused)); };
  vToggle.addEventListener("click", () => { if (video.paused) { userPaused = false; video.play().catch(() => {}); } else { userPaused = true; video.pause(); } });
  video.addEventListener("play", sync); video.addEventListener("pause", sync);
  new IntersectionObserver((en) => {
    if (en[0].isIntersecting && !userPaused) video.play().catch(() => {}); else video.pause();
  }, { threshold: 0.3 }).observe(video);
  sync();
}

/* ---------- [05] plans ---------- */
const plansEl = $("[data-plans]");
if (plansEl) {
  let bill = "monthly", painted = false;
  const render = () => {
    plansEl.innerHTML = ["free", "plus"].map((k) => {
      const p = PLANS[k], price = bill === "monthly" ? p.monthly : p.yearly;
      const save = k === "plus" && bill === "yearly" ? `Saves $${p.monthly * 12 - p.yearly} on twelve months` : "";
      return `<article class="gp-plan gp-plan--${k}">
        ${k === "plus" ? `<span class="gp-plan__tag">sample price</span>` : ""}
        <h3 class="gp-plan__name">${p.name}</h3>
        <p class="gp-plan__price"><b data-price>$${price}</b><span>${price === 0 ? "for good" : bill === "monthly" ? "a month" : "a year"}</span></p>
        <p class="gp-plan__save">${save}</p>
        <ul role="list">${p.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
        ${k === "plus" ? `<a class="gp-gloss" href="#beta">Try Plus in the beta</a>` : `<a class="gp-chrome" href="#beta">Start free</a>`}
      </article>`;
    }).join("");
    // the new price rises in (CSS keyframes, off under reduced motion); skipped on the first paint
    if (painted) $$("[data-price]", plansEl).forEach((el) => el.classList.add("is-new"));
    painted = true;
  };
  $$("[data-bill]").forEach((b, _, all) => b.addEventListener("click", () => {
    bill = b.dataset.bill; all.forEach((x) => x.setAttribute("aria-checked", String(x === b))); render();
  }));
  render();
}

/* ---------- [06] questions ---------- */
const faqEl = $("[data-faq]");
if (faqEl) faqEl.innerHTML = FAQ.map((f, i) => `<details${i === 0 ? " open" : ""}><summary>${esc(f.q)}<i aria-hidden="true"></i></summary><p>${esc(f.a)}</p></details>`).join("");

/* ---------- [07] beta sign-up ---------- */
const signup = $("[data-signup]");
if (signup) {
  const input = $("input", signup), out = $("[data-signup-msg]");
  signup.addEventListener("submit", (e) => {
    e.preventDefault();
    const v = input.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
      input.setAttribute("aria-invalid", "true");
      out.textContent = v ? "That address is missing something. Check the part after the @." : "Add your email first.";
      out.className = "gp-signup__msg is-error"; input.focus(); return;
    }
    input.removeAttribute("aria-invalid");
    out.textContent = "Checking...";
    out.className = "gp-signup__msg";
    setTimeout(() => { signup.classList.add("is-done"); out.textContent = "You're on the list. Sample form: nothing was sent."; }, 700);
  });
  input.addEventListener("input", () => { input.removeAttribute("aria-invalid"); out.className = "gp-signup__msg"; });
}

/* ---------- section entrances ---------- */
if (!reduced && M()) {
  $$(".gp-sechead, .gp-window, .gp-preview, .gp-posterbox, .gp-video, .gp-rooms__copy, .gp-plan, .gp-acc").forEach((el) => {
    el.style.opacity = "0";
    M().inView(el, () => { M().animate(el, { opacity: [0, 1], transform: ["translateY(22px)", "none"] }, { duration: 0.3, ease: [0.22, 1, 0.36, 1] }); }, { amount: 0.12 });
  });
}

/* ---------- scroll story (Motion scroll) ----------
   One behaviour per section, never on an element anime.js, the entrances above or the preview pop move. */
function scrollStory() {
  const arrive = (t) => ({ target: t, offset: ["start end", "center center"] });
  rise(".gp-compose__grid > div:first-child, .gp-faq__grid > div:first-child, .gp-beta__in > div", { children: true, y: 20, stagger: 0.06 });
  linked(".gp-awaycard", { y: [0, -50] }, { target: ".gp-hero", offset: ["start start", "end start"] });
  linked(".gp-buddies > .gp-shell", { scale: [0.95, 1] }, arrive(".gp-buddies"));
  linked(".gp-preview .gp-avatar", { rotate: [-40, 0], x: [-24, 0] }, arrive(".gp-compose"));
  linked(".gp-sticker", { rotate: [-25, 30] }, { target: ".gp-poster" });
  linked(".gp-video video", { scale: [1.12, 1.12], y: ["-4%", "4%"] }, { target: ".gp-video" });
  linked(".gp-planrow", { y: [50, 0] }, arrive(".gp-plans"));
  if (matchMedia("(min-width: 960px)").matches) linked(".gp-faq__grid > div:first-child", { y: [-30, 40] }, { target: ".gp-faq" });
  linked(".gp-signup", { x: [50, 0] }, arrive(".gp-beta"));
}
scrollStory();
