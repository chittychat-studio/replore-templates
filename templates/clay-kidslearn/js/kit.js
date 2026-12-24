/*
  kit.js: shared parts for the scene modules in three/scenes/. Not needed by templates directly;
  templates use runner.js, which loads a scene, and a scene uses this kit.

  sceneBase(canvas, opts, spec) builds the renderer, camera, loop, resize and pointer handling
  and returns the public scene object:

    { start, stop, dispose, setTheme(colors), render, resize, setProgress(p), snapshot(type), whenReady }

  spec = {
    camera: { fov, position: [x, y, z], target: [x, y, z], ortho? },
    renderer: { alpha, shadows, toneMapping: "aces" | "neutral" | "agx" | "none", exposure },
    setup(ctx)               build objects; ctx = { THREE, renderer, scene, camera, opts, quality }
    frame(ctx, dt, time)     advance one frame (dt in seconds, clamped to 50ms; time is wall-clock
                             seconds while running, so intros take the same time at any frame rate)
    deferReady: true         the scene builds something async (font, model): call ctx.ready() once
                             its first meaningful frame can be drawn; the runner keeps the still
                             image up until then (see whenReady)
    theme(ctx, colors)       recolour from a palette of THREE.Color (see toPalette)
    resize(ctx, w, h)        optional
    dispose(ctx)             optional, for anything not reachable from the scene graph
  }

  Rules held here so every scene follows them:
    - device pixel ratio capped (opts.maxDpr, default 2; 1.5 on low quality); antialias on
    - output in sRGB; lit scenes pick a filmic tone mapping, flat scenes keep exact colours
    - nothing runs until start(); stop() cancels the frame loop at once
    - dt clamped so a background tab does not jump the animation on return; time follows the
      wall clock (each step capped at 250ms), never the frame count
    - intros are short: at most about 1.2s of wall-clock time, starting from a frame that already
      shows the subject (never an empty canvas)
    - pointer input only from a fine pointer, eased, never required
    - dispose() frees geometries, materials, textures, the renderer and its listeners
  Original work for the Cardzo template engine. MIT licence.
*/
import * as THREE from "../vendor/three/three.module.js";

export { THREE };

/* Colour ------------------------------------------------------------------------------- */

