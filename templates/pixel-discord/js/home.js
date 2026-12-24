/*
  home.js: Moss Club home page.
  - Hero: a chat window. The campfire banner loops in 8 fps steps (js/pixels.js); the sample conversation arrives
    message by message with "is typing" in between (anime.js timeline); you can post, and a member answers.
  - Channels: a tab list with a live preview of each room; sketches you post from the prompt land in #daily-sketch.
  - This week: today is marked from your clock; Remind me toggles.
  - Today's prompt: a working 16 x 16 drawing grid (pointer or keyboard), palette, eraser, clear, another prompt,
    post to the channel and save as PNG.
  - Roles: pick up to two badges. Join: your creature is made from your handle as you type; joining seats it at
    the campfire and says hello in the chat.
  Handle, roles and reminders are kept in this browser only (localStorage, try/catch). Reduced motion: everything
  shows at once and nothing travels. Transform and opacity only, often in steps.
  Original work for the Cardzo template gallery. MIT licence.
*/
import { createTimeline } from "../vendor/anime/anime.esm.min.js";
import { creatureCanvas, creatureGrid, drawGrid, campfire, badgeCanvas, sketchCanvas, PAL } from "./pixels.js";

const S = window.SITE || {};
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const M = () => window.Motion;
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const $ = (q, r = document) => r.querySelector(q);
const $$ = (q, r = document) => [...r.querySelectorAll(q)];
const store = { get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } } };
const STEP = (n) => (t) => Math.ceil(t * n) / n;
const clock = () => { const d = new Date(); return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`; };
const okHandle = (h) => /^[a-z0-9_-]{3,16}$/i.test(h);

let handle = store.get("moss-handle", "");
const me = () => handle || "guest";
let fire = null;

/* ---------- hero chat ---------- */
const feed = $("[data-feed]");
function message({ who, at, text, img = null, you = false }) {
  const li = document.createElement("li");
  li.className = "msg" + (you ? " msg--you" : "");
  li.appendChild(creatureCanvas(who));
  const body = document.createElement("div");
  body.innerHTML = `<p class="msg__who">${esc(who)}<time>${esc(at)}</time></p><p class="msg__text">${esc(text)}</p>`;
  if (img) { img.classList.add("msg__img"); body.appendChild(img); }
  li.appendChild(body);
  feed.appendChild(li);
  feed.scrollTop = feed.scrollHeight;
  const m = M();
  if (m && !reduce) m.animate(li, { opacity: [0, 1], transform: ["translateY(12px)", "translateY(0px)"] }, { duration: 0.25, ease: STEP(4) });
  return li;
}
let typingEl = null;
function typing(who) {
  if (!typingEl) { typingEl = document.createElement("p"); typingEl.className = "typing"; feed.after(typingEl); }
  typingEl.innerHTML = who ? `${esc(who)} is typing<span class="blink">_</span>` : "";
}
function hero() {
  const handles = [...new Set((S.chat || []).map((c) => c.who).concat(["tidepool", "acornbit"]))];
  fire = campfire($("[data-fire]"), handles);
  if (handle) fire.add(handle);
  $("[data-side]").innerHTML = ["welcome", "campfire", ...S.channels.map((c) => c.id)].slice(0, 7).map((c) => `<li class="${c === "campfire" ? "is-on" : ""}"># ${esc(c)}</li>`).join("");
  const chat = S.chat || [];
  if (reduce) chat.forEach((c) => message(c));
  else {
    // the sample conversation: a typing line, then the message, one after another (anime.js timeline)
    const tl = createTimeline({ autoplay: false });
    let t = 300;
    chat.forEach((c, i) => {
      tl.call(() => typing(c.who), t);
      t += i === 0 ? 700 : 900 + Math.min(1400, c.text.length * 14);
      tl.call(() => { typing(null); message(c); }, t);
      t += 350;
    });
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { tl.play(); io.disconnect(); } });
    io.observe(feed);
  }

  const form = $("[data-say]"), input = $("[data-say-in]");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const v = input.value.trim();
    if (!v) { input.focus(); return; }
    message({ who: me(), at: clock(), text: v, you: true });
    input.value = "";
    const who = chat[Math.floor(Math.random() * chat.length)].who;
    setTimeout(() => typing(who), reduce ? 0 : 500);
    setTimeout(() => { typing(null); message({ who, at: clock(), text: S.replies[Math.floor(Math.random() * S.replies.length)] }); }, reduce ? 300 : 1700);
  });
}

