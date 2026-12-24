"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";
import { animate, useReducedMotion } from "motion/react";
import { ecosystem, projects } from "@/content/site";
import terminal from "@/media/tollgate-terminal.webp";
import map from "@/media/remit-map.webp";
import phone from "@/media/harbor-phone.webp";
import stamp from "@/media/ledgerline-stamp.webp";

/*
  Featured apps as a card shuffle (the gallery's signature pattern, ported to Motion):
  the deck fans out, closes, then the top card slides off and tucks under the deck, three times,
  then fans again. Timed on the wall clock (ms below), transform only, ease-out.
  - The loop pauses when the tab is hidden, the deck is off screen, the pointer is over it, focus is
    inside it, or the Pause button is pressed. Previous and Next always work.
  - Reduced motion: no loop and no fan; Previous and Next swap the top card at once, and the Pause
    button is not shown.
  - Only the top card is exposed to assistive tech; the others are aria-hidden and inert. The status
    line names the top card, and is announced only while the deck is not moving by itself.
  Photos: Pixabay demo content, graded into the palette in CSS (see IMAGES.md).
*/

const PHOTOS: Record<(typeof ecosystem.featured)[number]["photo"], StaticImageData> = { terminal, map, phone, stamp };

const EASE = [0.22, 1, 0.36, 1] as const;
const T = { fan: 700, hold: 900, close: 550, slide: 420, tuck: 480, gap: 650 }; // ms
const TUCKS_PER_CYCLE = 3;

type Pose = { x: number; y: number; scale: number; rotate: number };
const rest = (d: number): Pose => ({ x: 0, y: d * 8, scale: 1 - d * 0.035, rotate: 0 });
const fan = (d: number, n: number): Pose => {
  const spread = Math.min(44, 11 * (n - 1));
  return { x: 0, y: d * 4, scale: 1 - d * 0.02, rotate: -spread / 2 + (spread / Math.max(1, n - 1)) * (n - 1 - d) };
};
const restCss = (d: number) => `translateY(${d * 8}px) scale(${1 - d * 0.035})`;
const wait = (ms: number) => new Promise<void>((r) => window.setTimeout(r, ms));

