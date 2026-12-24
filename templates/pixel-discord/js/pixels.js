/*
  pixels.js (Moss Club): every picture on the site, drawn in code on canvases with crisp pixels.
  - creature(name): a 16 x 16 creature made from the name (same name, same creature): body shape and colour,
    eyes, ears or antennae or a sprout, cheeks, spots. No human faces.
  - campfire(canvas): a small looping scene (8 fps, in steps): logs, a three-frame flame, sparks, members sitting
    round the fire; paused off screen; one still frame under reduced motion.
  - badge(kind): 12 x 12 role badges (artist, animator, coder, musician, lurker).
  Original work for the Cardzo template gallery. MIT licence.
*/
export const PAL = {
  ink: "#2A2433", paper: "#F1E7D0", white: "#FFFDF5", moss: "#5E8C4A", mossL: "#8DBA6A", coral: "#E2694A",
  coralL: "#F2A08A", teal: "#3E8FA0", tealL: "#7CC3C9", sun: "#F0B84A", sunL: "#F7D98A", brown: "#8A5A3C", night: "#22303A"
};
const BODIES = [["moss", "mossL"], ["coral", "coralL"], ["teal", "tealL"], ["sun", "sunL"], ["brown", "sunL"]];

function hash(s) { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
function rng(seed) { let x = seed || 1; return () => { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; return ((x >>> 0) % 10000) / 10000; }; }

/* returns a 16 x 16 array of colour keys (or null) */
export function creatureGrid(name) {
  const r = rng(hash(name.toLowerCase()));
  const [bodyK, bellyK] = BODIES[Math.floor(r() * BODIES.length)];
  const g = Array.from({ length: 16 }, () => Array(16).fill(null));
  const cx = 7.5, cy = 9.6, rx = 4.6 + r() * 1.8, ry = 4.1 + r() * 1.3;
  const inside = (x, y) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1;
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) if (inside(x, y)) g[y][x] = bodyK;
  // belly
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) if (g[y][x] && ((x - cx) / (rx * 0.55)) ** 2 + ((y - (cy + ry * 0.45)) / (ry * 0.45)) ** 2 <= 1) g[y][x] = bellyK;
  // top feature
  const top = Math.floor(r() * 4), ty = Math.round(cy - ry);
  const put = (x, y, k) => { if (x >= 0 && x < 16 && y >= 0 && y < 16) g[y][x] = k; };
  if (top === 0) { [[-3, 0], [-3, -1], [-2, 0], [3, 0], [3, -1], [2, 0]].forEach(([dx, dy]) => put(Math.round(cx + dx), ty + dy, bodyK)); }          // ears
  else if (top === 1) { put(Math.round(cx) - 2, ty - 1, "ink"); put(Math.round(cx) - 3, ty - 2, "ink"); put(Math.round(cx) - 3, ty - 3, "coral"); put(Math.round(cx) + 2, ty - 1, "ink"); put(Math.round(cx) + 3, ty - 2, "ink"); put(Math.round(cx) + 3, ty - 3, "coral"); } // antennae
  else if (top === 2) { put(Math.round(cx), ty - 1, "moss"); put(Math.round(cx), ty - 2, "moss"); put(Math.round(cx) - 1, ty - 2, "mossL"); put(Math.round(cx) + 1, ty - 3, "mossL"); } // sprout
  // outline: any empty cell next to a filled one becomes ink
  const filled = (x, y) => x >= 0 && x < 16 && y >= 0 && y < 16 && g[y][x] && g[y][x] !== "ink";
  const out = g.map((row) => row.slice());
  for (let y = 0; y < 16; y++) for (let x = 0; x < 16; x++) if (!g[y][x] && (filled(x - 1, y) || filled(x + 1, y) || filled(x, y - 1) || filled(x, y + 1))) out[y][x] = "ink";
  // eyes
  const ey = Math.round(cy - ry * 0.15), gap = 2 + Math.floor(r() * 2);
  const big = r() < 0.5;
  [-1, 1].forEach((s) => {
    const ex = Math.round(cx + s * gap) - (s < 0 ? 1 : 0);
    if (big) { out[ey][ex] = "white"; out[ey][ex + 1] = "white"; out[ey + 1][ex] = "white"; out[ey + 1][ex + 1] = "ink"; }
    else { out[ey][ex] = "ink"; out[ey + 1][ex] = "ink"; }
  });
  // cheeks and a mouth
  if (r() < 0.7) { out[ey + 2][Math.round(cx - gap) - 2 >= 0 ? Math.round(cx - gap) - 1 : 0] = "coralL"; out[ey + 2][Math.min(15, Math.round(cx + gap) + 1)] = "coralL"; }
  out[ey + 2][Math.round(cx)] = "ink";
  // feet
  const fy = Math.min(15, Math.round(cy + ry) + 1);
  out[fy][Math.round(cx) - 2] = "ink"; out[fy][Math.round(cx) + 2] = "ink";
  return out;
}

