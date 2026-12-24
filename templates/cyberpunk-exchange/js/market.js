/*
  market.js: the SAMPLE market feed (ES module). Seeded so every visitor sees the same starting board; then each
  price takes a small random step on a wall-clock timer. Replace `createMarket` with your own feed to go live.
  Original work for Cardzo. MIT licence.
*/
export function rng(seed) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); }
  return () => { h += 0x6d2b79f5; let t = h; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

export function decimals(tick) { const s = String(tick); return s.includes("e-") ? +s.split("e-")[1] : (s.split(".")[1] || "").length; }
export function fmtPrice(p, tick) { const d = decimals(tick); return p.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d }); }
export function fmtVol(m) { return m >= 1000 ? `${(m / 1000).toFixed(2)}B` : `${m.toFixed(1)}M`; }
export function fmtPct(p) { return `${p > 0 ? "+" : ""}${p.toFixed(2)}%`; }

export function createMarket(GN) {
  const pairs = GN.pairs.map(([sym, name, price, chg, vol, tick, tag]) => {
    const r = rng(sym);
    const open = price / (1 + chg / 100);
    // 24 hourly points from open to now, with noise
    const spark = [];
    for (let i = 0; i < 24; i++) { const t = i / 23; spark.push(open + (price - open) * t + (r() - 0.5) * price * 0.012 * Math.sin(t * Math.PI)); }
    spark[23] = price;
    return { sym, name, price, open, chg, vol, tick, tag, spark, r, dir: 0 };
  });
  const subs = new Set();
  let timer = 0;
  function step() {
    pairs.forEach((p) => {
      if (p.r() < 0.45) { p.dir = 0; return; }
      const move = (p.r() - 0.5) * p.price * 0.0016;
      const next = Math.max(p.tick, Math.round((p.price + move) / p.tick) * p.tick);
      p.dir = Math.sign(next - p.price); p.price = next;
      p.chg = (p.price / p.open - 1) * 100;
      p.spark[23] = p.price;
    });
    subs.forEach((fn) => fn(pairs));
  }
  return {
    pairs,
    get: (sym) => pairs.find((p) => p.sym === sym),
    on(fn) { subs.add(fn); return () => subs.delete(fn); },
    start(ms = 1600) { if (!timer) timer = setInterval(step, ms); },
    stop() { clearInterval(timer); timer = 0; },
  };
}

/* an order book around a price: asks above, bids below, sizes seeded */
export function book(p, levels = 7) {
  const r = rng(p.sym + ":" + Math.round(p.price / p.tick));
  const step = Math.max(p.tick, p.price * 0.0004);
  const asks = [], bids = [];
  let ca = 0, cb = 0;
  for (let i = 1; i <= levels; i++) {
    const sa = +(0.4 + r() * 6 * (1 + i / 3)).toFixed(2), sb = +(0.4 + r() * 6 * (1 + i / 3)).toFixed(2);
    ca += sa; cb += sb;
    asks.push({ price: p.price + step * i, size: sa, total: ca });
    bids.push({ price: p.price - step * i, size: sb, total: cb });
  }
  return { asks: asks.reverse(), bids, max: Math.max(ca, cb), step };
}

/* hourly candles for the hero scene: [open, high, low, close] */
export function candles(p, n = 44) {
  const r = rng(p.sym + ":candles");
  const out = [];
  let price = p.open * (1 - 0.03);
  for (let i = 0; i < n; i++) {
    const drift = (p.price - price) / (n - i) ;
    const o = price, c = Math.max(p.tick, o + drift + (r() - 0.48) * o * 0.012);
    const h = Math.max(o, c) * (1 + r() * 0.004), l = Math.min(o, c) * (1 - r() * 0.004);
    out.push([o, h, l, c]); price = c;
  }
  return out;
}
