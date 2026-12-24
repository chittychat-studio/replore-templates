/*
  home.js: the home page (ES module).
  - Hero (signature): a three.js skyline of the hero pair's hourly candles on a wet floor (js/skyline.js); the newest
    candle follows the sample price; scroll raises and pulls back the camera. A drawn SVG skyline stands in until
    the scene's first frame, and stays if WebGL is missing.
  - Sample feed (js/market.js): markets table, hero panel, ticker tape and order book move together; a price that
    changes flashes green or red (opacity only).
  - The ticket: buy or sell, limit or market, percent of balance, live fee and total; Enter places a sample order,
    Esc cancels the newest. B, S and / work anywhere on the page, and the key caps light as you press them.
  - Motion (scroll-driven, house rule): the hero scene follows the page; the address-lock bar fills and the three
    custody rules light in turn as the section passes; the vault photo drifts; tiers, keys and questions arrive with
    inView. anime.js runs the hero intro once. Reduced motion: one still frame, no tape run, everything shown.
  Original work for Cardzo. MIT licence.
*/
import { createTimeline, stagger } from "../engine/vendor/anime/anime.esm.min.js";
import "../engine/vendor/motion/motion.js";
import { createMarket, book, candles, fmtPrice, fmtVol, fmtPct } from "./market.js";

const M = globalThis.Motion;
const GN = window.GN;
const root = document.documentElement;
const motionOk = root.classList.contains("motion-ok");
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const ease = [0.22, 1, 0.36, 1];
const money = (n) => n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const market = createMarket(GN);
let pair = market.get(GN.heroPair);

/* intro ----------------------------------------------------------------------------------- */
function intro() {
  if (!motionOk) { root.classList.add("motion-done"); return; }
  createTimeline({ defaults: { ease: "outExpo" }, onComplete: () => root.classList.add("motion-done") })
    .add(".hero__text [data-in]", { opacity: [0, 1], translateY: [26, 0], duration: 900, delay: stagger(90) }, 200)
    .add(".tick", { opacity: [0, 1], translateX: [24, 0], duration: 900 }, 450);
}

/* hero scene ------------------------------------------------------------------------------ */
function heroScene() {
  const box = $("[data-scene]"), canvas = $("[data-canvas]"), svg = $("[data-fallback]");
  const rows = [GN.heroPair, "BTC/USD", "ETH/USD"].map((s, i) => ({ candles: candles(market.get(s), i ? 34 : 30) }));
  // drawn fallback: the hero row as flat SVG candles
  const c0 = rows[0].candles, lo = Math.min(...c0.map((c) => c[2])), hi = Math.max(...c0.map((c) => c[1]));
  const W = 1000, H = 420, y = (p) => 40 + (1 - (p - lo) / (hi - lo)) * (H - 90), step = W / c0.length;
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  svg.innerHTML = '<defs><linearGradient id="fb-up" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3DFFA2"/><stop offset="1" stop-color="#3DFFA2" stop-opacity=".1"/></linearGradient><linearGradient id="fb-down" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF3B4E"/><stop offset="1" stop-color="#FF3B4E" stop-opacity=".1"/></linearGradient></defs>' +
    c0.map(([o, h, l, c], i) => { const up = c >= o, x = i * step + step * 0.22, w = step * 0.56; return `<line x1="${x + w / 2}" x2="${x + w / 2}" y1="${y(h)}" y2="${y(l)}" stroke="${up ? "#3DFFA2" : "#FF3B4E"}" stroke-opacity=".5"/><rect class="${up ? "b-up" : "b-down"}" x="${x}" width="${w}" y="${y(Math.max(o, c))}" height="${Math.max(2, Math.abs(y(o) - y(c)))}"/>`; }).join("");

  let sky = null;
  import("./skyline.js").then(({ createSkyline }) => {
    try {
      sky = createSkyline(canvas, { rows, still: !motionOk });
      sky.once();
      box.classList.add("is-live");
      let onScreen = true;
      new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; onScreen && !document.hidden ? sky.start() : sky.stop(); }).observe(box);
      document.addEventListener("visibilitychange", () => { document.hidden || !onScreen ? sky.stop() : sky.start(); });
      sky.start();
      if (motionOk) M.scroll((p) => sky.setProgress(p), { target: $(".hero"), offset: ["start start", "end start"] });
    } catch { /* no WebGL: the drawn skyline stays */ }
  }).catch(() => {});
  market.on(() => { if (sky) sky.tick(market.get(GN.heroPair).price); });
}

