"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import type { SceneHandle } from "@/engine/three/runner.js";
import { crew, hero } from "@/config/site";
import { EDGES, HOLD_MS, NODES, REST_MS, RUN, STILL_STEP, TRAVEL_MS, project, projectRadius } from "@/lib/weave";
import { WeaveFallback } from "./weave-fallback";

/*
  The signature moment: the loom-weave scene (src/engine/three/scenes/loom-weave.js). The crew
  sits as matte pucks joined by woven ribbons, and a length of the accent thread carries the task
  from one agent to the next, in the order of hero.steps. The scene reports each hand-off back
  here, so the name tags and the run caption under the figure follow it.

  The engine runner does the careful parts: three.js loads only near the viewport, pixel ratio
  is capped at 2, the loop pauses off screen and in hidden tabs, reduced motion gets one still
  frame, and any WebGL failure keeps the SVG fallback (same size, nothing shifts).
*/

/** The agent receiving the work at a given step, or -1 at rest. */
function receiver(step: number) {
  if (step < 0) return -1;
  const [edge, dir] = RUN[step];
  const [a, b] = EDGES[edge];
  return dir > 0 ? b : a;
}

export function LoomScene() {
  const ref = useRef<HTMLElement>(null);
  const [step, setStep] = useState(STILL_STEP);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let gone = false;
    let handle: SceneHandle | undefined;
    import("@/engine/three/runner.js").then(({ mountScene }) => {
      if (gone) return;
      handle = mountScene(el, {
        scene: "loom-weave",
        options: {
          nodes: NODES,
          edges: EDGES,
          run: RUN,
          travelMs: TRAVEL_MS,
          holdMs: HOLD_MS,
          restMs: REST_MS,
          stillStep: STILL_STEP,
          onStep: (s: number) => {
            if (!gone) setStep(s);
          },
        },
        onState: (state) => {
          // Back to the still hand-off whenever the scene is not live (fallback, released).
          if (!gone && state === "fallback") setStep(STILL_STEP);
        },
      });
    });
    return () => {
      gone = true;
      handle?.destroy();
    };
  }, []);

  const active = receiver(step);
  const line = step >= 0 ? hero.steps[step] : null;
  const waiting = step === hero.steps.length - 1;

  return (
    <div>
      <figure ref={ref} className="scene hero-scene" role="img" aria-label={hero.sceneLabel}>
        <WeaveFallback />
        {NODES.map((n, i) => {
          const p = project(n);
          const r = projectRadius(n);
          // Tags sit under their puck; the one at the foot of the frame sits to its right instead.
          const side = n.kind === "human";
          const style = side
            ? { left: `${p.left + r * 1.35 + 1.5}%`, top: `${p.top}%` }
            : { left: `${p.left}%`, top: `${p.top + r * 1.25 + 2.2}%` };
          return (
            <span
              key={crew[i].name}
              aria-hidden="true"
              className="weave-label"
              data-side={side ? "" : undefined}
              data-active={i === active ? "" : undefined}
              style={style}
            >
              {crew[i].name}
            </span>
          );
        })}
      </figure>

      {/*
        The run the scene is playing, as the product shows it: run id and task, the current
        hand-off, and its status. The line swaps with Motion (opacity and a short rise); every
        line is one row high, so the strip never changes height.
      */}
      <MotionConfig reducedMotion="user">
        <div className="ui run-strip measure-none mt-3 grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 rounded-panel bg-surface px-4 py-3" aria-hidden="true">
          <p className="truncate font-semibold">
            {hero.run.id}
            <span className="font-normal text-muted"> &middot; {hero.run.task}</span>
          </p>
          <span className={waiting ? "chip chip-accent" : step < 0 ? "chip" : "chip chip-wash"}>
            {waiting ? "Waiting for you" : step < 0 ? "Closed" : `Step ${step + 1} of ${hero.steps.length}`}
          </span>
          <div className="relative col-span-2 h-[1.5em] overflow-hidden text-muted">
            <AnimatePresence initial={false}>
              <motion.p
                key={step}
                className="absolute inset-x-0 top-0 truncate"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              >
                {line ? line.text : hero.resting}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </MotionConfig>
      {/* The whole run for screen readers, once, instead of a caption that changes every second. */}
      <ol className="sr-only">
        {hero.steps.map((s) => (
          <li key={s.text}>{s.text}</li>
        ))}
      </ol>
    </div>
  );
}