let probe = null;
/** Any CSS colour (hex, rgb(), oklch(), named) to a THREE.Color in the working colour space. */
export function toColor(value, fallback = "#888888") {
  const c = new THREE.Color();
  if (value instanceof THREE.Color) return c.copy(value);
  const v = String(value || "").trim() || fallback;
  if (/^#([0-9a-f]{3}){1,2}$/i.test(v)) return c.set(v);
  if (typeof document === "undefined") return c.set(fallback);
  if (!probe) {
    const cv = document.createElement("canvas");
    cv.width = cv.height = 1;
    probe = cv.getContext("2d", { willReadFrequently: true });
  }
  probe.clearRect(0, 0, 1, 1);
  probe.fillStyle = fallback;
  probe.fillStyle = v;
  probe.fillRect(0, 0, 1, 1);
  const d = probe.getImageData(0, 0, 1, 1).data;
  return c.setRGB(d[0] / 255, d[1] / 255, d[2] / 255, THREE.SRGBColorSpace);
}

/** Theme roles (CSS strings or Colors) to THREE.Colors, with sensible fallbacks. */
export function toPalette(colors = {}) {
  const get = (k, alt) => toColor(colors[k] ?? colors[alt] ?? undefined, DEFAULTS[k]);
  return {
    bg: get("bg"), surface: get("surface"), surface2: get("surface2", "surface-2"),
    ink: get("ink"), muted: get("muted"), accent: get("accent"), accentInk: get("accentInk", "accent-ink"),
    field: get("field"), fieldInk: get("fieldInk", "field-ink"),
  };
}
const DEFAULTS = {
  bg: "#f6f6f4", surface: "#ecece9", surface2: "#e1e1dd", ink: "#111111", muted: "#55554f",
  accent: "#1d4ed8", accentInk: "#ffffff", field: "#111111", fieldInk: "#f6f6f4",
};

/** Perceived lightness 0..1 of a THREE.Color, to pick light or dark treatments. */
export function lightness(color) {
  const c = color.clone().convertLinearToSRGB();
  return 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b;
}

/* Quality ------------------------------------------------------------------------------ */

export function detectQuality(requested = "auto") {
  if (requested === "high" || requested === "low") return requested;
  if (typeof navigator === "undefined") return "high";
  const cores = navigator.hardwareConcurrency || 4;
  const mem = navigator.deviceMemory || 4;
  const coarse = typeof matchMedia !== "undefined" && matchMedia("(pointer: coarse)").matches;
  return cores <= 4 || mem <= 4 || (coarse && Math.min(screen.width, screen.height) < 500) ? "low" : "high";
}

/* Scene base --------------------------------------------------------------------------- */

// Lit scenes name their tone mapping; flat scenes (points, lines, basic colour) leave it off so
// palette colours land exactly. Materials that must keep an exact palette colour inside a lit
// scene (backdrops, slabs) set toneMapped: false.
const TONE = { aces: THREE.ACESFilmicToneMapping, neutral: THREE.NeutralToneMapping, agx: THREE.AgXToneMapping, none: THREE.NoToneMapping };

export function sceneBase(canvas, opts = {}, spec) {
  const quality = detectQuality(opts.quality);
  const maxDpr = Math.min(opts.maxDpr ?? 2, quality === "low" ? 1.5 : 2);
  const r = spec.renderer || {};

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: r.antialias !== false,
    alpha: r.alpha !== false,
    powerPreference: "low-power",
    preserveDrawingBuffer: false,
  });
  renderer.setPixelRatio(Math.min(typeof devicePixelRatio === "number" ? devicePixelRatio : 1, maxDpr));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = TONE[r.toneMapping] ?? r.toneMapping ?? THREE.NoToneMapping;
  renderer.toneMappingExposure = r.exposure ?? 1;
  if (r.shadows) {
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  }
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const cam = spec.camera || {};
  const camera = new THREE.PerspectiveCamera(cam.fov ?? 35, 1, cam.near ?? 0.1, cam.far ?? 100);
  camera.position.set(...(cam.position || [0, 0, 8]));
  const target = new THREE.Vector3(...(cam.target || [0, 0, 0]));
  camera.lookAt(target);

  const pointer = trackPointer(canvas);
  const ctx = {
    THREE, renderer, scene, camera, target, opts, quality, pointer,
    progress: opts.progress ?? 0, width: 1, height: 1, palette: toPalette(opts.colors),
    reduced: !!opts.reducedMotion,
  };
  let markReady = null;
  const whenReady = spec.deferReady ? new Promise((r) => { markReady = r; }) : Promise.resolve();
  ctx.ready = () => { if (markReady) { markReady(); markReady = null; } };
  spec.setup(ctx);
  if (spec.theme) spec.theme(ctx, ctx.palette);

  let raf = 0, running = false, last = 0, time = 0, disposed = false, framed = false;

  function resize() {
    const w = canvas.clientWidth || canvas.width || 1;
    const h = canvas.clientHeight || canvas.height || 1;
    if (w === ctx.width && h === ctx.height) return;
    ctx.width = w; ctx.height = h;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    if (spec.resize) spec.resize(ctx, w, h);
  }
  const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => { resize(); if (!running) render(); }) : null;
  if (ro) ro.observe(canvas);
  resize();

  function render() {
    if (disposed) return;
    renderer.render(scene, camera);
  }

  function loop(now) {
    if (!running) return;
    const real = Math.max(0, (now - last) / 1000);
    const dt = Math.min(real, 0.05);
    last = now;
    time += Math.min(real, 0.25); // wall clock: a slow frame rate does not stretch the intro
    pointer.update(dt);
    spec.frame(ctx, dt, time);
    framed = true;
    render();
    raf = requestAnimationFrame(loop);
  }

  return {
    start() {
      if (running || disposed) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    },
    stop() {
      running = false;
      cancelAnimationFrame(raf);
      raf = 0;
    },
    /** Draw one frame without starting the loop (reduced motion, theme change while paused). */
    render(advance = 0) {
      if (advance || !framed) { time += advance; spec.frame(ctx, advance, time); framed = true; }
      render();
    },
    resize,
    setTheme(colors) {
      ctx.palette = toPalette(colors);
      if (spec.theme) spec.theme(ctx, ctx.palette);
      if (!running) render();
    },
    setProgress(p) {
      ctx.progress = Math.max(0, Math.min(1, Number(p) || 0));
      if (!running) { spec.frame(ctx, 0, time); framed = true; render(); }
    },
    snapshot(type = "image/png", q) {
      render();
      return canvas.toDataURL(type, q);
    },
    get running() { return running; },
    /** Resolves once the first meaningful frame can be drawn (at once unless spec.deferReady). */
    whenReady,
    dispose() {
      if (disposed) return;
      this.stop();
      disposed = true;
      if (ro) ro.disconnect();
      pointer.dispose();
      if (spec.dispose) spec.dispose(ctx);
      disposeObject(scene);
      if (scene.environment) scene.environment.dispose();
      renderer.dispose();
    },
  };
}

/* Pointer ------------------------------------------------------------------------------ */