/* hero panel and tape --------------------------------------------------------------------- */
function heroPanel() {
  const p = market.get(GN.heroPair);
  const hiV = Math.max(...p.spark) * 1.004, loV = Math.min(...p.spark) * 0.996;
  $("[data-h-sym]").textContent = p.sym.replace("/", " / ");
  $("[data-h-hi]").textContent = fmtPrice(hiV, p.tick);
  $("[data-h-lo]").textContent = fmtPrice(loV, p.tick);
  $("[data-h-vol]").textContent = fmtVol(p.vol);
  const draw = () => {
    const px = $("[data-h-px]"), ch = $("[data-h-chg]");
    px.textContent = fmtPrice(p.price, p.tick);
    px.className = p.chg >= 0 ? "up" : "down";
    ch.textContent = `${fmtPct(p.chg)} 24H`; ch.className = p.chg >= 0 ? "up" : "down";
    const b = book(p), bids = b.bids.reduce((s, x) => s + x.size, 0), asks = b.asks.reduce((s, x) => s + x.size, 0);
    const share = bids / (bids + asks);
    $("[data-h-bid]").textContent = String(Math.round(share * 100)); $("[data-h-ask]").textContent = String(100 - Math.round(share * 100));
    $("[data-h-depth]").style.transform = `scaleX(${share.toFixed(3)})`;
  };
  draw(); market.on(draw);

  const run = $("[data-tape-run]");
  const item = (q) => { const s = el("span"); s.append(document.createTextNode(q.sym), el("b", q.chg >= 0 ? "up" : "down", fmtPrice(q.price, q.tick)), el("span", q.chg >= 0 ? "up" : "down", fmtPct(q.chg)), el("i", null, "  //")); return s; };
  const fill = () => { run.textContent = ""; [0, 1].forEach(() => market.pairs.forEach((q) => run.append(item(q)))); };
  fill();
  let tapeTimer = 0;
  market.on(() => { clearTimeout(tapeTimer); tapeTimer = setTimeout(() => { const spans = $$(":scope > span", run); spans.forEach((s, i) => { const q = market.pairs[i % market.pairs.length]; const b = s.children[0], c = s.children[1]; b.textContent = fmtPrice(q.price, q.tick); b.className = q.chg >= 0 ? "up" : "down"; c.textContent = fmtPct(q.chg); c.className = q.chg >= 0 ? "up" : "down"; }); }, 50); });
  if (motionOk) {
    const half = () => run.scrollWidth / 2;
    let x = 0, last = performance.now(), on = true;
    new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on) { last = performance.now(); requestAnimationFrame(loop); } }).observe(run);
    function loop(now) { if (!on) return; x -= ((now - last) / 1000) * 40; last = now; if (-x > half()) x += half(); run.style.transform = `translateX(${x.toFixed(1)}px)`; requestAnimationFrame(loop); }
    requestAnimationFrame(loop);
  }
}