export function drawGrid(ctx, grid, ox = 0, oy = 0, s = 1) {
  grid.forEach((row, y) => row.forEach((k, x) => { if (k) { ctx.fillStyle = PAL[k]; ctx.fillRect(ox + x * s, oy + y * s, s, s); } }));
}

/* a <canvas> element with the creature, for avatars (CSS scales it with crisp pixels) */
export function creatureCanvas(name, cls = "ava") {
  const c = document.createElement("canvas");
  c.width = 16; c.height = 16; c.className = cls;
  c.setAttribute("aria-hidden", "true");
  drawGrid(c.getContext("2d"), creatureGrid(name));
  return c;
}

/* role badges, 12 x 12, drawn from rectangles */
const B = {
  artist: [["coral", 7, 1, 3, 3], ["coral", 6, 3, 3, 3], ["coral", 5, 4, 3, 3], ["coral", 4, 5, 3, 3], ["sunL", 3, 7, 2, 2], ["ink", 2, 9, 2, 2], ["ink", 9, 1, 2, 1]],
  animator: [["ink", 1, 2, 10, 8], ["sunL", 3, 3, 6, 6], ["ink", 1, 3, 1, 1], ["paper", 1, 5, 1, 1], ["paper", 1, 7, 1, 1], ["paper", 10, 3, 1, 1], ["paper", 10, 5, 1, 1], ["paper", 10, 7, 1, 1], ["coral", 5, 5, 2, 2]],
  coder: [["teal", 1, 5, 1, 2], ["teal", 2, 4, 1, 1], ["teal", 2, 7, 1, 1], ["teal", 3, 3, 1, 1], ["teal", 3, 8, 1, 1], ["ink", 5, 2, 1, 3], ["ink", 6, 5, 1, 2], ["ink", 7, 7, 1, 3], ["teal", 10, 5, 1, 2], ["teal", 9, 4, 1, 1], ["teal", 9, 7, 1, 1], ["teal", 8, 3, 1, 1], ["teal", 8, 8, 1, 1]],
  musician: [["ink", 7, 1, 1, 7], ["ink", 8, 1, 2, 1], ["ink", 9, 2, 2, 1], ["moss", 4, 7, 4, 3], ["mossL", 5, 7, 2, 1]],
  lurker: [["ink", 2, 6, 1, 1], ["ink", 3, 7, 6, 1], ["ink", 9, 6, 1, 1], ["teal", 6, 2, 3, 1], ["teal", 7, 3, 1, 1], ["teal", 6, 4, 3, 1], ["tealL", 9, 0, 2, 1], ["tealL", 10, 1, 1, 1], ["tealL", 9, 2, 2, 1]]
};
export function badgeCanvas(kind) {
  const c = document.createElement("canvas");
  c.width = 12; c.height = 12; c.className = "badge-px"; c.setAttribute("aria-hidden", "true");
  const x = c.getContext("2d");
  (B[kind] || []).forEach(([k, a, b, w, h]) => { x.fillStyle = PAL[k]; x.fillRect(a, b, w, h); });
  return c;
}

/* small 16 x 16 sketches that members post in channels; frog and cat are creatures from a seed */
const SK = {
  teapot: [["paper", 0, 0, 16, 16], ["ink", 4, 5, 8, 1], ["coral", 4, 6, 8, 6], ["ink", 3, 6, 1, 6], ["ink", 12, 6, 1, 6], ["ink", 4, 12, 8, 1], ["coral", 13, 7, 2, 1], ["coral", 14, 8, 1, 2], ["ink", 1, 7, 2, 1], ["ink", 1, 8, 1, 2], ["ink", 7, 3, 2, 2], ["coralL", 5, 7, 2, 2], ["sun", 6, 9, 4, 1]],
  sea: [["tealL", 0, 0, 16, 7], ["sunL", 11, 2, 3, 3], ["teal", 0, 7, 16, 9], ["tealL", 2, 9, 3, 1], ["tealL", 9, 11, 4, 1], ["tealL", 5, 13, 3, 1], ["white", 0, 7, 16, 1]],
  snail: [["paper", 0, 0, 16, 16], ["moss", 0, 13, 16, 3], ["sun", 6, 5, 6, 6], ["ink", 6, 4, 6, 1], ["ink", 5, 5, 1, 6], ["ink", 12, 5, 1, 6], ["brown", 8, 7, 2, 2], ["ink", 8, 6, 3, 1], ["tealL", 2, 10, 10, 3], ["ink", 2, 9, 3, 1], ["ink", 2, 7, 1, 2], ["ink", 4, 7, 1, 2], ["ink", 1, 10, 1, 3]]
};
export function sketchCanvas(kind) {
  const c = document.createElement("canvas");
  c.width = 16; c.height = 16; c.className = "sketch"; c.setAttribute("aria-hidden", "true");
  const x = c.getContext("2d");
  if (kind === "frog" || kind === "cat") { x.fillStyle = PAL.paper; x.fillRect(0, 0, 16, 16); drawGrid(x, creatureGrid(kind === "frog" ? "frogling" : "coral cat")); }
  else (SK[kind] || []).forEach(([k, a, b, w, h]) => { x.fillStyle = PAL[k]; x.fillRect(a, b, w, h); });
  return c;
}

