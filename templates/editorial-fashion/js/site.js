/*
  site.js: behaviour and motion for Oriel (Issue template). Every word comes from content.js.

  Motion budget (one purposeful behaviour per section)
    - Cover (anime.js, then Motion scroll): the masthead rises letter by letter from the cover photograph; as you
      scroll the cover opens: the letters lift at slightly different speeds and the photograph drifts in its frame.
    - Lookbook (signature, Motion scroll, pinned): each look's photograph lays down over the last as you scroll,
      the previous one settling back a little; the red look number rolls to the next digit (Motion animate) and the
      details change; the six ticks under the frame follow and jump to a look when pressed.
    - Letter (Motion scroll): the pull quote is read word by word as it passes the middle of the screen.
    - Cloth (Motion scroll + anime.js drawable): a lacquer red thread stitches across the three swatches, which
      drift at three speeds.
    - Pieces: filter chips refilter the list and the rows rise again (Motion animate); size guide in cm or inches.
    - Fittings: piece, size, day and time with error, sending and booked states.
    - Other blocks rise once (Motion inView).
  Transform and opacity only (plus the thread's line drawing). Reduced motion: nothing pins, the looks stack as a
  list, the quote and thread show in full.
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
const eur = (n) => "EUR " + n.toLocaleString("en-GB");
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } },
};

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

/* Shared --------------------------------------------------------------------------------------- */
function shared() {
  const b = C.brand;
  $$("[data-brand]").forEach((el) => { el.textContent = b.name; });
  $$("[data-city]").forEach((el) => { el.textContent = b.city; });
  $$("[data-collection]").forEach((el) => { el.textContent = b.collection; });
  $$("[data-issue]").forEach((el) => { el.textContent = b.issue; });
  $$("[data-season]").forEach((el) => { el.textContent = b.season; });
  $$("[data-studio]").forEach((el) => { el.textContent = b.studio; });
  $$("[data-email]").forEach((el) => { el.textContent = b.email; });
  $$("[data-email-link]").forEach((el) => { el.href = "mailto:" + b.email; });
  $$("[data-footnote]").forEach((el) => { el.textContent = b.footnote; });
  $$("[data-stockists]").forEach((el) => { el.innerHTML = C.stockists.map((s) => `<li>${esc(s)}</li>`).join(""); });
  initThemeToggle($("[data-theme-toggle]"));
  const links = $$(".nav a[href^='#']");
  if (links.length && M) links.forEach((a) => {
    const sec = $(a.getAttribute("href"));
    if (sec) M.inView(sec, () => { links.forEach((l) => l.removeAttribute("aria-current")); a.setAttribute("aria-current", "true"); return () => a.removeAttribute("aria-current"); }, { amount: 0.25 });
  });
  const news = $("[data-news]");
  if (news) news.addEventListener("submit", (e) => {
    e.preventDefault();
    const inp = $("input", news), msg = $("[data-news-msg]", news);
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inp.value.trim());
    msg.classList.toggle("is-bad", !ok);
    inp.setAttribute("aria-invalid", ok ? "false" : "true");
    msg.textContent = ok ? "Subscribed. Issue 08 arrives in March. Sample: nothing was sent." : "That email address looks incomplete.";
    if (ok) news.reset();
  });
}

/* Cover ------------------------------------------------------------------------------------------- */
function cover() {
  const root = $("[data-cover]");
  if (!root) return;
  const mast = $("[data-mast]", root);
  const word = C.brand.name.toUpperCase();
  mast.setAttribute("aria-label", `${C.brand.name}, ${C.brand.issue}, ${C.brand.collection}`);
  mast.innerHTML = [...word].map((l) => `<span class="mast__l" aria-hidden="true"><span class="mast__i">${esc(l)}</span></span>`).join("");
  // fit the masthead edge to edge
  const fit = () => {
    mast.style.fontSize = "100px";
    const r = document.createRange(); r.selectNodeContents(mast);
    const w = r.getBoundingClientRect().width, avail = mast.clientWidth - 8;
    mast.style.fontSize = Math.min(100 * avail / w, 520) + "px";
  };
  fit();
  document.fonts?.ready.then(fit);
  addEventListener("resize", fit);
  $("[data-lines]", root).innerHTML = C.cover.map((c) => `<li class="line"><a href="${esc(c.href)}"><span class="line__p">${esc(c.page)}</span><span class="line__t">${esc(c.line)}</span></a></li>`).join("");

  if (!live) return;
  const inner = $$(".mast__i", mast), outer = $$(".mast__l", mast);
  anime(inner, { translateY: ["38%", "0%"], opacity: [0, 1], duration: 900, delay: aStagger(90, { start: 100 }), ease: "outExpo" });
  rise(root, [$(".cover__issue", root), $(".cover__head", root), $(".cover__dek", root), ...$$(".line", root)], { amount: 0.05, stagger: 0.05 });
  const img = $("[data-cover-img]", root);
  M.scroll((p) => {
    outer.forEach((o, i) => { o.style.transform = `translateY(${-p * (60 + (i % 2 ? 26 : 0) + i * 6)}px)`; });
    img.style.transform = `translateY(${-9 * p}%)`;
  }, { target: root, offset: ["start start", "end start"] });
}

