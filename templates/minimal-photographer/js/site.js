/*
  site.js: behaviour and motion for Wren Achterberg (Darkroom template). Every word comes from content.js.

  Motion budget (quiet, one purposeful behaviour per section)
    - Hero (Motion scroll, pinned): the framed print on the wall grows out of its mat until the photograph
      fills the screen, the statement steps back, and the caption changes to the full plate caption.
    - Series (Motion scroll, pinned): the filmstrip of five series moves sideways as you scroll down; the
      counter follows the series in the middle of the screen.
    - Contact sheet (Motion scroll + anime.js): the two strips of film slide past each other like negatives
      on a light box; the grease-pencil rings around the picks draw themselves once (anime.js), and a loupe
      follows the pointer over any frame.
    - Commissions (Motion scroll): the room photograph settles from 112% to 100% while the steps pass.
    - Prints (Motion scroll + animate): the wall comes closer as you scroll; the size switch scales the frame
      against a 120 cm bench, so the real size reads at a glance.
    - Enquiry (Motion inView): the address rises out of its line.
    - Every other block rises 20px with a fade once, children 60ms apart (Motion inView).
  Transform and opacity only. Reduced motion: nothing pins or slides, every state shows at once.
  Original work for Cardzo. MIT licence.
*/
import { initThemeToggle } from "../engine/motion/view-transitions.js";
import { animate as anime, svg } from "../engine/vendor/anime/anime.esm.min.js";

const C = window.CONTENT;
const M = window.Motion;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const narrow = () => matchMedia("(max-width: 860px)").matches;
const EASE = [0.22, 1, 0.36, 1];
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const clamp01 = (x) => Math.min(1, Math.max(0, x));
const smooth = (a, b, t) => { const x = clamp01((t - a) / (b - a)); return x * x * (3 - 2 * x); };
const lerp = (a, b, t) => a + (b - a) * t;
const euro = (n) => "€" + n.toLocaleString("en-GB");
const pad2 = (n) => String(n).padStart(2, "0");

if (!M) document.documentElement.classList.add("no-motion");
const live = !!M && !reduced;

/* Reveals: each block rises once ---------------------------------------------------------- */
function rise(groups) {
  groups.forEach(({ root, items }) => {
    const r = typeof root === "string" ? $(root) : root;
    if (!r) return;
    const els = (typeof items === "string" ? $$(items, r) : items).filter(Boolean);
    if (!els.length) return;
    if (!live) return;
    els.forEach((el) => el.setAttribute("data-rise", ""));
    M.inView(r, () => {
      M.animate(els, { opacity: [0, 1], transform: ["translateY(20px)", "translateY(0px)"] },
        { duration: 0.42, ease: EASE, delay: M.stagger(0.06) });
    }, { amount: 0.15 });
  });
}

/* Shared: names, availability, theme, nav --------------------------------------------------- */
function shared() {
  const p = C.person;
  $$("[data-name]").forEach((el) => { el.textContent = p.name; });
  $$("[data-city]").forEach((el) => { el.textContent = p.city; });
  $$("[data-avail]").forEach((el) => { el.textContent = p.availability; });
  $$("[data-avail-short]").forEach((el) => { el.textContent = p.city + ", " + p.availShort.toLowerCase(); });
  $$("[data-footnote]").forEach((el) => { el.textContent = p.footnote; });
  $$("[data-email]").forEach((el) => { const [a, b] = p.email.split("@"); el.innerHTML = `${esc(a)}@<wbr>${esc(b)}`; });
  $$("[data-email-link]").forEach((el) => { el.href = "mailto:" + p.email; });
  initThemeToggle($("[data-theme-toggle]"));

  // Section-aware nav (home only)
  const links = $$(".nav a[href^='#']");
  if (links.length && M) {
    links.forEach((a) => {
      const sec = $(a.getAttribute("href"));
      if (!sec) return;
      M.inView(sec, () => {
        links.forEach((l) => l.removeAttribute("aria-current"));
        a.setAttribute("aria-current", "true");
        return () => a.removeAttribute("aria-current");
      }, { amount: 0.35 });
    });
  }
}

