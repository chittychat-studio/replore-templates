/*
  site.js: behaviour and motion for Tangent (Sidetrack template). Copy comes from content.js, drawings from art.js.

  Motion budget
    - Signature: the route map. Press play and the episode runs at sixty times speed on the wall clock: a
      coloured line draws itself from sticker to sticker (one colour per tangent), an ink dot leads it, each
      sticker pops as the talk reaches it and the speech bubble shows what was said there. Scrub, click a
      sticker or a chapter to jump. It plays once by itself when it first scrolls into view.
    - Hero (Motion): stickers slap on in turn, the mic sticker wobbles slowly (paused off screen).
    - Marquee (Motion): topics run sideways; pauses on hover and off screen.
    - Episode wall (Motion): filtering fades and settles the tiles. Tiles, mugs and stubs arrive once (Motion inView).
    - Scroll (Motion scroll, js/scroll-motion.js): section heads rise once; as the hero leaves the mic and its
      stickers lift off; the topic marquee tilts level; the route card opens to full size; episode drawings drift
      in their tiles; the coat cupboard sticker spins on; the live photo drifts behind the stubs; the write-in
      panel slaps down; the footer word slides across. Episode page: the cover tips away as you read on.
      404: the wandering route lifts away.
  Reduced motion: the route is drawn to the end, no autoplay, no wobble, no marquee; scrubbing still works.
  Original work for Cardzo. MIT licence.
*/
import { setTheme } from "../engine/motion/view-transitions.js";
import { cover, mug, burst, scallop, COL } from "./art.js";
import { reveals, rise, linked } from "./scroll-motion.js";

