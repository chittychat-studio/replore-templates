/*
  site.js: behaviour and motion for Big Dot (Kapow template). Copy comes from content.js, drawings from art.js.

  Motion budget
    - Signature (anime.js timeline): pop the balloon. The balloon bobs on its string; tap it (or press Enter) and it
      stretches, bursts into a yellow POP! starburst, two dozen Ben-Day dots fly out and fall, and the date card
      drops into its place. "Blow up another" inflates a new one. Wall-clock timing.
    - Comic page (Motion): the six panels slam onto the page in reading order the first time it scrolls into view.
    - Dress code (Motion): the figure and its speech bubble pop when the look or colour changes.
    - Ticket (anime.js): the ADMIT stamp thumps onto the stub when a booking goes through.
    - Countdown digits are plain text updates once a second.
    - Scroll (Motion inView and scroll()), one behaviour per section: section heads and their parts rise 20 px and
      fade in (400 ms, 60 ms stagger) once; the hero balloon drifts up and the hero circles part as the hero scrolls
      away; the dress-code sunburst turns with the section's scroll progress; the bill's names slide in from
      alternate sides; the balloon photo behind the ticket and the FAQ mirror ball turn as they pass; the footer
      wordmark's two words close together as it comes up. Venue page: the type photo turns, the floor plan and the
      run sheet rows rise in. No scroll-jacking.
  Reduced motion: no bob, no flying dots, no slams; the pop and every state change still happen, instantly.
  Original work for Cardzo. MIT licence.
*/
import { setTheme } from "../engine/motion/view-transitions.js";
import { createTimeline, animate as aAnimate } from "../engine/vendor/anime/anime.esm.min.js";
import { COL, balloon, burst, panelArt, figure, venueMap, scraps } from "./art.js";

const C = window.CONTENT;
const M = window.Motion;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const EASE = [0.22, 1, 0.36, 1];
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const money = (n) => "£" + n;
/* Minutes since noon, so 00:10 sorts after 23:15. */
const nightMin = (t) => { const [h, m] = t.split(":").map(Number); return ((h + 12) % 24) * 60 + m; };
const WORDS = ["zero", "one", "two", "three", "four", "five", "six"];

/* Theme: day by default; the toggle switches to night ------------------------------------------- */
function theme() {
  const btn = $("[data-theme-toggle]");
  if (!btn) return;
  const sync = () => {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    btn.setAttribute("aria-pressed", String(dark));
    btn.setAttribute("aria-label", dark ? "Day theme" : "Night theme");
  };
  btn.addEventListener("click", (e) => {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    setTheme(dark ? "light" : "dark", { origin: e.clientX || e.clientY ? e : undefined }).then(sync);
  });
  sync();
}
function shared() {
  theme();
  const E = C.event;
  $$("[data-date-long]").forEach((el) => { el.textContent = E.dateLong; });
  $$("[data-date-short]").forEach((el) => { el.textContent = E.dateShort; });
  $$("[data-doors]").forEach((el) => { el.textContent = E.doors; });
  $$("[data-venue]").forEach((el) => { el.textContent = E.venue; });
  $$("[data-footnote]").forEach((el) => { el.textContent = E.footnote; });
  $$("[data-email]").forEach((el) => { el.href = "mailto:" + E.email; });
  $$("[data-burst]").forEach((el) => { el.innerHTML = burst(COL[el.dataset.burst] || COL.yellow, 13, 98, 70); });
}

