/*
  sprites.js: every piece of pixel art on the site, drawn in code onto small canvases that CSS
  scales up at whole-number steps (image-rendering: pixelated). Edit colours in PAL, sprites in
  the string maps (one character per pixel, "." is transparent).
*/
export const PAL = {
  k: "#0A0C0A", K: "#141914", d: "#0E3B1F", D: "#0B2A17", m: "#16A34A", g: "#39FF7A", G: "#9BFFC0",
  w: "#F2F5EF", W: "#C9D1C6", a: "#FFC233", A: "#B7841A", b: "#6B4423", B: "#4A2E17",
  s: "#2A2F2A", S: "#3C433C", c: "#8A8F8A", C: "#5E635E", h: "#2B1A10", p: "#C2A36B", P: "#8C7446",
  u: "#1D6F8C", U: "#2A9DC2", n: "#0E2530",
};

/** Draw a string-map sprite at (x, y). */
export function sprite(ctx, rows, x, y, flip = false) {
  for (let j = 0; j < rows.length; j++) {
    const r = rows[j];
    for (let i = 0; i < r.length; i++) {
      const ch = r[flip ? r.length - 1 - i : i];
      if (ch === "." || ch === " ") continue;
      ctx.fillStyle = PAL[ch]; ctx.fillRect(x + i, y + j, 1, 1);
    }
  }
}
const rect = (ctx, c, x, y, w, h) => { ctx.fillStyle = PAL[c] || c; ctx.fillRect(x, y, w, h); };

/* The developer, seen from behind, in a green hoodie. Two typing frames. */
const DEV = [
  [
    "......hhhhhh......",
    ".....hhhhhhhh.....",
    "....hhhhhhhhhh....",
    "....hhhhhhhhhh....",
    "....hhhhhhhhhh....",
    ".....hhhhhhhh.....",
    "......dddddd......",
    "...mmmmmmmmmmmm...",
    "..mmmmmmmmmmmmmm..",
    ".mmmmmmmddmmmmmmm.",
    ".mmmmmmmddmmmmmmm.",
    ".mmmmmmmddmmmmmmm.",
    "mmmmmmmmmmmmmmmmmm",
    "mmm.mmmmmmmmmm.mmm",
    "mm..mmmmmmmmmm..mm",
  ],
];
const HANDS = [["mm..............mm"], [".mm............mm."]];

const CAT = [
  ["..c....c..", "..cc..cc..", "..cccccc..", "..cgccgc..", "..cccccc..", "...cccc...", "..cccccc..", ".cccccccc.", ".cccccccc.", ".cccccccc."],
];
const TAIL = [["cc", ".c", ".c"], ["..", "cc", "c."]];

/** The desk scene in the hero: 96 x 64 pixels. t is the wall clock in ms. */
export function drawDesk(ctx, t) {
  const f = Math.floor(t / 125); // 8 fps
  rect(ctx, "K", 0, 0, 96, 64);
  // wall grid
  ctx.fillStyle = "#101510";
  for (let x = 0; x < 96; x += 8) ctx.fillRect(x, 0, 1, 44);
  for (let y = 0; y < 44; y += 8) ctx.fillRect(0, y, 96, 1);
  // window with night sky
  rect(ctx, "S", 6, 6, 26, 22); rect(ctx, "n", 8, 8, 22, 18);
  rect(ctx, "w", 24, 10, 3, 3); rect(ctx, "n", 25, 10, 2, 2); // moon
  [[11, 11], [15, 15], [19, 9], [12, 21], [21, 19]].forEach(([x, y], i) => { if ((f + i * 3) % 11 !== 0) rect(ctx, "W", x, y, 1, 1); });
  rect(ctx, "S", 18, 8, 1, 18); rect(ctx, "S", 8, 16, 22, 1);
  // shelf with books
  rect(ctx, "b", 38, 12, 20, 2);
  [["m", 2, 7], ["a", 2, 6], ["W", 3, 8], ["u", 2, 5], ["g", 2, 7]].reduce((x, [c, w, h]) => { rect(ctx, c, x, 12 - h, w, h); return x + w + 1; }, 40);
  // monitor
  rect(ctx, "s", 52, 14, 34, 24); rect(ctx, "k", 54, 16, 30, 20);
  // code lines scroll up one line every 4 frames
  const lines = [[2, 12, "g"], [4, 16, "W"], [4, 9, "a"], [2, 18, "g"], [6, 10, "W"], [6, 14, "m"], [4, 8, "a"], [2, 20, "g"], [4, 12, "W"], [2, 6, "m"]];
  const off = Math.floor(f / 4);
  for (let i = 0; i < 9; i++) {
    const [ind, len, c] = lines[(i + off) % lines.length];
    rect(ctx, c, 56 + ind, 18 + i * 2, Math.min(len, 26 - ind), 1);
  }
  if (f % 8 < 4) rect(ctx, "g", 56 + 2 + 6, 18 + 16, 2, 1); // cursor
  rect(ctx, "S", 66, 38, 6, 4); rect(ctx, "s", 62, 42, 14, 2);
  // desk
  rect(ctx, "b", 4, 44, 90, 4); rect(ctx, "B", 4, 48, 90, 1);
  rect(ctx, "B", 8, 49, 3, 15); rect(ctx, "B", 87, 49, 3, 15);
  // plant
  rect(ctx, "A", 12, 38, 8, 6); rect(ctx, "a", 12, 38, 8, 1);
  sprite(ctx, ["..m.m...", ".mgmm.m.", "m.mmgmm.", ".mmmgm..", "..mmm..."], 11 + (f % 16 < 8 ? 0 : 1) * 0, 33);
  // mug with steam
  rect(ctx, "w", 26, 39, 5, 5); rect(ctx, "W", 31, 40, 1, 3);
  const st = f % 6;
  rect(ctx, "C", 27 + (st % 2), 37 - (st % 3), 1, 1); rect(ctx, "C", 29 - (st % 2), 35 - (st % 3), 1, 1);
  // keyboard
  rect(ctx, "S", 56, 42, 24, 2);
  // the developer and typing hands
  sprite(ctx, DEV[0], 56, 34);
  sprite(ctx, HANDS[f % 2 ? 1 : 0], 56, 33 + 9);
  // chair back
  rect(ctx, "s", 58, 49, 14, 3); rect(ctx, "s", 64, 52, 2, 12);
  // cat on the desk, tail swishing
  sprite(ctx, CAT[0], 84, 34);
  sprite(ctx, TAIL[Math.floor(f / 3) % 2], 92, 41);
  // floor
  rect(ctx, "D", 0, 60, 96, 4);
}

