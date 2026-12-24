/*
  site.js: behaviour and motion for Raster (Swiss fintech). Numbers come from content.js.

  Motion budget
    - Signature (Motion springs + anime.js): the hero poster is the studio's money. Four flat circles,
      sized by each balance in francs, sit on the grid. Typing an amount draws a dashed ring where the
      target circle will end; "Move it" shrinks one circle and swells the other on a spring while the
      legend figures count to their new values. On load the grid draws and the circles land in turn.
    - Rates: each thirty-day line draws itself once when the table scrolls in (anime.js).
    - Statement filter: rows fade in their new order (Motion). Headline lines rise once (split-text).
    - Blocks arrive once (engine reveal styles, Motion inView decides when).
    - Scroll (Motion scroll, js/scroll-motion.js): as the hero leaves, the poster lifts; each section number
      slides in to its rule and its title rises; the big currency codes climb into their columns; the rate
      and price rows rise line by line; the quote drifts against the facade photo; the statement climbs
      beside the feature list; the footer word slides in. Rates page: the rows and the alert form rise the
      same way. 404: the number sinks as you scroll.
  Transform and opacity only (SVG stroke drawing for lines). Reduced motion: no travel; values change at once.
  Original work for Cardzo. MIT licence.
*/
import { revealText } from "../engine/motion/split-text.js";
import { initThemeToggle } from "../engine/motion/view-transitions.js";
import { animate as anime, createTimeline, svg, stagger } from "../engine/vendor/anime/anime.esm.min.js";
import { reveals, rise, linked } from "./scroll-motion.js";

