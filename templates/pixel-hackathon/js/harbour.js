/*
  harbour.js: the pixel harbour, drawn in code on a tiny canvas and scaled up with whole pixels.
  Used twice: the hero (full width, the time of day follows the theme) and the 48-hour clock (a window whose
  sky, sun, moon and lit windows follow the hour you scroll to).

  Everything moves in steps at 10 frames a second on the wall clock: two cranes swing containers between the quay
  and the moored boat, people walk the quay, gulls flap, clouds drift, the water shimmers and the boat bobs.
  It stops when off screen; under reduced motion it draws one still frame.
  Original art for this template.
*/

const FPS = 10;
const C = {
  ink: "#1B1F3B", cream: "#FFF3D6", tomato: "#FF5A3C", sun: "#FFC93C", grass: "#46C25A", sky: "#8FD3FF",
  white: "#FFFFFF", stone: "#9AA3B5", stoneDark: "#6B7590", skin: "#E8B48A",
};
const BOX = ["#FF5A3C", "#46C25A", "#2F7FD8", "#FFC93C", "#8FD3FF", "#FFF3D6"];

/* Sky bands by hour of the day (top to bottom), stepped like an old game's sky. */
function skyFor(hd) {
  if (hd >= 21 || hd < 5) return { bands: ["#11152E", "#171D42", "#1F2756"], night: true };
  if (hd < 7) return { bands: ["#26306A", "#E07A5F", "#FFC93C"], night: false, dawn: true };
  if (hd < 9) return { bands: ["#7CCBFF", "#A9DEFF", "#FFE7A8"], night: false };
  if (hd < 17) return { bands: ["#6EC4FF", "#8FD3FF", "#B5E4FF"], night: false };
  if (hd < 19) return { bands: ["#7CCBFF", "#FFC93C", "#FF8A5B"], night: false, dusk: true };
  return { bands: ["#171D42", "#2D3570", "#E0664A"], night: true, dusk: true };
}

/* A 3 x 5 pixel alphabet for the shed sign. */
const GLYPH = {
  S: ["111", "100", "111", "001", "111"], H: ["101", "101", "111", "101", "101"], E: ["111", "100", "110", "100", "111"],
  D: ["110", "101", "101", "101", "110"], 4: ["101", "101", "111", "001", "001"], 8: ["111", "101", "111", "101", "111"],
  " ": ["000", "000", "000", "000", "000"],
};

function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