export function AppDeck() {
  const cards = ecosystem.featured.map((f) => ({ ...f, project: projects.find((p) => p.name === f.name) }));
  const n = cards.length;
  const reduce = useReducedMotion();
  const root = useRef<HTMLElement>(null);
  const els = useRef<Array<HTMLElement | null>>([]);
  const order = useRef<number[]>(cards.map((_, i) => i));
  const busy = useRef(false);
  const flags = useRef({ paused: false, hover: false, focus: false, visible: true });
  const [paused, setPaused] = useState(false);
  const [top, setTop] = useState(0);
  const status = useRef<HTMLParagraphElement>(null);

  // z-index and exposure follow the order; this is a discrete step, never animated.
  const layer = (announce = true) => {
    order.current.forEach((c, depth) => {
      const el = els.current[c];
      if (!el) return;
      el.style.zIndex = String(n - depth);
      el.setAttribute("aria-hidden", depth ? "true" : "false");
      el.inert = depth > 0;
    });
    if (announce) setTop(order.current[0]);
  };
  const run = (c: number, pose: Pose, ms: number) => {
    const el = els.current[c];
    return el ? animate(el, pose, { duration: ms / 1000, ease: EASE }).then(() => undefined) : Promise.resolve();
  };
  const place = (announce = true) => {
    layer(announce);
    return Promise.all(order.current.map((c, d) => run(c, rest(d), 0)));
  };
  const out = (c: number, dir: 1 | -1): Pose => {
    const el = els.current[c];
    const w = el?.offsetWidth ?? 320;
    const h = el?.offsetHeight ?? 400;
    return { x: dir * w * 1.1, y: -h * 0.04, scale: 1, rotate: dir * 6 };
  };

  async function fanOutAndClose() {
    await Promise.all(order.current.map((c, d) => run(c, fan(d, n), T.fan)));
    await wait(T.hold);
    await Promise.all(order.current.map((c, d) => run(c, rest(d), T.close)));
  }
  async function tuck(dir: 1 | -1) {
    if (dir < 0) {
      const c = order.current[n - 1];
      await run(c, out(c, -1), T.slide);
      order.current = [c, ...order.current.slice(0, -1)];
    } else {
      const c = order.current[0];
      await run(c, out(c, 1), T.slide);
      order.current = [...order.current.slice(1), c];
    }
    layer();
    await Promise.all(order.current.map((c, d) => run(c, rest(d), T.tuck)));
  }
  const step = async (fn: () => Promise<unknown>) => {
    if (busy.current) return;
    busy.current = true;
    try {
      await fn();
    } finally {
      busy.current = false;
    }
  };
  const go = (dir: 1 | -1) =>
    step(() => {
      if (!reduce) return tuck(dir);
      const o = order.current;
      order.current = dir > 0 ? [...o.slice(1), o[0]] : [o[n - 1], ...o.slice(0, -1)];
      return place();
    });

  // Sync Motion's transform state with the server-rendered resting stack, then run the loop.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let alive = true;
    void place(false);
    if (reduce) {
      status.current?.setAttribute("aria-live", "polite");
      return () => void (alive = false);
    }

    const f = flags.current;
    const enter = () => (f.hover = true);
    const leave = () => (f.hover = false);
    const focusIn = () => (f.focus = true);
    const focusOut = (e: FocusEvent) => (f.focus = el.contains(e.relatedTarget as Node | null));
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("focusin", focusIn);
    el.addEventListener("focusout", focusOut);
    const io = new IntersectionObserver(([e]) => (f.visible = e.isIntersecting));
    io.observe(el);
    const canRun = () => alive && !f.paused && !f.hover && !f.focus && f.visible && !document.hidden;

    (async () => {
      await wait(T.gap);
      while (alive) {
        if (!canRun() || busy.current) {
          await wait(250);
          continue;
        }
        await step(fanOutAndClose);
        for (let i = 0; i < TUCKS_PER_CYCLE && alive; i++) {
          await wait(T.gap);
          if (!canRun()) break;
          await step(() => tuck(1));
        }
        await wait(T.gap);
      }
    })();

    return () => {
      alive = false;
      io.disconnect();
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("focusin", focusIn);
      el.removeEventListener("focusout", focusOut);
    };
    // The loop reads refs only; it restarts when the reduced-motion setting changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce]);

  const togglePause = () => {
    flags.current.paused = !flags.current.paused;
    setPaused(flags.current.paused);
  };

  const shown = cards[top];
  return (
    <section ref={root} className="deck-wrap" aria-roledescription="carousel" aria-label={ecosystem.deckLabel}>
      <div className="deck">
        {cards.map((c, i) => (
          <article
            key={c.name}
            ref={(node) => {
              els.current[i] = node;
            }}
            className="deck-card"
            aria-roledescription="slide"
            aria-label={`${c.name}, ${i + 1} of ${n}`}
            aria-hidden={i === 0 ? "false" : "true"}
            style={{ zIndex: n - i, transform: restCss(i) }}
          >
            <div className="deck-photo">
              <Image src={PHOTOS[c.photo]} alt={c.alt} sizes="(min-width: 64rem) 22rem, 78vw" draggable={false} />
            </div>
            <div className="deck-body">
              <div className="flex items-center justify-between gap-3">
                <h3 className="deck-name">{c.name}</h3>
                <span className="pill">{c.project?.category}</span>
              </div>
              <p className="deck-summary">{c.project?.summary}</p>
              <p className="deck-figure">
                <span className="deck-figure-value">{c.figure}</span>
                <span className="deck-figure-label">{c.figureLabel}</span>
              </p>
            </div>
          </article>
        ))}
      </div>

      <div className="deck-controls">
        <button type="button" className="chip" onClick={() => go(-1)}>
          Previous
        </button>
        {/* Hidden in CSS under reduced motion, so the server and browser render the same buttons. */}
        <button type="button" className="chip deck-pause" aria-pressed={paused} onClick={togglePause}>
          {paused ? "Play" : "Pause"}
        </button>
        <button type="button" className="chip" onClick={() => go(1)}>
          Next
        </button>
      </div>
      <p ref={status} className="sr-only" aria-live={paused ? "polite" : "off"}>
        {shown.name}, {top + 1} of {n}
      </p>
    </section>
  );
}