/* Hero: the print becomes the room ---------------------------------------------------------- */
function hero() {
  const root = $("[data-hero]");
  if (!root) return;
  const stick = $(".hero__stick", root), slot = $("[data-slot]", root);
  const photo = $("[data-print]", root), mat = $("[data-mat]", root);
  const copy = $("[data-hero-copy]", root), rule = $("[data-hero-rule]", root);
  const cap = $("[data-hero-cap]", root), full = $("[data-hero-full]", root);
  cap.innerHTML = `<span>${esc(C.hero.caption)}</span>`;
  full.textContent = C.hero.full;

  let g = null;
  const measure = () => {
    if (narrow()) { g = null; [photo, mat].forEach((el) => { el.style.cssText = ""; }); return; }
    const sr = stick.getBoundingClientRect(), r = slot.getBoundingClientRect();
    const W = sr.width, H = sr.height;
    const pad = r.width * 0.1;
    const s0 = (r.width - 2 * pad) / W;
    const ph = H * s0, matH = ph + 2 * pad;
    const top = r.top - sr.top + (r.height - matH) / 2;
    g = { W, H, pad, s0, x0: r.left - sr.left + pad, y0: top + pad, matX: r.left - sr.left, matY: top, matW: r.width, matH };
    photo.style.width = W + "px"; photo.style.height = H + "px";
    mat.style.width = g.matW + "px"; mat.style.height = g.matH + "px";
    cap.style.width = g.matW + "px";
  };
  const render = (p) => {
    if (!g) return;
    const e = smooth(0.04, 0.78, p);
    const s = lerp(g.s0, 1, e), x = lerp(g.x0, 0, e), y = lerp(g.y0, 0, e);
    photo.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${s})`;
    const k = s / g.s0; // the mat grows with the photograph, then lets go
    mat.style.transform = `translate3d(${x - g.pad * k}px, ${y - g.pad * k}px, 0) scale(${k})`;
    mat.style.opacity = String(1 - smooth(0.45, 0.8, p));
    const out = smooth(0.02, 0.32, p);
    copy.style.opacity = String(1 - out);
    copy.style.transform = `translate3d(0, ${-48 * out}px, 0)`;
    rule.style.opacity = String(1 - out);
    cap.style.opacity = String(1 - smooth(0.0, 0.18, p));
    cap.style.transform = `translate3d(${g.matX}px, ${g.matY + g.matH + 14}px, 0)`;
    full.style.opacity = String(smooth(0.8, 0.95, p));
  };
  measure();
  render(0);
  addEventListener("resize", () => { measure(); render(last); });
  let last = 0;
  if (!live) { root.classList.add("is-static"); measure(); render(0); return; }
  M.scroll((p) => { last = p; render(p); }, { target: root, offset: ["start start", "end end"] });
}

/* Series: the sideways filmstrip --------------------------------------------------------------- */
function series() {
  const root = $("[data-series]");
  if (!root) return;
  const track = $("[data-strip]", root), now = $("[data-series-now]", root);
  $("[data-series-total]", root).textContent = pad2(C.series.length);
  track.innerHTML = C.series.map((s) => `
    <li class="reel reel--${s.shape}">
      <a href="series.html?s=${esc(s.slug)}">
        <div class="reel__print"><div class="reel__img"><img src="${esc(s.cover)}" alt="${esc(s.title)}: ${esc(s.frames[0].cap)}" loading="lazy"></div></div>
        <p class="reel__cap mono"><b>${esc(s.no)}</b><b>${esc(s.title)}</b><span>${esc(s.place)}</span><span>${esc(s.years)}</span><span>${s.frames.length} frames</span></p>
      </a>
    </li>`).join("") + `
    <li class="reel reel--end"><p>Each series opens on its own page, every frame with its caption.</p><a class="mono" href="series.html?s=${esc(C.series[0].slug)}">Start with ${esc(C.series[0].title)}</a></li>`;

  if (!live) { root.classList.add("is-static"); return; }
  const stick = $(".series__stick", root);
  let dist = 0;
  const size = () => {
    if (narrow()) { root.style.height = ""; track.style.transform = ""; dist = 0; return; }
    dist = Math.max(0, track.scrollWidth - innerWidth);
    root.style.height = stick.offsetHeight + dist + "px";
  };
  size();
  addEventListener("resize", size);
  // images change the track width as they load
  $$("img", track).forEach((im) => im.addEventListener("load", size, { once: true }));
  const reels = $$(".reel:not(.reel--end)", track);
  M.scroll((p) => {
    if (!dist) return;
    track.style.transform = `translate3d(${-dist * p}px, 0, 0)`;
    const mid = innerWidth / 2;
    let best = 0, bd = Infinity;
    reels.forEach((r, i) => { const b = r.getBoundingClientRect(); const d = Math.abs(b.left + b.width / 2 - mid); if (d < bd) { bd = d; best = i; } });
    now.textContent = pad2(best + 1);
  }, { target: root, offset: ["start start", "end end"] });
}

/* Contact sheet ------------------------------------------------------------------------------ */
function ring(i) {
  // a hand-drawn grease-pencil loop, slightly different per pick, overshooting where it closes
  const w = 100, h = 66, j = i % 2 ? 1 : -1;
  return `M ${8 + j} ${h * 0.55} C ${4} ${h * 0.12}, ${w * 0.36} ${2}, ${w * 0.58} ${4 + j} C ${w * 0.9} ${7}, ${w - 1} ${h * 0.32}, ${w - 3} ${h * 0.58}
    C ${w - 6} ${h * 0.9}, ${w * 0.62} ${h - 1}, ${w * 0.4} ${h - 3} C ${w * 0.14} ${h - 5}, ${2} ${h * 0.78}, ${9} ${h * 0.4} C ${13} ${h * 0.26}, ${w * 0.2} ${h * 0.16}, ${w * 0.3} ${h * 0.13}`;
}
function sheet() {
  const root = $("[data-sheet]");
  if (!root) return;
  const S = C.sheet, film = $("[data-film]", root), loupe = $("[data-loupe]", root);
  $("[data-roll]", root).textContent = S.roll + ". Sample proof sheet.";
  $("[data-picks]", root).textContent = S.picks.map(pad2).join(" and ");
  const half = Math.ceil(S.frames.length / 2);
  const rows = $$("[data-film-row]", film);
  rows.forEach((row, r) => {
    row.innerHTML = S.frames.slice(r * half, r * half + half).map((f, k) => {
      const n = r * half + k + 1, pick = S.picks.includes(n);
      return `<li class="frame-cell${pick ? " is-pick" : ""}">
        ${pick ? `<span class="frame-cell__tag">${n === S.picks[0] ? "Pick" : "Cover pick"}</span>` : ""}
        <div class="frame-cell__img" data-frame-n="${n}"><img src="assets/img/${esc(f)}.webp" width="420" height="280" loading="lazy" alt="Frame ${n} of the roll: the line of posts${pick ? ", circled as a pick" : ""}."></div>
        ${pick ? `<svg class="frame-cell__pen" viewBox="0 0 100 66" preserveAspectRatio="none" aria-hidden="true"><path d="${ring(n)}" vector-effect="non-scaling-stroke"/></svg>` : ""}
        <p class="frame-cell__meta mono"><span>${pad2(n)}${pick ? " / pick" : ""}</span><span>WA 400</span></p>
      </li>`;
    }).join("");
  });
  film.insertAdjacentHTML("afterbegin", `<p class="film__edge film__edge--top mono"><span>Roll 7 / 120 film / 14.03.25</span><span>Developed in the studio, 9.5 min</span><span>Proof sheet 02</span></p>`);
  film.insertAdjacentHTML("beforeend", `<p class="film__edge film__edge--bot mono"><span>Frames 01 to 12</span><span>Picks in grease pencil</span><span>End of roll</span></p>`);

  // grease pencil: draw once
  const pens = $$(".frame-cell__pen path", film);
  if (live) {
    const drawables = svg.createDrawable(pens);
    drawables.forEach((d) => d.setAttribute("draw", "0 0"));
    $$(".frame-cell__tag", film).forEach((t) => { t.style.opacity = "0"; });
    M.inView(film, () => {
      anime(drawables, { draw: ["0 0", "0 1"], duration: 900, delay: (_, i) => 250 + i * 700, ease: "inOutSine" });
      M.animate($$(".frame-cell__tag", film), { opacity: [0, 1] }, { duration: 0.3, delay: M.stagger(0.7, { startDelay: 1.0 }) });
    }, { amount: 0.4 });
    // the strips slide like negatives on a light box
    M.scroll((p) => {
      rows.forEach((row, r) => {
        const over = Math.max(0, row.scrollWidth - film.clientWidth);
        const x = r === 0 ? -over * p : -over * (1 - p);
        row.style.transform = `translate3d(${x}px, 0, 0)`;
      });
    }, { target: film, offset: ["start end", "end start"] });
  } else {
    rows[1].style.transform = "";
  }

  // the loupe
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  const Z = 2.6, R = 100;
  const lim = document.createElement("img");
  lim.alt = ""; loupe.appendChild(lim);
  let cur = null;
  film.addEventListener("pointermove", (e) => {
    const cell = e.target.closest(".frame-cell__img");
    if (!cell) { loupe.classList.remove("is-on"); cur = null; return; }
    const img = $("img", cell), ir = img.getBoundingClientRect(), fr = film.getBoundingClientRect();
    if (cur !== cell) { lim.src = img.currentSrc || img.src; lim.style.width = ir.width * Z + "px"; cur = cell; }
    const lx = e.clientX - fr.left, ly = e.clientY - fr.top;
    loupe.style.transform = `translate(${lx - R}px, ${ly - R}px)`;
    lim.style.transform = `translate(${R - (e.clientX - ir.left) * Z}px, ${R - (e.clientY - ir.top) * Z}px)`;
    loupe.classList.add("is-on");
  });
  film.addEventListener("pointerleave", () => { loupe.classList.remove("is-on"); cur = null; });
}

/* Commissions ------------------------------------------------------------------------------- */
function commissions() {
  const steps = $("[data-steps]");
  if (!steps) return;
  steps.innerHTML = C.steps.map((s) => `<li class="step"><span class="step__no mono">${esc(s.no)}</span><p class="step__name">${esc(s.name)}<span class="step__time mono">${esc(s.time)}</span></p><p class="step__text">${esc(s.text)}</p></li>`).join("");
  $("[data-rates]").innerHTML = C.rates.map(([k, v]) => `<div class="rates__row"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");
  const img = $("[data-comm-photo] img");
  if (live && img) {
    M.scroll((p) => { img.style.transform = `scale(${lerp(1.12, 1, smooth(0, 0.7, p))})`; },
      { target: $("#commissions"), offset: ["start end", "end end"] });
  }
}

