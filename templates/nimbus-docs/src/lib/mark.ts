/*
  mark.ts: the Nimbus mark, a cloud of three rounded lobes on a flat base, defined once.
  The header logo, the favicon, the hero's particle scene and its still fallback all draw from
  these numbers, so they always match. Replace the shapes with your own mark (circles and
  rounded bars work best for the particle scene).
*/

export interface Circle { cx: number; cy: number; r: number }
export interface Bar { x: number; y: number; w: number; h: number }

export const MARK = {
  viewBox: [14, 2, 100, 70] as [number, number, number, number],
  circles: [
    { cx: 40, cy: 46, r: 20 },
    { cx: 66, cy: 34, r: 26 },
    { cx: 92, cy: 50, r: 16 },
  ] as Circle[],
  /** The flat base, with fully rounded ends. */
  base: { x: 20, y: 46, w: 88, h: 20 } as Bar,
};

const circlePath = ({ cx, cy, r }: Circle) =>
  `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;

const barPath = ({ x, y, w, h }: Bar) => {
  const r = h / 2;
  return `M${x + r} ${y}H${x + w - r}a${r} ${r} 0 0 1 0 ${h}H${x + r}a${r} ${r} 0 0 1 0 ${-h}Z`;
};

/** One path per shape, for the particle scene's `path` option (filled with nonzero). */
export const markPaths = [...MARK.circles.map(circlePath), barPath(MARK.base)];

/** The same shapes as one string, for an SVG <path d>. */
export const markD = markPaths.join("");

export const viewBoxString = MARK.viewBox.join(" ");

function inside(x: number, y: number): boolean {
  for (const c of MARK.circles) if ((x - c.cx) ** 2 + (y - c.cy) ** 2 <= c.r * c.r) return true;
  const b = MARK.base, r = b.h / 2;
  if (y < b.y || y > b.y + b.h) return false;
  if (x >= b.x + r && x <= b.x + b.w - r) return true;
  const ex = x < b.x + r ? b.x + r : b.x + b.w - r;
  return (x - ex) ** 2 + (y - (b.y + r)) ** 2 <= r * r;
}

/**
 * Dots for the still picture under the live scene: `count` points inside the mark, plus a
 * thin scatter around it, from a fixed seed so every build draws the same picture.
 */
export function markDots(count = 1100, seed = 7) {
  let s = seed >>> 0;
  const rand = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const [vx, vy, vw, vh] = MARK.viewBox;
  const dots: { x: number; y: number; accent: boolean; loose: boolean }[] = [];
  let guard = 0;
  while (dots.length < count && guard++ < count * 20) {
    const x = vx + rand() * vw, y = vy + rand() * vh;
    if (inside(x, y)) dots.push({ x, y, accent: rand() < 0.1, loose: false });
  }
  // A few points still on their way in, as in the live scene's first seconds.
  for (let i = 0; i < Math.round(count * 0.05); i++) {
    const a = rand() * Math.PI * 2, r = 0.55 + rand() * 0.25;
    dots.push({ x: vx + vw / 2 + Math.cos(a) * vw * r * 0.6, y: vy + vh / 2 + Math.sin(a) * vh * r * 0.6, accent: rand() < 0.1, loose: true });
  }
  return dots;
}
