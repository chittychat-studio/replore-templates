/*
  site.js: behaviour and motion for Dotty (Plates template). Words come from js/content.js; prints are made by
  js/print.js from Pixabay photos, in the browser.

  Motion budget (one purposeful behaviour per section)
    - Hero (Motion): the day's print comes off the press: its three plates land one after another, each a little
      out of register and then snapping true; the speech bubble and reaction dots pop on. As you scroll away the
      card tilts further and lifts (Motion scroll, CSS translate and rotate).
    - How a print is made (signature, Motion scroll, pinned): the photo is shot, three ink swatches drop in, then
      the three plates slide down onto the paper one by one from far out of register into register as you scroll,
      the photo fades out under them, and the print is stamped as posted. The four steps follow.
    - Try a print: your photo (or a sample), an ink set and a dot size, printed live; download as a PNG.
    - Today's wall (Motion): prints arrive in a stagger and refilter by friends or nearby; the cards drift at two
      speeds as you scroll; reaction dots count up.
    - What it leaves out (Motion inView): the starbursts spin in.
    - Plans: the monthly or yearly switch recounts the price.
  Transform and opacity only (canvas drawing for the prints). Reduced motion: every print is already printed and in
  register, nothing pins.
  Original work for Cardzo. MIT licence.
*/
import { initThemeToggle } from "../engine/motion/view-transitions.js";
import { animate as anime, stagger as aStagger } from "../engine/vendor/anime/anime.esm.min.js";
import { loadImage, separate, composite } from "./print.js";

const D = window.DOTTY;
const M = window.Motion;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const narrow = () => matchMedia("(max-width: 860px)").matches;
const EASE = [0.22, 1, 0.36, 1];
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const clamp01 = (x) => Math.min(1, Math.max(0, x));
const smooth = (a, b, t) => { const x = clamp01((t - a) / (b - a)); return x * x * (3 - 2 * x); };
const idle = (fn) => (window.requestIdleCallback ? requestIdleCallback(fn, { timeout: 600 }) : setTimeout(fn, 60));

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
const printById = (id) => D.prints.find((p) => p.id === id);

/* Reaction dots: counts live in this visit; pressing adds yours. */
const mine = new Set();
function reactsHtml(p) {
  const set = D.inks[p.ink];
  return set.inks.map((ink, i) => `<button class="react" type="button" aria-pressed="${mine.has(p.id + i)}" aria-label="React with ${esc(ink.name.toLowerCase())}, ${p.reacts[i] + (mine.has(p.id + i) ? 1 : 0)} so far" data-react="${esc(p.id)}" data-i="${i}"><i style="background:${ink.hex}"></i><span>${p.reacts[i] + (mine.has(p.id + i) ? 1 : 0)}</span></button>`).join("");
}
function bindReacts(root) {
  root.addEventListener("click", (e) => {
    const b = e.target.closest("[data-react]");
    if (!b) return;
    e.preventDefault();
    const key = b.dataset.react + b.dataset.i, p = printById(b.dataset.react), i = +b.dataset.i;
    if (mine.has(key)) mine.delete(key); else mine.add(key);
    const on = mine.has(key), n = p.reacts[i] + (on ? 1 : 0);
    $$(`[data-react="${p.id}"][data-i="${i}"]`).forEach((x) => { x.setAttribute("aria-pressed", String(on)); x.querySelector("span").textContent = n; });
    if (live) M.animate(b.querySelector("i"), { transform: ["scale(1.6)", "scale(1)"] }, { duration: 0.3, ease: [0.34, 1.56, 0.64, 1] });
  });
}

/* Shared ------------------------------------------------------------------------------------- */
function shared() {
  $$("[data-email]").forEach((el) => { el.textContent = D.app.email; });
  $$("[data-email-link]").forEach((el) => { el.href = "mailto:" + D.app.email; });
  $$("[data-footnote]").forEach((el) => { el.textContent = D.app.footnote; });
  initThemeToggle($("[data-theme-toggle]"));
  const links = $$(".nav a[href^='#']");
  if (links.length && M) links.forEach((a) => {
    const sec = $(a.getAttribute("href"));
    if (sec) M.inView(sec, () => { links.forEach((l) => l.removeAttribute("aria-current")); a.setAttribute("aria-current", "true"); return () => a.removeAttribute("aria-current"); }, { amount: 0.25 });
  });
  bindReacts(document.body);
}