/* ---------- channels ---------- */
const posted = [];
function channels() {
  const tabs = $("[data-ch-tabs]"), panel = $("[data-ch-panel]");
  let cur = 0;
  tabs.innerHTML = S.channels.map((c, i) => `<button type="button" class="ch__btn" role="tab" id="tab-${esc(c.id)}" aria-controls="ch-panel" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-i="${i}"><b># ${esc(c.id)}</b><span>${esc(c.topic)}</span></button>`).join("");
  panel.id = "ch-panel";
  const render = () => {
    const c = S.channels[cur];
    panel.setAttribute("aria-labelledby", `tab-${c.id}`);
    panel.innerHTML = `<div class="ch__top"><p class="ch__name"># ${esc(c.id)}</p><a class="button button--sm" href="#join">Open the channel</a></div><p class="muted">${esc(c.topic)}</p><ul class="posts"></ul>`;
    const ul = $(".posts", panel);
    const list = c.id === "daily-sketch" ? [...posted, ...c.posts] : c.posts;
    list.forEach((p) => {
      const li = document.createElement("li");
      li.className = "post" + (p.mine ? " post--new" : "");
      li.appendChild(creatureCanvas(p.who));
      const d = document.createElement("div");
      d.innerHTML = `<p class="msg__who">${esc(p.who)}</p><p>${esc(p.text)}</p>`;
      if (p.art) { const s = typeof p.art === "string" ? sketchCanvas(p.art) : p.art.cloneNode(true); if (typeof p.art !== "string") s.getContext("2d").drawImage(p.art, 0, 0); s.className = "msg__img"; d.appendChild(s); }
      li.appendChild(d);
      ul.appendChild(li);
    });
    const m = M();
    if (m && !reduce) m.animate($$(".post", panel), { opacity: [0, 1], transform: ["translateX(-10px)", "translateX(0px)"] }, { duration: 0.24, delay: m.stagger(0.05), ease: STEP(3) });
  };
  const select = (i, focus) => {
    cur = (i + S.channels.length) % S.channels.length;
    $$(".ch__btn", tabs).forEach((b, j) => { b.setAttribute("aria-selected", String(j === cur)); b.tabIndex = j === cur ? 0 : -1; if (j === cur && focus) b.focus(); });
    render();
  };
  tabs.addEventListener("click", (e) => { const b = e.target.closest(".ch__btn"); if (b) select(Number(b.dataset.i)); });
  tabs.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); select(cur + 1, true); }
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); select(cur - 1, true); }
  });
  render();
  return { showDaily() { select(S.channels.findIndex((c) => c.id === "daily-sketch")); } };
}

/* ---------- this week ---------- */
function week() {
  const ol = $("[data-week]");
  const today = (new Date().getDay() + 6) % 7;   // Monday first
  const saved = store.get("moss-remind", []);
  ol.innerHTML = S.week.map((w, i) => `<li class="day${i === today ? " is-today" : ""}"><p class="day__d">${esc(w.d)}<time>${esc(w.time)}</time></p>${i === today ? '<span class="day__now">Today</span>' : ""}<p class="day__what">${esc(w.what)}</p><button type="button" class="remind" aria-pressed="${saved.includes(i)}" data-i="${i}" aria-label="Remind me: ${esc(w.what)}, ${esc(w.d)}">${saved.includes(i) ? "Reminder on" : "Remind me"}</button></li>`).join("");
  $("[data-today]").textContent = `Today is ${S.week[today].d}: ${S.week[today].what}, ${S.week[today].time}`;
  ol.addEventListener("click", (e) => {
    const b = e.target.closest(".remind");
    if (!b) return;
    const i = Number(b.dataset.i), on = b.getAttribute("aria-pressed") !== "true";
    b.setAttribute("aria-pressed", String(on)); b.textContent = on ? "Reminder on" : "Remind me";
    const list = store.get("moss-remind", []).filter((x) => x !== i);
    if (on) list.push(i);
    store.set("moss-remind", list);
  });
  const m = M();
  if (m && !reduce) {
    const days = $$(".day", ol);
    days.forEach((d) => { d.style.opacity = "0"; });
    m.inView(ol, () => { m.animate(days, { opacity: [0, 1], transform: ["translateY(16px)", "translateY(0px)"] }, { duration: 0.3, delay: m.stagger(0.06), ease: STEP(4) }); }, { margin: "0px 0px -15% 0px" });
  }
}