/* markets table --------------------------------------------------------------------------- */
function sparkPath(p) {
  const lo = Math.min(...p.spark), hi = Math.max(...p.spark);
  return p.spark.map((v, i) => `${i ? "L" : "M"}${(i / 23 * 120).toFixed(1)} ${(26 - ((v - lo) / (hi - lo || 1)) * 24).toFixed(1)}`).join(" ");
}
function marketsTable() {
  const tb = $("[data-mk]");
  let tab = "spot";
  const rows = new Map();
  const list = () => {
    let ps = market.pairs.slice();
    if (tab === "gainers") ps = ps.filter((p) => p.chg > 0).sort((a, b) => b.chg - a.chg);
    else if (tab === "new") ps = ps.filter((p) => p.tag === "new");
    return ps.slice(0, GN.homePairs);
  };
  const build = () => {
    tb.textContent = ""; rows.clear();
    list().forEach((p) => {
      const tr = el("tr");
      const tdP = el("td", "pair"); tdP.append(el("b", null, p.sym), el("small", null, p.name));
      const tdPx = el("td", "mono r"), tdCh = el("td", "mono r"), tdV = el("td", "mono r", fmtVol(p.vol));
      const tdS = el("td"); tdS.innerHTML = `<svg class="spark" viewBox="0 0 120 28" preserveAspectRatio="none" aria-hidden="true"><path/></svg>`;
      const tdB = el("td", "r"); const b = el("button", "trade-btn", "TRADE"); b.type = "button"; b.setAttribute("aria-label", `Trade ${p.sym}`);
      b.addEventListener("click", () => { setPair(p.sym); $("#ticket").scrollIntoView({ behavior: motionOk ? "smooth" : "auto" }); });
      tdB.append(b);
      const fl = el("i", "flash"); tdPx.append(fl);
      tr.append(tdP, tdPx, tdCh, tdV, tdS, tdB); tb.append(tr);
      rows.set(p.sym, { tdPx, tdCh, tdS, fl, p });
    });
    draw(true);
  };
  const draw = (all) => {
    rows.forEach(({ tdPx, tdCh, tdS, fl, p }) => {
      if (!all && !p.dir) return;
      tdPx.firstChild?.nodeType === 3 ? (tdPx.firstChild.textContent = fmtPrice(p.price, p.tick)) : tdPx.prepend(document.createTextNode(fmtPrice(p.price, p.tick)));
      tdPx.className = `mono r ${p.chg >= 0 ? "up" : "down"}`;
      tdCh.textContent = fmtPct(p.chg); tdCh.className = `mono r ${p.chg >= 0 ? "up" : "down"}`;
      const svg = tdS.firstChild; svg.classList.toggle("is-up", p.chg >= 0); svg.classList.toggle("is-down", p.chg < 0); svg.firstChild.setAttribute("d", sparkPath(p));
      if (!all && motionOk) { fl.className = `flash flash--${p.dir > 0 ? "up" : "down"}`; M.animate(fl, { opacity: [1, 0] }, { duration: 0.9 }); }
    });
  };
  $$("[data-tab]").forEach((b) => b.addEventListener("click", () => {
    tab = b.dataset.tab; $$("[data-tab]").forEach((x) => x.setAttribute("aria-selected", String(x === b))); build();
    if (motionOk) M.animate($$("tr", tb), { opacity: [0, 1], transform: ["translateY(8px)", "none"] }, { duration: 0.3, ease, delay: M.stagger(0.03) });
  }));
  build();
  market.on(() => draw(false));
}