const C = window.CONTENT;
const M = window.Motion;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const EASE = [0.22, 1, 0.36, 1];
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const secs = (t) => { const [m, s] = t.split(":").map(Number); return m * 60 + s; };
const clock = (n) => `${String(Math.floor(n / 60)).padStart(2, "0")}:${String(Math.floor(n % 60)).padStart(2, "0")}`;
const fmt = (iso) => new Date(iso + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

/* Theme: dark by design; the toggle switches to the day ground ---------------------------------------- */
function theme() {
  const btn = $("[data-theme-toggle]");
  if (!btn) return;
  const sync = () => {
    const light = document.documentElement.getAttribute("data-theme") === "light";
    btn.setAttribute("aria-pressed", String(light));
    btn.setAttribute("aria-label", light ? "Night theme" : "Light theme");
  };
  btn.addEventListener("click", (e) => {
    const light = document.documentElement.getAttribute("data-theme") === "light";
    setTheme(light ? "dark" : "light", { origin: e.clientX || e.clientY ? e : undefined }).then(sync);
  });
  sync();
}
function shared() {
  theme();
  $$("[data-footnote]").forEach((el) => { el.textContent = C.site.footnote; });
  $$("[data-email]").forEach((el) => { el.href = "mailto:" + C.site.email; });
  $$("[data-feed]").forEach((el) => { el.textContent = C.site.feed; });
  $$("[data-scallop]").forEach((el) => { el.innerHTML = scallop(COL.lime, 18, 84, 7); });
  $$("[data-scallop-lime]").forEach((el) => { el.innerHTML = scallop(COL.lime, 16, 80, 8); });
  $$("[data-burst]").forEach((el) => { el.innerHTML = burst(COL.tangerine, 14, 98, 76); });
  $("[data-copy]")?.addEventListener("click", async (e) => {
    const b = e.currentTarget;
    try { await navigator.clipboard.writeText(C.site.feed); b.textContent = "Copied"; } catch { b.textContent = "Select and copy"; }
    setTimeout(() => { b.textContent = "Copy feed"; }, 1800);
  });
}

/* Hero ------------------------------------------------------------------------------------------------------- */
function hero() {
  const pops = $$(".hero [data-pop]");
  if (!M || reduced) return;
  pops.forEach((p, i) => M.animate(p, { opacity: [0, 1], scale: [1.5, 1] }, { duration: 0.32, delay: 0.5 + i * 0.12, ease: [0.34, 1.56, 0.64, 1] }));
  M.animate(".hw__w", { opacity: [0, 1], y: [40, 0] }, { duration: 0.42, delay: M.stagger(0.09), ease: EASE });
  const mic = $("[data-wobble]");
  if (mic) {
    const a = M.animate(mic, { rotate: [-2, 2.5, -2] }, { duration: 5, repeat: Infinity, ease: "easeInOut" });
    new IntersectionObserver(([e]) => (e.isIntersecting ? a.play() : a.pause())).observe(mic);
  }
}

/* Marquee ------------------------------------------------------------------------------------------------------ */
function marquee() {
  const t = $("[data-marquee]");
  if (!t) return;
  const run = C.topics.map((x) => `<span>${esc(x)}<i></i></span>`).join("");
  t.innerHTML = run + run;
  if (!M || reduced) return;
  const a = M.animate(t, { x: ["0%", "-50%"] }, { duration: 36, repeat: Infinity, ease: "linear" });
  t.parentElement.addEventListener("mouseenter", () => a.pause());
  t.parentElement.addEventListener("mouseleave", () => a.play());
  new IntersectionObserver(([e]) => (e.isIntersecting ? a.play() : a.pause())).observe(t.parentElement);
}

/* Signature: the route map -------------------------------------------------------------------------------------- */
const POS = [[140, 300], [390, 125], [625, 345], [880, 130], [1075, 370], [400, 480]];
const POS5 = [[150, 330], [400, 150], [630, 420], [880, 160], [1070, 400]];
const SEGCOL = [COL.pink, COL.sky, COL.tangerine, COL.lime, COL.pink];
const FILL = [COL.lime, COL.pink, COL.sky, COL.tangerine, COL.lime, COL.pink];

function segPath(a, b, i) {
  const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy);
  const nx = -dy / len, ny = dx / len, k = (i % 2 ? -1 : 1) * Math.min(160, len * 0.45);
  const c1 = [a[0] + dx * 0.25 + nx * k, a[1] + dy * 0.25 + ny * k];
  const c2 = [a[0] + dx * 0.75 - nx * k * 0.7, a[1] + dy * 0.75 - ny * k * 0.7];
  return `M${a[0]} ${a[1]}C${c1[0].toFixed(0)} ${c1[1].toFixed(0)} ${c2[0].toFixed(0)} ${c2[1].toFixed(0)} ${b[0]} ${b[1]}`;
}

