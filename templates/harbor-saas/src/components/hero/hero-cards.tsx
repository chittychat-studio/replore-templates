"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { hero } from "@/config/site";

/*
  Two pieces of the real Harbor app laid over the ribbons, so the product is in the first screen:
  the next carrier cut-off counting down and an exception that needs a person. Motion (motion/react)
  brings them in after the headline, then the cut-off loses one order every few seconds (wall
  clock) until it has dropped six, and its bar fills to match. Transform and opacity only. Under
  reduced motion (MotionConfig reducedMotion="user" in the root layout) they fade in without
  travel and nothing ticks. The initial state is the same on server and client, so hydration
  never disagrees.

  They repeat what the lane counts and the demo app already say in text, so they are hidden from
  screen readers.
*/

const EASE = [0.22, 1, 0.36, 1] as const;
const TICK_MS = 4000;
const TICKS = 6;

export function HeroCards() {
  const reduce = useReducedMotion();
  const c = hero.cards.cutoff;
  const x = hero.cards.exception;
  const [left, setLeft] = useState(c.left);

  useEffect(() => {
    if (reduce) return;
    const start = performance.now();
    let hiddenFor = 0;
    let hiddenAt = 0;
    const onVis = () => {
      if (document.hidden) hiddenAt = performance.now();
      else if (hiddenAt) hiddenFor += performance.now() - hiddenAt;
    };
    document.addEventListener("visibilitychange", onVis);
    const id = window.setInterval(() => {
      if (document.hidden) return;
      const steps = Math.min(TICKS, Math.floor((performance.now() - start - hiddenFor) / TICK_MS));
      setLeft(c.left - steps);
      if (steps >= TICKS) window.clearInterval(id);
    }, 500);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [reduce, c.left]);

  const enter = (delay: number) => ({
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: EASE, delay },
  });

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[3]">
      <motion.div {...enter(0.55)} className="hero-card ui absolute left-0 top-[5%] w-[min(15.5rem,62%)] p-4">
        <div className="flex items-baseline justify-between gap-3">
          <span className="text-[0.8125rem] font-semibold text-muted">{c.title}</span>
          <span className="ui-num text-[0.8125rem] font-semibold">
            {c.carrier} {c.time}
          </span>
        </div>
        <p className="mt-3 flex items-baseline gap-2">
          <span className="ui-num font-heading text-[2.25rem] font-bold leading-none tracking-[-0.02em]">{left}</span>
          <span className="text-muted">
            of {c.total} {c.unit}
          </span>
        </p>
        <div className="mt-3 h-1.5 overflow-hidden bg-surface">
          <motion.div
            className="h-full origin-left bg-accent"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 - left / c.total }}
            transition={{ duration: 0.6, ease: EASE }}
          />
        </div>
      </motion.div>

      <motion.div {...enter(0.7)} className="hero-card ui absolute right-0 top-[40%] hidden w-[min(17.5rem,60%)] p-4 sm:block">
        <div className="flex items-center justify-between gap-3">
          <span className="chip" data-stage="held">
            Held
          </span>
          <span className="ui-num text-[0.8125rem] text-muted">{x.age}</span>
        </div>
        <p className="mt-2.5 font-semibold">{x.title}</p>
        <p className="mt-0.5 text-[0.8125rem] text-muted">
          <span className="ui-num font-semibold text-ink">{x.order}</span> · {x.owner}
        </p>
      </motion.div>
    </div>
  );
}