/** Eased pointer position over the window, -1..1 on each axis. Fine pointers only. */
export function trackPointer(el) {
  const state = { x: 0, y: 0, tx: 0, ty: 0, active: false };
  const fine = typeof matchMedia !== "undefined" && matchMedia("(hover: hover) and (pointer: fine)").matches;
  const move = (e) => {
    state.tx = (e.clientX / window.innerWidth) * 2 - 1;
    state.ty = (e.clientY / window.innerHeight) * 2 - 1;
    state.active = true;
  };
  if (fine && typeof window !== "undefined") window.addEventListener("pointermove", move, { passive: true });
  return {
    get x() { return state.x; },
    get y() { return state.y; },
    get active() { return state.active; },
    update(dt) {
      const k = 1 - Math.exp(-dt * 4);
      state.x += (state.tx - state.x) * k;
      state.y += (state.ty - state.y) * k;
    },
    dispose() { if (fine) window.removeEventListener("pointermove", move); },
  };
}

/* Disposal ----------------------------------------------------------------------------- */

export function disposeObject(root) {
  root.traverse((o) => {
    if (o.geometry) o.geometry.dispose();
    const mats = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : [];
    for (const m of mats) {
      for (const k of Object.keys(m)) {
        const v = m[k];
        if (v && v.isTexture) v.dispose();
      }
      m.dispose();
    }
  });
}

/* Easing ------------------------------------------------------------------------------- */

export const ease = {
  outExpo: (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t)),
  outCubic: (t) => 1 - Math.pow(1 - t, 3),
  inOutCubic: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
};
export const clamp01 = (v) => Math.max(0, Math.min(1, v));

/* Shapes from text or SVG paths --------------------------------------------------------- */

/**
 * Draw text or SVG path data into an offscreen canvas and return its pixels.
 * source: { text, font: { family, weight, style }, lineHeight } or { path: "M0 0 L..." | [d, ...],
 *         viewBox: [x, y, w, h] }
 * height: raster height in pixels for one line (text) or the whole drawing (path).
 */
export async function rasterize(source, { height = 220, padding = 8 } = {}) {
  const cv = document.createElement("canvas");
  const g = cv.getContext("2d", { willReadFrequently: true });
  if (source.path) {
    const paths = Array.isArray(source.path) ? source.path : [source.path];
    const [vx, vy, vw, vh] = source.viewBox || [0, 0, 100, 100];
    const s = height / vh;
    cv.width = Math.ceil(vw * s) + padding * 2;
    cv.height = Math.ceil(vh * s) + padding * 2;
    g.translate(padding, padding);
    g.scale(s, s);
    g.translate(-vx, -vy);
    g.fillStyle = "#000";
    for (const d of paths) g.fill(new Path2D(d), source.fillRule || "nonzero");
  } else {
    const f = source.font || {};
    const family = f.family || "system-ui, sans-serif";
    const weight = f.weight || 700;
    const style = f.style || "normal";
    const font = `${style} ${weight} ${height}px ${family}`;
    // Canvas takes width as a keyword, not a percentage.
    const pct = parseFloat(f.stretch) || 100;
    const stretch = pct <= 56 ? "ultra-condensed" : pct <= 68 ? "extra-condensed" : pct <= 81 ? "condensed"
      : pct <= 93 ? "semi-condensed" : pct <= 106 ? "normal" : pct <= 118 ? "semi-expanded" : "expanded";
    const setFont = () => { g.font = font; if ("fontStretch" in g) g.fontStretch = stretch; };
    if (document.fonts && document.fonts.load) {
      try { await document.fonts.load(font, source.text); } catch { /* fall back to what is available */ }
    }
    const lines = String(source.text || "").split("\n");
    const lh = height * (source.lineHeight || 1.0);
    setFont();
    const widths = lines.map((l) => g.measureText(l).width);
    cv.width = Math.ceil(Math.max(...widths, 1)) + padding * 2;
    cv.height = Math.ceil(lh * lines.length + height * 0.3) + padding * 2;
    setFont(); // resizing the canvas resets its state
    g.fillStyle = "#000";
    g.textBaseline = "alphabetic";
    lines.forEach((l, i) => {
      const x = padding + (Math.max(...widths) - widths[i]) / 2;
      g.fillText(l, x, padding + height * 0.82 + i * lh);
    });
  }
  return g.getImageData(0, 0, cv.width, cv.height);
}

/** Pick n points inside the filled pixels; returns Float32Array xyz centred, height 1 unit. */
export function samplePoints(img, n, { depth = 0.04, threshold = 128 } = {}) {
  const { width: w, height: h, data } = img;
  const filled = [];
  let minX = w, maxX = 0, minY = h, maxY = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (data[(y * w + x) * 4 + 3] >= threshold) {
      filled.push(x, y);
      if (x < minX) minX = x; if (x > maxX) maxX = x;
      if (y < minY) minY = y; if (y > maxY) maxY = y;
    }
  }
  const out = new Float32Array(n * 3);
  const count = filled.length / 2;
  if (!count) return out;
  const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2, scale = 1 / Math.max(1, maxY - minY);
  for (let i = 0; i < n; i++) {
    const k = Math.floor(Math.random() * count) * 2;
    out[i * 3] = (filled[k] + Math.random() - cx) * scale;
    out[i * 3 + 1] = -(filled[k + 1] + Math.random() - cy) * scale;
    out[i * 3 + 2] = (Math.random() - 0.5) * depth;
  }
  return out;
}