export function buildMap(root, ep, { autoplay = false } = {}) {
  const svg = $("[data-map-svg]", root);
  const route = ep.route;
  const total = secs(ep.length);
  const times = route.map((r) => secs(r.t));
  const P = route.length <= 5 ? POS5 : POS;
  const pos = route.map((_, i) => P[i % P.length]);
  let s = "";
  for (let i = 0; i < pos.length - 1; i++) s += `<path class="ghost" d="${segPath(pos[i], pos[i + 1], i)}"/>`;
  for (let i = 0; i < pos.length - 1; i++) s += `<path class="seg-bg" data-segbg="${i}" pathLength="1" d="${segPath(pos[i], pos[i + 1], i)}"/><path class="seg" data-seg="${i}" pathLength="1" stroke="${SEGCOL[i % SEGCOL.length]}" d="${segPath(pos[i], pos[i + 1], i)}"/>`;
  route.forEach((r, i) => {
    const [x, y] = pos[i];
    const shape = i % 3 === 0 ? scallop(FILL[i % FILL.length], 14, 70, 7) : i % 3 === 1 ? burst(FILL[i % FILL.length], 12, 92, 74) : `<circle cx="100" cy="100" r="86" fill="${FILL[i % FILL.length]}" stroke="${COL.ink}" stroke-width="5"/>`;
    const words = r.topic.split(" ");
    const longest = Math.max(words[0].length, words.slice(1).join(" ").length);
    const fs = longest > 9 ? ' style="font-size:15px"' : longest > 7 ? ' style="font-size:18px"' : "";
    const text = words.length > 1 ? `<text x="100" y="98" text-anchor="middle"${fs}>${esc(words[0])}</text><text x="100" y="122" text-anchor="middle"${fs}>${esc(words.slice(1).join(" "))}</text>` : `<text x="100" y="108" text-anchor="middle"${fs}>${esc(r.topic)}</text>`;
    s += `<g class="stop" data-stop="${i}" tabindex="0" role="button" aria-label="Jump to ${esc(r.t)}, ${esc(r.topic)}" transform="translate(${x - 86} ${y - 86}) scale(0.86)"><g class="stop-g">${shape}${text}<text class="ts" x="100" y="${words.length > 1 ? 146 : 136}" text-anchor="middle">${esc(r.t)}</text></g></g>`;
  });
  s += `<circle class="head" data-head r="13" cx="${pos[0][0]}" cy="${pos[0][1]}"/>`;
  svg.innerHTML = s;

  const segs = $$("[data-seg]", svg), segbg = $$("[data-segbg]", svg), stops = $$("[data-stop]", svg), head = $("[data-head]", svg);
  const now = $("[data-now]", root), len = $("[data-len]", root), scrub = $("[data-scrub]", root), btn = $("[data-play]", root);
  const icon = $("[data-icon]", root), line = $("[data-line]", root), who = $("[data-who]", root), chapters = $("[data-chapters]", root);
  len.textContent = ep.length;
  scrub.max = String(total);
  chapters.innerHTML = route.map((r, i) => `<li><button type="button" data-ch="${i}" style="--chip:${FILL[i % FILL.length]}"><span>${esc(r.t)}</span><span>${esc(r.topic)}</span></button></li>`).join("");
  const chBtns = $$("[data-ch]", chapters);
  segs.concat(segbg).forEach((p) => { p.style.strokeDasharray = "1 1"; p.style.strokeDashoffset = "1"; });

  let t = 0, playing = false, last = 0, active = -1;
  function render(sec) {
    t = Math.max(0, Math.min(total, sec));
    let cur = 0;
    for (let i = 0; i < times.length; i++) if (t >= times[i]) cur = i;
    for (let i = 0; i < segs.length; i++) {
      const p = t >= times[i + 1] ? 1 : t <= times[i] ? 0 : (t - times[i]) / (times[i + 1] - times[i]);
      segs[i].style.strokeDashoffset = String(1 - p);
      segbg[i].style.strokeDashoffset = String(1 - p);
      if (i === Math.min(cur, segs.length - 1)) {
        const L = segs[i].getTotalLength(), pt = segs[i].getPointAtLength(L * (cur >= segs.length ? 1 : p));
        head.setAttribute("cx", pt.x.toFixed(1)); head.setAttribute("cy", pt.y.toFixed(1));
      }
    }
    if (cur !== active) {
      active = cur;
      stops.forEach((g, i) => g.classList.toggle("is-on", i === cur));
      chBtns.forEach((b, i) => b.setAttribute("aria-current", String(i === cur)));
      line.textContent = route[cur].line;
      who.textContent = cur % 2 ? "Ollie" : "Dee";
      if (M && !reduced) M.animate(line.parentElement, { opacity: [0.3, 1], y: [6, 0] }, { duration: 0.24, ease: EASE });
    }
    now.textContent = clock(t);
    scrub.value = String(Math.round(t));
    scrub.setAttribute("aria-valuetext", `${clock(t)}, ${route[cur].topic}`);
  }
  const setPlaying = (p) => {
    playing = p;
    icon.setAttribute("d", p ? "M12 10h6v20h-6zM22 10h6v20h-6z" : "M14 10l16 10-16 10z");
    btn.setAttribute("aria-label", p ? "Pause the route" : "Play the route");
    if (p) { if (t >= total) render(0); last = performance.now(); requestAnimationFrame(tick); }
  };
  function tick(ts) {
    if (!playing) return;
    const dt = (ts - last) / 1000; last = ts;
    render(t + dt * 60);
    if (t >= total) { setPlaying(false); return; }
    requestAnimationFrame(tick);
  }
  btn.addEventListener("click", () => setPlaying(!playing));
  scrub.addEventListener("input", () => render(Number(scrub.value)));
  const seek = (i) => { render(times[i] + 0.5); };
  stops.forEach((g, i) => {
    g.addEventListener("click", () => seek(i));
    g.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); seek(i); } });
  });
  chBtns.forEach((b, i) => b.addEventListener("click", () => seek(i)));
  document.addEventListener("visibilitychange", () => { if (document.hidden && playing) setPlaying(false); });

  if (reduced) { render(total); return { play() {} }; }
  render(0);
  let auto = autoplay;
  if (auto && M) M.inView(root, () => { if (auto && !playing && t === 0) { auto = false; setPlaying(true); } }, { amount: 0.5 });
  return { play() { auto = false; render(0); setPlaying(true); } };
}

