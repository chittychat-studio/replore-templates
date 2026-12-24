/*
  shield-plan: the geometry shared by the hero's live scene (shield-grid.js) and its still
  fallback (src/pages/scenes/shield/[theme].svg.ts), so the two always line up.

  The picture: a field of dots on a plane, the monitored network. Two slow swells run through
  it (ordinary traffic) and now and then a probe ring travels out from somewhere on the open
  field (an attack). Inside a shield-shaped zone, the protected estate, the dots sit on a flat,
  slightly raised plateau and nothing moves; the rim of the zone is drawn in the accent and
  takes each hit.

  Plain JavaScript with no three.js import, so the build can use it to draw the SVG.
  Original work for Cardzo. MIT licence.
*/

/** The dot field: a W by D plane, nearest row at z = zNear, running away to zNear - D. */
export const FIELD = { W: 21, D: 22, zNear: 5, cols: 92, rows: 76 };

/** The protected zone, in plane coordinates. Top edge far away, point toward the viewer. */
export const SHIELD = { cx: 0, zTop: -10.5, zTip: 3, half: 3.4, shoulder: 0.4, rim: 0.22 };

/** Camera, looking down at about 40 degrees so the zone reads as an upright shield. */
export const CAMERA = { fov: 30, position: [0, 15, 16], target: [0, 0, -3.4] };

/** Wave and dot sizes, shared with the shader. */
export const LOOK = { amplitude: 0.42, plateau: 0.34, dotSize: 0.085, stillTime: 7.2, fadeNear: 24, fadeFar: 32, zoneFade: 0.2 };

/** Probe rings: the front travels RING.speed units a second, RING.width wide, fading with age. */
export const RING = { speed: 3.0, width: 0.6, fade: 0.32, lift: 1.6 };

/** The one probe drawn in the still picture: a ring about to break on the zone's left edge. */
export const STILL_PROBE = { x: -8.2, z: -4.0, age: 1.55 };

/** Strength of a probe ring at a point (0 to about 1). Same as ring() in the shader. */
export function ring(x, z, probe) {
  if (!probe || probe.age > 50) return 0;
  const rd = Math.hypot(x - probe.x, z - probe.z);
  const k = (rd - probe.age * RING.speed) / RING.width;
  return Math.exp(-k * k) * Math.exp(-probe.age * RING.fade);
}

/** Where probe rings start: out on the open field, never inside the zone. */
export const PROBES = [
  [-8.2, -4.0], [7.6, -9.5], [-6.5, 2.6], [8.8, 0.6], [-3.2, -12.5], [5.4, 3.6], [-9.4, -10.2],
];

/** Half width of the zone at depth t (0 at the top edge, 1 at the point). */
export function halfWidth(t) {
  const s = SHIELD.shoulder;
  if (t <= s) return SHIELD.half;
  const u = (t - s) / (1 - s);
  return SHIELD.half * (1 - u * u);
}

/** Signed distance (approximate) from the zone's edge; negative inside. */
export function shieldDistance(x, z) {
  const t = (z - SHIELD.zTop) / (SHIELD.zTip - SHIELD.zTop);
  const dx = Math.abs(x - SHIELD.cx) - halfWidth(Math.min(1, Math.max(0, t)));
  const dz = Math.max(SHIELD.zTop - z, z - SHIELD.zTip);
  return Math.max(dx, dz);
}

const smoothstep = (a, b, v) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** Height of the swell at a point and time; the same sum the vertex shader makes. */
export function swell(x, z, time) {
  const d1 = Math.hypot(x + 7, z + 5);
  const d2 = Math.hypot(x - 8, z + 11);
  return Math.sin(d1 * 0.9 - time * 0.9) * 0.55 + Math.sin(d2 * 0.7 - time * 0.7) * 0.45;
}

/** Every dot of the field at a given time: plane position, height, and its role. */
export function fieldDots(time = LOOK.stillTime, { cols = FIELD.cols, rows = FIELD.rows, probe = STILL_PROBE } = {}) {
  const out = [];
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const x = (i / (cols - 1) - 0.5) * FIELD.W;
      const z = FIELD.zNear - (j / (rows - 1)) * FIELD.D;
      const d = shieldDistance(x, z);
      const calm = smoothstep(0.15, -0.55, d);
      const hit = ring(x, z, probe);
      const h = swell(x, z, time) + hit * RING.lift;
      const y = (h * LOOK.amplitude) * (1 - calm) + LOOK.plateau * calm;
      const role = Math.abs(d) <= SHIELD.rim ? "rim" : d < 0 ? "inside" : "open";
      out.push({ x, y, z, h, hit, d, role, mark: role === "inside" && isMark(x, z), edge: Math.abs(x) / (FIELD.W / 2) });
    }
  }
  return out;
}

/** The watched endpoints: about one inside dot in twenty, picked by a hash of its position. */
export function isMark(x, z) {
  const v = Math.sin(x * 12.9898 + z * 78.233) * 43758.5453;
  return v - Math.floor(v) > 0.95;
}

/** Project plane points to a square picture `size` pixels wide, as the live camera sees them. */
export function project(dots, size) {
  const [px, py, pz] = CAMERA.position;
  const [tx, ty, tz] = CAMERA.target;
  let fx = tx - px, fy = ty - py, fz = tz - pz;
  const fl = Math.hypot(fx, fy, fz); fx /= fl; fy /= fl; fz /= fl;
  // right = forward x up(0,1,0); up' = right x forward
  let rx = -fz, rz = fx; const rl = Math.hypot(rx, rz); rx /= rl; rz /= rl;
  const ux = -rz * fy, uy = rz * fx - rx * fz, uz = rx * fy;
  const k = 1 / Math.tan((CAMERA.fov * Math.PI) / 360);
  const half = size / 2;
  return dots.map((p) => {
    const vx = p.x - px, vy = p.y - py, vz = p.z - pz;
    const depth = vx * fx + vy * fy + vz * fz;
    const cx = vx * rx + vz * rz;
    const cy = vx * ux + vy * uy + vz * uz;
    return {
      ...p,
      depth,
      sx: half + (cx / depth) * k * half,
      sy: half - (cy / depth) * k * half,
      // same as gl_PointSize = uSize * uScale / depth, as a radius in picture pixels
      r: ((LOOK.dotSize * k * half) / depth) / 2,
    };
  });
}