/* ---------- drawing grid ---------- */
function draw(ch) {
  const grid = $("[data-grid]");
  const COLS = [["ink", "Ink"], ["coral", "Coral"], ["sun", "Sun"], ["moss", "Moss"], ["teal", "Teal"], ["white", "White"]];
  const px = Array(256).fill(null);
  let colour = "ink", erase = false, down = false, cur = 0, pi = (S.prompts || []).indexOf("a lantern");
  grid.innerHTML = Array.from({ length: 256 }, (_, i) => `<div class="cell" data-c="${i}"></div>`).join("");
  grid.tabIndex = 0;
  const cells = $$(".cell", grid);
  const paint = (i) => { px[i] = erase ? null : colour; cells[i].style.background = px[i] ? PAL[px[i]] : ""; };
  const at = (e) => { const el = document.elementFromPoint(e.clientX, e.clientY); return el && el.dataset && el.dataset.c !== undefined ? Number(el.dataset.c) : -1; };
  grid.addEventListener("pointerdown", (e) => { down = true; grid.setPointerCapture(e.pointerId); const i = at(e); if (i >= 0) paint(i); });
  grid.addEventListener("pointermove", (e) => { if (!down) return; const i = at(e); if (i >= 0) paint(i); });
  grid.addEventListener("pointerup", () => { down = false; });
  grid.addEventListener("keydown", (e) => {
    const mv = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -16, ArrowDown: 16 }[e.key];
    if (mv !== undefined) { e.preventDefault(); cells[cur].classList.remove("is-cur"); cur = Math.max(0, Math.min(255, cur + mv)); cells[cur].classList.add("is-cur"); }
    if (e.key === " " || e.key === "Enter") { e.preventDefault(); paint(cur); }
  });
  // start with a lantern for today's prompt, so the grid shows what a 16 x 16 sketch looks like; Clear empties it
  const seed = (x, y, k) => { const i = y * 16 + x; px[i] = k; cells[i].style.background = PAL[k]; };
  for (let x = 6; x <= 9; x++) seed(x, 1, "ink");
  seed(5, 2, "ink"); seed(10, 2, "ink");
  for (let x = 4; x <= 11; x++) { seed(x, 3, "ink"); seed(x, 12, "ink"); }
  for (let y = 4; y <= 11; y++) { seed(4, y, "ink"); seed(11, y, "ink"); for (let x = 5; x <= 10; x++) seed(x, y, "sun"); }
  [[7, 6], [8, 6], [7, 7], [8, 7], [6, 8], [7, 8], [8, 8], [9, 8], [7, 9], [8, 9], [7, 10], [8, 10]].forEach(([x, y]) => seed(x, y, "coral"));
  seed(8, 5, "coral"); seed(7, 9, "white");
  for (let x = 5; x <= 10; x++) seed(x, 13, "ink");
  grid.addEventListener("focus", () => cells[cur].classList.add("is-cur"));
  grid.addEventListener("blur", () => cells[cur].classList.remove("is-cur"));

  const sw = $("[data-swatches]");
  sw.innerHTML = COLS.map(([k, n], i) => `<button type="button" class="sw" role="radio" aria-checked="${i === 0}" aria-label="${n}" style="background:${PAL[k]}" data-k="${k}"></button>`).join("");
  sw.addEventListener("click", (e) => { const b = e.target.closest(".sw"); if (!b) return; colour = b.dataset.k; erase = false; $("[data-tool]").setAttribute("aria-pressed", "false"); $$(".sw", sw).forEach((x) => x.setAttribute("aria-checked", String(x === b))); });
  $("[data-tool]").addEventListener("click", (e) => { erase = !erase; e.currentTarget.setAttribute("aria-pressed", String(erase)); });
  $("[data-clear]").addEventListener("click", () => { px.fill(null); cells.forEach((c) => { c.style.background = ""; }); msg(""); });
  const msg = (t) => { $("[data-draw-msg]").textContent = t; };
  $("[data-new-prompt]").addEventListener("click", () => {
    pi = (pi + 1) % S.prompts.length;
    const w = $("[data-prompt]");
    w.textContent = S.prompts[pi].replace(/^./, (c) => c.toUpperCase());
    const m = M();
    if (m && !reduce) m.animate(w, { opacity: [0, 1], transform: ["translateY(-8px)", "translateY(0px)"] }, { duration: 0.24, ease: STEP(3) });
  });
  const toCanvas = (scale = 1) => {
    const c = document.createElement("canvas"); c.width = 16 * scale; c.height = 16 * scale;
    const x = c.getContext("2d"); x.fillStyle = PAL.white; x.fillRect(0, 0, c.width, c.height);
    px.forEach((k, i) => { if (k) { x.fillStyle = PAL[k]; x.fillRect((i % 16) * scale, Math.floor(i / 16) * scale, scale, scale); } });
    return c;
  };
  $("[data-post]").addEventListener("click", () => {
    if (px.filter(Boolean).length < 5) { msg("Draw a few more pixels first."); return; }
    const word = $("[data-prompt]").textContent.toLowerCase();
    const art = toCanvas(1);
    posted.unshift({ who: me(), text: `my take on ${word}`, art, mine: true });
    message({ who: me(), at: clock(), text: `posted ${word} in #daily-sketch`, img: toCanvas(1), you: true });
    ch.showDaily();
    msg("Posted. It is at the top of #daily-sketch.");
  });
  $("[data-save-png]").addEventListener("click", () => {
    const a = document.createElement("a");
    a.href = toCanvas(16).toDataURL("image/png");
    a.download = `moss-club-${(S.prompts[pi] || "sketch").replace(/\s+/g, "-")}.png`;
    a.click();
    msg("Saved a 256 x 256 PNG.");
  });
}