/* Signature: pop the balloon ---------------------------------------------------------------------- */
function balloonPop() {
  const zone = $("[data-pop-zone]");
  if (!zone) return;
  const btn = $("[data-balloon]", zone), float = $("[data-balloon-float]", zone), hint = $("[data-hint]", zone);
  const popped = $("[data-popped]", zone), word = $("[data-popword]", zone), card = $("[data-popcard]", zone);
  const fly = $("[data-fly]", zone), say = $("[data-pop-say]", zone), again = $("[data-reinflate]", zone);
  float.innerHTML = balloon(COL.red);
  let bob = null;
  const startBob = () => {
    if (!M || reduced) return;
    bob = M.animate(btn, { y: [-10, 10], rotate: [-2, 2] }, { duration: 2.6, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" });
  };
  startBob();
  if (bob) new IntersectionObserver(([e]) => { if (!bob) return; e.isIntersecting ? bob.play() : bob.pause(); }).observe(zone);

  const dotCols = [COL.yellow, COL.cobalt, COL.pink, COL.white, COL.red];
  fly.innerHTML = Array.from({ length: 24 }, (_, i) => `<i style="--s:${10 + (i * 7) % 18}px;--c:${dotCols[i % dotCols.length]}"></i>`).join("");
  const parts = $$("i", fly);

  const showPopped = () => { btn.hidden = true; hint.hidden = true; popped.hidden = false; say.textContent = `Pop! See you on ${C.event.dateLong}. ${C.event.doors}.`; };
  btn.addEventListener("click", () => {
    if (bob) bob.pause();
    if (reduced) { showPopped(); again.focus(); return; }
    const tl = createTimeline({ onComplete: () => again.focus({ preventScroll: true }) });
    tl.add(float, { scaleX: [1, 1.1], scaleY: [1, 0.94], duration: 110, ease: "outQuad" })
      .add(float, { scale: [1.1, 1.3], opacity: [1, 0], duration: 70, ease: "outQuad", onComplete: showPopped })
      .add(hint, { opacity: [1, 0], scale: [1, 0.6], duration: 90 }, "<<")
      .add(word, { scale: [0.2, 1], rotate: [-40, -8], opacity: [0, 1], duration: 280, ease: "outBack(2.2)" })
      .add(parts, {
        x: () => (Math.random() - 0.5) * 520,
        y: [{ to: () => -80 - Math.random() * 180, duration: 320, ease: "outQuad" }, { to: () => 260 + Math.random() * 160, duration: 620, ease: "inQuad" }],
        opacity: [{ to: 1, duration: 40 }, { to: 1, duration: 700 }, { to: 0, duration: 200 }],
        rotate: () => (Math.random() - 0.5) * 300,
        duration: 940,
        delay: (_, i) => i * 8
      }, "<<")
      .add(card, { y: [60, 0], rotate: [8, 2], opacity: [0, 1], duration: 280, ease: "outBack(1.4)" }, "<<+=140");
  });
  again.addEventListener("click", () => {
    popped.hidden = true; btn.hidden = false; hint.hidden = false; say.textContent = "";
    parts.forEach((p) => { p.style.opacity = "0"; });
    btn.focus({ preventScroll: true });
    if (reduced) { float.style.opacity = "1"; float.style.transform = ""; return; }
    aAnimate(float, { scale: [0.15, 1], opacity: [0, 1], duration: 420, ease: "outElastic(1, .7)", onComplete: () => { if (bob) bob.play(); else startBob(); } });
    aAnimate(hint, { opacity: [0, 1], scale: [0.6, 1], duration: 240, ease: "outBack" });
  });
}

/* Countdown -------------------------------------------------------------------------------------- */
function countdown() {
  const row = $("[data-count]");
  if (!row) return;
  const target = new Date(C.event.start).getTime();
  const out = { d: $("[data-c=d]"), h: $("[data-c=h]"), m: $("[data-c=m]"), s: $("[data-c=s]") };
  const pad = (n) => String(n).padStart(2, "0");
  let timer = 0;
  const tick = () => {
    const left = Math.max(0, target - Date.now());
    const t = Math.floor(left / 1000);
    out.d.textContent = pad(Math.floor(t / 86400));
    out.h.textContent = pad(Math.floor((t % 86400) / 3600));
    out.m.textContent = pad(Math.floor((t % 3600) / 60));
    out.s.textContent = pad(t % 60);
    row.setAttribute("aria-label", `${Math.floor(t / 86400)} days, ${Math.floor((t % 86400) / 3600)} hours and ${Math.floor((t % 3600) / 60)} minutes to go`);
    if (left === 0) { $("[data-count-done]").hidden = false; clearInterval(timer); }
  };
  tick();
  timer = setInterval(tick, 1000);
}

/* The night: comic page --------------------------------------------------------------------------- */
function comic() {
  const ol = $("[data-comic]");
  if (!ol) return;
  ol.innerHTML = C.night.map((p, i) => {
    const art = p.photo
      ? `<img src="assets/img/${esc(p.photo)}" alt="" loading="lazy" decoding="async">`
      : panelArt(p.art, p.colour);
    return `<li class="pn pn--${esc(p.size)}" style="--pc:${COL[p.colour] || COL.yellow}"><div class="pn__art" aria-hidden="true">${art}</div><p class="pn__cap"><b><span class="pn__t">${esc(p.time)}</span>${esc(p.title)}</b><span>${esc(p.line)}</span></p><span class="pn__n" aria-hidden="true">${i + 1}</span><span class="pn__sfx" aria-hidden="true">${esc(p.sfx)}</span></li>`;
  }).join("");
  if (!M || reduced) return;
  const pans = $$(".pn", ol);
  pans.forEach((p) => { p.style.opacity = "0"; });
  M.inView(ol, () => {
    M.animate(pans, { opacity: [0, 1], scale: [1.08, 1], rotate: [-1.5, 0] }, { duration: 0.24, delay: M.stagger(0.09), ease: EASE });
    M.animate($$(".pn__sfx", ol), { scale: [0, 1] }, { duration: 0.26, delay: M.stagger(0.09, { startDelay: 0.18 }), ease: [0.34, 1.56, 0.64, 1] });
  }, { amount: 0.25 });
}

/* Dress code -------------------------------------------------------------------------------------- */
function dress() {
  const fig = $("[data-fig]");
  if (!fig) return;
  fig.innerHTML = figure();
  const outfit = $(".fig__outfit", fig), bubble = $("[data-look-bubble]"), out = $("[data-look-out]");
  const state = { look: C.looks[0].id, colour: C.colours[0].id };
  $("[data-looks]").innerHTML = C.looks.map((l, i) => `<button type="button" class="chip" aria-pressed="${i === 0}" data-look="${esc(l.id)}"><span class="chip__pat chip__pat--${esc(l.id)}" aria-hidden="true"></span>${esc(l.name)}</button>`).join("");
  $("[data-colours]").innerHTML = C.colours.map((c, i) => `<button type="button" class="chip" aria-pressed="${i === 0}" data-colour="${esc(c.id)}"><span class="chip__sw" style="--sw:${esc(c.hex)}" aria-hidden="true"></span>${esc(c.name)}</button>`).join("");
  const apply = (animate) => {
    const look = C.looks.find((l) => l.id === state.look), col = C.colours.find((c) => c.id === state.colour);
    outfit.setAttribute("fill", `url(#look-${look.id})`);
    fig.style.setProperty("--look-c", col.hex);
    fig.style.setProperty("--look-bg", col.id === "yellow" ? COL.cobalt : COL.white);
    bubble.textContent = look.name + "!";
    out.textContent = `${look.name} in ${col.name.toLowerCase()}. ${look.line}`;
    if (animate && M && !reduced) {
      M.animate(fig, { scale: [0.94, 1], rotate: [-2, 0] }, { duration: 0.26, ease: [0.34, 1.56, 0.64, 1] });
      M.animate(bubble, { scale: [0.6, 1], opacity: [0, 1] }, { duration: 0.22, ease: EASE });
    }
  };
  $("[data-looks]").addEventListener("click", (e) => {
    const b = e.target.closest("[data-look]"); if (!b) return;
    state.look = b.dataset.look;
    $$("[data-look]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    apply(true);
  });
  $("[data-colours]").addEventListener("click", (e) => {
    const b = e.target.closest("[data-colour]"); if (!b) return;
    state.colour = b.dataset.colour;
    $$("[data-colour]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    apply(true);
  });
  apply(false);
}

/* Line-up ------------------------------------------------------------------------------------------ */
function bill() {
  const ol = $("[data-bill]");
  if (!ol) return;
  const cols = [COL.red, COL.cobalt, COL.yellow, COL.pink];
  ol.innerHTML = C.lineup.slice().sort((a, b) => nightMin(a.time) - nightMin(b.time)).map((a, i) => `<li><span class="bill__t">${esc(a.time)}</span><span class="bill__n" style="--bc:${cols[i % cols.length]}">${esc(a.name)}</span><span class="bill__w"><small>${esc(a.room)}</small>${esc(a.what)}</span></li>`).join("");
}

/* Tickets ------------------------------------------------------------------------------------------ */
function tickets() {
  const f = $("[data-ticket]");
  if (!f) return;
  $("[data-tiers]").innerHTML = C.tickets.map((t) => {
    const sold = t.status === "sold";
    return `<label class="tier${sold ? " tier--sold" : ""}"><input type="radio" name="tier" value="${esc(t.id)}"${sold ? " disabled" : ""}><span class="tier__dot" aria-hidden="true"></span><span><span class="tier__name">${esc(t.name)}</span><span class="tier__note">${esc(t.note)}</span></span><span class="tier__p">${money(t.price)}</span>${sold ? '<span class="tier__flag">Sold out</span>' : ""}</label>`;
  }).join("");
  const first = $("input[name=tier]:not([disabled])", f);
  if (first) first.checked = true;
  let qty = 1;
  const nEl = $("[data-qty-n]"), total = $("[data-total]"), buy = $("[data-buy]"), word = $("[data-qty-word]"), msg = $("[data-ticket-msg]"), stamp = $("[data-stamp]");
  const minus = $("[data-qty='-1']"), plus = $("[data-qty='1']");
  const def = msg.textContent;
  const price = () => C.tickets.find((t) => t.id === ($("input[name=tier]:checked", f) || {}).value)?.price || 0;
  const sync = () => {
    const sum = price() * qty;
    nEl.textContent = String(qty);
    total.textContent = money(sum);
    word.textContent = WORDS[qty] || String(qty);
    buy.textContent = `Get ${qty} ticket${qty > 1 ? "s" : ""}, ${money(sum)}`;
    minus.disabled = qty <= 1; plus.disabled = qty >= C.maxTickets;
    stamp.textContent = "Admit " + qty;
  };
  $$("[data-qty]").forEach((b) => b.addEventListener("click", () => {
    qty = Math.min(C.maxTickets, Math.max(1, qty + Number(b.dataset.qty)));
    sync();
    if (M && !reduced) M.animate(total, { scale: [1.15, 1] }, { duration: 0.2, ease: EASE });
  }));
  f.addEventListener("change", (e) => { if (e.target.name === "tier") sync(); });
  const email = f.email;
  email.addEventListener("input", () => email.removeAttribute("aria-invalid"));
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    const v = email.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
      email.setAttribute("aria-invalid", "true");
      msg.textContent = v ? "That email needs an @ and a dot." : "We need an email to send the tickets to.";
      email.focus();
      return;
    }
    buy.disabled = true; buy.textContent = "Booking";
    // Replace this timeout with your ticketing provider (a checkout link or an embed).
    setTimeout(() => {
      buy.disabled = false; sync();
      msg.textContent = `Booked: ${qty} for Big Dot. Tickets go to ${v}. (Sample checkout: nothing was charged.)`;
      stamp.classList.add("is-on");
      if (!reduced) aAnimate(stamp, { scale: [2.4, 1], opacity: [0, 1], duration: 260, ease: "outQuad" });
      setTimeout(() => { msg.textContent = def; }, 9000);
    }, 700);
  });
  sync();
}

/* FAQ --------------------------------------------------------------------------------------------- */
function faqs() {
  const box = $("[data-faqs]");
  if (box) box.innerHTML = C.faqs.map((q, i) => `<details class="qa"${i === 0 ? " open" : ""}><summary>${esc(q.q)}</summary><p>${esc(q.a)}</p></details>`).join("");
}

/* Venue page -------------------------------------------------------------------------------------- */
function venue() {
  const map = $("[data-vmap]");
  if (map) {
    map.innerHTML = venueMap(C.rooms);
    const card = $("[data-room-card]");
    const pick = (id) => {
      const r = C.rooms.find((x) => x.id === id);
      if (!r) return;
      $$(".vmap__room", map).forEach((g) => g.setAttribute("aria-pressed", String(g.dataset.room === id)));
      card.innerHTML = `<p class="room__k">Room</p><p class="room__n">${esc(r.name)}</p><p class="room__w">${esc(r.what)}</p><p class="room__t">${esc(r.when)}</p>`;
      if (M && !reduced) M.animate(card, { opacity: [0.4, 1], rotate: [-2, 0] }, { duration: 0.22, ease: EASE });
    };
    $$(".vmap__room", map).forEach((g) => {
      g.addEventListener("click", () => pick(g.dataset.room));
      g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(g.dataset.room); } });
    });
    pick(C.rooms[0].id);
  }
  const tb = $("[data-run]");
  if (tb) {
    const rooms = { "Doors": "Ink bar", "The portrait booth": "Portrait booth", "The Primaries play": "Press hall", "Costume parade": "Press hall", "The confetti drop": "Press hall", "Last song": "Press hall" };
    tb.innerHTML = C.night.map((p) => `<tr><td>${esc(p.time)}</td><td><b>${esc(p.title)}</b>${esc(p.line)}</td><td>${esc(rooms[p.title] || "")}</td></tr>`).join("");
  }
}