/**
 * Trace the outlines of the filled pixels into THREE.Shape objects (with holes), centred and
 * scaled to a height of 1 unit. Pixel edges are chained into loops, then simplified.
 */
export function traceShapes(img, { threshold = 128, epsilon = 0.8 } = {}) {
  const { width: w, height: h, data } = img;
  const on = (x, y) => x >= 0 && y >= 0 && x < w && y < h && data[(y * w + x) * 4 + 3] >= threshold;
  const W = w + 1;
  const ex = [], ey = [], edx = [], edy = [];
  const out = new Map();
  const add = (x0, y0, dx, dy) => {
    const id = ex.length;
    ex.push(x0); ey.push(y0); edx.push(dx); edy.push(dy);
    const key = y0 * W + x0;
    const list = out.get(key);
    if (list) list.push(id); else out.set(key, [id]);
  };
  let minY = h, maxY = 0, minX = w, maxX = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (!on(x, y)) continue;
    if (x < minX) minX = x; if (x > maxX) maxX = x; if (y < minY) minY = y; if (y > maxY) maxY = y;
    // Clockwise in screen space around each filled pixel: filled side is on the right.
    if (!on(x, y - 1)) add(x, y, 1, 0);
    if (!on(x + 1, y)) add(x + 1, y, 0, 1);
    if (!on(x, y + 1)) add(x + 1, y + 1, -1, 0);
    if (!on(x - 1, y)) add(x, y + 1, 0, -1);
  }
  const used = new Uint8Array(ex.length);
  const loops = [];
  for (let s = 0; s < ex.length; s++) {
    if (used[s]) continue;
    const pts = [];
    let e = s;
    while (e !== -1 && !used[e]) {
      used[e] = 1;
      const nx = ex[e] + edx[e], ny = ey[e] + edy[e];
      pts.push([ex[e], ey[e]]);
      const cands = (out.get(ny * W + nx) || []).filter((c) => !used[c]);
      if (!cands.length) break;
      // At a saddle, turn right so diagonal pixels stay separate outlines.
      const rx = -edy[e], ry = edx[e];
      const right = cands.find((c) => edx[c] === rx && edy[c] === ry);
      e = right ?? cands[0];
    }
    if (pts.length >= 4) loops.push(simplify(dropCollinear(pts), epsilon));
  }

  const cx = (minX + maxX + 1) / 2, cy = (minY + maxY + 1) / 2, scale = 1 / Math.max(1, maxY - minY + 1);
  const toV = ([x, y]) => new THREE.Vector2((x - cx) * scale, -(y - cy) * scale);
  // Outer outlines and holes wind in opposite directions. The largest outline is always an
  // outer one, so its winding tells which is which.
  const polys = loops.filter((l) => l.length >= 3).map((l) => {
    const v = l.map(toV);
    const area = THREE.ShapeUtils.area(v);
    return { v, area: Math.abs(area), sign: Math.sign(area) };
  });
  if (!polys.length) return [];
  const outerSign = polys.reduce((a, b) => (b.area > a.area ? b : a)).sign;
  const outers = polys.filter((p) => p.sign === outerSign).sort((a, b) => a.area - b.area);
  const holes = polys.filter((p) => p.sign !== outerSign);
  const shapes = outers.map((o) => ({ o, shape: new THREE.Shape(o.v) }));
  for (const hole of holes) {
    // the smallest outer outline that contains the hole
    const host = shapes.find(({ o }) => o.area > hole.area && inside(hole.v[0], o.v));
    if (host) host.shape.holes.push(new THREE.Path(hole.v));
  }
  return shapes.map((s) => s.shape);
}

/**
 * Smooth outlines of a raster, for extrusion: marching squares over the anti-aliased alpha
 * (so edges land between pixels, not on the pixel grid), then a light Ramer-Douglas-Peucker
 * pass. Outlines nest by depth: even depth is a solid, odd depth a hole. Returns THREE.Shapes
 * centred and scaled to a height of `unitHeight` (default 1).
 *   threshold  alpha level of the edge, 0..1 (default 0.5)
 *   epsilon    simplification tolerance in raster pixels (default 0.35)
 */