/* ---------- roles ---------- */
function roles() {
  const el = $("[data-roles]");
  let picked = store.get("moss-roles", []);
  el.innerHTML = "";
  S.roles.forEach((r) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "role"; b.dataset.id = r.id;
    b.setAttribute("aria-pressed", String(picked.includes(r.id)));
    b.appendChild(badgeCanvas(r.id));
    b.insertAdjacentHTML("beforeend", `<b>${esc(r.name)}</b><span>${esc(r.gets)}</span>`);
    el.appendChild(b);
  });
  const label = $("[data-role-count]");
  const show = () => { label.textContent = picked.length ? `Picked: ${picked.map((id) => S.roles.find((r) => r.id === id).name).join(", ")}` : "Up to two"; };
  show();
  el.addEventListener("click", (e) => {
    const b = e.target.closest(".role");
    if (!b) return;
    const id = b.dataset.id, on = picked.includes(id);
    if (!on && picked.length >= 2) {
      label.textContent = "Two badges at most. Unpick one first.";
      const m = M();
      if (m && !reduce) m.animate(b, { transform: ["translateX(0px)", "translateX(-6px)", "translateX(6px)", "translateX(0px)"] }, { duration: 0.24, ease: STEP(4) });
      return;
    }
    picked = on ? picked.filter((x) => x !== id) : [...picked, id];
    b.setAttribute("aria-pressed", String(!on));
    store.set("moss-roles", picked);
    show();
  });
}

/* ---------- rules summary ---------- */
function rules() {
  const ol = $("[data-rules]");
  if (ol) ol.innerHTML = S.rules.map((r) => `<li><div><b>${esc(r.t)}</b><span>${esc(r.d)}</span></div></li>`).join("");
}

/* ---------- join ---------- */
function join() {
  const form = $("[data-join]"), input = $("[data-handle]"), err = $("[data-join-err]");
  const you = $("[data-you]"), name = $("[data-you-name]");
  const show = (h) => {
    const x = you.getContext("2d"); x.clearRect(0, 0, 16, 16);
    drawGrid(x, creatureGrid(h || "guest"));
    name.textContent = h || "guest";
  };
  input.value = handle;
  show(handle);
  let t = 0;
  input.addEventListener("input", () => {
    err.textContent = ""; input.removeAttribute("aria-invalid");
    clearTimeout(t);
    t = setTimeout(() => {
      show(input.value.trim());
      const m = M();
      if (m && !reduce) m.animate(you, { transform: ["scale(.9, 1.1)", "scale(1.06, .94)", "scale(1)"] }, { duration: 0.3, ease: STEP(3) });
    }, 120);
  });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const h = input.value.trim();
    if (!okHandle(h)) {
      err.textContent = h ? "Use 3 to 16 letters, numbers, - or _." : "Pick a handle first.";
      input.setAttribute("aria-invalid", "true"); input.focus();
      return;
    }
    handle = h; store.set("moss-handle", h);
    if (fire) fire.add(h);
    message({ who: h, at: clock(), text: "hello! just joined", you: true });
    err.textContent = "";
    name.textContent = `${h} joined. Your seat at the campfire is ready.`;
  });
}

hero();
const ch = channels();
week();
draw(ch);
roles();
rules();
join();
