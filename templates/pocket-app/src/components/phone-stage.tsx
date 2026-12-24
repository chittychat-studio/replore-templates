"use client";
/*
  PhoneStage: the signature moment. A procedural 3D phone (src/scenes/phone.js) with the live
  HTML app screen mapped onto its glass.

  How the screen stays HTML: the scene reports the four screen corners in canvas pixels every
  frame; this component maps the screen layer onto them with a CSS matrix3d (a projective
  transform from the layer's rectangle to the corners). Before the scene is live (loading, no
  WebGL, an error) the layer sits flat over the static fallback image, which is drawn with the
  same framing as the phone's first frame, so nothing jumps.

  The engine's runner does the careful parts: lazy loading near the viewport, DPR capped at 2,
  pausing off screen and in hidden tabs, one still frame under reduced motion, and keeping the
  fallback on any WebGL failure.
*/
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import type { SceneHandle } from "@/engine/three/runner.js";
import type { PhonePose, PhoneScene } from "@/scenes/phone.js";

/** Projective transform taking a w x h box at (0, 0) onto quad [TL, TR, BR, BL]. */
function quadToMatrix3d(w: number, h: number, q: number[]): string | null {
  if (!w || !h || q.length < 8) return null;
  const [x0, y0, x1, y1, x2, y2, x3, y3] = q;
  const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3;
  const dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
  const den = dx1 * dy2 - dx2 * dy1;
  let g = 0, k = 0;
  if (Math.abs(den) > 1e-9) {
    g = (dx3 * dy2 - dx2 * dy3) / den;
    k = (dx1 * dy3 - dx3 * dy1) / den;
  }
  const a = x1 - x0 + g * x1, b = x3 - x0 + k * x3;
  const d = y1 - y0 + g * y1, e = y3 - y0 + k * y3;
  const m = [a / w, d / w, 0, g / w, b / h, e / h, 0, k / h, 0, 0, 1, 0, x0, y0, 0, 1];
  if (m.some((v) => !Number.isFinite(v))) return null;
  return `matrix3d(${m.map((v) => +v.toFixed(6)).join(",")})`;
}

interface Props {
  pose: PhonePose;
  /** Short description of what the screen shows, for screen readers. */
  label: string;
  /** The app screen frames (rendered into the phone's glass). */
  children: ReactNode;
  /** Receives the runner handle once mounted (for scroll progress), and null on unmount. */
  onHandle?: (handle: SceneHandle | null) => void;
  className?: string;
}

export function PhoneStage({ pose, label, children, onHandle, className }: Props) {
  const figure = useRef<HTMLElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const handleRef = useRef<SceneHandle | null>(null);
  const poseRef = useRef(pose);
  const onHandleRef = useRef(onHandle);

  useEffect(() => {
    onHandleRef.current = onHandle;
  }, [onHandle]);

  useEffect(() => {
    const fig = figure.current;
    const el = layer.current;
    if (!fig || !el) return;
    let gone = false;
    let live = false;
    let size = { w: el.offsetWidth, h: el.offsetHeight };
    let last: number[] | null = null;

    const apply = () => {
      if (!live || !last) return;
      const t = quadToMatrix3d(size.w, size.h, last);
      if (t) el.style.transform = t;
    };
    const ro = new ResizeObserver(() => {
      size = { w: el.offsetWidth, h: el.offsetHeight };
      apply();
    });
    ro.observe(el);

    const onQuad = (q: number[]) => {
      last = q.slice();
      apply();
    };

    import("@/engine/three/runner.js").then(({ mountScene }) => {
      if (gone) return;
      const handle = mountScene(fig, {
        scene: () => import("@/scenes/phone.js"),
        options: { onQuad, pose: { yaw: 0, pitch: 0 } },
        onState(state) {
          live = state === "live";
          el.dataset.mode = live ? "live" : "static";
          if (live) apply();
          else el.style.removeProperty("transform");
        },
      });
      handleRef.current = handle;
      onHandleRef.current?.(handle);
      handle.ready.then((instance) => {
        if (!gone && instance) (instance as PhoneScene).setTarget(poseRef.current);
      });
    });

    return () => {
      gone = true;
      ro.disconnect();
      handleRef.current?.destroy();
      handleRef.current = null;
      onHandleRef.current?.(null);
      el.dataset.mode = "static";
      el.style.removeProperty("transform");
    };
  }, []);

  useEffect(() => {
    poseRef.current = pose;
    const instance = handleRef.current?.instance as PhoneScene | null | undefined;
    instance?.setTarget(pose);
  }, [pose]);

  return (
    <figure
      ref={figure}
      className={`scene phone-scene ${className ?? ""}`}
      style={{ "--scene-ratio": "4 / 5" } as CSSProperties}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="scene__fallback"
        src="/images/phone-fallback.svg"
        alt=""
        width={800}
        height={1000}
        decoding="async"
      />
      <div ref={layer} className="phone-layer" data-mode="static" inert aria-hidden="true">
        {children}
      </div>
      <figcaption className="sr-only">{label}</figcaption>
    </figure>
  );
}