/* Hero ---------------------------------------------------------------------------------------- */
async function hero() {
  const root = $("[data-hero]");
  if (!root) return;
  const p = printById(D.hero.id), set = D.inks[p.ink];
  $("[data-hero-bubble]", root).textContent = `${p.handle} posted at ${p.time}`;
  $("[data-hero-edition]", root).textContent = `${set.name} inks, today`;
  $("[data-hero-reacts]", root).innerHTML = reactsHtml(p);
  rise(root, [$(".plates-chip", root), $(".hero__intro", root), $(".hero__cta", root), $(".hero__facts", root)], { amount: 0.05 });
  if (live) anime($$(".hero__title .ln", root), { translateY: ["40%", "0%"], opacity: [0, 1], duration: 600, delay: aStagger(90, { start: 100 }), ease: "outExpo" });
  const card = $("[data-hero-card]", root), canvas = $("[data-hero-print]", root);
  try {
    const img = await loadImage(p.src);
    const plates = separate(img, set, { size: 600, cell: 8 });
    card.classList.add("is-printed");
    if (!live) { composite(canvas, plates); return; }
    // three plates land one after another, out of register, then snap true (wall clock)
    const start = performance.now(), offs = [[-34, -22], [28, -30], [-18, 30]];
    const frame = (t) => {
      const e = (t - start) / 1000;
      const shown = plates.layers.map((_, i) => clamp01((e - 0.25 - i * 0.45) / 0.35));
      const snap = smooth(1.7, 2.1, e);
      composite(canvas, { ...plates, layers: plates.layers.filter((_, i) => shown[i] > 0) }, { offsets: offs.filter((_, i) => shown[i] > 0).map((o, k) => [o[0] * (1 - snap), o[1] * (1 - snap)]) });
      if (e < 2.2) requestAnimationFrame(frame); else composite(canvas, plates);
    };
    requestAnimationFrame(frame);
    M.animate([$("[data-hero-bubble]", root), ...$$(".react", root)], { opacity: [0, 1], transform: ["scale(0.4)", "scale(1)"] }, { duration: 0.3, ease: [0.34, 1.56, 0.64, 1], delay: M.stagger(0.12, { startDelay: 2.0 }) });
  } catch { /* the greyscale photo stays as the fallback */ }
  if (live) M.scroll((q) => { card.style.translate = `0 ${-70 * q}px`; card.style.rotate = `${3 + 6 * q}deg`; }, { target: root, offset: ["start start", "end start"] });
}

