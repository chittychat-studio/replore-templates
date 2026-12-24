/*
  The orbit scene drawn flat in SVG: the same five rings of seats around a solid centre, at the
  same size and position as the three.js frame. It shows before the scene loads, without WebGL,
  and if anything fails. It follows the palette (ink, accent, ground) in light and dark.
  Computed once at module load; no randomness, so server and browser draw the same picture.
*/

const W = 1000;
const H = 800;
const UNIT = 156.9; // px per world unit at this frame size (camera fov 30, distance 9.5)
const CX = W / 2;
const CY = H / 2 + 6;

type Dot = { x: number; y: number; z: number; filled: boolean };

function buildDots(): Dot[] {
  const dots: Dot[] = [];
  const count = 5;
  for (let i = 0; i < count; i++) {
    const radius = 1.45 + i * 0.42;
    const n = Math.round(radius * 34);
    const tilt = 1.12 + (i % 2 ? 0.16 : -0.1) * (i / count);
    const roll = (i - (count - 1) / 2) * 0.17;
    const spin = i * 0.6;
    for (let k = 0; k < n; k++) {
      const a = (k / n) * Math.PI * 2 + spin;
      // ring in the XZ plane, tilted about X, then rolled about Z
      const x0 = Math.cos(a) * radius;
      const z0 = Math.sin(a) * radius;
      const y1 = -z0 * Math.sin(tilt);
      const z1 = z0 * Math.cos(tilt);
      const x2 = x0 * Math.cos(roll) - y1 * Math.sin(roll);
      const y2 = x0 * Math.sin(roll) + y1 * Math.cos(roll);
      dots.push({ x: CX + x2 * UNIT, y: CY - y2 * UNIT, z: z1, filled: (k * 7 + i * 5) % 16 === 0 });
    }
  }
  return dots;
}

const DOTS = buildDots();
const BACK = DOTS.filter((d) => d.z < 0);
const FRONT = DOTS.filter((d) => d.z >= 0);

function Dots({ list, back }: { list: Dot[]; back?: boolean }) {
  return (
    <>
      {list.map((d, i) => (
        <circle
          key={i}
          cx={d.x.toFixed(1)}
          cy={d.y.toFixed(1)}
          r={d.filled ? 5.6 : 3.4}
          fill={d.filled ? "var(--accent)" : "var(--ink)"}
          opacity={d.filled ? 1 : back ? 0.4 : 0.9}
        />
      ))}
    </>
  );
}

export function OrbitFallback() {
  return (
    <svg
      className="scene__fallback"
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
    >
      <Dots list={BACK} back />
      <circle cx={CX} cy={CY} r={0.78 * UNIT} fill="var(--ink)" />
      <Dots list={FRONT} />
    </svg>
  );
}