/* ---------------------------------------------------------------------------------------------- */
/* The overworld map: 48 x 24 tiles of 8 px (384 x 192). */
export const MAP_W = 48, MAP_H = 24, TILE = 8;
function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

/** Five level nodes (tile coords) and the path between them (computed as L-shaped steps). */
export const NODES = [[6, 17], [15, 9], [26, 15], [35, 7], [42, 16]];
export function pathBetween(a, b) {
  const out = []; let [x, y] = a;
  while (x !== b[0]) { x += Math.sign(b[0] - x); out.push([x, y]); }
  while (y !== b[1]) { y += Math.sign(b[1] - y); out.push([x, y]); }
  return out;
}
const PATH = new Set();
NODES.forEach((n, i) => { PATH.add(n.join()); if (i) pathBetween(NODES[i - 1], n).forEach((p) => PATH.add(p.join())); });

const TREE = ["...gg...", "..gmmg..", ".gmmmmg.", "gmmmmmmg", ".mmdmmm.", "..mmmm..", "...bb...", "...bb..."];
const MOUNT = ["...w....", "..wWc...", ".cCccC..", "cCcCcccC", "CcCcCcCc"];
const FLAG = ["a.......", "aggg....", "aggggg..", "aggg....", "a.......", "a.......", "a.......", "PP......"];
const FLAG_DONE = ["a.......", "awww....", "awwwww..", "awww....", "a.......", "a.......", "a.......", "PP......"];
const HERO = [
  ["..hhhh..", ".hhhhhh.", ".hwkwkh.".replace(/w/g, "p").replace(/k/g, "h"), "..pppp..", ".mmmmmm.", "m.mmmm.m", "..m..m..", "..h..h.."],
  ["..hhhh..", ".hhhhhh.", ".hhhhhh.", "..pppp..", ".mmmmmm.", "m.mmmm.m", ".m....m.", "h......h"],
];

let base = null;
function buildBase() {
  const c = document.createElement("canvas"); c.width = MAP_W * TILE; c.height = MAP_H * TILE;
  const ctx = c.getContext("2d"); const r = rng(7);
  for (let ty = 0; ty < MAP_H; ty++) for (let tx = 0; tx < MAP_W; tx++) {
    const x = tx * TILE, y = ty * TILE;
    const water = (tx < 11 && ty > 20) || (tx < 6 && ty > 18) || (tx < 3 && ty > 15);
    const mountain = ((tx > 28 && ty < 2) || (tx > 38 && ty < 4)) && !PATH.has([tx, ty].join()) && r() < 0.85;
    if (water) { rect(ctx, "n", x, y, TILE, TILE); continue; }
    rect(ctx, (tx + ty) % 2 ? "D" : "d", x, y, TILE, TILE);
    if (r() < 0.35) rect(ctx, "m", x + Math.floor(r() * 7), y + Math.floor(r() * 7), 1, 1);
    if (PATH.has([tx, ty].join())) { rect(ctx, "P", x, y, TILE, TILE); rect(ctx, "p", x + 1, y + 1, TILE - 2, TILE - 2); continue; }
    if (mountain) { sprite(ctx, MOUNT, x, y + 3); continue; }
    const near = NODES.some(([nx, ny]) => Math.abs(nx - tx) + Math.abs(ny - ty) < 3);
    if (!near && r() < (tx > 18 && tx < 30 && ty < 8 ? 0.4 : 0.06)) sprite(ctx, TREE, x, y);
  }
  // little bridge where the path meets the water, and a frame
  ctx.strokeStyle = PAL.g; ctx.lineWidth = 1; ctx.strokeRect(0.5, 0.5, c.width - 1, c.height - 1);
  return c;
}