/* Lookbook (signature) ---------------------------------------------------------------------------- */
function lookbook() {
  const root = $("[data-looks]");
  if (!root) return;
  const L = C.looks;
  // stacked list for phones and reduced motion
  const list = document.createElement("div");
  list.className = "wrap lkstack";
  list.innerHTML = L.map((l) => `<a class="lkstack__item" href="look.html?l=${esc(l.no)}" style="text-decoration:none"><img src="${esc(l.src)}" width="${l.w}" height="${l.h}" loading="lazy" alt="${esc(l.alt)}"><p class="lkstack__no">${esc(l.no)}</p><p class="lkstack__name">${esc(l.name)}</p><p class="lbl muted">${esc(l.cloth)}, ${eur(l.price)}</p></a>`).join("");
  root.appendChild(list);
  if (!live || narrow()) return;

  root.classList.add("is-live");
  const frame = $("[data-frame]", root), odo = $("[data-odo]", root), name = $("[data-look-name]", root);
  const dl = $("[data-look-dl]", root), ticks = $("[data-ticks]", root);
  frame.innerHTML = L.map((l, i) => `<figure data-fig="${i}" style="z-index:${i}"><img src="${esc(l.src)}" width="${l.w}" height="${l.h}" alt="${esc(l.alt)}"${i ? ' loading="lazy"' : ""}><figcaption class="lbl">Look ${esc(l.no)}</figcaption></figure>`).join("");
  odo.innerHTML = L.map((l) => `<span>${esc(l.no.slice(-1))}</span>`).join("");
  ticks.innerHTML = L.map((l, i) => `<li class="tick lbl"><button type="button" data-tick="${i}">${esc(l.no)} ${esc(l.name)}</button></li>`).join("");
  const figs = $$("[data-fig]", frame), tickEls = $$(".tick", ticks);
  figs.forEach((f, i) => { if (i) f.style.transform = "translateY(100%)"; });
  let cur = -1;
  const show = (i) => {
    if (i === cur) return;
    const first = cur === -1;
    cur = i;
    const l = L[i];
    M.animate(odo, { transform: `translateY(${-i}em)` }, { duration: first ? 0 : 0.42, ease: [0.16, 1, 0.3, 1] });
    name.textContent = l.name;
    dl.innerHTML = `<div><dt class="lbl">Cloth</dt><dd>${esc(l.cloth)}</dd></div><div><dt class="lbl">Mill</dt><dd>${esc(l.mill)}</dd></div><div><dt class="lbl">Made in</dt><dd>${esc(l.made)}</dd></div><div><dt class="lbl">Price</dt><dd>${eur(l.price)}</dd></div><div class="note">${esc(l.note)}</div><div class="go"><a class="btn btn--line" href="look.html?l=${esc(l.no)}">See look ${esc(l.no)}</a></div>`;
    if (!first) M.animate([...dl.children, name], { opacity: [0, 1], transform: ["translateY(8px)", "translateY(0px)"] }, { duration: 0.28, ease: EASE, delay: M.stagger(0.03) });
    tickEls.forEach((t, k) => t.classList.toggle("is-on", k === i));
  };
  show(0);
  const n = L.length - 1;
  M.scroll((p) => {
    const s = clamp01((p - 0.03) / 0.94) * n;
    figs.forEach((f, i) => {
      if (!i) { f.style.transform = `scale(${1 - 0.06 * clamp01(s)})`; return; }
      const t = clamp01(s - (i - 1));             // this look laying down
      const after = clamp01(s - i);                // and settling back under the next one
      f.style.transform = `translateY(${(1 - t) * 100}%) scale(${1 - 0.06 * after})`;
    });
    show(Math.min(n, Math.floor(s + 0.5)));
  }, { target: root, offset: ["start start", "end end"] });
  ticks.addEventListener("click", (e) => {
    const b = e.target.closest("[data-tick]");
    if (!b) return;
    const i = +b.dataset.tick, top = root.getBoundingClientRect().top + scrollY;
    const span = root.offsetHeight - innerHeight;
    scrollTo({ top: top + span * (0.03 + 0.94 * i / n), behavior: reduced ? "auto" : "smooth" });
  });
  rise(".looks__left", ".looks__left > .lbl, .looks__left > .h2");
}