export function createHarbour(canvas, opts = {}) {
  const ctx = canvas.getContext("2d");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const state = { hour: opts.hour ?? 14, celestial: opts.celestial || null, sky: opts.drawSky !== false, flat: !!opts.flatSky, clearLeft: opts.clearLeft || 0 };
  let W = 0, H = 0, S = 4, scene = null, raf = 0, running = false, last = 0, visible = true;

  function layout() {
    const box = canvas.parentElement.getBoundingClientRect();
    const cw = Math.max(200, box.width), ch = Math.max(160, box.height);
    S = opts.scale ? opts.scale(cw) : cw >= 1100 ? 4 : 3;
    W = Math.ceil(cw / S); H = Math.ceil(ch / S);
    canvas.width = W; canvas.height = H;
    canvas.style.width = W * S + "px"; canvas.style.height = H * S + "px";
    ctx.imageSmoothingEnabled = false;
    build();
  }

  /* Fixed parts of the scene for this size: sheds, cranes, stacks, people, clouds, stars. */
  function build() {
    const r = rng(48);
    const waterTop = H - Math.max(18, Math.round(H * 0.2));
    const quayTop = waterTop - 4;
    const sheds = [];
    let x = -6;
    const shedEnd = Math.round(W * (W < 180 ? 0.42 : 0.5));
    const widths = [46, 34, 54, 30, 42, 38];
    let i = 0;
    while (x < shedEnd) {
      const w = Math.min(widths[i % widths.length], shedEnd - x + 10);
      if (w < 18) break;
      sheds.push({ x, w, h: [30, 24, 36, 22, 28, 26][i % 6], wall: [C.tomato, C.cream, C.sun, C.grass, C.cream, C.tomato][i % 6], sign: i === 2 || (sheds.length === 0 && W < 180) });
      x += w + 2; i++;
    }
    if (!sheds.some((s) => s.sign) && sheds.length) sheds[sheds.length - 1].sign = true;
    const craneH = Math.min(quayTop - 10, 74);
    const cranes = (W < 260 ? [0.7] : [0.62, 0.84]).map((f, k) => ({ cx: Math.round(W * f), topY: quayTop - craneH + k * 6, paint: k ? C.sun : C.tomato, off: k * 4300 }));
    const boat = { x0: Math.round(W * 0.6) - 8, x1: Math.min(W + 6, Math.round(W * 0.98) + 10), deck: waterTop + 4 };
    const people = Array.from({ length: Math.max(3, Math.round(W / 45)) }, (_, k) => ({
      x: r() * W, v: (r() < 0.5 ? -1 : 1) * (2.5 + r() * 3), shirt: BOX[k % 4], hat: k % 3 === 0 ? C.sun : C.ink,
    }));
    const clouds = Array.from({ length: Math.max(2, Math.round(W / 120)) }, () => ({ x: r() * W, y: 6 + Math.round(r() * Math.max(4, H * 0.22)), w: 14 + Math.round(r() * 14) }));
    const stars = Array.from({ length: Math.round(W * H / 260) }, () => ({ x: Math.floor(r() * W), y: Math.floor(r() * (quayTop - 30)), p: r() }));
    const gulls = Array.from({ length: 3 }, (_, k) => ({ x: r() * W, y: 10 + k * 7 + Math.round(r() * 6), v: 4 + r() * 4 }));
    scene = { waterTop, quayTop, sheds, cranes, boat, people, clouds, stars, gulls };
  }

  const px = (x, y, w, h, c) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), w, h); };

  function text(str, x, y, c) {
    for (const ch of str) {
      const g = GLYPH[ch] || GLYPH[" "];
      g.forEach((row, j) => [...row].forEach((v, k) => { if (v === "1") px(x + k, y + j, 1, 1, c); }));
      x += 4;
    }
  }

  function container(x, y, col) {
    px(x, y, 10, 5, C.ink);
    px(x + 1, y + 1, 8, 3, col);
    px(x + 3, y + 1, 1, 3, C.ink); px(x + 6, y + 1, 1, 3, C.ink);
  }

  function drawSky(sk, t) {
    const { quayTop } = scene;
    if (state.flat) { px(0, 0, W, H, sk.bands[1]); return; }
    const bandH = Math.ceil(quayTop / 3);
    sk.bands.forEach((c, j) => px(0, j * bandH, W, bandH + 1, c));
    // dithered seams between bands
    for (let j = 1; j < 3; j++) {
      const y = j * bandH;
      ctx.fillStyle = sk.bands[j - 1];
      for (let x = (y % 2); x < W; x += 2) ctx.fillRect(x, y, 1, 1);
      ctx.fillStyle = sk.bands[j];
      for (let x = (y + 1) % 2; x < W; x += 2) ctx.fillRect(x, y - 1, 1, 1);
    }
    px(0, bandH * 3, W, H, sk.bands[2]);
  }

  function drawStars(t) {
    const tick = Math.floor(t / 600);
    scene.stars.forEach((s, k) => {
      const on = s.p > 0.25 || (tick + k) % 4 !== 0;
      if (on && s.x >= W * state.clearLeft) px(s.x, s.y, 1, 1, s.p > 0.85 ? C.sun : C.cream);
    });
  }

  function drawCelestial(sk, hd) {
    let x, y, isSun;
    if (state.celestial) {
      isSun = !sk.night; x = Math.round(W * state.celestial.x); y = state.celestial.y;
    } else {
      const top = 6, arc = Math.max(10, scene.quayTop - 34);
      isSun = hd >= 6.5 && hd < 18.5;
      const tt = isSun ? (hd - 6.5) / 12 : (((hd + 24 - 18.5) % 24) / 12);
      x = Math.round(W * (0.08 + 0.84 * tt));
      y = Math.round(top + (1 - Math.sin(Math.PI * Math.min(1, Math.max(0, tt)))) * arc);
      y = y - (y % 2); x = x - (x % 2); // move in 2-pixel steps
    }
    if (isSun) {
      const col = sk.dusk || sk.dawn ? "#FF8A5B" : C.sun;
      px(x - 3, y - 5, 6, 10, col); px(x - 5, y - 3, 10, 6, col); px(x - 4, y - 4, 8, 8, col);
      px(x - 2, y - 3, 3, 2, "#FFE9A8");
    } else {
      px(x - 3, y - 5, 6, 10, C.cream); px(x - 5, y - 3, 10, 6, C.cream); px(x - 4, y - 4, 8, 8, C.cream);
      const sk0 = skyFor(hd).bands[0];
      px(x - 1, y - 5, 6, 8, sk0); px(x + 1, y - 3, 5, 6, sk0);
    }
  }

  function drawClouds(t, sk) {
    if (sk.night) return;
    const shift = Math.floor(t / 900);
    scene.clouds.forEach((c) => {
      const x0 = Math.round(W * state.clearLeft), span = W - x0 + 40;
      const x = x0 + Math.round(((c.x + shift) % span) - 30);
      if (x < x0 - 4) return;
      const col = sk.dusk || sk.dawn ? "#FFE3C4" : C.white;
      px(x + 4, c.y, c.w - 8, 2, col); px(x + 1, c.y + 2, c.w - 2, 3, col); px(x + 6, c.y - 2, 6, 2, col);
      px(x + 1, c.y + 5, c.w - 2, 1, sk.dusk || sk.dawn ? "#F5B98F" : "#D2ECFF");
    });
  }

  function drawGulls(t, sk) {
    if (sk.night) return;
    const flap = Math.floor(t / 300) % 2;
    scene.gulls.forEach((g) => {
      const x0 = Math.round(W * state.clearLeft);
      const x = x0 + Math.round((g.x + (t / 1000) * g.v) % (W - x0 + 20)) - 10;
      const c = C.ink;
      if (flap) { px(x, g.y, 1, 1, c); px(x + 1, g.y + 1, 1, 1, c); px(x + 2, g.y, 1, 1, c); px(x + 3, g.y + 1, 1, 1, c); px(x + 4, g.y, 1, 1, c); }
      else { px(x, g.y + 1, 1, 1, c); px(x + 1, g.y, 1, 1, c); px(x + 2, g.y + 1, 1, 1, c); px(x + 3, g.y, 1, 1, c); px(x + 4, g.y + 1, 1, 1, c); }
    });
  }

  function drawShed(s, lit) {
    const { quayTop } = scene;
    const top = quayTop - s.h;
    // gable roof in stepped pixels
    const mid = s.x + Math.floor(s.w / 2);
    const roofH = Math.floor(s.w / 4);
    for (let j = 0; j <= roofH; j++) {
      const half = Math.round((j / roofH) * (s.w / 2));
      px(mid - half, top - roofH + j, half * 2, 1, j === 0 ? C.ink : "#3A3F66");
      px(mid - half - 1, top - roofH + j, 1, 1, C.ink); px(mid + half, top - roofH + j, 1, 1, C.ink);
    }
    px(s.x - 1, top, s.w + 2, s.h, C.ink);
    px(s.x, top + 1, s.w, s.h - 1, s.wall);
    // planks
    for (let x = s.x + 3; x < s.x + s.w - 1; x += 4) px(x, top + 2, 1, s.h - 2, "rgba(27,31,59,0.18)");
    // big door
    const dw = Math.min(14, Math.floor(s.w * 0.36)), dx = mid - Math.floor(dw / 2), dh = Math.floor(s.h * 0.55);
    px(dx - 1, quayTop - dh - 1, dw + 2, dh + 1, C.ink);
    px(dx, quayTop - dh, dw, dh, lit ? "#FFC93C" : "#3A3F66");
    if (!lit) for (let y = quayTop - dh + 1; y < quayTop; y += 2) px(dx, y, dw, 1, "#2A2E52");
    // windows row
    for (let x = s.x + 3; x + 3 < s.x + s.w - 2; x += 6) {
      if (x > dx - 4 && x < dx + dw + 1) continue;
      px(x - 1, top + 4, 5, 5, C.ink);
      px(x, top + 5, 3, 3, lit ? "#FFE48A" : "#8FD3FF");
    }
    if (s.sign && s.w >= 30) {
      const sw = 25, sx = mid - Math.floor(sw / 2), sy = top - roofH + Math.floor(roofH / 2) + 1;
      px(sx - 1, sy - 1, sw + 2, 9, C.ink);
      px(sx, sy, sw, 7, lit ? "#2A2E52" : C.cream);
      text("SHED 4", sx + 1, sy + 1, lit ? C.sun : C.ink);
    }
  }

  function drawQuay() {
    const { quayTop, waterTop } = scene;
    px(0, quayTop, W, 1, C.ink);
    px(0, quayTop + 1, W, waterTop - quayTop - 1, C.stone);
    for (let x = 0; x < W; x += 6) px(x, quayTop + 2, 1, 1, C.stoneDark);
    px(0, waterTop - 1, W, 1, C.stoneDark);
    for (let x = 8; x < W; x += 34) { px(x, quayTop - 2, 2, 2, C.ink); }
  }

  /* Crane position for time t: trolley x, cable length and where the moving container sits. */
  function craneState(cr, t) {
    const P = 9000;
    const cyc = Math.floor((t + cr.off) / P), p = ((t + cr.off) % P) / P;
    const toQuay = cyc % 2 === 0;
    const boatX = cr.cx + 15, quayX = cr.cx - 15;
    const src = toQuay ? boatX : quayX, dst = toQuay ? quayX : boatX;
    const boomY = cr.topY + 8;
    const deck = scene.boat.deck + (scene.bob || 0);
    const srcY = toQuay ? deck - 6 : scene.quayTop - 10;
    const dstY = toQuay ? scene.quayTop - 10 : deck - 6;
    const hang = boomY + 6;
    const ease = (a, b, f) => a + (b - a) * Math.min(1, Math.max(0, f));
    let tx, cy, carry;
    if (p < 0.12) { tx = src; cy = ease(hang, srcY, p / 0.12); carry = false; }
    else if (p < 0.22) { tx = src; cy = ease(srcY, hang, (p - 0.12) / 0.1); carry = true; }
    else if (p < 0.45) { tx = ease(src, dst, (p - 0.22) / 0.23); cy = hang; carry = true; }
    else if (p < 0.57) { tx = dst; cy = ease(hang, dstY, (p - 0.45) / 0.12); carry = true; }
    else if (p < 0.67) { tx = dst; cy = ease(dstY, hang, (p - 0.57) / 0.1); carry = false; }
    else if (p < 0.9) { tx = ease(dst, src, (p - 0.67) / 0.23); cy = hang; carry = false; }
    else { tx = src; cy = hang; carry = false; }
    const at = carry ? "hook" : p < 0.12 || p >= 0.67 ? (p >= 0.67 ? "dst" : "src") : "dst";
    return { tx: Math.round(tx), cy: Math.round(cy), boomY, at, srcX: src, dstX: dst, srcY, dstY };
  }

  function drawCrane(cr, t, lit, st) {
    const { quayTop } = scene;
    const ink = C.ink, paint = cr.paint;
    const portalY = quayTop - 20;
    // legs
    [cr.cx - 9, cr.cx + 7].forEach((lx) => { px(lx - 1, portalY, 4, quayTop - portalY, ink); px(lx, portalY + 1, 2, quayTop - portalY - 1, paint); });
    px(cr.cx - 10, portalY - 3, 21, 4, ink); px(cr.cx - 9, portalY - 2, 19, 2, paint);
    // tower with stepped bracing
    const tx0 = cr.cx - 5, tx1 = cr.cx + 3;
    px(tx0 - 1, cr.topY, 3, portalY - cr.topY, ink); px(tx1 - 1, cr.topY, 3, portalY - cr.topY, ink);
    px(tx0, cr.topY + 1, 1, portalY - cr.topY - 1, paint); px(tx1, cr.topY + 1, 1, portalY - cr.topY - 1, paint);
    for (let y = cr.topY + 3; y < portalY - 2; y += 8) for (let k = 0; k < 7; k++) px(tx0 + 1 + k, y + Math.floor(k / 2), 1, 1, ink);
    // cab
    px(tx0 - 2, cr.topY + 10, 12, 7, ink); px(tx0 - 1, cr.topY + 11, 10, 5, paint); px(tx0 + 1, cr.topY + 12, 4, 2, lit ? C.sun : C.sky);
    // boom: two chords and a zigzag
    const bx0 = cr.cx - 26, bx1 = cr.cx + 30, by = st.boomY;
    px(bx0, by - 1, bx1 - bx0, 1, ink); px(bx0, by + 3, bx1 - bx0, 1, ink);
    px(bx0, by, bx1 - bx0, 3, paint);
    for (let x = bx0 + 1; x < bx1 - 1; x += 4) { px(x, by, 1, 1, ink); px(x + 1, by + 1, 1, 1, ink); px(x + 2, by + 2, 1, 1, ink); }
    px(bx0 - 1, by - 1, 1, 5, ink); px(bx1, by - 1, 1, 5, ink);
    // apex and stays
    px(cr.cx - 2, cr.topY - 6, 3, 6, ink);
    for (let k = 0; k < 10; k++) { px(cr.cx - 2 - k * 2, cr.topY - 5 + Math.floor(k * 1.1), 2, 1, ink); px(cr.cx + 1 + k * 2, cr.topY - 5 + Math.floor(k * 1.1), 2, 1, ink); }
    // light on the apex: blinks at night, steady by day
    const blink = Math.floor(t / 700) % 2 === 0;
    px(cr.cx - 2, cr.topY - 8, 3, 2, lit ? (blink ? C.tomato : "#5A2030") : C.tomato);
    // trolley, cable, spreader
    px(st.tx - 3, by + 4, 7, 2, ink);
    for (let y = by + 6; y < st.cy; y++) px(st.tx, y, 1, 1, ink);
    px(st.tx - 5, st.cy, 11, 1, ink);
  }

  function drawStacks() {
    // fixed stacks by the sheds
    const { quayTop } = scene;
    const sx = Math.round(W * 0.505);
    if (W > 200) { container(sx, quayTop - 5, BOX[2]); container(sx, quayTop - 10, BOX[3]); container(sx + 11, quayTop - 5, BOX[5]); }
    scene.cranes.forEach((cr, k) => container(cr.cx - 20, quayTop - 5, BOX[(k + 1) % 6]));
  }

  function drawMoving(st, k) {
    const col = k ? BOX[4] : BOX[1];
    let x, y;
    if (st.at === "hook") { x = st.tx - 5; y = st.cy + 1; }
    else if (st.at === "src") { x = st.srcX - 5; y = st.srcY + 1; }
    else { x = st.dstX - 5; y = st.dstY + 1; }
    container(x, y, col);
  }

  function drawBoat(t, lit) {
    const { boat, waterTop } = scene;
    const bob = reduced ? 0 : Math.floor(t / 700) % 2;
    const y = boat.deck + bob;
    const x0 = boat.x0, x1 = boat.x1;
    // bridge at the stern
    px(x1 - 22, y - 12, 12, 12, C.ink); px(x1 - 21, y - 11, 10, 11, C.cream);
    for (let x = x1 - 20; x < x1 - 12; x += 3) px(x, y - 9, 2, 2, lit ? C.sun : C.sky);
    px(x1 - 18, y - 16, 3, 4, C.ink); px(x1 - 17, y - 15, 1, 3, C.tomato);
    // deck cargo, kept clear of the two spots where the cranes set down
    const drops = scene.cranes.map((cr) => cr.cx + 10);
    let n = 0;
    for (let x = x0 + 5; x + 10 < x1 - 24 && n < 6; x += 11) {
      if (drops.some((d) => x < d + 11 && x + 10 > d - 1)) continue;
      container(x, y - 5, BOX[(n * 2) % 6]);
      if (n % 2 === 1) container(x, y - 10, BOX[(n * 2 + 3) % 6]);
      n++;
    }
    // hull
    px(x0, y, x1 - x0, 1, C.ink);
    px(x0 + 1, y + 1, x1 - x0 - 2, 5, C.ink);
    px(x0 + 2, y + 1, x1 - x0 - 4, 3, C.tomato);
    px(x0 + 2, y + 4, x1 - x0 - 4, 1, C.cream);
    px(x0 + 3, y + 6, x1 - x0 - 6, 2, C.ink);
    // reflection
    for (let x = x0 + 4; x < x1 - 4; x += 3) px(x, y + 9 + ((x + bob) % 2), 2, 1, lit ? "#3A2348" : "#1E5AA8");
    return waterTop;
  }

  function drawWater(t, sk) {
    const { waterTop } = scene;
    const base = sk.night ? "#18306A" : sk.dusk || sk.dawn ? "#2D5FA8" : "#2F7FD8";
    const hi = sk.night ? "#3E5BA8" : sk.dusk || sk.dawn ? "#FFB27A" : "#8FD3FF";
    px(0, waterTop, W, H - waterTop, base);
    px(0, waterTop, W, 1, sk.night ? "#2A4486" : "#1E5AA8");
    const step = Math.floor(t / 250);
    for (let y = waterTop + 3, row = 0; y < H; y += 3, row++) {
      const off = (row % 2 ? step : -step) % 12;
      for (let x = ((row * 7 + off) % 12 + 12) % 12 - 12; x < W; x += 12) px(x, y, 3 + (row % 3), 1, hi);
    }
  }

  function drawPeople(t, dt) {
    const { quayTop } = scene;
    const frame = Math.floor(t / 200) % 2;
    scene.people.forEach((p) => {
      if (!reduced) { p.x += p.v * dt; if (p.x < -6) p.x = W + 4; if (p.x > W + 6) p.x = -4; }
      const x = Math.round(p.x), y = quayTop - 6;
      px(x, y, 3, 1, p.hat);
      px(x, y + 1, 3, 1, C.skin);
      px(x, y + 2, 3, 2, p.shirt);
      if (frame) { px(x, y + 4, 1, 2, C.ink); px(x + 2, y + 4, 1, 2, C.ink); }
      else { px(x + 1, y + 4, 1, 2, C.ink); }
    });
  }

  let lastT = 0;
  function draw(t) {
    if (!scene) return;
    const dt = lastT ? Math.min(0.5, (t - lastT) / 1000) : 0;
    lastT = t;
    const hd = ((state.hour % 24) + 24) % 24;
    const sk = skyFor(hd);
    const lit = sk.night;
    ctx.clearRect(0, 0, W, H);
    if (state.sky) drawSky(sk, t);
    if (sk.night) drawStars(t);
    drawCelestial(sk, hd);
    drawClouds(t, sk);
    drawGulls(t, sk);
    scene.sheds.forEach((s) => drawShed(s, lit));
    scene.bob = reduced ? 0 : Math.floor(t / 700) % 2;
    const sts = scene.cranes.map((cr) => craneState(cr, t));
    drawQuay();
    drawStacks();
    drawWater(t, sk);
    drawBoat(t, lit);
    scene.cranes.forEach((cr, k) => drawCrane(cr, t, lit, sts[k]));
    sts.forEach(drawMoving);
    drawPeople(t, dt);
  }

  function loop(now) {
    if (!running) return;
    raf = requestAnimationFrame(loop);
    if (now - last < 1000 / FPS) return;
    last = now;
    draw(now);
  }
  function start() { if (running || reduced || !visible) return; running = true; raf = requestAnimationFrame(loop); }
  function stop() { running = false; cancelAnimationFrame(raf); }

  layout();
  draw(reduced ? 2600 : performance.now());
  const ro = new ResizeObserver(() => { layout(); draw(reduced ? 2600 : performance.now()); });
  ro.observe(canvas.parentElement);
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? start() : stop(); });
  io.observe(canvas);
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));

  return {
    setHour(h) { state.hour = h; if (!running) draw(reduced ? 2600 : performance.now()); },
    setCelestial(c) { state.celestial = c; if (!running) draw(reduced ? 2600 : performance.now()); },
    start, stop,
  };
}
