"use client";
/*
  CardDeck: the card shuffle (frontend-stack pattern), in the "A card for every pot" bento tile.
  A deck of pot cards fans out, closes, then the top card slides off and tucks under the deck,
  three times, then fans again. Motion (motion/react, useAnimate) drives every move; only
  transform animates, and the z-index change is a discrete step.

  - Wall-clock timing (setTimeout and Motion's own clock), ease-out cubic-bezier(.22,1,.36,1).
  - The loop pauses when the tab is hidden, the deck is off screen, the pointer is over it, focus
    is inside it, or Pause is pressed. Previous and Next always work.
  - Reduced motion: no loop and no fan; Previous and Next swap the top card at once; the Pause
    button is hidden in CSS (so server and client render the same markup).
  - Only the top card is exposed to assistive tech; a polite status line names it.
  - Without script the stack still shows (resting offsets are in CSS, globals.css "Card deck").
*/
import { useEffect, useRef, useState } from "react";
import { useAnimate, useReducedMotion } from "motion/react";
import { site } from "@/config/site";
import { SorrelMark } from "@/components/icons";

const T = { fan: 700, hold: 900, close: 550, slide: 420, tuck: 480, gap: 650 }; // ms
const EASE = [0.22, 1, 0.36, 1] as const;
const TUCKS = 3;

type Pose = { x: string; y: number; scale: number; rotate: number };
const rest = (d: number): Pose => ({ x: "0%", y: d * 8, scale: 1 - d * 0.035, rotate: 0 });
const fan = (d: number, n: number): Pose => {
  const spread = Math.min(44, 11 * (n - 1));
  return { x: "0%", y: d * 4, scale: 1 - d * 0.02, rotate: -spread / 2 + (spread / Math.max(1, n - 1)) * (n - 1 - d) };
};
const out = (dir: 1 | -1): Pose => ({ x: `${dir * 110}%`, y: -8, scale: 1, rotate: dir * 6 });
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

export function CardDeck() {
  const cards = site.deck;
  const n = cards.length;
  const reduce = useReducedMotion();
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const els = useRef<(HTMLElement | null)[]>([]);
  const order = useRef(cards.map((_, i) => i)); // order.current[0] is the top card
  const [top, setTop] = useState(0);
  const [paused, setPaused] = useState(false);
  const flags = useRef({ paused: false, hover: false, focus: false, visible: true, busy: false, alive: true });

  // Restack: z-index straight on the DOM (a discrete step), the exposed card through state.
  const restack = () =>
    order.current.forEach((c, depth) => {
      const el = els.current[c];
      if (el) el.style.zIndex = String(n - depth);
    });
  const layer = () => {
    restack();
    setTop(order.current[0]);
  };
  const move = (c: number, to: Pose, ms: number) => {
    const el = els.current[c];
    return el ? animate(el, to, { duration: ms / 1000, ease: EASE }) : Promise.resolve();
  };
  const settle = () => {
    layer();
    order.current.forEach((c, d) => move(c, rest(d), 0));
  };

  async function fanOutAndClose() {
    await Promise.all(order.current.map((c, d) => move(c, fan(d, n), T.fan)));
    await wait(T.hold);
    await Promise.all(order.current.map((c, d) => move(c, rest(d), T.close)));
  }

  async function tuck(dir: 1 | -1) {
    if (dir < 0) {
      // Previous: the bottom card slides out on the left and comes back on top.
      const c = order.current[n - 1];
      await move(c, out(-1), T.slide);
      order.current = [c, ...order.current.slice(0, -1)];
      layer();
      await Promise.all(order.current.map((card, d) => move(card, rest(d), T.tuck)));
      return;
    }
    const c = order.current[0];
    await move(c, out(1), T.slide);
    order.current = [...order.current.slice(1), c];
    layer(); // now underneath
    await Promise.all(order.current.map((card, d) => move(card, rest(d), T.tuck)));
  }

  const step = async (fn: () => Promise<void> | void) => {
    const f = flags.current;
    if (f.busy) return;
    f.busy = true;
    try {
      await fn();
    } finally {
      f.busy = false;
    }
  };

  const shift = (dir: 1 | -1) =>
    step(() => {
      if (!reduce) return tuck(dir);
      order.current = dir > 0 ? [...order.current.slice(1), order.current[0]] : [order.current[n - 1], ...order.current.slice(0, -1)];
      settle();
    });

  useEffect(() => {
    const f = flags.current;
    f.alive = true;
    restack();
    order.current.forEach((c, d) => move(c, rest(d), 0));
    const root = scope.current;
    const io = new IntersectionObserver(([e]) => {
      f.visible = e.isIntersecting;
    });
    if (root) io.observe(root);
    if (reduce) return () => io.disconnect();

    const canRun = () => f.alive && !f.paused && !f.hover && !f.focus && f.visible && !document.hidden;
    (async () => {
      while (f.alive) {
        if (!canRun() || f.busy) {
          await wait(250);
          continue;
        }
        await step(fanOutAndClose);
        for (let i = 0; i < TUCKS && f.alive; i++) {
          await wait(T.gap);
          if (!canRun()) break;
          await step(() => tuck(1));
        }
        await wait(T.gap);
      }
    })();
    return () => {
      f.alive = false;
      io.disconnect();
    };
    // The loop reads live flags from refs; it restarts only when reduced motion flips.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce]);

  const togglePause = () => {
    flags.current.paused = !flags.current.paused;
    setPaused(flags.current.paused);
  };

  const current = cards[top];

  return (
    <section
      className="deck"
      aria-roledescription="carousel"
      aria-label="Pot cards, sample"
      onPointerEnter={() => (flags.current.hover = true)}
      onPointerLeave={() => (flags.current.hover = false)}
      onFocus={() => (flags.current.focus = true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) flags.current.focus = false;
      }}
    >
      <div ref={scope} className="deck__stack">
        {cards.map((c, i) => (
          <article
            key={c.id}
            ref={(el) => {
              els.current[i] = el;
            }}
            className={`deck__card deck__card--${c.tone}`}
            style={{ zIndex: n - i }}
            aria-hidden={top !== i}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${n}`}
          >
            <div className="deck__row">
              <SorrelMark size={22} />
              <span className="deck__name">{c.name}</span>
            </div>
            <p className="deck__rule">{c.rule}</p>
            <p className="deck__num">
              <span className="sr-only">Card ending </span>
              <span aria-hidden="true">&bull;&bull;&bull;&bull; </span>
              {c.last4}
            </p>
          </article>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {`${current.name} card: ${current.rule}.`}
      </p>
      <div className="deck__controls">
        <button type="button" className="deck__btn" onClick={() => shift(-1)}>
          Previous
        </button>
        <button type="button" className="deck__btn deck__btn--pause" aria-pressed={paused} onClick={togglePause}>
          {paused ? "Play" : "Pause"}
        </button>
        <button type="button" className="deck__btn" onClick={() => shift(1)}>
          Next
        </button>
      </div>
    </section>
  );
}