/* How a print is made (signature) --------------------------------------------------------------- */
function how() {
  const root = $("[data-how]");
  if (!root) return;
  const p = printById(D.hero.id), set = D.inks[p.ink];
  $("[data-steps]", root).innerHTML = D.steps.map((s) => `<li class="step"><span class="step__no">${esc(s.no)}</span><b>${esc(s.name)}</b><p>${esc(s.text)}</p></li>`).join("");
  $("[data-inks]", root).innerHTML = set.inks.map((i) => `<li class="ink"><span style="background:${i.hex}"></span><b>${esc(i.name)}</b></li>`).join("");
  $("[data-stamp]", root).textContent = `Posted ${p.time}`;
  const steps = $$(".step", root), inks = $$(".ink", root), photo = $("[data-photo]", root), stamp = $("[data-stamp]", root);
  const plates = $$("[data-plate]", root);
  // the plates are drawn when the photo has loaded; pinning starts at once so the page height is right
  const drawPlates = loadImage(p.src).then((img) => {
    const sep = separate(img, set, { size: 640, cell: 8 });
    plates.forEach((c, i) => { c.width = c.height = sep.size; const x = c.getContext("2d"); x.drawImage(sep.layers[i], 0, 0); });
  }).catch(() => {});
  const setStep = (k) => steps.forEach((s, i) => { s.classList.toggle("is-on", i === k); s.classList.toggle("is-done", i < k); });
  if (!live || narrow()) {
    drawPlates.then(() => { photo.style.opacity = "0"; });
    rise(root, ".step");
    return;
  }
  root.classList.add("is-live");
  const offs = [[-0.42, -0.5], [0.46, -0.38], [-0.3, 0.52]];
  const render = (q) => {
    // 0 to .18 shoot, .18 to .36 inks, .36 to .82 print, .82 to 1 post
    setStep(q < 0.18 ? 0 : q < 0.36 ? 1 : q < 0.82 ? 2 : 3);
    inks.forEach((el, i) => { const t = smooth(0.18 + i * 0.05, 0.26 + i * 0.05, q); el.style.opacity = String(t); el.style.transform = `translateY(${(1 - t) * -40}px) scale(${0.6 + 0.4 * t})`; });
    plates.forEach((c, i) => {
      const t = smooth(0.36 + i * 0.13, 0.5 + i * 0.13, q);
      const snap = smooth(0.74, 0.82, q);
      const k = (1 - t) + 0.06 * t * (1 - snap); // far out, then a little out of register, then true
      c.style.opacity = String(Math.min(1, t * 1.4));
      c.style.transform = `translate(${(offs[i][0] * 100 * k).toFixed(2)}%, ${(offs[i][1] * 100 * k).toFixed(2)}%)`;
    });
    photo.style.opacity = String(1 - smooth(0.4, 0.78, q));
    const st = smooth(0.84, 0.92, q);
    stamp.style.opacity = String(st);
    stamp.style.transform = `scale(${1.6 - 0.6 * st})`;
  };
  render(0);
  M.scroll((q) => render(clamp01((q - 0.02) / 0.96)), { target: root, offset: ["start start", "end end"] });
  rise(".how__head", ".how__head > *");
}

/* Try a print --------------------------------------------------------------------------------- */
function tryIt() {
  const root = $("[data-try]");
  if (!root) return;
  const canvas = $("[data-try-canvas]", root), status = $("[data-try-status]", root);
  const samples = $("[data-samples]", root), sets = $("[data-sets]", root), dot = $("[data-try-dot]", root);
  const pick = D.prints.slice(0, 5);
  samples.innerHTML = pick.map((p, i) => `<button type="button" aria-pressed="${i === 0}" aria-label="Use the sample photo: ${esc(p.caption)}" data-sample="${esc(p.src)}"><img src="${esc(p.src)}" alt=""></button>`).join("");
  sets.innerHTML = Object.entries(D.inks).map(([k, s], i) => `<span class="set"><input type="radio" name="inkset" id="set-${k}" value="${k}"${i === 0 ? " checked" : ""}><label for="set-${k}"><b>${esc(s.name)}</b><span>${s.inks.map((x) => `<i style="background:${x.hex}" title="${esc(x.name)}"></i>`).join("")}</span></label></span>`).join("");
  let src = pick[0].src, own = null, label = "the sample photo";
  let t = 0;
  const draw = () => {
    clearTimeout(t);
    t = setTimeout(async () => {
      status.textContent = "Printing";
      try {
        const img = own || (await loadImage(src));
        const set = D.inks[$("input[name=inkset]:checked", root).value];
        const plates = separate(img, set, { size: 600, cell: +dot.value });
        composite(canvas, plates);
        if (live) M.animate(canvas, { opacity: [0.4, 1] }, { duration: 0.25 });
        status.textContent = `Printed ${label} in ${set.name} inks, ${dot.value} px dots. Nothing was uploaded.`;
      } catch { status.textContent = "That file could not be read as a picture. Try a JPEG or PNG."; }
    }, 60);
  };
  draw();
  samples.addEventListener("click", (e) => {
    const b = e.target.closest("[data-sample]");
    if (!b) return;
    $$("[data-sample]", samples).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    src = b.dataset.sample; own = null; label = "the sample photo"; draw();
  });
  sets.addEventListener("change", draw);
  dot.addEventListener("input", draw);
  $("[data-try-file]", root).addEventListener("change", (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    if (!/^image\//.test(f.type)) { status.textContent = "Choose a picture file (JPEG, PNG or WebP)."; return; }
    const url = URL.createObjectURL(f);
    const im = new Image();
    im.onload = () => { own = im; label = "your photo"; $$("[data-sample]", samples).forEach((x) => x.setAttribute("aria-pressed", "false")); draw(); };
    im.onerror = () => { status.textContent = "That file could not be read as a picture. Try a JPEG or PNG."; };
    im.src = url;
  });
  $("[data-try-save]", root).addEventListener("click", () => {
    try {
      canvas.toBlob((b) => {
        if (!b) { status.textContent = "This browser could not save the print."; return; }
        const a = document.createElement("a");
        a.href = URL.createObjectURL(b); a.download = "dotty-print.png"; a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 2000);
        status.textContent = "Saved as dotty-print.png.";
      }, "image/png");
    } catch { status.textContent = "This browser could not save the print."; }
  });
  rise("#try .sec-head", ".sec-head > *");
}