export function traceContours(img, { threshold = 0.5, epsilon = 0.35, unitHeight = 1 } = {}) {
  const { width: w, height: h, data } = img;
  const W = w + 2, H = h + 2; // a one-node empty border closes every outline
  const f = new Float32Array(W * H).fill(-threshold);
  let minX = W, maxX = 0, minY = H, maxY = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const v = data[(y * w + x) * 4 + 3] / 255 - threshold;
    f[(y + 1) * W + x + 1] = v;
    if (v > 0) { if (x < minX) minX = x; if (x > maxX) maxX = x; if (y < minY) minY = y; if (y > maxY) maxY = y; }
  }
  if (maxX < minX) return [];
  const px = new Map(); // edge id -> [x, y]
  const adj = new Map(); // edge id -> neighbours
  const point = (id) => {
    if (px.has(id)) return;
    const n = id >> 1, i = n % W, j = (n - i) / W;
    const a = f[n], b = id & 1 ? f[n + W] : f[n + 1];
    const t = a / (a - b);
    px.set(id, id & 1 ? [i - 0.5, j + t - 0.5] : [i + t - 0.5, j - 0.5]);
  };
  const link = (p, q) => {
    point(p); point(q);
    (adj.get(p) || adj.set(p, []).get(p)).push(q);
    (adj.get(q) || adj.set(q, []).get(q)).push(p);
  };
  for (let j = 0; j < H - 1; j++) for (let i = 0; i < W - 1; i++) {
    const n = j * W + i;
    const a = f[n], b = f[n + 1], c = f[n + W + 1], d = f[n + W];
    const k = (a > 0 ? 8 : 0) | (b > 0 ? 4 : 0) | (c > 0 ? 2 : 0) | (d > 0 ? 1 : 0);
    if (k === 0 || k === 15) continue;
    const T = n * 2, R = (n + 1) * 2 + 1, B = (n + W) * 2, L = n * 2 + 1;
    const mid = (a + b + c + d) / 4 > 0;
    switch (k) {
      case 1: case 14: link(L, B); break;
      case 2: case 13: link(B, R); break;
      case 3: case 12: link(L, R); break;
      case 4: case 11: link(T, R); break;
      case 6: case 9: link(T, B); break;
      case 7: case 8: link(T, L); break;
      case 5: if (mid) { link(T, L); link(B, R); } else { link(T, R); link(L, B); } break;
      case 10: if (mid) { link(T, R); link(L, B); } else { link(T, L); link(B, R); } break;
    }
  }
  const seen = new Set();
  const loops = [];
  for (const start of adj.keys()) {
    if (seen.has(start)) continue;
    const pts = [];
    let prev = -1, cur = start;
    while (cur !== undefined && !seen.has(cur)) {
      seen.add(cur);
      pts.push(px.get(cur));
      const nb = adj.get(cur);
      const next = nb[0] !== prev ? nb[0] : nb[1];
      prev = cur; cur = next;
    }
    if (pts.length >= 6) loops.push(simplify(pts, epsilon));
  }
  const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
  const scale = unitHeight / Math.max(1, maxY - minY + 1);
  const polys = loops.filter((l) => l.length >= 3).map((l) => {
    const v = l.map(([x, y]) => new THREE.Vector2((x - cx) * scale, -(y - cy) * scale));
    return { v, area: Math.abs(THREE.ShapeUtils.area(v)), depth: 0 };
  }).filter((p) => p.area > scale * scale * 2);
  for (const p of polys) for (const q of polys) if (p !== q && q.area > p.area && inside(p.v[0], q.v)) p.depth++;
  const outers = polys.filter((p) => p.depth % 2 === 0).sort((a, b) => a.area - b.area)
    .map((o) => ({ o, shape: new THREE.Shape(o.v) }));
  for (const hole of polys.filter((p) => p.depth % 2 === 1)) {
    const host = outers.find(({ o }) => o.depth === hole.depth - 1 && o.area > hole.area && inside(hole.v[0], o.v));
    if (host) host.shape.holes.push(new THREE.Path(hole.v));
  }
  return outers.map((s) => s.shape);
}

function dropCollinear(pts) {
  const out = [];
  const n = pts.length;
  for (let i = 0; i < n; i++) {
    const a = pts[(i - 1 + n) % n], b = pts[i], c = pts[(i + 1) % n];
    if ((b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]) !== 0) out.push(b);
  }
  return out;
}