function routeSection() {
  const root = $("[data-map]");
  if (!root || $("[data-epi]")) return;
  const ep = C.episodes[0];
  $("[data-ep-n]").textContent = "Ep " + ep.n;
  $("[data-ep-title]").textContent = ep.title;
  const map = buildMap(root, ep, { autoplay: true });
  $$("[data-play-latest]").forEach((a) => a.addEventListener("click", () => setTimeout(() => map.play(), reduced ? 0 : 500)));
}

/* Episode wall ------------------------------------------------------------------------------------------------- */
/* Tile spans on the 12-column wall (columns x rows), in episode order: one big cover, then mixed sizes that pack
   into full rows. */
const SIZES = [[6, 4], [3, 2], [3, 2], [6, 2], [3, 3], [5, 3], [4, 3], [4, 2], [5, 2], [3, 2]];
function wall() {
  const ul = $("[data-wall]");
  if (!ul) return;
  const tags = ["All", ...new Set(C.episodes.map((e) => e.tag))];
  $("[data-chips]").innerHTML = tags.map((t, i) => `<button type="button" aria-pressed="${i === 0}" data-tag="${esc(t)}">${esc(t)}</button>`).join("");
  ul.innerHTML = C.episodes.map((e, i) => { const [c, r] = SIZES[i % SIZES.length]; return `<li class="ep${i === 0 ? " ep--big" : ""}" style="--c:${c};--r:${r};--bgc:${COL[e.colour] || COL.pink}" data-tagged="${esc(e.tag)}" data-reveal><a href="episode.html?ep=${e.n}"><span class="ep__art">${cover(e)}<span class="ep__n">${e.n}</span></span><span class="ep__t">${esc(e.title)}<small>${esc(e.length)} / ${esc(e.tag)}</small></span></a></li>`; }).join("");
  const empty = $("[data-empty]");
  $("[data-chips]").addEventListener("click", (ev) => {
    const b = ev.target.closest("[data-tag]");
    if (!b) return;
    $$("[data-tag]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    const tag = b.dataset.tag;
    ul.classList.toggle("is-filtered", tag !== "All");
    let shown = 0;
    $$(".ep", ul).forEach((li) => {
      const on = tag === "All" || li.dataset.tagged === tag;
      li.hidden = !on;
      if (on) { shown++; if (M && !reduced) M.animate(li, { opacity: [0, 1], scale: [0.94, 1] }, { duration: 0.26, ease: EASE }); }
    });
    empty.hidden = shown > 0;
  });
}

/* Hosts, live, write in ------------------------------------------------------------------------------------------- */
function hosts() {
  const box = $("[data-hosts]");
  if (box) box.innerHTML = C.hosts.map((h) => `<article class="host" data-reveal>${mug(h.mug, h.name + " drawn as a mug")}<h3>${esc(h.name)}</h3><p>${esc(h.line)}</p><p class="host__fact">${esc(h.fact)}</p></article>`).join("");
}
function live() {
  const ul = $("[data-live]");
  if (!ul) return;
  const cls = { "On sale": "on", "Few seats": "few", "Sold out": "out" };
  ul.innerHTML = C.live.map((l) => `<li class="stub${l.status === "Sold out" ? " stub--sold" : ""}" data-reveal><div class="stub__main"><p class="stub__city">${esc(l.city)}</p><p class="stub__venue">${esc(l.venue)}</p><span class="stub__status stub__status--${cls[l.status]}">${esc(l.status)}</span></div><div class="stub__side">${fmt(l.date)}</div></li>`).join("");
}
function write() {
  const f = $("[data-write]");
  if (!f) return;
  const msg = $("[data-write-msg]", f), btn = $("[data-write-btn]", f), def = msg.textContent;
  const say = (t) => { msg.textContent = t; if (M && !reduced) M.animate(msg, { opacity: [0, 1], x: [-6, 0] }, { duration: 0.22, ease: EASE }); };
  $$("input", f).forEach((i) => i.addEventListener("input", () => i.removeAttribute("aria-invalid")));
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = f.name.value.trim(), topic = f.topic.value.trim(), email = f.email.value.trim();
    const bad = [];
    if (!name) bad.push(f.name);
    if (!topic) bad.push(f.topic);
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) bad.push(f.email);
    bad.forEach((i) => i.setAttribute("aria-invalid", "true"));
    if (bad.length) { say(bad.includes(f.email) && bad.length === 1 ? "That email needs an @ and a dot (or leave it empty)." : "We need a name and a starting topic."); bad[0].focus(); return; }
    btn.disabled = true; btn.textContent = "Sending";
    // Replace this timeout with a POST to your form service.
    setTimeout(() => {
      btn.disabled = false; btn.textContent = "Send it in";
      say(`Got it, ${name}. "${topic}" is on the board for Sunday. (Sample form: nothing was sent.)`);
      f.reset();
      setTimeout(() => { msg.textContent = def; }, 6000);
    }, 800);
  });
}

