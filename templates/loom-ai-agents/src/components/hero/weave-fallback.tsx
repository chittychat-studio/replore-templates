import { EDGES, NODES, RUN, STILL_STEP, arcPath, project, projectRadius } from "@/lib/weave";

/*
  The hero's still image, drawn from the same layout as the 3D scene (src/lib/weave.ts) and the
  live palette, so it matches light and dark with no image files. It shows the run paused on one
  hand-off: the accent thread part way along its ribbon. It sits under the canvas until the scene
  is live, and stays when WebGL is missing.
*/
const W = 1000;
const H = 800;

export function WeaveFallback() {
  const [edgeIndex, dir] = RUN[STILL_STEP];
  return (
    <svg className="scene__fallback" viewBox={`0 0 ${W} ${H}`} aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid meet">
      <g fill="none" strokeLinecap="round">
        {EDGES.map(([a, b, lift], i) => (
          <path
            key={`base-${i}`}
            d={arcPath(NODES[a], NODES[b], lift, W, H)}
            stroke={i % 3 === 2 ? "var(--ink)" : "var(--field)"}
            strokeWidth={24}
          />
        ))}
        {(() => {
          const [a, b, lift] = EDGES[edgeIndex];
          const d = dir > 0 ? arcPath(NODES[a], NODES[b], lift, W, H) : arcPath(NODES[b], NODES[a], -lift, W, H);
          return <path d={d} pathLength={1} stroke="var(--accent)" strokeWidth={26} strokeDasharray="0.42 2" strokeDashoffset={-0.54} />;
        })()}
      </g>
      {NODES.map((n, i) => {
        const p = project(n);
        const r = projectRadius(n) * (W / 100);
        const cx = (p.left / 100) * W;
        const cy = (p.top / 100) * H;
        if (n.kind === "human") {
          return (
            <g key={i}>
              <circle cx={cx} cy={cy} r={r * 1.23} fill="none" stroke="var(--ink)" strokeWidth={r * 0.14} />
              <circle cx={cx} cy={cy} r={r} fill="var(--bg)" />
            </g>
          );
        }
        return <circle key={i} cx={cx} cy={cy} r={r} fill={n.kind === "hub" ? "var(--ink)" : "var(--muted)"} />;
      })}
    </svg>
  );
}