/* ticket, book and orders ----------------------------------------------------------------- */
const orders = [];
const balance = 10000;
let setPair = () => {};
function ticket() {
  const f = $("[data-ticket]"), price = $("[data-t-price]"), amt = $("[data-t-amt]"), go = $("[data-t-go]"), err = $("[data-t-err]");
  const taker = GN.tiers[0].taker, maker = GN.tiers[0].maker;
  const side = () => f.elements.side.value, type = () => f.elements.type.value;
  const base = () => pair.sym.split("/")[0];
  const calc = () => {
    const px = type() === "market" ? pair.price : parseFloat(String(price.value).replace(/,/g, ""));
    const a = parseFloat(String(amt.value).replace(/,/g, ""));
    const ok = px > 0 && a > 0;
    const notional = ok ? px * a : 0, rate = type() === "market" ? taker : maker, fee = notional * rate / 100;
    $("[data-t-feel]").textContent = `Fee (${type() === "market" ? "taker" : "maker"} ${rate.toFixed(2)}%)`;
    $("[data-t-fee]").textContent = `${money(fee)} USD`;
    $("[data-t-total]").textContent = `${money(side() === "buy" ? notional + fee : notional - fee)} USD`;
    go.firstChild.textContent = `${side() === "buy" ? "Buy" : "Sell"} ${base()} `;
    go.classList.toggle("is-sell", side() === "sell");
    return { px, a, notional, fee, ok };
  };
  setPair = (sym) => {
    pair = market.get(sym);
    $("[data-t-sym]").textContent = pair.sym.replace("/", " / ");
    $("[data-t-base]").textContent = base();
    price.value = fmtPrice(pair.price, pair.tick).replace(/,/g, "");
    drawBook(); calc();
  };
  f.addEventListener("input", calc);
  f.addEventListener("change", () => { price.disabled = type() === "market"; if (type() === "market") price.value = "Market"; else if (price.value === "Market") price.value = fmtPrice(pair.price, pair.tick).replace(/,/g, ""); calc(); });
  $$("[data-pct]").forEach((b) => b.addEventListener("click", () => {
    $$("[data-pct]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    const px = type() === "market" ? pair.price : parseFloat(price.value) || pair.price;
    const spend = balance * (+b.dataset.pct / 100) / (1 + taker / 100);
    amt.value = (spend / px).toFixed(px > 100 ? 4 : 2); calc();
  }));
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    const r = calc();
    if (!r.ok) { err.hidden = false; err.textContent = "Enter a price and an amount above zero."; (r.px > 0 ? amt : price).focus(); return; }
    if (side() === "buy" && r.notional + r.fee > balance) { err.hidden = false; err.textContent = `That is more than the sample balance of ${money(balance)} USD.`; amt.focus(); return; }
    err.hidden = true;
    orders.unshift({ id: Date.now(), side: side(), type: type(), sym: pair.sym, px: r.px, a: r.a, tick: pair.tick });
    drawOrders();
  });
  // book
  function drawBook() {
    const b = book(pair);
    const row = (lv) => { const li = el("li"); const bar = el("i"); bar.style.transform = `scaleX(${(lv.total / b.max).toFixed(3)})`; li.append(bar, el("span", null, fmtPrice(lv.price, pair.tick)), el("span", null, lv.size.toFixed(2)), el("span", null, lv.total.toFixed(2))); return li; };
    const A = $("[data-asks]"), B = $("[data-bids]");
    A.textContent = ""; B.textContent = "";
    b.asks.forEach((lv) => A.append(row(lv))); b.bids.forEach((lv) => B.append(row(lv)));
    const mid = $("[data-mid]"); mid.textContent = fmtPrice(pair.price, pair.tick); mid.className = pair.dir < 0 ? "down" : "up";
    $("[data-mid-dir]").textContent = pair.dir > 0 ? "LAST TICK UP" : pair.dir < 0 ? "LAST TICK DOWN" : "LAST TICK";
    $("[data-spread]").textContent = fmtPrice(b.step * 2, pair.tick);
  }
  market.on(() => { drawBook(); if (type() === "market") calc(); });
  setPair(pair.sym);
}
function drawOrders() {
  const ol = $("[data-orders]"); ol.textContent = "";
  $("[data-o-count]").textContent = String(orders.length);
  if (!orders.length) { ol.append(el("li", "orders__empty", "No open orders. Fill the ticket and press Enter.")); return; }
  orders.forEach((o) => {
    const li = el("li");
    const x = el("button", null, "CANCEL"); x.type = "button"; x.setAttribute("aria-label", `Cancel ${o.side} ${o.sym}`);
    x.addEventListener("click", () => { orders.splice(orders.indexOf(o), 1); drawOrders(); });
    li.append(el("span", o.side, o.side.toUpperCase()), el("span", null, o.type.toUpperCase()), el("span", null, o.sym), el("span", null, fmtPrice(o.px, o.tick)), el("span", null, String(o.a)), x);
    ol.append(li);
    if (motionOk && o === orders[0]) M.animate(li, { opacity: [0, 1], transform: ["translateX(-12px)", "none"] }, { duration: 0.3, ease });
  });
}

/* custody: scroll fills the lock and lights each rule -------------------------------------- */
function cold() {
  const ol = $("[data-cold]");
  GN.cold.forEach(([n, h, p]) => { const li = el("li", "step"); li.append(el("p", "step__n", `RULE ${n}`), el("h4", null, h), el("p", null, p)); ol.append(li); });
  const steps = $$(".step", ol);
  if (!motionOk) { steps.forEach((s) => s.classList.add("is-on")); $("[data-lock-t]").textContent = "24:00 / 24:00"; return; }
  const bar = $("[data-lock]"), t = $("[data-lock-t]"), img = $("[data-cold-img]");
  M.scroll((p) => {
    const q = Math.min(1, Math.max(0, (p - 0.15) / 0.55));
    bar.style.transform = `scaleX(${q.toFixed(4)})`;
    const hrs = q * 24; t.textContent = `${String(Math.floor(hrs)).padStart(2, "0")}:${String(Math.floor((hrs % 1) * 60)).padStart(2, "0")} / 24:00`;
    steps.forEach((s, i) => s.classList.toggle("is-on", q >= i / 3 + 0.02));
    img.style.transform = `translateY(${(-14 + p * 12).toFixed(2)}%)`;
  }, { target: $("#cold"), offset: ["start end", "end start"] });
}

