"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { quoteDeck, quotes } from "@/config/site";

/*
  Card shuffle (the gallery's signature pattern, ported to motion/react). The quote cards sit in
  a stack; the deck fans out, closes, then the top card slides off to the right and tucks under
  the deck, three times, then fans again, in a calm loop. Timing runs on the wall clock: each wait
  only counts time while the deck is not paused, so a slow device keeps the same pace.

  The loop pauses when the tab is hidden, the deck is off screen, the pointer is over it, focus is
  inside it, or the visitor presses Pause. Previous and Next always work; Previous brings the
  bottom card back to the top from the left. Under reduced motion there is no loop and no fan:
  Previous and Next swap the top card at once, and the Pause button is not shown.

  Only the top card is exposed to assistive technology; the deck is a polite live region.
  Only transform animates. The z-index change is a discrete step.
*/

type Phase = "rest" | "fan" | "slide";

const EASE = [0.22, 1, 0.36, 1] as const;
const T = { fan: 700, hold: 900, close: 550, gap: 650, slide: 420, tuck: 480 };
const TUCKS = 3;
const SPREAD = 26;

export function QuoteDeck() {
  const n = quotes.length;
  const reduce = useReducedMotion();
  const [order, setOrder] = useState(() => quotes.map((_, i) => i));
  const [phase, setPhase] = useState<Phase>("rest");
  const [ms, setMs] = useState(T.tuck);
  const [entering, setEntering] = useState<number | null>(null);
  const [userPaused, setUserPaused] = useState(false);

  const root = useRef<HTMLElement>(null);
  const flags = useRef({ user: false, hover: false, focus: false, hidden: false, offscreen: true });
  const paused = useRef(true);
  const busy = useRef(false);

  const sync = useCallback(() => {
    const f = flags.current;
    paused.current = f.user || f.hover || f.focus || f.hidden || f.offscreen;
  }, []);

  const go = useCallback((p: Phase, duration: number) => {
    setMs(duration);
    setPhase(p);
  }, []);

  // Pause sources: tab visibility and the deck's place on screen.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const onVis = () => {
      flags.current.hidden = document.hidden;
      sync();
    };
    const io = new IntersectionObserver(([e]) => {
      flags.current.offscreen = !e.isIntersecting;
      sync();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", onVis);
    onVis();
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [sync]);

  // The loop. Waits count wall-clock time only while not paused.
  useEffect(() => {
    if (reduce) return;
    let cancelled = false;
    const timers = new Set<number>();
    const wait = (duration: number) =>
      new Promise<void>((resolve) => {
        let remaining = duration;
        let last = performance.now();
        const tick = () => {
          timers.delete(id);
          if (cancelled) return resolve();
          const now = performance.now();
          if (!paused.current && !busy.current) remaining -= now - last;
          last = now;
          if (remaining <= 0) resolve();
          else id = window.setTimeout(tick, Math.min(remaining, 100));
          timers.add(id);
        };
        let id = window.setTimeout(tick, Math.min(remaining, 100));
        timers.add(id);
      });

    (async () => {
      await wait(T.gap);
      while (!cancelled) {
        go("fan", T.fan);
        await wait(T.fan + T.hold);
        if (cancelled) break;
        go("rest", T.close);
        await wait(T.close + T.gap);
        for (let k = 0; k < TUCKS && !cancelled; k++) {
          go("slide", T.slide);
          await wait(T.slide);
          if (cancelled) break;
          setOrder((o) => [...o.slice(1), o[0]]);
          go("rest", T.tuck);
          await wait(T.tuck + T.gap);
        }
      }
    })();
    return () => {
      cancelled = true;
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [reduce, go]);

  const next = () => {
    if (busy.current) return;
    if (reduce) {
      setOrder((o) => [...o.slice(1), o[0]]);
      return;
    }
    busy.current = true;
    go("slide", T.slide);
    window.setTimeout(() => {
      setOrder((o) => [...o.slice(1), o[0]]);
      go("rest", T.tuck);
      window.setTimeout(() => (busy.current = false), T.tuck);
    }, T.slide);
  };

  const previous = () => {
    if (busy.current) return;
    if (reduce) {
      setOrder((o) => [o[n - 1], ...o.slice(0, n - 1)]);
      return;
    }
    busy.current = true;
    go("rest", T.tuck);
    setEntering(order[n - 1]);
    setOrder((o) => [o[n - 1], ...o.slice(0, n - 1)]);
    window.setTimeout(() => {
      setEntering(null);
      busy.current = false;
    }, T.slide + T.tuck);
  };

  const togglePause = () => {
    const v = !userPaused;
    setUserPaused(v);
    flags.current.user = v;
    sync();
  };

  const pose = (depth: number, index: number) => {
    const rest = { x: "0%", y: depth * 8, scale: 1 - depth * 0.035, rotate: 0 };
    if (entering === index) return { x: ["-110%", "0%"], y: 0, scale: 1, rotate: [-6, 0] };
    if (phase === "fan") return { ...rest, rotate: (depth - (n - 1) / 2) * (SPREAD / (n - 1)) };
    if (phase === "slide" && depth === 0) return { x: "110%", y: -12, scale: 1, rotate: 6 };
    return rest;
  };

  const top = order[0];

  return (
    <section
      ref={root}
      aria-roledescription="carousel"
      aria-label={quoteDeck.label}
      className="quote-deck"
      onPointerEnter={() => {
        flags.current.hover = true;
        sync();
      }}
      onPointerLeave={() => {
        flags.current.hover = false;
        sync();
      }}
      onFocus={() => {
        flags.current.focus = true;
        sync();
      }}
      onBlur={(e) => {
        if (e.currentTarget.contains(e.relatedTarget as Node | null)) return;
        flags.current.focus = false;
        sync();
      }}
    >
      <div className="relative h-[19rem] sm:h-[16rem]" aria-live="polite">
        {order.map((index, depth) => {
          const q = quotes[index];
          return (
            <motion.figure
              key={q.name}
              className="quote-card ui absolute inset-0 flex flex-col p-6 sm:p-8"
              style={{ zIndex: n - depth }}
              initial={false}
              animate={pose(depth, index)}
              transition={{ duration: reduce ? 0 : (entering === index ? T.slide + T.tuck : ms) / 1000, ease: EASE }}
              aria-hidden={index === top ? undefined : true}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${n}`}
            >
              <blockquote className="flex-1">
                <p className="text-intro leading-[1.4]">{q.text}</p>
              </blockquote>
              <figcaption className="mt-6 text-caption">
                <span className="font-semibold">{q.name}</span>
                <span className="text-muted">
                  {" "}
                  · {q.role}, {q.company}
                </span>
              </figcaption>
            </motion.figure>
          );
        })}
      </div>

      <div className="relative z-10 mt-[88px] flex flex-wrap items-center gap-2">
        <button type="button" className="btn btn-quiet btn-sm bg-bg" onClick={previous}>
          {quoteDeck.previous}
        </button>
        {/* Hidden by CSS under reduced motion (no loop to pause), so server and client markup match. */}
        <button type="button" className="btn btn-quiet btn-sm bg-bg motion-reduce:hidden" onClick={togglePause}>
          {userPaused ? quoteDeck.play : quoteDeck.pause}
        </button>
        <button type="button" className="btn btn-quiet btn-sm bg-bg" onClick={next}>
          {quoteDeck.next}
        </button>
      </div>
    </section>
  );
}
