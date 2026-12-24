"use client";
/*
  The live 3D Pleat set. Mounts src/scenes/pour-over-set.js through the engine runner, which
  loads three.js only when the figure nears the screen, pauses it off screen, draws a single
  still frame under reduced motion and keeps the drawn fallback (SetArt) if WebGL is missing.
  The variant (glaze, collar, size) is pushed into the running scene as it changes.
*/
import { useEffect, useId, useRef } from "react";
import { SetArt } from "@/components/art";
import { TurnLeftIcon, TurnRightIcon } from "@/components/icons";
import type { SceneHandle } from "@/engine/three/runner";
import type { PourOverScene, PourOverVariant } from "@/scenes/pour-over-set";

interface Props {
  variant: Required<Pick<PourOverVariant, "glaze" | "collar">> & PourOverVariant;
  /** What the picture shows, for screen readers: "The Pleat set in Celadon glaze". */
  label: string;
  mode?: "hero" | "story";
  /** Story mode: which feature to frame (0 pleats, 1 handle, 2 server, 3 collar, 4 whole set). */
  focus?: number;
  ground?: "bg" | "surface";
  /** CSS aspect ratio of the frame, e.g. "1 / 1". Leave it out to set --scene-ratio from a class on
   *  the wrapper (so it can change per breakpoint). Ignored when the parent sets the height. */
  ratio?: string;
  className?: string;
  /** Show the turn buttons and the drag hint (hero mode). */
  controls?: boolean;
}

// One live WebGL scene at a time across the page: the hero sleeps while the story plays.
const GROUP = "pleat-set";

export function ProductViewer({
  variant,
  label,
  mode = "hero",
  focus = 0,
  ground = "bg",
  ratio,
  className = "",
  controls = mode === "hero",
}: Props) {
  const fig = useRef<HTMLElement>(null);
  const handle = useRef<SceneHandle<PourOverScene> | null>(null);
  // The runner passes this object to the scene every time it (re)creates it, so a scene that
  // was put to sleep wakes up in the current variant and focus.
  const options = useRef<{ mode: string; ground: string; variant: PourOverVariant; focus: number }>({
    mode,
    ground,
    variant,
    focus,
  });
  const captionId = useId();

  useEffect(() => {
    let gone = false;
    const opts = options.current;
    import("@/engine/three/runner").then(({ mountScene }) => {
      if (gone || !fig.current) return;
      // One canvas per figure: clear anything an earlier mount left behind, then mount once.
      handle.current?.destroy();
      fig.current.querySelectorAll(".scene__canvas").forEach((c) => c.remove());
      handle.current = mountScene<PourOverScene>(fig.current, {
        scene: () => import("@/scenes/pour-over-set"),
        options: opts,
        group: GROUP,
        // The runner reports its first state ("idle") before the handle exists, so h can be null.
        onState: (state, h) => {
          const inst = (h?.instance ?? handle.current?.instance ?? null) as PourOverScene | null;
          if (state !== "live" || !inst) return;
          inst.setVariant(opts.variant);
          if (opts.mode === "story") inst.setFocus(opts.focus);
        },
      });
    });
    return () => {
      gone = true;
      handle.current?.destroy();
      handle.current = null;
    };
  }, []);

  useEffect(() => {
    const v = { glaze: variant.glaze, collar: variant.collar, roughness: variant.roughness, scale: variant.scale };
    options.current.variant = v;
    handle.current?.instance?.setVariant(v);
  }, [variant.glaze, variant.collar, variant.roughness, variant.scale]);

  useEffect(() => {
    options.current.focus = focus;
    handle.current?.instance?.setFocus(focus);
  }, [focus]);

  return (
    <div className={className}>
      <figure
        ref={fig}
        className={`scene ${ground === "surface" ? "scene--surface" : "scene--bg"} ${controls ? "" : "h-full "}w-full`}
        style={ratio ? ({ "--scene-ratio": ratio } as React.CSSProperties) : undefined}
        aria-labelledby={captionId}
      >
        <SetArt
          colour={variant.glaze}
          trim={variant.collar}
          className="scene__fallback"
          style={{ transform: `scale(${0.88 + 0.12 * (variant.scale ?? 1)})`, transformOrigin: "50% 82%" }}
        />
        <figcaption id={captionId} className="sr-only">
          {label}
        </figcaption>
      </figure>
      {controls && (
        <div className="mt-3 flex items-center justify-between gap-4">
          <p className="text-caption text-muted">Drag to turn it, or use the buttons.</p>
          <div className="flex gap-1">
            <button
              type="button"
              className="icon-button icon-button--surface"
              aria-label="Turn the set left"
              onClick={() => handle.current?.instance?.nudge(-1)}
            >
              <TurnLeftIcon />
            </button>
            <button
              type="button"
              className="icon-button icon-button--surface"
              aria-label="Turn the set right"
              onClick={() => handle.current?.instance?.nudge(1)}
            >
              <TurnRightIcon />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