/* Prints ------------------------------------------------------------------------------------- */
function prints() {
  const P = C.prints, root = $("[data-prints]");
  if (!root) return;
  const frame = $("[data-frame]", root), fimg = $("[data-frame-img]", root), wallIn = $("[data-wall-in]", root);
  $("[data-print-note]", root).textContent = P.note;
  $("[data-print-opts]", root).innerHTML = P.items.map((it, i) => `<div class="pick__opt"><input type="radio" name="print" id="pr-${esc(it.id)}" value="${esc(it.id)}"${i === 0 ? " checked" : ""}><label for="pr-${esc(it.id)}"><img src="${esc(it.src)}" alt="" loading="lazy"><span class="mono">${esc(it.title)}</span></label></div>`).join("");
  $("[data-size-opts]", root).innerHTML = P.sizes.map((s, i) => `<div class="pick__opt"><input type="radio" name="size" id="sz-${esc(s.id)}" value="${esc(s.id)}"${i === 1 ? " checked" : ""}><label for="sz-${esc(s.id)}"><span class="mono">${esc(s.label)}</span><span class="mono muted">${euro(s.price)}</span></label></div>`).join("");
  const maxLong = Math.max(...P.sizes.map((s) => s.long));
  const bench = $(".bench", root);
  const BENCH_CM = 120;

  const layout = () => {
    // the frame's base width is the largest size against the 160 cm bench; smaller sizes scale down
    const bw = bench.getBoundingClientRect().width / (wallIn.style.transform ? parseFloat(wallIn.dataset.k || 1) : 1);
    frame.style.width = (bw * maxLong) / BENCH_CM + "px";
  };
  let first = true;
  const update = () => {
    const it = P.items.find((x) => x.id === $("input[name=print]:checked", root).value);
    const sz = P.sizes.find((x) => x.id === $("input[name=size]:checked", root).value);
    if (fimg.getAttribute("src") !== it.src) {
      if (live && !first) M.animate(fimg, { opacity: [0, 1] }, { duration: 0.28, ease: EASE });
      fimg.src = it.src; fimg.alt = it.title + ", framed, on the wall";
    }
    const k = sz.long / maxLong;
    if (live && !first) M.animate(frame, { transform: `scale(${k})` }, { duration: 0.3, ease: EASE });
    else frame.style.transform = `scale(${k})`;
    first = false;
    $("[data-buy-title]", root).textContent = `${it.title}, from ${it.series}`;
    const sold = it.left === 0;
    $("[data-buy-meta]", root).textContent = `${sz.cm}. Edition of ${P.edition}, ${sold ? "sold out" : it.left + " left"}.`;
    $("[data-buy-price]", root).textContent = sold ? "Sold out" : euro(sz.price);
    const link = $("[data-buy-link]", root);
    link.textContent = sold ? "Ask about the next edition" : "Request this print";
    link.dataset.print = `${it.title}, ${sz.cm}`;
  };
  root.addEventListener("change", update);
  $("[data-buy-link]", root).addEventListener("click", (e) => {
    const k = $$("input[name=kind]").find((x) => x.value === C.kinds[C.kinds.length - 1]);
    if (k) k.checked = true;
    const msg = $("textarea[name=msg]");
    if (msg && !msg.value) msg.value = "I would like the print " + e.currentTarget.dataset.print + ".";
  });
  layout(); update();
  addEventListener("resize", layout);
  if (live) {
    M.scroll((p) => { const k = lerp(0.9, 1.04, smooth(0, 1, p)); wallIn.dataset.k = k; wallIn.style.transform = `scale(${k})`; },
      { target: $("[data-wall]", root), offset: ["start end", "center center"] });
  }
}

