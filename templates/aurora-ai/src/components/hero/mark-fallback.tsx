import { MARK_ARCH, MARK_BAR, MARK_DOT } from "@/lib/mark";

/*
  The scene's still image, drawn in SVG so it follows the palette in light and dark: the mark as
  a halftone on a hexagonal screen, in the same two tones and the same framing as the live scene
  (94% of the width, 4% from the top of a 15:11 figure). It shows before the scene loads,
  without WebGL, and if the scene fails. The lead can swap it for a captured WebP (see README).
*/
const PITCH = 0.98; // lattice pitch in mark units, matching the scene at its default count
const ROW = PITCH * 0.866;

export function MarkFallback({ patternId }: { patternId: string }) {
  const body = `${patternId}-body`;
  const dot = `${patternId}-dot`;
  const cells = (id: string, fill: string) => (
    <pattern id={id} width={PITCH} height={ROW * 2} patternUnits="userSpaceOnUse">
      <circle cx={PITCH / 2} cy={ROW / 2} r={PITCH * 0.41} style={{ fill }} />
      <circle cx={0} cy={ROW * 1.5} r={PITCH * 0.41} style={{ fill }} />
      <circle cx={PITCH} cy={ROW * 1.5} r={PITCH * 0.41} style={{ fill }} />
    </pattern>
  );
  return (
    <svg className="scene__fallback" viewBox="0 0 150 110" aria-hidden="true" focusable="false">
      <defs>
        {cells(body, "var(--mark-base)")}
        {cells(dot, "var(--mark-step)")}
      </defs>
      <g transform="translate(4.5 4.4) scale(1.175) translate(0 -40)">
        <path d={MARK_ARCH} fill={`url(#${body})`} />
        <path d={MARK_BAR} fill={`url(#${body})`} />
        <path d={MARK_DOT} fill={`url(#${dot})`} />
      </g>
    </svg>
  );
}