/* 404 --------------------------------------------------------------------------------------------- */
function notFound() {
  const box = $("[data-scraps]");
  if (!box) return;
  box.innerHTML = scraps(COL.red);
  if (!M || reduced) return;
  M.animate($$("path", box), { opacity: [0, 1], y: [-30, 0], rotate: [-20, 0] }, { duration: 0.28, delay: M.stagger(0.06), ease: [0.34, 1.56, 0.64, 1] });
}

/* Scroll-driven motion (Motion) ------------------------------------------------------------------ */
const PAGE = ["start end", "end start"];
function linked(el, kf, target = el, offset = PAGE) {
  if (!el) return;
  M.scroll(M.animate(el, kf, { ease: "linear" }), { target, offset });
}
function rise(groups) {
  groups.forEach(([root, sel, opts = {}]) => {
    const host = typeof root === "string" ? $(root) : root;
    if (!host) return;
    const els = $$(sel, host);
    if (!els.length) return;
    const from = opts.x ? (i) => ({ x: i % 2 ? opts.x : -opts.x, y: 0 }) : () => ({ x: 0, y: 20 });
    els.forEach((el, i) => { const f = from(i); el.style.opacity = "0"; el.style.transform = `translate(${f.x}px, ${f.y}px)`; });
    let done = false;
    const show = () => {
      if (done) return;
      done = true; stop(); removeEventListener("scroll", check);
      els.forEach((el, i) => { const f = from(i); M.animate(el, { opacity: [0, 1], x: [f.x, 0], y: [f.y, 0] }, { duration: 0.4, delay: i * 0.06, ease: EASE }); });
    };
    /* Catch-up: a fast scroll or a jump can skip the inView threshold; anything the reader has reached still shows. */
    const check = () => { if (host.getBoundingClientRect().top < innerHeight * 0.8) requestAnimationFrame(show); };
    const stop = M.inView(host, show, { amount: opts.amount ?? 0.2 });
    addEventListener("scroll", check, { passive: true });
  });
}
function scrollMotion() {
  if (!M || reduced || !M.scroll) return;
  const hero = $(".hero");
  if (hero) {
    const off = ["start start", "end start"];
    linked($(".pop", hero), { y: [0, -160], rotate: [0, 6] }, hero, off);
    linked($(".blob--pink", hero), { x: [0, -80], y: [0, 60] }, hero, off);
    linked($(".blob--red", hero), { x: [0, 90], y: [0, -40] }, hero, off);
    linked($(".hero__copy", hero), { y: [0, 70] }, hero, off);
  }
  linked($(".rays"), { rotate: [0, 50] }, $(".dress"));
  linked($(".tix__photo img"), { rotate: [-25, 25] }, $(".tix"));
  linked($(".faq__ball img"), { rotate: [-30, 30] }, $(".faq__ball"));
  linked($(".vhero__photo img"), { rotate: [0, 30], scale: [1, 1.12] }, $(".vhero"), ["start start", "end start"]);
  const fw = $$(".foot__word span");
  if (fw.length === 2) {
    const off = ["start end", "end end"];
    linked(fw[0], { x: [-48, 0] }, $(".foot"), off);
    linked(fw[1], { x: [48, 0], rotate: [-3, -3] }, $(".foot"), off);
  }
  rise([
    [".count__head", ".h2"], [".count__row", ".cp"],
    ["#night .sec-head", ":scope > *"],
    [".dress__ctl", ":scope > *"],
    ["#lineup .sec-head", ":scope > *"], ["[data-bill]", "li", { x: 60, amount: 0.1 }],
    [".tix__in", ".tix__h"],
    [".faq__side", ":scope > *"], ["[data-faqs]", ".qa"],
    [".vmap .sec-head", ":scope > *"], [".vmap__in", ":scope > *"],
    [".run .sec-head", ":scope > *"], ["[data-run]", "tr", { amount: 0.1 }],
    [".getting__grid", ".gt"]
  ]);
}

shared();
balloonPop();
countdown();
comic();
dress();
bill();
tickets();
faqs();
venue();
notFound();
scrollMotion();