/** Draw the map with the hero at a pixel position (px, py), the selected node, and done flags. */
export function drawMap(ctx, t, hero, selected, visited) {
  if (!base) base = buildBase();
  ctx.drawImage(base, 0, 0);
  const f = Math.floor(t / 125);
  // water shimmer
  ctx.fillStyle = PAL.u;
  for (let i = 0; i < 14; i++) {
    const wx = ((i * 37 + f) % 11) * 8 + (i % 3) * 2, wy = 162 + (i * 13 % 28);
    if (wy < 192 && wx < 88) ctx.fillRect(wx, wy, 3, 1);
  }
  NODES.forEach(([nx, ny], i) => {
    const x = nx * TILE, y = ny * TILE;
    if (i === selected) { // a blinking selection square
      ctx.fillStyle = f % 6 < 3 ? PAL.g : PAL.a;
      ctx.fillRect(x - 2, y - 2, 12, 1); ctx.fillRect(x - 2, y + 9, 12, 1); ctx.fillRect(x - 2, y - 2, 1, 12); ctx.fillRect(x + 9, y - 2, 1, 12);
    }
    sprite(ctx, visited.has(i) ? FLAG_DONE : FLAG, x + 2, y - 6);
  });
  sprite(ctx, HERO[hero.moving ? f % 2 : 0], Math.round(hero.x), Math.round(hero.y) - 4, hero.left);
}

/* A miniature of the Tidepool editor for the case study: 160 x 96. */
export function drawEditor(ctx, t) {
  const f = Math.floor(t / 125);
  rect(ctx, "k", 0, 0, 160, 96);
  rect(ctx, "S", 0, 0, 160, 8); [["g", 3], ["a", 9], ["W", 15]].forEach(([c, x]) => rect(ctx, c, x, 3, 3, 2));
  rect(ctx, "K", 0, 8, 28, 88);
  const sw = ["d", "m", "g", "P", "p", "n", "u", "b", "a", "W"];
  sw.forEach((c, i) => { rect(ctx, c, 4 + (i % 2) * 11, 12 + Math.floor(i / 2) * 11, 9, 9); });
  const pick = Math.floor(f / 10) % sw.length;
  ctx.fillStyle = PAL.w; const px = 3 + (pick % 2) * 11, py = 11 + Math.floor(pick / 2) * 11;
  ctx.fillRect(px, py, 11, 1); ctx.fillRect(px, py + 10, 11, 1); ctx.fillRect(px, py, 1, 11); ctx.fillRect(px + 10, py, 1, 11);
  const r = rng(3);
  for (let ty = 0; ty < 10; ty++) for (let tx = 0; tx < 15; tx++) {
    const v = r();
    rect(ctx, v < 0.15 ? "n" : v < 0.3 ? "P" : (tx + ty) % 2 ? "D" : "d", 32 + tx * 8, 12 + ty * 8, 8, 8);
  }
  ctx.fillStyle = "#1a221a";
  for (let i = 0; i <= 15; i++) ctx.fillRect(32 + i * 8, 12, 1, 80);
  for (let j = 0; j <= 10; j++) ctx.fillRect(32, 12 + j * 8, 120, 1);
  const cx = 32 + ((f >> 2) % 15) * 8, cy = 12 + ((f >> 4) % 10) * 8;
  ctx.fillStyle = PAL.g; ctx.fillRect(cx, cy, 8, 1); ctx.fillRect(cx, cy + 7, 8, 1); ctx.fillRect(cx, cy, 1, 8); ctx.fillRect(cx + 7, cy, 1, 8);
}

/* 404: a tiny fallen hero and a gravestone-free "game over" scene: 64 x 32. */
export function drawOver(ctx, t) {
  const f = Math.floor(t / 125);
  rect(ctx, "k", 0, 0, 64, 32); rect(ctx, "d", 0, 26, 64, 6);
  sprite(ctx, HERO[0], 28, 18 + (f % 8 < 4 ? 0 : 1));
  if (f % 10 < 5) { rect(ctx, "a", 24, 12, 1, 1); rect(ctx, "a", 39, 13, 1, 1); rect(ctx, "a", 33, 10, 1, 1); }
}