/* Episode page ------------------------------------------------------------------------------------------------------- */
function episodePage() {
  const root = $("[data-epi]");
  if (!root) return;
  const n = Number(new URLSearchParams(location.search).get("ep") || C.episodes[0].n);
  const i = C.episodes.findIndex((e) => e.n === n);
  const ep = C.episodes[i];
  if (!ep) {
    $("[data-epi-title]").textContent = "No episode with that number";
    $("[data-epi-dek]").textContent = "It may not exist yet. We are only at episode " + C.episodes[0].n + ".";
    $("[data-epi-route]").hidden = true;
    $("[data-epi-empty]").hidden = true;
    return;
  }
  document.title = `Ep ${ep.n}: ${ep.title}. Tangent`;
  $("[data-epi-cover]").innerHTML = cover(ep);
  $("[data-epi-kick]").textContent = `Episode ${ep.n} / ${fmt(ep.date)} / ${ep.length} / ${ep.tag}`;
  $("[data-epi-title]").textContent = ep.title;
  $("[data-epi-dek]").textContent = ep.dek;
  const prev = C.episodes[i + 1], next = C.episodes[i - 1];
  $("[data-epi-nav]").innerHTML = `${prev ? `<a class="pill pill--ghost" href="episode.html?ep=${prev.n}">Ep ${prev.n}: ${esc(prev.title)}</a>` : "<span></span>"}${next ? `<a class="pill pill--lime" href="episode.html?ep=${next.n}">Ep ${next.n}: ${esc(next.title)}</a>` : `<a class="pill pill--lime" href="index.html#episodes">All episodes</a>`}`;
  if (ep.route) {
    $("[data-epi-empty]").hidden = true;
    buildMap($("[data-map]"), ep, { autoplay: true });
    $("[data-said]").innerHTML = ep.route.map((r, k) => `<li class="said__i" style="--chip:${FILL[k % FILL.length]}"><span class="said__t">${esc(r.t)}</span><span class="said__who">${k % 2 ? "Ollie" : "Dee"}</span><p>${esc(r.line)}</p></li>`).join("");
  } else $("[data-epi-route]").hidden = true;
  const more = C.episodes.filter((e) => e.tag === ep.tag && e.n !== ep.n).slice(0, 3);
  if (more.length) {
    $("[data-more-tag]").textContent = ep.tag.toLowerCase();
    $("[data-more]").innerHTML = more.map((e) => `<li class="more__i"><a href="episode.html?ep=${e.n}" style="--bgc:${COL[e.colour] || COL.pink}"><span class="more__art">${cover(e)}</span><span class="more__txt"><span class="more__n">Ep ${e.n}</span><span class="more__t">${esc(e.title)}</span><small>${esc(e.length)}</small></span></a></li>`).join("");
  } else $("[data-more-wrap]").hidden = true;
}

