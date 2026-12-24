"use client";
/*
  GlassScene: the signature moment. The engine's glass-blob scene, read as a lens over the three
  pots: three flat bands in the palette (accent = tax, ink = bills, muted = your pay) seen
  through a slowly turning glass form, the way the split shows one payment as three amounts.

  - The scene is lazy loaded on intersection by the engine runner; pixel ratio capped at 2; it
    pauses off screen, in background tabs and under reduced motion (one still frame).
  - Its ground is the page's own --bg, so it is never boxed in a panel of another colour.
  - The drawn SVG underneath is the static fallback, framed like the scene's first frame. It
    uses the palette roles (as CSS fills; SVG attributes cannot read variables), so it follows
    light and dark too. Once the scene is live the fallback is hidden (.glass-scene, globals.css).
*/
import { useEffect, useRef } from "react";
import type { SceneHandle } from "@/engine/three/runner.js";

export function GlassScene({ label, className }: { label: string; className?: string }) {
  const fig = useRef<HTMLElement>(null);

  useEffect(() => {
    let handle: SceneHandle | undefined;
    let gone = false;
    import("@/engine/three/runner.js").then(({ mountScene }) => {
      if (gone || !fig.current) return;
      handle = mountScene(fig.current, {
        scene: "glass-blob",
        options: { quality: "auto", amplitude: 0.12, speed: 1 },
        maxDpr: 2,
        rootMargin: "200px",
      });
    });
    return () => {
      gone = true;
      handle?.destroy();
    };
  }, []);

  return (
    <figure ref={fig} className={`scene glass-scene ${className ?? ""}`} role="img" aria-label={label}>
      <GlassFallback />
    </figure>
  );
}

/* Three slabs at 17 degrees, 1.2 units apart, and the lens: inside it the slabs again, flipped
   and enlarged, as a ball of glass shows what is behind it. Units match the scene's camera
   (fov 30, slabs 9.4 units away, glass 7.4 units away) on a square frame. */
const SLABS = [
  { x: 131, fill: "var(--accent)" },
  { x: 250, fill: "var(--ink)" },
  { x: 369, fill: "var(--muted)" },
];

function slabRects() {
  return SLABS.map((s) => (
    <rect
      key={s.x}
      x={s.x - 32.5}
      y={22}
      width={65}
      height={456}
      rx={6}
      style={{ fill: s.fill }}
      transform={`rotate(17 ${s.x} 250)`}
    />
  ));
}

function GlassFallback() {
  return (
    <svg
      className="scene__fallback"
      viewBox="0 0 500 500"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <clipPath id="glass-lens">
          <circle cx="250" cy="250" r="154" />
        </clipPath>
      </defs>
      <rect width="500" height="500" style={{ fill: "var(--bg)" }} />
      {slabRects()}
      <g clipPath="url(#glass-lens)">
        <circle cx="250" cy="250" r="154" style={{ fill: "var(--bg)" }} />
        <g transform="translate(250 250) scale(-1.35 -1.35) translate(-250 -250)">
          {slabRects()}
        </g>
        <circle cx="250" cy="250" r="154" opacity="0.18" style={{ fill: "var(--bg)" }} />
        <ellipse cx="196" cy="176" rx="42" ry="20" fill="#FFFFFF" opacity="0.5" transform="rotate(-32 196 176)" />
      </g>
    </svg>
  );
}