/* fees ------------------------------------------------------------------------------------ */
function fees() {
  const tb = $("[data-tiers]"), s = $("[data-vol]");
  const range = (t) => t.to === Infinity ? `${t.from.toLocaleString("en-US")} and over` : `${t.from.toLocaleString("en-US")} to ${t.to.toLocaleString("en-US")}`;
  GN.tiers.forEach((t) => { const tr = el("tr"); tr.append(el("td", null, t.name), el("td", null, range(t)), el("td", "r", `${t.maker.toFixed(2)}%`), el("td", "r", `${t.taker.toFixed(2)}%`)); tb.append(tr); });
  const vol = (v) => { const x = v / 100; return Math.round(Math.pow(10, 3 + x * 5.3) / 1000) * 1000; }; // 1k to about 200M, log scale
  const set = () => {
    const V = vol(+s.value), i = GN.tiers.findIndex((t) => V >= t.from && V < t.to);
    $("[data-vol-out]").textContent = V.toLocaleString("en-US");
    $("[data-vol-fee]").textContent = `${money(1000 * GN.tiers[i].taker / 100)} USD`;
    $$("tr", tb).forEach((tr, k) => tr.classList.toggle("is-you", k === i));
    s.setAttribute("aria-valuetext", `${V.toLocaleString("en-US")} USD, ${GN.tiers[i].name}`);
  };
  s.addEventListener("input", set); set();
}

/* keyboard -------------------------------------------------------------------------------- */
function keyboard() {
  const ul = $("[data-keys]");
  const map = {};
  GN.keys.forEach(([k, b, s]) => { const li = el("li", "key"); li.append(el("kbd", null, k), el("b", null, b), el("span", null, s)); ul.append(li); map[k.toLowerCase()] = li; });
  const hit = (k) => { const li = map[k]; if (!li) return; li.classList.add("is-hit"); setTimeout(() => li.classList.remove("is-hit"), 220); };
  document.addEventListener("keydown", (e) => {
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key.toLowerCase();
    const typing = e.target.closest("input, textarea, select");
    if (k === "escape") { hit("esc"); if (orders.length) { orders.shift(); drawOrders(); } return; }
    if (k === "tab") { hit("tab"); return; }
    if (k === "enter") { hit("enter"); return; }
    if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
    if (k === "b" || k === "s") { hit(k); const f = $("[data-ticket]"); f.elements.side.value = k === "b" ? "buy" : "sell"; f.dispatchEvent(new Event("input")); }
    if (k === "/") { e.preventDefault(); hit("/"); location.href = "markets.html#search"; }
  });
}

/* questions and join ---------------------------------------------------------------------- */
function faq() {
  const box = $("[data-faq]");
  GN.faq.forEach(([q, a], i) => { const d = el("details"); if (i === 0) d.open = true; const s = el("summary"); s.append(el("span", "mono", `Q-0${i + 1}`), el("span", null, q)); d.append(s, el("p", null, a)); box.append(d); });
}
function join() {
  const f = $("[data-join]"), msg = $("[data-join-msg]"), input = $("#j-email");
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim())) { msg.className = "join__msg mono is-err"; msg.textContent = "ENTER AN EMAIL LIKE NAME@EXAMPLE.COM"; input.setAttribute("aria-invalid", "true"); input.focus(); return; }
    input.removeAttribute("aria-invalid");
    msg.className = "join__msg mono"; msg.textContent = "CHECKING...";
    setTimeout(() => { msg.className = "join__msg mono is-ok"; msg.textContent = `SAMPLE: A SIGN-UP LINK WOULD GO TO ${input.value.trim().toUpperCase()}`; f.reset(); }, 700);
  });
}

/* reveals --------------------------------------------------------------------------------- */
function reveals() {
  if (!motionOk) return;
  const groups = [["#markets", ".frame"], ["#ticket", ".frame"], ["#fees", ".frame__head, .fee__calc > *, .tiers tbody tr"], ["#keys", ".key"], ["#faq", ".faq details"], ["#join", ".join > *"]];
  groups.forEach(([sel, kids]) => {
    const box = $(sel); if (!box || box.getBoundingClientRect().top < innerHeight) return;
    const els = $$(kids, box); els.forEach((x) => { x.style.opacity = "0"; });
    M.inView(box, () => { M.animate(els, { opacity: [0, 1], transform: ["translateY(18px)", "translateY(0px)"] }, { duration: 0.42, ease, delay: M.stagger(0.05) }); }, { amount: 0.15 });
  });
}

intro();
heroScene();
heroPanel();
marketsTable();
ticket();
cold();
fees();
keyboard();
faq();
join();
reveals();
market.start();
document.addEventListener("visibilitychange", () => { document.hidden ? market.stop() : market.start(); });