/* Letter ------------------------------------------------------------------------------------------ */
function letter() {
  const q = $("[data-quote]");
  if (!q) return;
  const L = C.letter;
  $("[data-letter-kicker]").textContent = L.kicker;
  $("[data-letter-title]").innerHTML = `${esc(L.title[0])} <em>${esc(L.title[1])}</em>`;
  q.innerHTML = L.quote.split(" ").map((w) => `<span class="w">${esc(w)}</span>`).join(" ");
  $("[data-letter-body]").innerHTML = L.body.map((p) => `<p>${esc(p)}</p>`).join("");
  $("[data-letter-sign]").textContent = L.sign;
  rise(".letter", ".letter > .lbl, .letter > .h2, .letter__cols p, .letter__sign");
  if (!live) return;
  q.classList.add("is-live");
  const words = $$(".w", q);
  M.scroll((p) => {
    const k = Math.round(p * words.length);
    words.forEach((w, i) => w.classList.toggle("is-read", i < k));
  }, { target: q, offset: ["start 85%", "end 50%"] });
}

/* Cloth ------------------------------------------------------------------------------------------- */
function cloth() {
  const row = $("[data-swatches]");
  if (!row) return;
  row.insertAdjacentHTML("beforeend", C.cloth.map((c) => `<figure class="sw"><div class="sw__img"><img src="${esc(c.src)}" width="800" height="1000" loading="lazy" alt="${esc(c.name)}: ${esc(c.text)}"></div><figcaption><p class="sw__name">${esc(c.name)}</p><p class="sw__text">${esc(c.text)}</p><span class="lbl muted">${esc(c.tag)}</span></figcaption></figure>`).join(""));
  rise(".cloth__head", ".cloth__head > *");
  if (!live || narrow()) return;
  const root = $("[data-cloth]");
  root.classList.add("is-live");
  const [d] = svg.createDrawable($("[data-thread]", row));
  d.setAttribute("draw", "0 0");
  M.scroll((p) => { d.setAttribute("draw", `0 ${clamp01(p).toFixed(4)}`); }, { target: row, offset: ["start 80%", "end 45%"] });
  const rates = [30, -50, 10];
  $$(".sw__img img", row).forEach((im, i) => {
    im.style.transform = "scale(1.08)";
    M.scroll((p) => { im.style.transform = `translateY(${rates[i] * (0.5 - p)}px) scale(1.08)`; }, { target: im.closest(".sw"), offset: ["start end", "end start"] });
  });
}