/* Today's wall -------------------------------------------------------------------------------- */
function cardHtml(p) {
  const set = D.inks[p.ink];
  return `<li class="pcard" data-id="${esc(p.id)}"><div class="card"><span class="pcard__set">${esc(set.name)}</span>
    <a href="print.html?p=${esc(p.id)}" aria-label="Open the print by ${esc(p.handle)}: ${esc(p.caption)}"><div class="pcard__print"><img src="${esc(p.src)}" alt="" loading="lazy"><canvas width="420" height="420" role="img" aria-label="${esc(p.alt)}"></canvas></div></a>
    <p class="pcard__meta"><b>@${esc(p.handle)}</b><span>${esc(p.time)}</span></p>
    <p class="pcard__cap">${esc(p.caption)}</p>
    <div class="reacts">${reactsHtml(p)}</div></div></li>`;
}
function printCards(root) {
  // print each card when it comes near the screen, one at a time in idle moments
  const cards = $$(".pcard:not(.is-printed)", root);
  const io = new IntersectionObserver((ents) => {
    ents.forEach((en) => {
      if (!en.isIntersecting) return;
      io.unobserve(en.target);
      const li = en.target, p = printById(li.dataset.id);
      idle(async () => {
        try {
          const img = await loadImage(p.src);
          composite($("canvas", li), separate(img, D.inks[p.ink], { size: 420, cell: 6 }));
          li.classList.add("is-printed");
        } catch {}
      });
    });
  }, { rootMargin: "300px 0px" });
  cards.forEach((c) => io.observe(c));
}
function wall() {
  const list = $("[data-wall]");
  if (!list) return;
  let group = "friends";
  $$("[data-n]").forEach((el) => { el.textContent = `(${D.prints.filter((p) => p.group === el.dataset.n).length})`; });
  const render = (anim) => {
    list.innerHTML = D.prints.filter((p) => group === "all" || p.group === group).map(cardHtml).join("");
    printCards(list);
    if (anim && live) M.animate($$(".pcard", list), { opacity: [0, 1], transform: ["translateY(24px)", "translateY(0px)"] }, { duration: 0.32, ease: EASE, delay: M.stagger(0.05) });
    if (live && !narrow()) $$(".pcard", list).forEach((c, i) => {
      M.scroll((q) => { c.style.translate = `0 ${((i % 2 ? 30 : -20) * (0.5 - q)).toFixed(1)}px`; }, { target: c, offset: ["start end", "end start"] });
    });
  };
  render(false);
  $("[data-groups]").addEventListener("click", (e) => {
    const b = e.target.closest("[data-group]");
    if (!b) return;
    group = b.dataset.group;
    $$("[data-group]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    render(true);
  });
  rise("#wall .sec-head", ".sec-head > *");
  rise(list, ".pcard", { stagger: 0.06 });
}

/* Leaves, plans, questions -------------------------------------------------------------------- */
const BURST = (fill) => `<svg viewBox="0 0 200 200" aria-hidden="true"><path d="M100 6 115 52 162 30 148 78 196 88 154 114 182 156 134 150 128 198 100 160 72 198 66 150 18 156 46 114 4 88 52 78 38 30 85 52Z" fill="${fill}" stroke="#111" stroke-width="6" stroke-linejoin="round"/></svg>`;
function leaves() {
  const box = $("[data-leaves]");
  if (!box) return;
  const fills = ["#FFD21F", "#FF5DA2", "#2546F0", "#FFF8EC"];
  box.innerHTML = D.leaves.map((l, i) => `<li class="burst"><div class="burst__shape">${BURST(fills[i])}<b>${esc(l.title)}</b></div><p>${esc(l.text)}</p></li>`).join("");
  rise("#leaves .sec-head", ".sec-head > *");
  if (!live) return;
  const shapes = $$(".burst__shape", box);
  shapes.forEach((s) => { s.style.opacity = "0"; });
  M.inView(box, () => { M.animate(shapes, { opacity: [0, 1], transform: ["rotate(-40deg) scale(0.4)", "rotate(0deg) scale(1)"] }, { duration: 0.45, ease: [0.34, 1.56, 0.64, 1], delay: M.stagger(0.1) }); }, { amount: 0.3 });
}
function plans() {
  const box = $("[data-plans]");
  if (!box) return;
  let bill = "month";
  const render = () => {
    box.innerHTML = D.plans.map((p) => {
      const price = bill === "month" ? p.month : p.year;
      return `<div class="tier${p.best ? " tier--best" : ""}">${p.best ? '<span class="tier__badge">Prints by post</span>' : ""}<p class="tier__name">${esc(p.name)}</p><p class="tier__price">EUR ${price}<small>${price ? (bill === "month" ? "a month" : "a year") : "forever"}</small></p><ul role="list">${p.items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul><a class="btn ${p.best ? "btn--pink" : "btn--sun"}" href="#get">${esc(p.cta)}</a></div>`;
    }).join("");
  };
  render();
  $("[data-billing]").addEventListener("click", (e) => {
    const b = e.target.closest("[data-bill]");
    if (!b) return;
    bill = b.dataset.bill;
    $$("[data-bill]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    render();
    if (live) M.animate($$(".tier__price", box), { transform: ["scale(1.15) rotate(-3deg)", "scale(1) rotate(0deg)"] }, { duration: 0.28, ease: EASE });
  });
  rise("#plans", ".sec-head > *, .tier");
  const faq = $("[data-faq]");
  faq.innerHTML = D.questions.map((q, i) => `<details${i === 0 ? " open" : ""}><summary>${esc(q.q)}</summary><p>${esc(q.a)}</p></details>`).join("");
  rise(faq, "details");
  rise(".get", ".get__in");
}

/* Print page ---------------------------------------------------------------------------------- */
async function printPage() {
  const root = $("[data-print-page]");
  if (!root) return;
  const id = new URLSearchParams(location.search).get("p") || "p1";
  const i = D.prints.findIndex((p) => p.id === id);
  if (i < 0) {
    root.innerHTML = `<section class="wrap lost"><div class="lost__body" style="grid-column:1/-1"><p class="tag tag--pink">Not on the wall</p><h1>That print was never posted.</h1><p>It may be from a day that has ended. Today's prints are on the wall.</p><a class="btn btn--sun" href="index.html#wall">Back to today's wall</a></div></section>`;
    return;
  }
  const p = D.prints[i], set = D.inks[p.ink], prev = D.prints[(i + D.prints.length - 1) % D.prints.length], next = D.prints[(i + 1) % D.prints.length];
  document.title = `${p.caption}, a print by @${p.handle} on Dotty`;
  const thread = (D.comments[p.id] || []).map(([h, t]) => `<div class="cmt"><b>@${esc(h)}</b>${esc(t)}</div>`).join("") || `<p class="muted">No comments yet. Say something nice.</p>`;
  root.innerHTML = `<div class="wrap pp">
    <div class="pp__print">
      <div class="card"><div class="card__print"><canvas class="print" width="720" height="720" role="img" aria-label="${esc(p.alt)}" data-pp-canvas></canvas><img class="print-fallback" src="${esc(p.src)}" alt=""></div>
        <div class="card__foot"><span class="mono card__edition">${esc(set.name)} inks</span><span class="reacts">${reactsHtml(p)}</span></div></div>
      <div class="pp__plates" aria-label="The three plates">${set.inks.map((ink, k) => `<figure class="pp__plate"><canvas width="300" height="300" data-pp-plate="${k}" role="img" aria-label="Plate ${k + 1}, ${esc(ink.name)} ink alone"></canvas><p>Plate ${"ABC"[k]}, ${esc(ink.name)}, ${ink.angle} degrees</p></figure>`).join("")}</div>
    </div>
    <aside class="pp__side">
      <p class="tag tag--sun">@${esc(p.handle)} at ${esc(p.time)}</p>
      <h1>${esc(p.caption)}</h1>
      <div class="thread" data-thread aria-live="polite">${thread}</div>
      <form class="reply" novalidate data-reply><label class="sr-only" for="reply-in">Write a comment</label><input id="reply-in" name="c" maxlength="140" placeholder="Write a comment" autocomplete="off"><button class="btn btn--sun" type="submit">Send</button></form>
      <p class="reply__msg" role="status" data-reply-msg></p>
    </aside>
    <nav class="pp__nav" aria-label="Other prints"><a href="print.html?p=${esc(prev.id)}">Previous: @${esc(prev.handle)}</a><a href="print.html?p=${esc(next.id)}">Next: @${esc(next.handle)}</a></nav>
  </div>`;
  const form = $("[data-reply]", root), th = $("[data-thread]", root), msg = $("[data-reply-msg]", root);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const v = form.c.value.trim();
    if (!v) { msg.textContent = "Write something first."; form.c.focus(); return; }
    if (th.querySelector("p.muted")) th.innerHTML = "";
    const div = document.createElement("div");
    div.className = "cmt cmt--mine";
    div.innerHTML = `<b>@you</b>`;
    div.appendChild(document.createTextNode(v));
    th.appendChild(div);
    form.reset(); msg.textContent = "Posted to this print. Sample: only you can see it.";
    if (live) M.animate(div, { opacity: [0, 1], transform: ["translateY(10px) scale(0.96)", "translateY(0px) scale(1)"] }, { duration: 0.28, ease: EASE });
  });
  try {
    const img = await loadImage(p.src);
    const sep = separate(img, set, { size: 720, cell: 9 });
    composite($("[data-pp-canvas]", root), sep);
    $(".card", root).classList.add("is-printed");
    set.inks.forEach((_, k) => { const c = $(`[data-pp-plate="${k}"]`, root), x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, 300, 300); x.drawImage(sep.layers[k], 0, 0, 300, 300); });
    if (live) M.animate($$(".pp__plate", root), { opacity: [0, 1], transform: ["translateY(-30px) rotate(-4deg)", "translateY(0px) rotate(0deg)"] }, { duration: 0.4, ease: EASE, delay: M.stagger(0.12, { startDelay: 0.2 }) });
  } catch {}
}

function lost() {
  const box = $("[data-lost]");
  if (!box || !live) return;
  // the three plates of 404 drift out of register and back, forever
  const s = $$("span", box);
  anime(s[0], { translateX: [0, -18, 0], translateY: [0, -10, 0], duration: 3200, loop: true, ease: "inOutSine" });
  anime(s[1], { translateX: [0, 16, 0], translateY: [0, 8, 0], duration: 3200, delay: 300, loop: true, ease: "inOutSine" });
  anime(s[2], { translateX: [0, 6, 0], translateY: [0, 16, 0], duration: 3200, delay: 600, loop: true, ease: "inOutSine" });
}

shared();
hero();
how();
tryIt();
wall();
leaves();
plans();
printPage();
lost();
rise(".foot", ".foot__in > *");