const C = window.CONTENT;
const M = window.Motion;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const EASE = [0.22, 1, 0.36, 1];
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const nf = new Intl.NumberFormat("de-CH", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const nf4 = new Intl.NumberFormat("de-CH", { minimumFractionDigits: 4, maximumFractionDigits: 4 });
const money = (n) => nf.format(n);
const cur = (code) => C.currencies.find((c) => c.code === code);

/* Sparkline / chart path from a series ----------------------------------------------------- */
function pathFor(series, w, h, pad = 2) {
  const lo = Math.min(...series), hi = Math.max(...series), span = hi - lo || 1;
  return series.map((v, i) => {
    const x = pad + (i / (series.length - 1)) * (w - 2 * pad);
    const y = pad + (1 - (v - lo) / span) * (h - 2 * pad);
    return `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(" ");
}
function rateRows(tbody) {
  tbody.innerHTML = C.rates.map((r) => {
    const w = 176, h = 36, d = pathFor(r.series, w, h);
    const last = d.split(" ").slice(-2);
    const lx = last[0].replace(/^L/, ""), ly = last[1];
    return `<tr><td>${esc(r.pair)}</td><td class="num">${nf4.format(r.buy)}</td><td class="num">${nf4.format(r.sell)}</td><td class="num ${r.change < 0 ? "down" : "up"}">${r.change > 0 ? "+" : r.change < 0 ? "−" : ""}${Math.abs(r.change).toFixed(2)}%</td><td><svg class="spark" viewBox="0 0 ${w} ${h}" aria-label="Thirty-day line for ${esc(r.pair)}, sample" role="img"><path d="${d}"/><circle cx="${lx}" cy="${ly}" r="3"/></svg></td></tr>`;
  }).join("");
  if (reduced) return;
  const paths = $$(".spark path", tbody);
  const dots = $$(".spark circle", tbody);
  dots.forEach((c) => { c.style.opacity = "0"; });
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    anime(svg.createDrawable(paths), { draw: ["0 0", "0 1"], duration: 900, delay: stagger(90), ease: "outQuad" });
    anime(dots, { opacity: [0, 1], scale: [0, 1], duration: 240, delay: stagger(90, { start: 800 }), ease: "outBack" });
  }, { threshold: 0.2 });
  io.observe(tbody);
}

/* Signature: the balance poster and the converter -------------------------------------------- */
function poster() {
  const svgEl = $("[data-poster]");
  const form = $("[data-conv]");
  if (!svgEl || !form) return;
  const POS = { CHF: [200, 400], EUR: [400, 196], USD: [500, 478], GBP: [124, 130] };
  const K = 150 / Math.sqrt(48200); // radius per sqrt(CHF); circle elements are r=100 and scaled
  const start = Object.fromEntries(C.currencies.map((c) => [c.code, c.balance]));
  const bal = { ...start };
  const balls = Object.fromEntries($$("[data-ball]", svgEl).map((g) => [g.dataset.ball, g]));
  const ghost = $("[data-ghost]", svgEl);
  const legend = $("[data-legend]");
  const scaleOf = (code, amount = bal[code]) => (K * Math.sqrt(Math.max(0, amount) * cur(code).inChf)) / 100;

  for (const [code, g] of Object.entries(balls)) g.setAttribute("transform", `translate(${POS[code][0]} ${POS[code][1]})`);
  const circles = Object.fromEntries(Object.entries(balls).map(([k, g]) => [k, $("circle", g)]));
  const setScale = (code, s, animateIt) => {
    const c = circles[code];
    if (!animateIt || reduced || !M) { c.style.transform = `scale(${s})`; return; }
    M.animate(c, { scale: s }, { type: "spring", stiffness: 170, damping: 16, mass: 0.9 });
  };
  Object.keys(balls).forEach((k) => { circles[k].style.transformBox = "fill-box"; circles[k].style.transformOrigin = "center"; setScale(k, scaleOf(k)); });

  legend.innerHTML = C.currencies.map((c, i) => `<li><b>${c.code}<i>0${i + 1}</i></b><span data-bal="${c.code}">${money(bal[c.code])}</span><em data-share="${c.code}"></em></li>`).join("");
  const shares = () => {
    const tot = C.currencies.reduce((t, c) => t + bal[c.code] * c.inChf, 0);
    C.currencies.forEach((c) => { $(`[data-share="${c.code}"]`, legend).textContent = `${((bal[c.code] * c.inChf) / tot * 100).toFixed(1)}% of total`; });
  };
  shares();
  const showBal = (code, from, to) => {
    const el = $(`[data-bal="${code}"]`, legend);
    if (reduced) { el.textContent = money(to); return; }
    const o = { v: from };
    anime(o, { v: to, duration: 700, ease: "outQuart", onUpdate: () => { el.textContent = money(o.v); } });
  };

  // Selects
  const fromSel = $("[data-from]", form), toSel = $("[data-to]", form);
  const opts = C.currencies.map((c) => `<option value="${c.code}">${c.code}</option>`).join("");
  fromSel.innerHTML = opts; toSel.innerHTML = opts;
  fromSel.value = "EUR"; toSel.value = "CHF";
  const amountEl = $("[data-amount]", form), out = $("[data-out]", form), err = $("[data-err]", form);
  const rateEl = $("[data-rate]", form), feeEl = $("[data-fee]", form);
  $(".conv__facts dt", form.querySelector("[data-fee]").parentElement).textContent = `Our fee, ${(C.fee * 100).toFixed(2).replace(/0$/, "")}%`;

  const parse = () => {
    const v = parseFloat(amountEl.value.replace(/[\s'’]/g, "").replace(/,(?=\d{1,2}$)/, ".").replace(/,/g, ""));
    return Number.isFinite(v) ? v : NaN;
  };
  const quote = () => {
    const a = parse(), f = fromSel.value, t = toSel.value;
    const rate = cur(f).inChf / cur(t).inChf;
    rateEl.textContent = `1 ${f} = ${nf4.format(rate)} ${t}`;
    if (!(a >= 1 && a <= 1e6)) { out.textContent = "0.00"; feeEl.textContent = `${f} 0.00`; return null; }
    const fee = f === t ? 0 : a * C.fee;
    const get = (a - fee) * rate;
    out.textContent = money(get);
    feeEl.textContent = `${f} ${money(fee)}`;
    return { a, f, t, fee, get };
  };
  const preview = () => {
    const q = quote();
    if (!q || q.f === q.t || reduced) { ghost.style.opacity = "0"; return; }
    const s = scaleOf(q.t, bal[q.t] + q.get);
    ghost.setAttribute("cx", POS[q.t][0]); ghost.setAttribute("cy", POS[q.t][1]); ghost.setAttribute("r", 100 * s);
    ghost.style.opacity = "1";
  };
  const fail = (msg) => {
    err.textContent = msg; err.hidden = false; amountEl.setAttribute("aria-invalid", "true");
    if (M && !reduced) M.animate(err, { opacity: [0, 1], y: [-4, 0] }, { duration: 0.2, ease: EASE });
  };
  const clearErr = () => { err.hidden = true; amountEl.removeAttribute("aria-invalid"); };

  amountEl.addEventListener("input", () => { clearErr(); preview(); });
  amountEl.addEventListener("blur", () => { const a = parse(); if (a >= 1) amountEl.value = money(a).replace(/\.00$/, ""); });
  fromSel.addEventListener("change", () => { clearErr(); preview(); });
  toSel.addEventListener("change", () => { clearErr(); preview(); });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = quote();
    if (!q) return fail("Type an amount between 1 and 1’000’000.");
    if (q.f === q.t) return fail("Pick two different currencies.");
    if (q.a > bal[q.f]) return fail(`The ${q.f} account holds ${money(bal[q.f])}. Try a smaller amount.`);
    const of = bal[q.f], ot = bal[q.t];
    bal[q.f] -= q.a; bal[q.t] += q.get;
    setScale(q.f, scaleOf(q.f), true);
    setScale(q.t, scaleOf(q.t), true);
    showBal(q.f, of, bal[q.f]); showBal(q.t, ot, bal[q.t]); shares();
    ghost.style.opacity = "0";
  });
  $("[data-reset]", form).addEventListener("click", () => {
    for (const k of Object.keys(bal)) { const o = bal[k]; bal[k] = start[k]; setScale(k, scaleOf(k), true); showBal(k, o, bal[k]); } shares();
    clearErr(); preview();
  });
  { const a = parse(); if (a >= 1) amountEl.value = money(a).replace(/\.00$/, ""); }
  quote();

  // Intro: the grid draws, then the circles land one after another, largest first.
  if (!reduced) {
    const order = ["CHF", "EUR", "USD", "GBP"];
    const pops = order.map((k) => $(".pop", balls[k]));
    pops.forEach((p) => { p.style.opacity = "0"; });
    const tl = createTimeline({ defaults: { ease: "outQuad" } });
    tl.add(svg.createDrawable($(".poster__grid path", svgEl)), { draw: ["0 0", "0 1"], duration: 700 }, 0);
    pops.forEach((p, i) => {
      tl.add(p, { opacity: [0, 1], scale: [0, 1], duration: 520, ease: "outBack(1.4)" }, 380 + i * 150);
    });
  }
}

/* Lists from content ------------------------------------------------------------------------ */
function lists() {
  const acc = $("[data-accounts]");
  if (acc) acc.innerHTML = C.currencies.map((c) => `<li class="acct" data-reveal><span class="acct__code" aria-label="${esc(c.name)}">${c.code}</span><dl><div><dt>Account</dt><dd>${esc(c.account)}</dd></div><div><dt>Arrives</dt><dd>${esc(c.arrives)}</dd></div><div><dt>Fee</dt><dd>${esc(c.fee)}</dd></div></dl></li>`).join("");
  const rt = $("[data-rates]");
  if (rt) rateRows(rt);
  $$("[data-rates-note]").forEach((p) => { p.textContent = C.ratesNote; });
  const f = $("[data-features]");
  if (f) f.innerHTML = C.features.map((x) => `<li data-reveal><span class="n">${x.n}</span><div><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></div></li>`).join("");
  const pl = $("[data-plans]");
  if (pl) {
    const P = C.plans, hi = (i) => (i === P.highlight ? ' class="hi"' : "");
    pl.innerHTML = `<caption class="sr-only">Plans compared. Sample prices.</caption><thead><tr><th scope="col"><span class="cap">Sample prices, excluding VAT</span></th>${P.names.map((n, i) => `<th scope="col"${hi(i)}><span class="plan">${esc(n)}</span><span class="amt">${esc(P.price[i])}</span><span class="per">${esc(P.per[i])}</span></th>`).join("")}</tr></thead><tbody>${P.rows.map((r) => `<tr><th scope="row">${esc(r[0])}</th>${r.slice(1).map((c, i) => `<td${hi(i)}${c ? "" : ' aria-label="Not included"'}>${c ? esc(c) : '<span class="none">Not included</span>'}</td>`).join("")}</tr>`).join("")}</tbody><tfoot><tr><td></td>${P.names.map((n, i) => `<td${hi(i)}><a class="btn ${i === P.highlight ? "btn--ink" : "btn--line"}" href="#open">Choose ${esc(n)}</a></td>`).join("")}</tr></tfoot>`;
  }
  $$("[data-sample]").forEach((p) => { p.textContent = C.site.sample; });
}

function statement() {
  const body = $("[data-statement]");
  if (!body) return;
  const empty = $("[data-stmt-empty]");
  const draw = (code) => {
    const rows = C.statement.filter((r) => code === "all" || r.cur === code);
    body.innerHTML = rows.map((r) => `<tr><td>${r.date}</td><td>${esc(r.what)}</td><td class="num ${r.amount < 0 ? "neg" : "pos"}"><span class="cur">${r.cur}</span>${r.amount < 0 ? "−" : "+"}${money(Math.abs(r.amount))}</td></tr>`).join("");
    empty.hidden = rows.length > 0;
    if (M && !reduced) M.animate($$("tr", body), { opacity: [0, 1], y: [6, 0] }, { duration: 0.22, delay: M.stagger(0.04), ease: EASE });
  };
  $$("[data-filter] button").forEach((b) => b.addEventListener("click", () => {
    $$("[data-filter] button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    draw(b.dataset.cur);
  }));
  draw("all");
}

function openForm() {
  const form = $("[data-open]");
  if (!form) return;
  const input = $("input", form), msg = $("[data-open-msg]", form);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const v = input.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
      input.setAttribute("aria-invalid", "true");
      msg.textContent = v ? "That address is missing something. Check the part after the @." : "Type your work email first.";
      input.focus();
      return;
    }
    input.removeAttribute("aria-invalid");
    msg.textContent = `Sample flow: we would now send a sign-up link to ${v}. Nothing was sent.`;
    if (M && !reduced) M.animate(msg, { opacity: [0, 1], y: [6, 0] }, { duration: 0.24, ease: EASE });
  });
}

/* Rates page ---------------------------------------------------------------------------------- */
function ratesPage() {
  const chart = $("[data-chart]");
  if (!chart) return;
  const pairsEl = $("[data-pairs]");
  pairsEl.innerHTML = C.rates.map((r, i) => `<button type="button" aria-pressed="${i === 0}" data-i="${i}">${esc(r.pair)}</button>`).join("");
  const W = 860, H = 360, L = 56, B = 30, T = 16;
  const draw = (i, animateIt) => {
    const r = C.rates[i], s = r.series;
    const lo = Math.min(...s), hi = Math.max(...s), pad = (hi - lo) * 0.15 || 0.001;
    const y0 = lo - pad, y1 = hi + pad;
    const X = (k) => L + (k / (s.length - 1)) * (W - L - 8);
    const Y = (v) => T + (1 - (v - y0) / (y1 - y0)) * (H - T - B);
    const ticks = [0, 1, 2, 3, 4].map((k) => y0 + (k / 4) * (y1 - y0));
    const d = s.map((v, k) => `${k ? "L" : "M"}${X(k).toFixed(1)} ${Y(v).toFixed(1)}`).join(" ");
    chart.innerHTML = `${ticks.map((t) => `<line class="gridl" x1="${L}" x2="${W}" y1="${Y(t).toFixed(1)}" y2="${Y(t).toFixed(1)}"/><text x="${L - 10}" y="${(Y(t) + 4).toFixed(1)}" text-anchor="end" data-tick="y">${nf4.format(t)}</text>`).join("")}
      <line class="axis" x1="${L}" x2="${W}" y1="${H - B}" y2="${H - B}"/>
      ${[0, 7, 14, 21, 29].map((k) => `<text x="${X(k).toFixed(1)}" y="${H - 8}" text-anchor="${k === 0 ? "start" : k === 29 ? "end" : "middle"}"${k === 7 || k === 21 ? " data-skip" : ""}>${k === 29 ? "Today" : `${29 - k} days ago`}</text>`).join("")}
      <path class="line" d="${d}"/><circle class="last" cx="${X(29).toFixed(1)}" cy="${Y(s[29]).toFixed(1)}" r="5"/>
      <text class="big" x="${(X(29) - 10).toFixed(1)}" y="${(Y(s[29]) - 14).toFixed(1)}" text-anchor="end">${nf4.format(s[29])}</text>`;
    chart.setAttribute("aria-label", `${r.pair}, thirty days of sample closes, from ${nf4.format(s[0])} to ${nf4.format(s[29])}`);
    $("[data-chart-pair]").textContent = r.pair;
    $("[data-f-buy]").textContent = nf4.format(r.buy);
    $("[data-f-sell]").textContent = nf4.format(r.sell);
    $("[data-f-range]").textContent = `${nf4.format(lo)} to ${nf4.format(hi)}`;
    if (animateIt && !reduced) {
      anime(svg.createDrawable($(".line", chart)), { draw: ["0 0", "0 1"], duration: 900, ease: "outQuad" });
      anime($(".last", chart), { opacity: [0, 1], scale: [0, 1], duration: 260, delay: 820, ease: "outBack" });
      anime($(".big", chart), { opacity: [0, 1], duration: 200, delay: 900 });
    }
  };
  pairsEl.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    $$("button", pairsEl).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    draw(+b.dataset.i, true);
  });
  draw(0, true);

  const sel = $("[data-alert-pair]");
  sel.innerHTML = C.rates.map((r) => `<option>${esc(r.pair)}</option>`).join("");
  const form = $("[data-alert]"), msg = $("[data-alert-msg]");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const target = $("[data-alert-rate]", form), mail = $("[data-alert-mail]", form);
    const t = parseFloat(target.value.replace(",", "."));
    [target, mail].forEach((x) => x.removeAttribute("aria-invalid"));
    msg.classList.add("is-err");
    if (!(t > 0)) { target.setAttribute("aria-invalid", "true"); msg.textContent = "Type a target rate, for example 0.9450."; target.focus(); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail.value.trim())) { mail.setAttribute("aria-invalid", "true"); msg.textContent = "Type the email the alert should go to."; mail.focus(); return; }
    msg.classList.remove("is-err");
    msg.textContent = `Sample: we would email ${mail.value.trim()} when ${sel.value} reaches ${nf4.format(t)}. Nothing was saved.`;
  });
}

function boot() {
  if (!C) return;
  initThemeToggle($("[data-theme-toggle]"));
  lists();
  poster();
  statement();
  openForm();
  ratesPage();
  revealText();
  reveals();
  scrollStory();
}

/* Scroll story (Motion scroll): one behaviour per section, never on an element anime.js (sparklines, chart),
   Motion (poster circles, statement rows), split-text or the reveals ([data-reveal] blocks, mask photos) move. */
function scrollStory() {
  const hero = $(".hero");
  if (hero) linked(".poster", { y: [0, -50] }, { target: hero, offset: ["start start", "end start"] });
  linked("main .label", { x: [-32, 0] }, { each: true, offset: ["start end", "center 72%"] });
  rise(".accts__title, .rates__title, .app__title, .price__title, .open__title, #alert-title, .open__form, .open__small", { y: 20 });
  linked(".acct__code", { y: [40, 0] }, { each: true, offset: ["start end", "center 72%"] });
  rise(".rtable tbody, .ptable tbody", { children: true, y: 12, stagger: 0.05 });
  linked(".say__quote", { y: [60, -20] }, { target: ".say" });
  linked(".stmt", { y: [60, 0] }, { target: ".app__in", offset: ["start end", "center 72%"] });
  linked(".foot__word", { x: [-60, 0] }, { target: ".foot", offset: ["start end", "end end"] });
  linked(".alert form", { y: [40, 0] }, { target: ".alert", offset: ["start end", "center 72%"] });
  linked(".lost__code", { y: [0, 50] }, { target: ".lost", offset: ["start start", "end start"] });
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
