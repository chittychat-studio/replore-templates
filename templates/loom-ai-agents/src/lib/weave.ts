/*
  The hero composition, in one place: where each agent sits, which ribbons join them and the
  order the run plays. The three.js scene (engine/three/scenes/loom-weave.js), the SVG fallback
  and the HTML labels all read from here, so they line up.

  Units are the scene's world units: about 6.2 wide and 4.9 tall at the figure's 5:4 ratio.
  Node order matches `crew` in src/config/site.ts.
*/

export type WeaveNode = { x: number; y: number; z: number; r: number; kind: "hub" | "agent" | "human" };

export const NODES: WeaveNode[] = [
  { x: 0, y: 0.1, z: 0, r: 0.5, kind: "hub" }, // Lead
  { x: -2.15, y: 1.15, z: -0.3, r: 0.32, kind: "agent" }, // Intake
  { x: -1.95, y: -1.2, z: 0.25, r: 0.32, kind: "agent" }, // Research
  { x: 1.95, y: 1.25, z: 0.2, r: 0.32, kind: "agent" }, // Billing
  { x: 2.2, y: -0.95, z: -0.25, r: 0.32, kind: "agent" }, // Review
  { x: 0.55, y: -1.75, z: 0.45, r: 0.26, kind: "human" }, // You
];

/** [from, to, lift]: lift bends a ribbon toward (+) or away from (-) the camera. */
export const EDGES: Array<[number, number, number]> = [
  [1, 0, 0.6],
  [0, 2, -0.5],
  [0, 3, 0.55],
  [3, 4, -0.6],
  [4, 5, 0.5],
  [1, 2, -0.45],
  [0, 4, 0.35],
];

/** The run: [edge index, direction]. Matches hero.steps in site.ts, one line per hand-off. */
export const RUN: Array<[number, 1 | -1]> = [
  [0, 1],
  [1, 1],
  [1, -1],
  [2, 1],
  [3, 1],
  [4, 1],
];

export const TRAVEL_MS = 1500;
export const HOLD_MS = 650;
export const REST_MS = 1800;
/** The hand-off shown still under reduced motion and in the fallback. */
export const STILL_STEP = 3;

/* Projection to the figure, matching the scene's camera (fov 30, z 9.2) and fit. */
const CAM_Z = 9.2;
const VIEW_H = 2 * CAM_Z * Math.tan((15 * Math.PI) / 180); // about 4.93
const VIEW_W = VIEW_H * (5 / 4);
const FIT = Math.min(VIEW_W / 6.1, VIEW_H / 4.7, 1.15);

/** A node's centre as percentages of the figure (left, top). */
export function project(n: { x: number; y: number; z: number }) {
  const persp = CAM_Z / (CAM_Z - n.z * FIT);
  return {
    left: 50 + ((n.x * FIT * persp) / VIEW_W) * 100,
    top: 50 - ((n.y * FIT * persp) / VIEW_H) * 100,
  };
}

/** Radius as a percentage of the figure's width. */
export function projectRadius(n: WeaveNode) {
  const persp = CAM_Z / (CAM_Z - n.z * FIT);
  return ((n.r * FIT * persp) / VIEW_W) * 100;
}

/** The ribbon arc in figure percentages, the same bow the scene uses (ignoring depth). */
export function arcPath(a: WeaveNode, b: WeaveNode, lift: number, w = 1000, h = 800) {
  const A = project(a);
  const B = project(b);
  const ax = (A.left / 100) * w, ay = (A.top / 100) * h;
  const bx = (B.left / 100) * w, by = (B.top / 100) * h;
  const dx = bx - ax, dy = by - ay;
  const len = Math.hypot(dx, dy) || 1;
  // Screen y points down: the scene's sideways normal (-dy, dx) in world space is (dy, -dx) here.
  const nx = dy / len, ny = -dx / len;
  const k = len * 0.18 * Math.sign(lift || 1);
  const cx = (ax + bx) / 2 + nx * k;
  const cy = (ay + by) / 2 + ny * k;
  return `M${ax.toFixed(1)} ${ay.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${bx.toFixed(1)} ${by.toFixed(1)}`;
}
