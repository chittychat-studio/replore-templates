"use client";

import { useEffect, useRef } from "react";
import type { SceneHandle } from "@/engine/three/runner.js";
import { OrbitFallback } from "./orbit-fallback";

/*
  The signature moment: the engine's orbit-rings scene as Vela's validator set. Five rings of seats
  turn around a solid centre (the chain); the orange seats are the validators that signed the
  latest block. It opens with the rings drawing outward from the centre, then only turns slowly,
  and leans a little toward a mouse pointer.

  The engine runner does the careful parts: three.js loads only when the figure is near the
  viewport, the pixel ratio is capped at 2, it pauses off screen and in hidden tabs, draws one
  still frame under reduced motion, and keeps the SVG fallback (same size) on any WebGL failure.
  The scene reads the palette from this figure, so light and dark recolour it live.
*/
export function OrbitScene({ label }: { label: string }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let gone = false;
    let handle: SceneHandle | undefined;
    import("@/engine/three/runner.js").then(({ mountScene }) => {
      if (gone) return;
      handle = mountScene(el, {
        scene: "orbit-rings",
        options: { rings: 5, filled: 0.07, speed: 0.8 },
        rootMargin: "200px",
      });
    });
    return () => {
      gone = true;
      handle?.destroy();
    };
  }, []);

  return (
    <figure ref={ref} className="scene hero-scene" role="img" aria-label={label}>
      <OrbitFallback />
    </figure>
  );
}
