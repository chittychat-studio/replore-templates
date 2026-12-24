/*
  relay-field.js: the shape of the hero's dot field, shared by the live three.js scene
  (relay-grid.js) and the still drawings it fades in over (src/pages/scene/*.svg.ts), so the two
  line up. Plain numbers and functions; no three.js, safe on the server.

  The field is a plane of dots lifted by two slow interfering swells, as in the engine's
  wave-grid scene. Sample events cross it from left to right as accent packets; the relay sits on
  the centre line, where a held event waits and pulses until its endpoint answers.
*/

export const FIELD = {
  cols: 120,
  rows: 76,
  width: 26,
  depth: 18,
  /** z of the nearest row; rows run back to near - depth. */
  near: 4,
  amplitude: 0.32,
  dotSize: 0.05,
  packetSize: 0.17,
  /** x where the relay stands: packets that fail are held here. */
  relayX: 0,
};

export const CAMERA = { fov: 34, position: [0, 3.2, 9.5], target: [0, -0.4, -2] };

/** Swell height at (x, z) and time t in seconds, before amplitude. Matches the vertex shader. */
export function swell(x, z, t) {
  const d1 = Math.hypot(x + 6, z + 4);
  const d2 = Math.hypot(x - 7, z + 9);
  return Math.sin(d1 * 0.9 - t * 0.9) * 0.55 + Math.sin(d2 * 0.7 - t * 0.7) * 0.45;
}

/** Grid position of dot (i, j). */
export function dot(i, j) {
  return [
    (i / (FIELD.cols - 1) - 0.5) * FIELD.width,
    (j / (FIELD.rows - 1)) * -FIELD.depth + FIELD.near,
  ];
}

/** The rows packets travel on (z values), nearest first. */
export const LANES = [3.1, 2.2, 1.2, 0.1, -1.1, -2.6, -4.2];

/**
  Project a world point with the hero camera into a frame of w x h pixels.
  Returns [sx, sy, depth, pxPerUnit]; depth <= 0 means behind the camera.
*/
export function project(x, y, z, w, h) {
  const [px, py, pz] = CAMERA.position;
  const [tx, ty, tz] = CAMERA.target;
  let fx = tx - px, fy = ty - py, fz = tz - pz;
  const fl = Math.hypot(fx, fy, fz);
  fx /= fl; fy /= fl; fz /= fl;
  // right = forward x up(0,1,0); up' = right x forward
  let rx = -fz, rz = fx;
  const rl = Math.hypot(rx, rz);
  rx /= rl; rz /= rl;
  const ux = -rz * fy, uy = rz * fx - rx * fz, uz = rx * fy;
  const dx = x - px, dy = y - py, dz = z - pz;
  const cx = dx * rx + dz * rz;
  const cy = dx * ux + dy * uy + dz * uz;
  const depth = dx * fx + dy * fy + dz * fz;
  const t = Math.tan((CAMERA.fov * Math.PI) / 360);
  const aspect = w / h;
  const nx = cx / (depth * t * aspect);
  const ny = cy / (depth * t);
  return [((nx + 1) / 2) * w, ((1 - ny) / 2) * h, depth, (h * 0.5) / t / depth];
}

/** 0 near, 1 where the far rows have settled into the ground colour (matches the shader). */
export function farFade(depth) {
  const t = Math.max(0, Math.min(1, (depth - 9) / 13));
  return t * t * (3 - 2 * t);
}