/* 404: a route that wanders off the page ----------------------------------------------------------------------------- */
function notFound() {
  const box = $("[data-nf-art]");
  if (!box) return;
  box.innerHTML = `<svg viewBox="0 0 900 220"><path class="nf__path" pathLength="1" d="M40 160C160 20 240 200 360 110S560 10 640 120 820 240 880 40" fill="none" stroke="${COL.ink}" stroke-width="26" stroke-linecap="round"/><path class="nf__path" pathLength="1" d="M40 160C160 20 240 200 360 110S560 10 640 120 820 240 880 40" fill="none" stroke="${COL.pink}" stroke-width="16" stroke-linecap="round"/><g transform="translate(-10 110) scale(0.5)"><g class="nf__s">${burst(COL.lime, 12, 92, 74)}</g></g><g transform="translate(310 60) scale(0.5)"><g class="nf__s">${scallop(COL.sky, 14, 70, 7)}</g></g><g transform="translate(590 70) scale(0.5)"><g class="nf__s"><circle cx="100" cy="100" r="86" fill="${COL.tangerine}" stroke="${COL.ink}" stroke-width="5"/></g></g></svg>`;
  if (!M || reduced) return;
  $$(".nf__path", box).forEach((p) => { p.style.strokeDasharray = "1 1"; M.animate(p, { strokeDashoffset: [1, 0] }, { duration: 1.6, ease: EASE }); });
  M.animate($$(".nf__s", box), { scale: [0, 1], opacity: [0, 1] }, { duration: 0.3, delay: M.stagger(0.4, { startDelay: 0.2 }), ease: [0.34, 1.56, 0.64, 1] });
}

/* Scroll story (Motion): one behaviour per section, never on an element the hero pops, the wobble, the marquee
   run, the route player, the filter, the engine reveal ([data-reveal]) or a hover/press transition moves.
   Static CSS rotations are kept in the keyframes. */
function scrollStory() {
  rise(".sh", { children: true, y: 22, stagger: 0.07 });
  rise(".hosts__h h2, .epi__h, .more__list", { y: 20 });
  const hero = $(".hero");
  if (hero) linked(".hero__art", { y: [0, -70] }, { target: hero, offset: ["start start", "end start"] });
  linked(".marquee", { rotate: [-3.5, 0] }, { target: ".marquee", offset: ["start end", "end start"] });
  linked(".map__card", { scale: [0.94, 1] }, { target: "[data-map]", offset: ["start end", "start 30%"] });
  linked(".ep__art svg", { y: [-10, 10], scale: [1.08, 1.08] }, { each: true });
  linked(".hosts__stk", { rotate: [-24, 12] }, { target: ".hosts__stk", offset: ["start end", "center center"] });
  linked(".live__photo img", { y: [-40, 40], scale: [1.14, 1.14] }, { target: ".live" });
  linked(".write__panel", { rotate: [-3, 0], y: [40, 0] }, { target: ".write__panel", offset: ["start end", "center center"] });
  linked(".foot__word", { x: ["-10%", "0%"] }, { target: ".foot", offset: ["start end", "end end"] });
  linked(".epi__cover", { rotate: [-3, -9], y: [0, 40] }, { target: ".epi__top", offset: ["start start", "end start"] });
  linked(".nf__art", { y: [0, -40] }, { target: ".nf", offset: ["start start", "end start"] });
}

shared();
hero();
marquee();
routeSection();
wall();
hosts();
live();
write();
episodePage();
notFound();
scrollStory();
reveals();
