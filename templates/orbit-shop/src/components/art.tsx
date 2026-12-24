/*
  Product drawings, made for this template in flat SVG. They take the product's own colours
  (from the variant) and the page's theme roles (plinth, shadow, glass), so they follow light
  and dark mode and recolour live with the variant picker.
  SetArt is also the still fallback for the 3D scene: same subject, same framing.
  Original artwork for the Orbit template (Cardzo). MIT licence.
*/
import type { CSSProperties } from "react";
import type { ArtKind } from "@/config/store";

export type ArtView = "front" | "detail" | "top";

export interface ArtProps {
  colour: string;
  trim: string;
  view?: ArtView;
  className?: string;
  style?: CSSProperties;
}

const role = (name: string, opacity?: number): CSSProperties =>
  opacity === undefined ? { fill: `var(--${name})` } : { fill: `var(--${name})`, fillOpacity: opacity };

/** Points to a smooth closed or open path (Catmull-Rom turned into cubic Beziers). */
function smoothPath(pts: [number, number][], closed = false): string {
  if (pts.length < 2) return "";
  const p = closed ? [pts[pts.length - 1], ...pts, pts[0], pts[1]] : [pts[0], ...pts, pts[pts.length - 1]];
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 1; i < p.length - 2; i++) {
    const [x0, y0] = p[i - 1], [x1, y1] = p[i], [x2, y2] = p[i + 1], [x3, y3] = p[i + 2];
    const c1x = x1 + (x2 - x0) / 6, c1y = y1 + (y2 - y0) / 6;
    const c2x = x2 - (x3 - x1) / 6, c2y = y2 - (y3 - y1) / 6;
    d += ` C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
  }
  return closed ? `${d} Z` : d;
}

/** A profile (radius, height) mirrored into a silhouette around x = cx. */
function silhouette(profile: [number, number][], cx: number, baseY: number, unit: number): string {
  const right = profile.map(([r, h]) => [cx + r * unit, baseY - h * unit] as [number, number]);
  const left = [...profile].reverse().map(([r, h]) => [cx - r * unit, baseY - h * unit] as [number, number]);
  return smoothPath([...right, ...left], true);
}

function Plinth({ cx = 400, y = 820, rx = 290, ry = 46, depth = 40 }: { cx?: number; y?: number; rx?: number; ry?: number; depth?: number }) {
  return (
    <g>
      <path d={`M${cx - rx} ${y} v${depth} a${rx} ${ry} 0 0 0 ${rx * 2} 0 v${-depth} Z`} style={role("surface-2")} />
      <ellipse cx={cx} cy={y} rx={rx} ry={ry} style={role("surface")} />
    </g>
  );
}

function Shadow({ cx = 400, y = 822, rx = 190, ry = 22 }: { cx?: number; y?: number; rx?: number; ry?: number }) {
  return <ellipse cx={cx} cy={y} rx={rx} ry={ry} style={role("ink", 0.16)} />;
}

const svgBase = {
  xmlns: "http://www.w3.org/2000/svg",
  "aria-hidden": true as const,
  focusable: "false" as const,
  preserveAspectRatio: "xMidYMid meet",
};

/* The Pleat set ----------------------------------------------------------------------- */

const U = 200; // pixels per scene unit, matching the 3D proportions
const BASE = 820;
const SERVER_PROFILE: [number, number][] = [
  [0.62, 0], [0.745, 0.07], [0.78, 0.36], [0.765, 0.52], [0.68, 0.7], [0.61, 0.86], [0.6, 0.98], [0.655, 1.06],
];

function SetDrawing({ colour, trim }: { colour: string; trim: string }) {
  const seat = BASE - 1.066 * U; // dripper foot
  const coneBottomY = seat - 0.16 * U;
  const coneTopY = seat - 1.1 * U;
  const rimY = seat - 1.17 * U;
  const pleats = Array.from({ length: 11 }, (_, i) => Math.sin(((i + 0.5) / 11 - 0.5) * Math.PI * 0.94));
  const cone = `M${400 - 0.36 * U} ${coneBottomY} L${400 - 1.0 * U} ${coneTopY} Q400 ${coneTopY + 34} ${400 + 1.0 * U} ${coneTopY} L${400 + 0.36 * U} ${coneBottomY} Z`;
  return (
    <>
      <Plinth />
      <Shadow />
      {/* coffee, then the glass over it */}
      <path d={silhouette([[0.66, 0.045], [0.7, 0.09], [0.73, 0.3]], 400, BASE, U) } fill="#2b1a10" />
      <path d={silhouette(SERVER_PROFILE, 400, BASE, U)} style={{ ...role("bg", 0.35), stroke: "var(--ink)", strokeOpacity: 0.32, strokeWidth: 3 }} />
      <path d={`M${400 - 0.66 * U} ${BASE - 0.3 * U} Q400 ${BASE - 0.3 * U + 16} ${400 + 0.66 * U} ${BASE - 0.3 * U}`} stroke="#5a3a24" strokeWidth="3" fill="none" />
      <path d={`M${400 - 0.7 * U} ${BASE - 0.12 * U} C${400 - 0.74 * U} ${BASE - 0.3 * U} ${400 - 0.74 * U} ${BASE - 0.45 * U} ${400 - 0.7 * U} ${BASE - 0.52 * U}`} stroke="#ffffff" strokeOpacity="0.55" strokeWidth="6" strokeLinecap="round" fill="none" />
      {/* oak collar and cord */}
      <path
        d={`M${400 - 0.765 * U} ${BASE - 0.6 * U} L${400 - 0.675 * U} ${BASE - 0.87 * U} L${400 + 0.675 * U} ${BASE - 0.87 * U} L${400 + 0.765 * U} ${BASE - 0.6 * U} Q400 ${BASE - 0.6 * U + 18} ${400 - 0.765 * U} ${BASE - 0.6 * U} Z`}
        fill={trim}
      />
      <path d={`M${400 - 0.72 * U} ${BASE - 0.735 * U} Q400 ${BASE - 0.735 * U + 14} ${400 + 0.72 * U} ${BASE - 0.735 * U}`} style={{ stroke: "var(--ink)" }} strokeWidth="4" fill="none" />
      {/* dripper foot */}
      <rect x={400 - 0.81 * U} y={seat - 0.07 * U} width={1.62 * U} height={0.07 * U} rx="6" fill={colour} />
      <rect x={400 - 0.81 * U} y={seat - 0.07 * U} width={1.62 * U} height={0.07 * U} rx="6" style={role("ink", 0.12)} />
      {/* handle, behind the cone's right edge */}
      <path
        d={smoothPath([[500, 527], [560, 521], [604, 487], [610, 443], [598, 415], [580, 409]].map(([x, y]) => [x, y - (BASE - seat)] as [number, number]))}
        stroke={colour}
        strokeWidth="20"
        strokeLinecap="round"
        fill="none"
      />
      {/* cone with pleats and a shaded right half */}
      <path d={cone} fill={colour} />
      <path d={`M400 ${coneBottomY} L400 ${coneTopY + 26} Q${400 + 0.6 * U} ${coneTopY + 20} ${400 + 1.0 * U} ${coneTopY} L${400 + 0.36 * U} ${coneBottomY} Z`} style={role("ink", 0.1)} />
      {pleats.map((t, i) => (
        <line
          key={i}
          x1={400 + t * 0.34 * U}
          y1={coneBottomY - 2}
          x2={400 + t * 0.98 * U}
          y2={coneTopY + 26 - Math.cos(t * 1.4) * 22}
          style={{ stroke: "var(--ink)", strokeOpacity: 0.16 }}
          strokeWidth="3"
          strokeLinecap="round"
        />
      ))}
      {/* rim and the inside of the cone */}
      <ellipse cx="400" cy={rimY + 10} rx={1.035 * U} ry="30" fill={colour} />
      <ellipse cx="400" cy={rimY + 12} rx={0.96 * U} ry="24" fill={colour} />
      <ellipse cx="400" cy={rimY + 12} rx={0.96 * U} ry="24" style={role("ink", 0.28)} />
    </>
  );
}

export function SetArt({ colour, trim, view = "front", className, style }: ArtProps) {
  if (view === "top") return <TopArt colour={colour} trim={trim} className={className} style={style} />;
  const box = view === "detail" ? "170 300 460 400" : "0 0 800 1000";
  return (
    <svg {...svgBase} viewBox={box} className={className} style={style}>
      <SetDrawing colour={colour} trim={trim} />
    </svg>
  );
}

/** The dripper seen from above: the twenty pleats around the outlet. */
export function TopArt({ colour, className, style }: ArtProps) {
  const ring = (R: number, amp: number) => {
    const pts: [number, number][] = [];
    for (let i = 0; i < 200; i++) {
      const a = (i / 200) * Math.PI * 2;
      const ridge = Math.pow(Math.abs(Math.sin(a * 10)), 0.65);
      const r = R * (1 + amp * (ridge - 0.55));
      pts.push([400 + Math.cos(a) * r, 500 + Math.sin(a) * r]);
    }
    return smoothPath(pts, true);
  };
  return (
    <svg {...svgBase} viewBox="0 0 800 1000" className={className} style={style}>
      <circle cx="400" cy="500" r="330" style={role("surface")} />
      <circle cx="400" cy="500" r="262" fill={colour} />
      <path d={ring(240, 0.075)} fill={colour} />
      <path d={ring(240, 0.075)} style={role("ink", 0.24)} />
      <path d={ring(170, 0.06)} style={role("ink", 0.12)} />
      <circle cx="400" cy="500" r="54" style={role("ink", 0.55)} />
      <circle cx="400" cy="500" r="30" fill="#2b1a10" />
    </svg>
  );
}

/* Accessories ------------------------------------------------------------------------- */

export function FiltersArt({ colour, trim, view = "front", className, style }: ArtProps) {
  const box = view === "detail" ? "180 380 440 360" : "0 0 800 1000";
  const sheet = (dx: number, dy: number, key: number) => (
    <g key={key} transform={`translate(${dx} ${dy})`}>
      <path d="M250 360 L550 360 L470 700 Q400 730 330 700 Z" fill={colour} />
      <path d="M250 360 L550 360 L470 700 Q400 730 330 700 Z" style={role("ink", 0.06 * key)} />
      <path d="M262 392 L538 392" stroke={trim} strokeWidth="4" strokeDasharray="2 10" strokeLinecap="round" />
      <path d="M400 360 L400 718" stroke={trim} strokeOpacity="0.5" strokeWidth="3" />
    </g>
  );
  return (
    <svg {...svgBase} viewBox={box} className={className} style={style}>
      <Plinth />
      <Shadow rx={170} />
      {[3, 2, 1, 0].map((k) => sheet(k * 14 - 20, 96 - k * 22, k))}
    </svg>
  );
}

export function TumblersArt({ colour, trim, view = "front", className, style }: ArtProps) {
  const box = view === "detail" ? "300 420 380 360" : "0 0 800 1000";
  const cup = (cx: number, base: number, key: string) => (
    <g key={key}>
      <path d={`M${cx - 112} ${base - 250} L${cx - 104} ${base - 30} Q${cx - 100} ${base} ${cx - 70} ${base} L${cx + 70} ${base} Q${cx + 100} ${base} ${cx + 104} ${base - 30} L${cx + 112} ${base - 250} Z`} fill={colour} />
      <path d={`M${cx} ${base - 250} L${cx + 112} ${base - 250} L${cx + 104} ${base - 30} Q${cx + 100} ${base} ${cx + 70} ${base} L${cx} ${base} Z`} style={role("ink", 0.1)} />
      <path d={`M${cx - 104} ${base - 34} L${cx + 104} ${base - 34} L${cx + 102} ${base - 22} Q${cx + 98} ${base} ${cx + 70} ${base} L${cx - 70} ${base} Q${cx - 98} ${base} ${cx - 102} ${base - 22} Z`} fill={trim} />
      <ellipse cx={cx} cy={base - 250} rx="112" ry="22" fill={colour} />
      <ellipse cx={cx} cy={base - 248} rx="98" ry="17" style={role("ink", 0.3)} />
    </g>
  );
  return (
    <svg {...svgBase} viewBox={box} className={className} style={style}>
      <Plinth />
      <Shadow rx={230} />
      {cup(318, 790, "back")}
      {cup(492, 826, "front")}
    </svg>
  );
}

export function KettleArt({ colour, trim, view = "front", className, style }: ArtProps) {
  const box = view === "detail" ? "120 360 420 380" : "0 0 800 1000";
  return (
    <svg {...svgBase} viewBox={box} className={className} style={style}>
      <Plinth />
      <Shadow rx={200} />
      {/* gooseneck spout */}
      <path d="M300 760 C220 740 200 600 210 520 C214 486 190 456 150 452" stroke={colour} strokeWidth="26" strokeLinecap="round" fill="none" />
      <path d="M300 760 C220 740 200 600 210 520 C214 486 190 456 150 452" style={{ stroke: "var(--ink)", strokeOpacity: 0.12 }} strokeWidth="26" strokeLinecap="round" fill="none" />
      {/* body */}
      <path d="M280 812 L300 560 Q306 520 350 516 L470 516 Q514 520 520 560 L540 812 Q540 826 520 826 L300 826 Q280 826 280 812 Z" fill={colour} />
      <path d="M410 516 L470 516 Q514 520 520 560 L540 812 Q540 826 520 826 L410 826 Z" style={role("ink", 0.12)} />
      {/* lid and knob */}
      <ellipse cx="410" cy="516" rx="80" ry="16" fill={colour} />
      <ellipse cx="410" cy="512" rx="60" ry="11" style={role("ink", 0.18)} />
      <rect x="396" y="480" width="28" height="30" rx="8" fill={trim} />
      {/* oak handle */}
      <path d="M520 580 C600 570 640 620 630 700 C624 750 590 780 540 790" stroke={trim} strokeWidth="24" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function ScaleArt({ colour, trim, view = "front", className, style }: ArtProps) {
  const box = view === "detail" ? "180 560 440 260" : "0 0 800 1000";
  return (
    <svg {...svgBase} viewBox={box} className={className} style={style}>
      <Plinth />
      <Shadow rx={250} ry={26} />
      {/* slab: front face, then top */}
      <path d="M150 760 L650 760 L650 800 Q650 812 638 812 L162 812 Q150 812 150 800 Z" fill={colour} />
      <path d="M150 760 L650 760 L650 800 Q650 812 638 812 L162 812 Q150 812 150 800 Z" style={role("ink", 0.16)} />
      <path d="M150 760 L238 640 L562 640 L650 760 Z" fill={colour} />
      {/* silicone pad */}
      <path d="M214 742 L278 660 L522 660 L586 742 Z" style={role("ink", 0.12)} />
      {/* display */}
      <rect x="330" y="772" width="140" height="28" rx="4" style={role("ink", 0.85)} />
      <text x="400" y="792" textAnchor="middle" fontSize="18" fill={trim} style={{ fontFamily: "var(--font-text)", fontVariantNumeric: "tabular-nums" }}>
        250.0 g
      </text>
    </svg>
  );
}

export function GrinderArt({ colour, trim, view = "front", className, style }: ArtProps) {
  const box = view === "detail" ? "240 220 380 340" : "0 0 800 1000";
  return (
    <svg {...svgBase} viewBox={box} className={className} style={style}>
      <Plinth />
      <Shadow rx={150} />
      {/* body */}
      <rect x="320" y="420" width="160" height="404" rx="18" fill={colour} />
      <rect x="400" y="420" width="80" height="404" rx="18" style={role("ink", 0.12)} />
      {/* grip rings */}
      {[560, 600, 640].map((y) => (
        <rect key={y} x="320" y={y} width="160" height="10" style={role("ink", 0.22)} />
      ))}
      {/* top cap and crank */}
      <rect x="310" y="390" width="180" height="40" rx="10" fill={colour} />
      <rect x="392" y="320" width="16" height="74" rx="6" style={role("ink", 0.7)} />
      <path d="M400 330 L600 300" style={{ stroke: "var(--ink)", strokeOpacity: 0.7 }} strokeWidth="14" strokeLinecap="round" />
      <rect x="584" y="246" width="40" height="64" rx="18" fill={trim} />
    </svg>
  );
}

const ARTS: Record<ArtKind, (p: ArtProps) => React.ReactElement> = {
  set: SetArt,
  filters: FiltersArt,
  tumblers: TumblersArt,
  kettle: KettleArt,
  scale: ScaleArt,
  grinder: GrinderArt,
};

export function ProductArt({ kind, ...props }: ArtProps & { kind: ArtKind }) {
  const Art = ARTS[kind];
  return <Art {...props} />;
}