// Ramer-Douglas-Peucker on a closed loop (split at the two farthest points).
function simplify(pts, eps) {
  if (pts.length < 8) return pts;
  let far = 0, best = 0;
  for (let i = 1; i < pts.length; i++) {
    const d = (pts[i][0] - pts[0][0]) ** 2 + (pts[i][1] - pts[0][1]) ** 2;
    if (d > best) { best = d; far = i; }
  }
  const a = rdp(pts.slice(0, far + 1), eps);
  const b = rdp(pts.slice(far).concat([pts[0]]), eps);
  return a.slice(0, -1).concat(b.slice(0, -1));
}
function rdp(pts, eps) {
  if (pts.length < 3) return pts;
  const [x1, y1] = pts[0], [x2, y2] = pts[pts.length - 1];
  const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1;
  let idx = 0, dmax = 0;
  for (let i = 1; i < pts.length - 1; i++) {
    const d = Math.abs(dy * pts[i][0] - dx * pts[i][1] + x2 * y1 - y2 * x1) / len;
    if (d > dmax) { dmax = d; idx = i; }
  }
  if (dmax <= eps) return [pts[0], pts[pts.length - 1]];
  return rdp(pts.slice(0, idx + 1), eps).slice(0, -1).concat(rdp(pts.slice(idx), eps));
}
function inside(p, poly) {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const a = poly[i], b = poly[j];
    if ((a.y > p.y) !== (b.y > p.y) && p.x < ((b.x - a.x) * (p.y - a.y)) / (b.y - a.y) + a.x) c = !c;
  }
  return c;
}

/* Soft contact shadow ------------------------------------------------------------------ */

/** A flat disc under an object, darkest at the centre, drawn once into a small texture. */
export function contactShadow({ radius = 1.4, opacity = 0.5, color = 0x000000 } = {}) {
  const size = 128;
  const cv = document.createElement("canvas");
  cv.width = cv.height = size;
  const g = cv.getContext("2d");
  const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.45, "rgba(255,255,255,0.55)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(cv);
  const mat = new THREE.MeshBasicMaterial({ color, alphaMap: tex, transparent: true, opacity, depthWrite: false });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(radius * 2, radius * 2), mat);
  mesh.rotation.x = -Math.PI / 2;
  mesh.renderOrder = -1;
  return mesh;
}

/* Noise -------------------------------------------------------------------------------- */

/** Small deterministic 2D value noise with smooth interpolation, for terrain and layouts. */
export function noise2(seed = 1) {
  const perm = new Uint8Array(512);
  let s = seed * 9301 + 49297;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const p = Array.from({ length: 256 }, (_, i) => i);
  for (let i = 255; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; }
  for (let i = 0; i < 512; i++) perm[i] = p[i & 255];
  const val = (x, y) => perm[(perm[x & 255] + y) & 511] / 255;
  const fade = (t) => t * t * t * (t * (t * 6 - 15) + 10);
  return (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const u = fade(xf), v = fade(yf);
    const a = val(xi, yi), b = val(xi + 1, yi), c = val(xi, yi + 1), d = val(xi + 1, yi + 1);
    return (a + (b - a) * u) * (1 - v) + (c + (d - c) * u) * v;
  };
}

/** Fractal sum of noise2 octaves, 0..1. */
export function fbm(noise, x, y, octaves = 4) {
  let sum = 0, amp = 0.5, f = 1, norm = 0;
  for (let i = 0; i < octaves; i++) { sum += noise(x * f, y * f) * amp; norm += amp; amp *= 0.5; f *= 2.03; }
  return sum / norm;
}

/*
  GLSL 3D simplex noise, from webgl-noise by Ashima Arts and Stefan Gustavson
  (https://github.com/ashima/webgl-noise, src/noise3D.glsl). MIT licence:
  Copyright (C) 2011 Ashima Arts. Copyright (C) 2011-2016 by Stefan Gustavson.
  Full licence text in engine/NOTICE.md. Included as a string, otherwise unchanged in substance.
*/
export const GLSL_NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+10.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);
  const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));
  vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);
  vec3 l=1.0-g;
  vec3 i1=min(g.xyz,l.zxy);
  vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;
  vec3 x2=x0-i2+C.yyy;
  vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;
  vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z);
  vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;
  vec4 y=y_*ns.x+ns.yyyy;
  vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);
  vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;
  vec4 s1=floor(b1)*2.0+1.0;
  vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;
  vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);
  vec3 p1=vec3(a0.zw,h.y);
  vec3 p2=vec3(a1.xy,h.z);
  vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.5-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);
  m=m*m;
  return 105.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