/* Pieces ------------------------------------------------------------------------------------------ */
function pieceImg(p) {
  if (p.img) return p.img;
  const l = C.looks.find((x) => x.no === p.look);
  return l ? l.src : "";
}
function pieces() {
  const body = $("[data-pieces]");
  if (!body) return;
  const kinds = ["All", ...new Set(C.pieces.map((p) => p.kind))];
  const chips = $("[data-kinds]");
  chips.innerHTML = kinds.map((k, i) => `<button type="button" aria-pressed="${i === 0}" data-kind="${esc(k)}">${esc(k)}</button>`).join("");
  const render = (k) => {
    const rows = C.pieces.filter((p) => k === "All" || p.kind === k);
    body.innerHTML = rows.map((p) => {
      const idx = C.pieces.indexOf(p), out = p.stock === "out";
      const nameHtml = p.look ? `<a href="look.html?l=${esc(p.look)}">${out ? `<s>${esc(p.name)}</s>` : esc(p.name)}</a>` : out ? `<s>${esc(p.name)}</s>` : esc(p.name);
      return `<div class="pc${out ? " is-out" : ""}" role="row">
        <span class="pc__name" role="cell"><span class="pc__thumb"><img src="${esc(pieceImg(p))}" alt="" loading="lazy"></span>${nameHtml}</span>
        <span class="pc__cloth" role="cell">${esc(p.cloth)}</span>
        <span class="pc__sizes" role="cell">${out ? '<em class="lbl red">Sold out, not recut</em>' : p.sizes.map((s) => `<span>${esc(s)}</span>`).join("")}</span>
        <span class="pc__price" role="cell">${eur(p.price)}${p.stock === "low" ? '<span class="pc__state lbl">Few left</span>' : ""}</span>
        <span role="cell" style="justify-self:end">${out ? `<a class="btn btn--line" href="mailto:${esc(C.brand.email)}?subject=${encodeURIComponent("Waiting list: " + p.name)}">Waiting list</a>` : `<button class="btn btn--line" type="button" data-fit-for="${idx}">Fit this</button>`}</span>
      </div>`;
    }).join("");
    if (live) M.animate($$(".pc", body), { opacity: [0, 1], transform: ["translateY(12px)", "translateY(0px)"] }, { duration: 0.3, ease: EASE, delay: M.stagger(0.04) });
  };
  render("All");
  chips.addEventListener("click", (e) => {
    const b = e.target.closest("[data-kind]");
    if (!b) return;
    $$("[data-kind]", chips).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    render(b.dataset.kind);
  });
  body.addEventListener("click", (e) => {
    const b = e.target.closest("[data-fit-for]");
    if (!b) return;
    choosePiece(+b.dataset.fitFor);
    $("#fittings").scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  });
  rise(".pieces__head", ".pieces__head > *");

  // size guide
  const S = C.sizes, tbl = $("[data-sizes]");
  $("[data-size-note]").textContent = S.note;
  const draw = (u) => {
    $("thead", tbl).innerHTML = `<tr>${S.head.map((h, i) => `<th scope="col">${esc(h)}${i ? ` (${u})` : ""}</th>`).join("")}</tr>`;
    $("tbody", tbl).innerHTML = S.rows.map((r) => `<tr>${r.map((v, i) => `<td>${i ? (u === "in" ? (v / 2.54).toFixed(1) : v) : esc(v)}</td>`).join("")}</tr>`).join("");
  };
  draw("cm");
  $$("[data-unit]").forEach((b) => b.addEventListener("click", () => { $$("[data-unit]").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); draw(b.dataset.unit); }));
}