/* Enquiry form ------------------------------------------------------------------------------- */
function enquiry() {
  const form = $("[data-form]");
  if (!form) return;
  $("[data-kinds]", form).innerHTML = C.kinds.map((k, i) => `<span class="kind"><input type="radio" name="kind" id="k-${i}" value="${esc(k)}"${i === 0 ? " checked" : ""}><label for="k-${i}">${esc(k)}</label></span>`).join("");
  const err = $("[data-form-err]", form), done = $("[data-form-done]", form), send = $("[data-send]", form);
  const fields = $$("input:not([type=radio]), textarea", form);
  const parts = $$(".form__row, .fld--kinds, .form__end", form);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const bad = [];
    fields.forEach((f) => {
      const v = f.value.trim();
      const ok = !f.required || (v && (f.type !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)));
      f.setAttribute("aria-invalid", ok ? "false" : "true");
      if (!ok) bad.push(f);
    });
    if (bad.length) {
      err.hidden = false;
      err.textContent = bad.length === 1 && bad[0].type === "email" && bad[0].value ? "That email address looks incomplete." : "Please fill in your name, email and a line about the place.";
      bad[0].focus();
      return;
    }
    err.hidden = true;
    send.setAttribute("aria-busy", "true"); send.textContent = "Sending";
    setTimeout(() => {
      send.removeAttribute("aria-busy"); send.textContent = "Send enquiry";
      $("[data-done-mail]", form).textContent = $("input[name=email]", form).value.trim();
      parts.forEach((p) => { p.hidden = true; });
      done.hidden = false; done.focus();
      if (live) M.animate(done, { opacity: [0, 1], transform: ["translateY(12px)", "translateY(0px)"] }, { duration: 0.3, ease: EASE });
    }, 900);
  });
  $("[data-form-again]", form).addEventListener("click", () => {
    form.reset(); fields.forEach((f) => f.removeAttribute("aria-invalid"));
    parts.forEach((p) => { p.hidden = false; }); done.hidden = true; fields[0].focus();
  });
  fields.forEach((f) => f.addEventListener("input", () => { if (f.getAttribute("aria-invalid") === "true") f.setAttribute("aria-invalid", "false"); }));

  const mail = $(".enq__mail a");
  if (live && mail) M.inView(".enq__mail", () => { M.animate(mail, { transform: ["translateY(105%)", "translateY(0%)"] }, { duration: 0.6, ease: [0.16, 1, 0.3, 1] }); }, { amount: 0.6 });
}

