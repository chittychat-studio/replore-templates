/*
  relay-fallback.ts: draws the hero's still image as SVG at build time, from the same field,
  camera and swell as the live scene (src/scenes/relay-field.js), at the same still moment the
  scene shows under reduced motion. Served as /scene/relay-light.svg and /scene/relay-dark.svg.

  The frame is 4:1 and shown with `slice`: on any narrower box it scales to the box's height and
  crops the sides, which is what the live camera does (its vertical field of view is fixed), so
  the canvas fades in over a matching picture.

  If you change the palette, change the colours in FALLBACK_COLOURS to the new theme's roles.
*/
import { FIELD, LANES, swell, dot, project, farFade } from "../scenes/relay-field.js";

export const FALLBACK_COLOURS = {
  light: { bg: "#FAFAF6", ink: "#181A10", crest: "#4E5A00", accent: "#D4E33A", accentInk: "#181A10" },
  dark: { bg: "#11120C", ink: "#F2F4E6", crest: "#DCEA5A", accent: "#D4E33A", accentInk: "#181A10" },
} as const;

type Mode = keyof typeof FALLBACK_COLOURS;

const W = 2400;
const H = 600;
const T = 30; // the still moment, as in the scene's reduced-motion frame
const SPEED = 3.6;
const START = -FIELD.width * 0.5 - 1;
const END = FIELD.width * 0.5 + 1;

const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, t: number) => {
  const A = hex(a), B = hex(b);
  return "#" + A.map((v, i) => Math.round(v + (B[i]! - v) * t).toString(16).padStart(2, "0")).join("");
};
const smooth = (e0: number, e1: number, x: number) => {
  const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};
const r1 = (n: number) => Math.round(n * 10) / 10;

export function relayFallbackSvg(mode: Mode): string {
  const c = FALLBACK_COLOURS[mode];
  // Group dots by colour and size so the file is a handful of paths of zero-length round strokes.
  const groups = new Map<string, { x: number; y: number }[]>();
  for (let j = FIELD.rows - 1; j >= 0; j--) {
    for (let i = 0; i < FIELD.cols; i++) {
      const [x, z] = dot(i, j);
      const h = swell(x, z, T);
      const [sx, sy, depth, ppu] = project(x, h * FIELD.amplitude, z, W, H);
      if (depth <= 0 || sx < -10 || sx > W + 10 || sy < -10 || sy > H + 10) continue;
      const fade = farFade(depth);
      if (fade > 0.94) continue;
      const crest = Math.round(smooth(0.62, 0.98, h) * 4) / 4;
      const f = Math.round(fade * 10) / 10;
      const colour = mix(mix(c.ink, c.crest, crest), c.bg, f);
      const size = Math.max(0.6, Math.round(FIELD.dotSize * ppu * 4) / 4);
      const key = `${colour}|${size}`;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key)!.push({ x: sx, y: sy });
    }
  }
  const paths: string[] = [];
  for (const [key, pts] of groups) {
    const [colour, size] = key.split("|");
    let d = "", px = 0, py = 0;
    for (const p of pts) {
      d += `m${r1(p.x - px)} ${r1(p.y - py)}h0`;
      px = r1(p.x); py = r1(p.y);
    }
    paths.push(`<path stroke="${colour}" stroke-width="${size}" d="M0 0${d}"/>`);
  }

  // Packets as the reduced-motion frame places them: five on the move, one held at the relay.
  const packets: { x: number; z: number; held: boolean }[] = [0.22, 0.36, 0.62, 0.78, 0.9].map((f, i) => ({
    x: START + f * (END - START),
    z: LANES[i + 1]!,
    held: false,
  }));
  packets.push({ x: FIELD.relayX, z: LANES[3]!, held: true });
  const circles = packets
    .map((p) => {
      const y = swell(p.x, p.z, T) * FIELD.amplitude + 0.08;
      const [sx, sy, depth, ppu] = project(p.x, y, p.z, W, H);
      const r = (FIELD.packetSize * ppu * (p.held ? 1.3 : 1)) / 2;
      const f = smooth(12, 24, depth);
      return `<circle cx="${r1(sx)}" cy="${r1(sy)}" r="${r1(r)}" fill="${mix(c.accent, c.bg, f)}" stroke="${mix(c.accentInk, c.bg, f)}" stroke-width="${r1(r * 0.28)}"/>`;
    })
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" width="${W}" height="${H}"><g fill="none" stroke-linecap="round">${paths.join("")}</g>${circles}</svg>`;
}
