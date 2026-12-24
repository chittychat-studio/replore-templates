import type { CoverArt } from "@/config/types";
import { cn } from "@/lib/cn";

/*
  Blog covers, drawn in SVG from the palette so they follow light and dark: abstract pictures of
  what each post is about (passages, a relevance threshold, an empty search, two claims that fork,
  a split document). They stand in for commissioned illustration or photography; see IMAGES.md.
  All shapes are deterministic, so server and client render the same picture.
*/

const W = 160;
const H = 90;

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

const ink = { fill: "var(--ink)" };
const accent = { fill: "var(--accent)" };

function Passages() {
  const r = rng(11);
  const rows: React.ReactNode[] = [];
  let y = 14;
  let k = 0;
  while (y < H - 10) {
    let x = 18;
    while (x < W - 24) {
      const w = 6 + r() * 22;
      if (x + w > W - 18) break;
      const hit = k === 7 || k === 8 || k === 19 || k === 31;
      rows.push(<rect key={k} x={x} y={y} width={w} height={3.2} rx={1.6} style={hit ? accent : { ...ink, opacity: 0.22 }} />);
      x += w + 3;
      k++;
    }
    y += 8.5;
  }
  return <>{rows}</>;
}

function Threshold() {
  const r = rng(5);
  const dots: React.ReactNode[] = [];
  for (let i = 0; i < 150; i++) {
    const x = 10 + r() * (W - 20);
    const y = 10 + r() * (H - 20);
    const above = y < 44;
    dots.push(<circle key={i} cx={x} cy={y} r={above ? 1.5 : 1.1} style={above ? accent : { ...ink, opacity: 0.25 }} />);
  }
  return (
    <>
      {dots}
      <rect x={10} y={45.5} width={W - 20} height={3} rx={1.5} style={ink} />
    </>
  );
}

function Silence() {
  const items: React.ReactNode[] = [];
  for (let gx = 0; gx < 15; gx++)
    for (let gy = 0; gy < 8; gy++) {
      items.push(<circle key={`${gx}-${gy}`} cx={17 + gx * 9} cy={13.5 + gy * 9} r={0.9} style={{ ...ink, opacity: 0.22 }} />);
    }
  return (
    <>
      {items}
      <circle cx={W / 2 + 4.5} cy={H / 2 + 0} r={7} style={accent} />
    </>
  );
}

function Fork() {
  const bars = (x: number, hi: number, seed: number) => {
    const r = rng(seed);
    return Array.from({ length: 6 }, (_, i) => (
      <rect
        key={`${x}-${i}`}
        x={x}
        y={16 + i * 10}
        width={20 + r() * 28}
        height={4}
        rx={2}
        style={i === hi ? accent : { ...ink, opacity: 0.24 }}
      />
    ));
  };
  return (
    <>
      <rect x={14} y={10} width={60} height={70} rx={6} style={{ fill: "var(--cover-panel)" }} />
      <rect x={86} y={10} width={60} height={70} rx={6} style={{ fill: "var(--cover-panel)" }} />
      {bars(20, 2, 3)}
      {bars(92, 2, 9)}
    </>
  );
}

function Stack() {
  return (
    <>
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${34 + i * 12} ${12 + i * 9})`}>
          <rect width={64} height={44} rx={5} style={{ fill: "var(--cover-panel)" }} />
          <rect x={7} y={8} width={30} height={3.4} rx={1.7} style={i === 3 ? accent : { ...ink, opacity: 0.6 }} />
          <rect x={7} y={16} width={48} height={2.6} rx={1.3} style={{ ...ink, opacity: 0.2 }} />
          <rect x={7} y={22} width={42} height={2.6} rx={1.3} style={{ ...ink, opacity: 0.2 }} />
          <rect x={7} y={28} width={46} height={2.6} rx={1.3} style={{ ...ink, opacity: 0.2 }} />
        </g>
      ))}
    </>
  );
}

const art: Record<CoverArt, () => React.ReactNode> = {
  passages: Passages,
  threshold: Threshold,
  silence: Silence,
  fork: Fork,
  stack: Stack,
};

export function Cover({ art: name, className, tone = "surface" }: { art: CoverArt; className?: string; tone?: "surface" | "bg" }) {
  const Art = art[name];
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={cn("block aspect-[16/9] h-auto w-full rounded-panel", tone === "surface" ? "bg-surface" : "bg-bg", className)}
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="xMidYMid slice"
      style={{ "--cover-panel": tone === "surface" ? "var(--bg)" : "var(--surface)" } as React.CSSProperties}
    >
      <Art />
    </svg>
  );
}