/* Fittings ----------------------------------------------------------------------------------------- */
let choosePiece = () => {};
function fittings() {
  const form = $("[data-fit]");
  if (!form) return;
  $("[data-fit-note]").textContent = C.fitting.note;
  const sel = $("[data-fit-piece]", form), size = $("[data-fit-size]", form);
  const avail = C.pieces.map((p, i) => ({ p, i })).filter((x) => x.p.stock !== "out");
  sel.innerHTML = avail.map(({ p, i }) => `<option value="${i}">${esc(p.name)}</option>`).join("");
  const sizes = () => { const p = C.pieces[+sel.value]; size.innerHTML = `<option value="">Not sure yet</option>` + p.sizes.map((s) => `<option>${esc(s)}</option>`).join(""); };
  sel.addEventListener("change", sizes); sizes();
  choosePiece = (i) => { if (avail.some((x) => x.i === i)) { sel.value = String(i); sizes(); if (live) M.animate(sel, { opacity: [0.3, 1] }, { duration: 0.4 }); } };
  const q = new URLSearchParams(location.search).get("piece");
  if (q !== null) choosePiece(+q);

  const days = [], d0 = new Date(); d0.setHours(0, 0, 0, 0);
  for (let i = 1; days.length < 6 && i < 15; i++) { const d = new Date(d0); d.setDate(d0.getDate() + i); if (d.getDay() >= 2 && d.getDay() <= 6) days.push(d); }
  $("[data-fit-days]", form).innerHTML = days.map((d, i) => `<span><input type="radio" name="day" id="fd${i}" value="${i}"${i === 0 ? " checked" : ""}><label for="fd${i}">${DAYS[d.getDay()]} ${d.getDate()}<small>${MONTHS[d.getMonth()]}</small></label></span>`).join("");
  const times = () => {
    const di = +$("input[name=day]:checked", form).value, d = days[di];
    $("[data-fit-times]", form).innerHTML = C.fitting.times.map((t, i) => {
      const taken = (d.getDate() + i * 3) % 5 === 0;
      return `<span><input type="radio" name="time" id="ft${i}" value="${t}"${taken ? " disabled" : ""}><label for="ft${i}"${taken ? ' style="text-decoration:line-through;opacity:.5;cursor:not-allowed"' : ""}>${t}<small>${taken ? "Taken" : "40 min"}</small></label></span>`;
    }).join("");
  };
  times();
  $("[data-fit-days]", form).addEventListener("change", times);

  const err = $("[data-fit-err]", form), done = $("[data-fit-done]", form), go = $("[data-fit-go]", form);
  const parts = $$(".fform__row, fieldset, .fform__end", form);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("input[name=name]", form), mail = $("input[name=email]", form), t = $("input[name=time]:checked", form);
    const okName = !!name.value.trim(), okMail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail.value.trim());
    name.setAttribute("aria-invalid", String(!okName)); mail.setAttribute("aria-invalid", String(!okMail));
    const msg = !okName ? "Add your name." : !okMail ? "That email address looks incomplete." : !t ? "Choose a time." : "";
    err.hidden = !msg; err.textContent = msg;
    if (msg) { (!okName ? name : !okMail ? mail : $("[data-fit-times] input:not(:disabled)", form))?.focus(); return; }
    go.textContent = "Sending"; go.setAttribute("aria-busy", "true");
    setTimeout(() => {
      go.removeAttribute("aria-busy"); go.textContent = "Request the fitting";
      const d = days[+$("input[name=day]:checked", form).value], p = C.pieces[+sel.value];
      $("[data-fit-summary]", form).textContent = `${DAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]} at ${t.value}, ${p.name}${size.value ? ", size " + size.value : ""}. ${C.brand.studio}. A confirmation goes to ${mail.value.trim()}. Sample: nothing was sent.`;
      parts.forEach((x) => { x.hidden = true; }); err.hidden = true;
      done.hidden = false; done.focus();
      if (live) M.animate(done, { opacity: [0, 1], transform: ["translateY(10px)", "translateY(0px)"] }, { duration: 0.3, ease: EASE });
    }, 800);
  });
  $("[data-fit-again]", form).addEventListener("click", () => { parts.forEach((x) => { x.hidden = false; }); done.hidden = true; });
  rise(".fit__copy", ".fit__copy > *");
}

