/*
  seats.js: the seat plan shared by the live hero scene (quorum-rings.js) and its static SVG
  fallback (src/components/RingsFallback.astro), so the still image and the first live frame
  show the same rings with the same seats lit.

  Five perforated rings, like the tear line on a ticket, tilted around a solid centre (the stage).
  Every dot is a seat. Seats light in a fixed, shuffled order, so the hall fills evenly instead of
  ring by ring, and a given day always shows the same seats lit.

  Plain JavaScript with no imports: safe at build time and in the browser.
  Original work for Cardzo, adapted from the engine's orbit-rings scene. MIT licence.
*/

export const RING_COUNT = 5;

/** Seeded random numbers (mulberry32), so the seat order is the same on every build. */
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * The plan: rings with radius, dot count, tilt and spin; and rank[ringIndex][dotIndex], the order
 * in which each seat lights (0 lights first). total is the number of seats drawn.
 */
export function seatPlan(seed = 2027) {
  const rings = [];
  for (let i = 0; i < RING_COUNT; i++) {
    const radius = 1.45 + i * 0.42;
    rings.push({
      radius,
      dots: Math.round(radius * 34),
      tiltX: 1.12 + (i % 2 ? 0.16 : -0.1) * (i / RING_COUNT),
      tiltZ: (i - (RING_COUNT - 1) / 2) * 0.17,
      spin: i * 0.6,
      speed: (0.06 + 0.035 * ((i * 3) % RING_COUNT)) * (i % 2 ? -1 : 1),
    });
  }
  const all = [];
  rings.forEach((r, ri) => {
    for (let k = 0; k < r.dots; k++) all.push([ri, k]);
  });
  const rand = rng(seed);
  for (let i = all.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const tmp = all[i];
    all[i] = all[j];
    all[j] = tmp;
  }
  const rank = rings.map((r) => new Array(r.dots).fill(0));
  all.forEach(([ri, k], order) => {
    rank[ri][k] = order;
  });
  return { rings, rank, total: all.length };
}

/**
 * Share of the wait that has passed, 0 to 1: from when tickets went on sale to when the doors
 * open. Before sales it is 0, from the doors onward 1.
 */
export function hallProgress(onSaleIso, doorsIso, now = Date.now()) {
  const a = Date.parse(onSaleIso);
  const b = Date.parse(doorsIso);
  if (!Number.isFinite(a) || !Number.isFinite(b) || b <= a) return 1;
  return Math.max(0, Math.min(1, (now - a) / (b - a)));
}

/**
 * The lit share actually drawn. A hall is never empty on stage night one, so a sliver of seats
 * is lit from the start (the speakers, the crew), and everything is lit when the doors open.
 */
export const litShare = (progress) => (progress >= 1 ? 1 : 0.04 + 0.96 * Math.max(0, progress));

/**
 * Project the plan to 2D for the SVG fallback, matching the live camera (fov 30, distance 9.5)
 * closely enough that the canvas fades in over it without a jump. Returns dots in back-to-front
 * order with x, y in a 0..size box, a depth 0 (back) to 1 (front) and the seat's rank.
 */
export function projectPlan(plan, size = 1000) {
  const f = 1 / Math.tan((15 * Math.PI) / 180);
  const camZ = 9.5;
  const scale = 0.87; // the scene scales the group to fit a square frame
  const out = [];
  plan.rings.forEach((r, ri) => {
    const cy = Math.cos(r.spin), sy = Math.sin(r.spin);
    const cx = Math.cos(r.tiltX), sx = Math.sin(r.tiltX);
    const cz = Math.cos(r.tiltZ), sz = Math.sin(r.tiltZ);
    for (let k = 0; k < r.dots; k++) {
      const a = (k / r.dots) * Math.PI * 2;
      // the dot on the ring, in the ring's plane
      let x = Math.cos(a) * r.radius;
      let y = 0;
      let z = Math.sin(a) * r.radius;
      // ring spin (rotation about y)
      [x, z] = [x * cy + z * sy, -x * sy + z * cy];
      // pivot tilt: three.js Euler XYZ applies z, then y, then x to a vector
      [x, y] = [x * cz - y * sz, x * sz + y * cz];
      [y, z] = [y * cx - z * sx, y * sx + z * cx];
      x *= scale; y *= scale; z *= scale;
      const d = camZ - z;
      out.push({
        x: size / 2 + ((x * f) / d) * (size / 2),
        y: size / 2 - ((y * f) / d) * (size / 2),
        depth: Math.max(0, Math.min(1, (z + 3) / 6)),
        dist: d,
        rank: plan.rank[ri][k],
      });
    }
  });
  return out.sort((p, q) => q.dist - p.dist);
}