`;

/* Lighting ----------------------------------------------------------------------------- */

/**
 * A small studio for reflections and glass: a room in the surface colour with two white
 * softboxes and one panel in the accent, baked once into a PMREM environment map.
 * Returns { texture, dispose }.
 */
export function studioEnvironment(renderer, palette, { accentStrength = 1.4 } = {}) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = new THREE.Scene();
  const room = new THREE.Mesh(
    new THREE.BoxGeometry(12, 12, 12),
    new THREE.MeshBasicMaterial({ color: palette.surface.clone(), side: THREE.BackSide })
  );
  env.add(room);
  const panel = (color, strength, pos, w, h) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: color.clone().multiplyScalar(strength), side: THREE.DoubleSide })
    );
    m.position.set(...pos);
    m.lookAt(0, 0, 0);
    env.add(m);
  };
  const white = new THREE.Color(1, 1, 1);
  panel(white, 3.2, [0, 5.5, 1], 7, 4);       // top softbox
  panel(white, 1.8, [-5.5, 1.5, 2.5], 3, 6);  // left strip
  panel(palette.accent, accentStrength, [5.5, 0.5, -1.5], 2.5, 5); // accent card
  panel(palette.ink, 1, [0, -5.5, 0], 12, 12); // dark floor for contrast
  const rt = pmrem.fromScene(env, 0.035);
  disposeObject(env);
  pmrem.dispose();
  return { texture: rt.texture, dispose: () => rt.dispose() };
}

/**
 * A neutral photographic studio for physically based materials, baked once into a PMREM map:
 * a soft grey room, a large overhead softbox, two tall strip boxes and low fill cards.
 * Like three's RoomEnvironment in spirit; original code. Neutral on purpose, so it shapes form
 * with clean highlights without tinting brand colours.
 *   intensity  multiplier for the light boxes (default 1)
 *   wall       wall brightness, linear 0..1 (default 0.32)
 *   floor      floor brightness, linear 0..1 (default 0.12)
 * Returns { texture, dispose }.
 */
export function roomEnvironment(renderer, { intensity = 1, wall = 0.32, floor = 0.12 } = {}) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = new THREE.Scene();
  const grey = (v) => new THREE.Color(v, v, v);
  const room = new THREE.Mesh(new THREE.BoxGeometry(20, 14, 20), new THREE.MeshBasicMaterial({ color: grey(wall), side: THREE.BackSide }));
  room.position.y = 4;
  env.add(room);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), new THREE.MeshBasicMaterial({ color: grey(floor) }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -2.99;
  env.add(ground);
  const box = (v, pos, size) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(...size), new THREE.MeshBasicMaterial({ color: grey(v) }));
    m.position.set(...pos);
    env.add(m);
  };
  const k = intensity;
  box(9 * k, [0, 10.6, 0.5], [9, 0.2, 6]);        // overhead softbox
  box(6 * k, [-9.8, 3.5, 2], [0.2, 9, 3]);        // left strip
  box(4 * k, [9.8, 3.5, -1.5], [0.2, 9, 2.4]);    // right strip, a little weaker
  box(2.2 * k, [1.5, 1.5, 9.8], [8, 3, 0.2]);     // low front fill card
  box(1.5 * k, [-2, 6, -9.8], [6, 4, 0.2]);       // back kicker
  const rt = pmrem.fromScene(env, 0.04);
  disposeObject(env);
  pmrem.dispose();
  return { texture: rt.texture, dispose: () => rt.dispose() };
}

/**
 * A baked contact shadow: the scene is drawn from below with an orthographic camera into a
 * small target (closer to the ground is darker), blurred twice, and shown on a flat plane.
 * The look of a studio product shot, without a shadow map.
 *   width, depth   size of the plane in world units
 *   height         how far above the plane things still cast (default 1)
 *   resolution     target size in pixels (default 512)
 *   blur           blur radius in target pixels (default 3)
 *   darkness       darkness of the core (default 1.4)
 *   opacity, color plane material
 * Returns { mesh, bake(renderer, scene), dispose }. Call bake() once things are in place; the
 * plane and anything with userData.noContactShadow are left out of the bake.
 */
export function bakedContactShadow({ width = 4, depth = 4, height = 1, resolution = 512, blur = 3, darkness = 1.4, opacity = 0.6, color = 0x000000 } = {}) {
  // Mipmaps on the shown target: the plane is often seen at a grazing angle.
  const rtA = new THREE.WebGLRenderTarget(resolution, resolution, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
  rtA.texture.anisotropy = 4;
  const rtB = new THREE.WebGLRenderTarget(resolution, resolution, { type: THREE.HalfFloatType });
  const geo = new THREE.PlaneGeometry(width, depth);
  const uv = geo.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setY(i, 1 - uv.getY(i));
  const mat = new THREE.MeshBasicMaterial({ map: rtA.texture, color, transparent: true, opacity, depthWrite: false, toneMapped: false, dithering: true });
  // The target holds coverage in alpha: use alpha only, tinted by color.
  mat.onBeforeCompile = (sh) => {
    sh.fragmentShader = sh.fragmentShader.replace("#include <map_fragment>", "diffuseColor.a *= texture2D( map, vMapUv ).a;");
  };
  const mesh = new THREE.Mesh(geo, mat);
  mesh.rotation.x = -Math.PI / 2;
  mesh.renderOrder = -1;
  mesh.userData.noContactShadow = true;

  const cam = new THREE.OrthographicCamera(-width / 2, width / 2, depth / 2, -depth / 2, 0, height);
  cam.matrixAutoUpdate = false;
  const flip = new THREE.Matrix4().makeRotationX(Math.PI); // look along the plane's normal
  const depthMat = new THREE.MeshDepthMaterial({ side: THREE.DoubleSide });
  depthMat.onBeforeCompile = (sh) => {
    sh.uniforms.darkness = { value: darkness };
    sh.fragmentShader = "uniform float darkness;\n" + sh.fragmentShader.replace(
      "gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );",
      "gl_FragColor = vec4( vec3( 0.0 ), clamp( ( 1.0 - fragCoordZ ) * darkness, 0.0, 1.0 ) );");
  };
  const blurMat = new THREE.ShaderMaterial({
    uniforms: { tex: { value: null }, dir: { value: new THREE.Vector2() } },
    vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy * 2.0, 0.0, 1.0); }",
    fragmentShader: `uniform sampler2D tex; uniform vec2 dir; varying vec2 vUv;
      void main(){
        vec4 c = texture2D(tex, vUv) * 0.2270270270;
        c += (texture2D(tex, vUv + dir) + texture2D(tex, vUv - dir)) * 0.1945945946;
        c += (texture2D(tex, vUv + dir * 2.0) + texture2D(tex, vUv - dir * 2.0)) * 0.1216216216;
        c += (texture2D(tex, vUv + dir * 3.0) + texture2D(tex, vUv - dir * 3.0)) * 0.0540540541;
        c += (texture2D(tex, vUv + dir * 4.0) + texture2D(tex, vUv - dir * 4.0)) * 0.0162162162;
        gl_FragColor = c;
      }`,
    depthTest: false, depthWrite: false,
  });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), blurMat);
  quad.frustumCulled = false;
  const blurScene = new THREE.Scene();
  blurScene.add(quad);
  const blurCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  function pass(renderer, from, to, dx, dy) {
    blurMat.uniforms.tex.value = from.texture;
    blurMat.uniforms.dir.value.set(dx / resolution, dy / resolution);
    renderer.setRenderTarget(to);
    renderer.clear();
    renderer.render(blurScene, blurCam);
  }

  return {
    mesh,
    target: rtA,
    bake(renderer, scene) {
      scene.updateMatrixWorld();
      // Cameras drop scale from their view matrix, so a scaled parent widens the frustum here.
      const sc = new THREE.Vector3().setFromMatrixScale(mesh.matrixWorld);
      cam.left = (-width / 2) * sc.x; cam.right = (width / 2) * sc.x;
      cam.top = (depth / 2) * sc.y; cam.bottom = (-depth / 2) * sc.y;
      cam.far = height * sc.z;
      cam.updateProjectionMatrix();
      cam.matrix.copy(mesh.matrixWorld).multiply(flip);
      cam.matrixWorldNeedsUpdate = true;
      cam.updateMatrixWorld(true);
      const hidden = [];
      scene.traverse((o) => { if (o.visible && o.userData.noContactShadow) { o.visible = false; hidden.push(o); } });
      const prev = { bg: scene.background, over: scene.overrideMaterial, rt: renderer.getRenderTarget(),
        color: renderer.getClearColor(new THREE.Color()), alpha: renderer.getClearAlpha(), tone: renderer.toneMapping };
      scene.background = null;
      scene.overrideMaterial = depthMat;
      renderer.toneMapping = THREE.NoToneMapping;
      renderer.setClearColor(0x000000, 0);
      renderer.setRenderTarget(rtA);
      renderer.clear();
      renderer.render(scene, cam);
      scene.overrideMaterial = prev.over;
      scene.background = prev.bg;
      for (const o of hidden) o.visible = true;
      pass(renderer, rtA, rtB, blur, 0); pass(renderer, rtB, rtA, 0, blur);
      pass(renderer, rtA, rtB, blur * 0.5, 0); pass(renderer, rtB, rtA, 0, blur * 0.5);
      renderer.setRenderTarget(prev.rt);
      renderer.setClearColor(prev.color, prev.alpha);
      renderer.toneMapping = prev.tone;
    },
    dispose() {
      rtA.dispose(); rtB.dispose(); depthMat.dispose(); blurMat.dispose(); quad.geometry.dispose();
    },
  };
}

/** The page's display face, read from the CSS tokens on (or above) an element. */
export function cssFont(el) {
  if (typeof getComputedStyle === "undefined" || !el) return { family: "system-ui, sans-serif", weight: 700 };
  const s = getComputedStyle(el.parentElement || el);
  return {
    family: s.getPropertyValue("--font-display").trim() || s.fontFamily || "system-ui, sans-serif",
    weight: s.getPropertyValue("--display-weight").trim() || "700",
    stretch: (s.getPropertyValue("--display-stretch").trim() || "").replace("normal", ""),
  };
}

/** Visible height and width of the plane at distance d from a perspective camera. */
export function viewSize(camera, d) {
  const h = 2 * Math.tan((camera.fov * Math.PI) / 360) * d;
  return { width: h * camera.aspect, height: h };
}
