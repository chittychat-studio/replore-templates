"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { crewSection } from "@/config/site";
import { AgentFragment } from "@/components/fragments/fragments";
import { cn } from "@/lib/cn";

/*
  The roster as a deck (Cardzo's card-shuffle pattern, ported to motion/react): the agents fan
  out, close, then the top card slides off and tucks under the deck, three times, then fan again.
  Wall-clock timing (setTimeout), transform only; the z-index change is a discrete step.

  It pauses when the tab is hidden, the deck is off screen, the pointer is over it, focus is
  inside it, or the Pause button is pressed. Previous and Next always work. Under reduced motion
  there is no loop and no fan: the stack stays still and Previous and Next swap the top card at
  once. Only the top card is exposed to assistive technology.

  The server renders the resting stack (initial={false}), so nothing moves or shifts on load.
*/

type Phase = "rest" | "fan" | "slide";
type Agent = (typeof crewSection.roster)[number];

const EASE = [0.22, 1, 0.36, 1] as const;
const FAN_DEG = 30; // total spread; the pattern allows up to 44, the bento tile is narrower
const DUR: Record<Phase, number> = { fan: 0.7, slide: 0.42, rest: 0.5 };

function pose(depth: number, n: number, phase: Phase) {
  if (phase === "fan") {
    const step = n > 1 ? FAN_DEG / (n - 1) : 0;
    return { x: "0%", y: "0%", scale: 1 - depth * 0.02, rotate: FAN_DEG / 2 - depth * step };
  }
  if (phase === "slide" && depth === 0) return { x: "110%", y: "-4%", scale: 1, rotate: 6 };
  return { x: "0%", y: `${depth * 8}px`, scale: 1 - depth * 0.035, rotate: 0 };
}

export function AgentDeck({ agents = crewSection.roster, className }: { agents?: Agent[]; className?: string }) {
  const n = agents.length;
  const reduced = useReducedMotion() ?? false;
  const [order, setOrder] = useState(() => agents.map((_, i) => i));
  const [phase, setPhase] = useState<Phase>("rest");
  const [userPaused, setUserPaused] = useState(false);
  const rootRef = useRef<HTMLElement>(null);
  const flags = useRef({ hidden: false, offscreen: true, hover: false, focus: false, user: false });
  const paused = () => Object.values(flags.current).some(Boolean);

  // Pause sources: tab visibility and the deck leaving the screen.
  useEffect(() => {
    const el = rootRef.current;
    const onVis = () => {
      flags.current.hidden = document.hidden;
    };
    onVis();
    document.addEventListener("visibilitychange", onVis);
    const io = new IntersectionObserver(
      ([e]) => {
        flags.current.offscreen = !e.isIntersecting;
      },
      { threshold: 0.25 },
    );
    if (el) io.observe(el);
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      io.disconnect();
    };
  }, []);

  // The loop. Each step waits until nothing is pausing it, then runs and holds for its time.
  useEffect(() => {
    if (reduced || n < 2) return;
    let alive = true;
    const timers: number[] = [];
    const sleep = (ms: number) => new Promise<void>((res) => timers.push(window.setTimeout(res, ms)));
    const gate = async () => {
      while (alive && paused()) await sleep(250);
    };
    const run = async (fn: () => void, ms: number) => {
      await gate();
      if (!alive) return;
      fn();
      await sleep(ms);
    };
    (async () => {
      await sleep(600);
      while (alive) {
        await run(() => setPhase("fan"), 700);
        await sleep(900);
        await run(() => setPhase("rest"), 550);
        await sleep(650);
        for (let k = 0; k < 3 && alive; k++) {
          await run(() => setPhase("slide"), 420);
          await run(() => {
            setOrder((o) => [...o.slice(1), o[0]]);
            setPhase("rest");
          }, 480);
          await sleep(650);
        }
      }
    })();
    return () => {
      alive = false;
      timers.forEach((t) => window.clearTimeout(t));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, n]);

  const manual = useRef<number | undefined>(undefined);
  const next = () => {
    window.clearTimeout(manual.current);
    if (reduced) {
      setOrder((o) => [...o.slice(1), o[0]]);
      return;
    }
    setPhase("slide");
    manual.current = window.setTimeout(() => {
      setOrder((o) => [...o.slice(1), o[0]]);
      setPhase("rest");
    }, 420);
  };
  const prev = () => {
    window.clearTimeout(manual.current);
    setPhase("rest");
    setOrder((o) => [o[o.length - 1], ...o.slice(0, -1)]);
  };
  useEffect(() => () => window.clearTimeout(manual.current), []);

  const top = agents[order[0]];

  return (
    <section
      ref={rootRef}
      aria-roledescription="carousel"
      aria-label="Agent roster"
      className={cn("flex h-full flex-col", className)}
      onPointerEnter={() => {
        flags.current.hover = true;
      }}
      onPointerLeave={() => {
        flags.current.hover = false;
      }}
      onFocus={() => {
        flags.current.focus = true;
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) flags.current.focus = false;
      }}
    >
      <div className="relative mx-auto mt-2 h-[17.5rem] w-[74%] sm:h-[15.5rem] sm:w-[70%]" aria-live="polite">
        {agents.map((agent, i) => {
          const depth = order.indexOf(i);
          return (
            <motion.article
              key={agent.name}
              className="absolute inset-0"
              aria-hidden={depth !== 0}
              aria-roledescription="slide"
              aria-label={depth === 0 ? `${agent.name}, ${i + 1} of ${n}` : undefined}
              initial={false}
              animate={pose(depth, n, phase)}
              transition={{ duration: reduced ? 0 : DUR[phase], ease: EASE }}
              style={{ zIndex: n - depth, transformOrigin: "50% 120%" }}
            >
              <AgentFragment agent={agent} className="h-full outline-1 -outline-offset-1 outline-line-strong" />
            </motion.article>
          );
        })}
      </div>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-[5.5rem]">
        <p className="text-caption text-muted">
          <span className="font-semibold text-ink">{top.name}</span> &middot; {order[0] + 1} of {n}
        </p>
        <div className="flex gap-2">
          <button type="button" className="btn btn-sm btn-quiet bg-bg" onClick={prev}>
            Previous
          </button>
          <button type="button" className="btn btn-sm btn-quiet bg-bg" onClick={next}>
            Next
          </button>
          {/* Hidden under reduced motion, where there is no loop to pause. */}
          <button
            type="button"
            className="btn btn-sm btn-quiet bg-bg motion-reduce:hidden"
            aria-pressed={userPaused}
            onClick={() => {
              flags.current.user = !userPaused;
              setUserPaused(!userPaused);
            }}
          >
            {userPaused ? "Play" : "Pause"}
          </button>
        </div>
      </div>
    </section>
  );
}