/* Series page -------------------------------------------------------------------------------- */
function seriesPage() {
  const main = $("[data-series-page]");
  if (!main) return;
  const slug = new URLSearchParams(location.search).get("s") || C.series[0].slug;
  const i = C.series.findIndex((s) => s.slug === slug);
  const idx = $("[data-index]");
  idx.innerHTML = C.series.map((s) => `<a href="series.html?s=${esc(s.slug)}"${s.slug === slug ? ' aria-current="page"' : ""}>${esc(s.no)} ${esc(s.title)}</a>`).join("");
  if (i < 0) {
    main.innerHTML = `<section class="wrap s-missing"><p class="mono">No series called "${esc(slug)}"</p><h1 class="h2">That series is not on the wall.</h1><p>It may have been renamed. Pick one from the index above, or go back to the <a href="index.html#series">five series</a>.</p></section>`;
    return;
  }
  const s = C.series[i], prev = C.series[(i - 1 + C.series.length) % C.series.length], next = C.series[(i + 1) % C.series.length];
  document.title = `${s.title}, a series by ${C.person.name}`;
  main.innerHTML = `
    <header class="wrap s-head">
      <p class="s-head__no mono">Series ${esc(s.no)} of ${pad2(C.series.length)}</p>
      <h1 class="s-head__title">${esc(s.title)}</h1>
      <p class="s-head__intro">${esc(s.intro)}</p>
    </header>
    <dl class="wrap s-meta">
      <div><dt class="mono">Place</dt><dd>${esc(s.place)}</dd></div>
      <div><dt class="mono">Years</dt><dd>${esc(s.years)}</dd></div>
      <div><dt class="mono">Format</dt><dd>${esc(s.format)}</dd></div>
      <div><dt class="mono">Frames</dt><dd><span data-plate-now>01</span> of ${pad2(s.frames.length)}</dd></div>
    </dl>
    <ol class="wrap plates" role="list">
      ${s.frames.map((f, k) => `<li class="plate plate--${esc(f.lay)}"><figure><div class="plate__img"><img src="${esc(f.src)}" width="${f.w}" height="${f.h}" alt="${esc(f.cap)}"${k ? ' loading="lazy"' : ""}></div><figcaption class="mono"><span>${pad2(k + 1)} / ${esc(f.cap)}</span><span>${esc(s.title)}</span></figcaption></figure></li>`).join("")}
    </ol>
    <nav class="wrap s-next" aria-label="Other series">
      <a href="series.html?s=${esc(prev.slug)}"><span class="mono">Previous series</span><b>${esc(prev.title)}</b></a>
      <a href="series.html?s=${esc(next.slug)}"><span class="mono">Next series</span><b>${esc(next.title)}</b></a>
    </nav>`;
  const plates = $$(".plate", main), now = $("[data-plate-now]", main), bar = $("[data-progress]");
  if (!live) { bar.hidden = true; return; }
  M.scroll((p) => { bar.style.transform = `scaleX(${p})`; });
  plates.forEach((pl, k) => {
    const im = $(".plate__img img", pl);
    pl.setAttribute("data-rise", "");
    M.inView(pl, () => {
      M.animate(pl, { opacity: [0, 1], transform: ["translateY(24px)", "translateY(0px)"] }, { duration: 0.45, ease: EASE });
    }, { amount: 0.15 });
    M.inView(pl, () => { now.textContent = pad2(k + 1); }, { amount: 0.55 });
    // each plate drifts a little slower than the page, like a print under glass
    M.scroll((q) => { im.style.transform = `translate3d(0, ${lerp(-3, 3, q)}%, 0) scale(1.07)`; }, { target: pl, offset: ["start end", "end start"] });
  });
}

/* 404 ---------------------------------------------------------------------------------------- */
function lost() {
  const blank = $("[data-blank]");
  if (!blank || !live) return;
  // the blank print tries to develop, then fades back to paper: there is nothing on this frame
  M.animate(blank, { opacity: [0, 0.14, 0] }, { duration: 4, delay: 0.6, repeat: Infinity, repeatDelay: 1.2, ease: "easeInOut" });
}

shared();
hero();
series();
sheet();
commissions();
prints();
enquiry();
seriesPage();
lost();
rise([
  { root: ".series__head", items: ".series__head > *" },
  { root: ".sheet__head", items: ".sheet__head > *" },
  { root: ".comm__body", items: [$(".comm__body > .h2"), $(".comm__body > .lead"), ...$$(".step"), $(".rates")] },
  { root: ".comm__media", items: ".comm__media > .cap" },
  { root: ".prints__body", items: ".prints__body > *" },
  { root: ".enq", items: [$(".enq__label"), $(".enq .avail"), $(".form")] },
  { root: ".foot", items: ".foot__in > *" },
  { root: ".s-head", items: ".s-head > *" },
  { root: ".lost", items: ".lost__copy > *, .lost__print" },
]);