/* Look page --------------------------------------------------------------------------------------- */
function lookPage() {
  const root = $("[data-look-page]");
  if (!root) return;
  const no = new URLSearchParams(location.search).get("l") || "01";
  const i = C.looks.findIndex((l) => l.no === no);
  if (i < 0) {
    root.innerHTML = `<section class="wrap lost"><p class="lost__no"><span>${esc(no.slice(0, 2))}</span></p><div class="lost__body"><p class="lbl muted">Not in this issue</p><h1>There is no look ${esc(no)}.</h1><p>The lookbook has six looks. <a href="index.html#looks">Back to the lookbook</a>.</p></div></section>`;
    return;
  }
  const l = C.looks[i], prev = C.looks[(i + C.looks.length - 1) % C.looks.length], next = C.looks[(i + 1) % C.looks.length];
  const piece = C.pieces.find((p) => p.look === l.no), pIdx = C.pieces.indexOf(piece);
  const cl = C.cloth[i % C.cloth.length];
  document.title = `Look ${l.no}, ${l.name}: Oriel ${C.brand.collection}`;
  const out = piece && piece.stock === "out";
  root.innerHTML = `
    <article class="wrap lk">
      <div class="lk__media">
        <figure class="lk__main"><img src="${esc(l.src)}" width="${l.w}" height="${l.h}" alt="${esc(l.alt)}" data-lk-img></figure>
        <div class="lk__pair">
          <figure><img src="${esc(cl.src)}" alt="${esc(cl.name)}" loading="lazy"><figcaption class="lbl cap"><span>${esc(cl.name)}</span><span>Detail</span></figcaption></figure>
          <figure><img src="${esc(next.src)}" alt="${esc(next.alt)}" loading="lazy"><figcaption class="lbl cap"><span>Worn with look ${esc(next.no)}</span><span>${esc(next.name)}</span></figcaption></figure>
        </div>
      </div>
      <div class="lk__info">
        <p class="lbl muted">${esc(C.brand.collection)}, ${esc(C.brand.season)}</p>
        <p class="lk__no" aria-hidden="true">${esc(l.no)}</p>
        <h1 class="lk__title">${esc(l.name)}</h1>
        <p class="lk__price">${eur(l.price)}${piece && piece.stock === "low" ? ' <span class="lbl red">Few left</span>' : ""}${out ? ' <span class="lbl red">Sold out, not recut</span>' : ""}</p>
        <p class="muted">${esc(l.note)}</p>
        <dl class="lk__dl"><div><dt class="lbl">Cloth</dt><dd>${esc(l.cloth)}</dd></div><div><dt class="lbl">Mill</dt><dd>${esc(l.mill)}</dd></div><div><dt class="lbl">Made in</dt><dd>${esc(l.made)}, in a run of forty</dd></div></dl>
        ${piece && !out ? `<fieldset class="fld"><legend class="lbl">Size</legend><div class="pick lk__sizes">${piece.sizes.map((s, k) => `<span><input type="radio" name="size" id="ls${k}" value="${esc(s)}"><label for="ls${k}">${esc(s)}</label></span>`).join("")}</div></fieldset>` : ""}
        <div class="lk__actions">
          ${out ? `<a class="btn" href="mailto:${esc(C.brand.email)}?subject=${encodeURIComponent("Waiting list: " + l.name)}">Join the waiting list</a>` : `<a class="btn" href="index.html?piece=${pIdx}#fittings">Book a fitting</a><button class="btn btn--line" type="button" data-keep>Keep for my fitting</button>`}
        </div>
        <p class="lbl lk__msg" role="status" data-keep-msg></p>
        <p class="small muted">See the size guide on the <a href="index.html#pieces">pieces page</a>.</p>
      </div>
    </article>
    <nav class="wrap lk__nav" aria-label="Other looks">
      <a href="look.html?l=${esc(prev.no)}"><span class="lbl muted">Previous, look ${esc(prev.no)}</span><b>${esc(prev.name)}</b></a>
      <a href="look.html?l=${esc(next.no)}"><span class="lbl muted">Next, look ${esc(next.no)}</span><b>${esc(next.name)}</b></a>
    </nav>`;
  const keep = $("[data-keep]", root), msg = $("[data-keep-msg]", root);
  if (keep) keep.addEventListener("click", () => {
    const s = $("input[name=size]:checked", root);
    if (!s) { msg.textContent = "Choose a size first."; msg.classList.add("red"); $("input[name=size]", root)?.focus(); return; }
    const list = store.get("oriel-fitting") || [];
    const key = `${l.no}-${s.value}`;
    if (!list.includes(key)) list.push(key);
    const saved = store.set("oriel-fitting", list);
    msg.classList.remove("red");
    msg.textContent = saved ? `Kept: ${l.name}, size ${s.value}. ${list.length} ${list.length === 1 ? "piece" : "pieces"} on your fitting list.` : `Kept for this visit: ${l.name}, size ${s.value}.`;
    if (live) M.animate(msg, { opacity: [0, 1], transform: ["translateY(6px)", "translateY(0px)"] }, { duration: 0.25, ease: EASE });
  });
  if (live) {
    rise(".lk__info", ".lk__info > *", { amount: 0.05, stagger: 0.04 });
    const im = $("[data-lk-img]", root);
    M.scroll((p) => { im.style.transform = `scale(${1.1 - 0.1 * p})`; }, { target: im.parentElement, offset: ["start end", "end start"] });
  }
}

function lost() {
  const n = $("[data-lost]");
  if (!n || !live) return;
  const ds = $$("span", n);
  anime(ds, { translateY: ["40%", "0%"], opacity: [0, 1], duration: 800, delay: aStagger(110), ease: "outExpo" });
  // the middle 0 is a page that keeps slipping out of the issue
  anime(ds[1], { rotate: [0, -8, 0], translateY: ["0%", "6%", "0%"], duration: 2600, delay: 1400, loop: true, loopDelay: 1600, ease: "inOutSine" });
}

shared();
cover();
lookbook();
letter();
cloth();
pieces();
fittings();
lookPage();
lost();
rise(".foot", ".foot__grid > *");