/* the campfire banner: 192 x 56 logical pixels */
export function campfire(canvas, members = []) {
  const W = 192, H = 56;
  canvas.width = W; canvas.height = H;
  const x = canvas.getContext("2d");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const grids = members.slice(0, 6).map((n) => creatureGrid(n));
  const seats = [[34, 30], [58, 34], [118, 34], [142, 30], [12, 32], [164, 32]];
  const stars = Array.from({ length: 18 }, (_, i) => [(i * 37) % W, (i * 13) % 22 + 2]);
  const flames = [
    [[0, 0, "sun"], [-1, -1, "sun"], [1, -1, "coral"], [0, -2, "coral"], [0, -1, "sunL"], [-1, -3, "coral"], [0, -4, "coral"], [1, -3, "sun"]],
    [[0, 0, "sun"], [1, -1, "sun"], [-1, -1, "coral"], [0, -2, "sunL"], [0, -1, "sunL"], [1, -3, "coral"], [0, -4, "sun"], [-1, -3, "coral"], [0, -5, "coral"]],
    [[0, 0, "sun"], [-1, -1, "coral"], [1, -1, "sun"], [0, -2, "coral"], [0, -1, "sunL"], [0, -3, "sun"], [-1, -4, "coral"]]
  ];
  let frame = 0, sparks = [];
  function draw() {
    x.fillStyle = PAL.night; x.fillRect(0, 0, W, H);
    stars.forEach(([sx, sy], i) => { x.fillStyle = (i + frame) % 7 === 0 ? PAL.sunL : PAL.white; x.fillRect(sx, sy, 1, 1); });
    // hills and ground
    x.fillStyle = "#2E4A3E"; for (let i = 0; i < W; i++) { const h = 8 + Math.round(4 * Math.sin(i / 17) + 2 * Math.sin(i / 7)); x.fillRect(i, H - 16 - h, 1, h); }
    x.fillStyle = PAL.moss; x.fillRect(0, H - 16, W, 16);
    x.fillStyle = PAL.mossL; for (let i = 0; i < W; i += 6) x.fillRect(i + (i % 12 ? 2 : 0), H - 16, 2, 1);
    // glow ring on the ground (flat pixels, not a blur)
    x.fillStyle = "#7FA75C"; x.fillRect(80, H - 14, 32, 3); x.fillRect(84, H - 11, 24, 2);
    // logs
    x.fillStyle = PAL.brown; x.fillRect(86, H - 15, 20, 3); x.fillStyle = PAL.ink; x.fillRect(86, H - 12, 20, 1);
    x.fillStyle = "#6B4430"; x.fillRect(90, H - 17, 12, 2);
    // flame, scaled x2 around (96, H-17)
    flames[frame % 3].forEach(([fx, fy, k]) => { x.fillStyle = PAL[k]; x.fillRect(96 + fx * 2 - 1, H - 19 + fy * 2, 2, 2); });
    // sparks rise in steps
    if (!reduce && frame % 2 === 0) sparks.push([96 + ((frame * 7) % 9) - 4, H - 26, 0]);
    sparks = sparks.filter((s) => s[2] < 10);
    sparks.forEach((s) => { x.fillStyle = s[2] < 5 ? PAL.sun : PAL.coral; x.fillRect(s[0] + (s[2] % 3 === 0 ? 1 : 0), s[1] - s[2] * 2, 1, 1); s[2]++; });
    // members, bobbing a pixel now and then
    grids.forEach((gr, i) => { const [sx, sy] = seats[i]; const bob = !reduce && (frame + i * 3) % 12 < 2 ? -1 : 0; drawGrid(x, gr, sx, sy - 4 + bob, 1); });
  }
  draw();
  const add = (name) => { grids.splice(Math.min(grids.length, 5), 1, creatureGrid(name)); draw(); };
  if (reduce) return { add };
  let on = false, t = 0, raf = 0;
  const loop = (now) => { if (!on) return; if (now - t > 125) { t = now; frame++; draw(); } raf = requestAnimationFrame(loop); };
  new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on) raf = requestAnimationFrame(loop); else cancelAnimationFrame(raf); }).observe(canvas);
  return {
    // a new member takes the last seat at the fire
    add
  };
}
