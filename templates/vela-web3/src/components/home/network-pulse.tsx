"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { hero } from "@/content/site";
import { formatWhole } from "@/lib/format";

/*
  Proof under the buttons: a small block explorer, the product shown in the first screen.
  - The block number advances once per block time, timed on the wall clock (it catches up after a
    hidden tab instead of drifting). Each new number rolls in with Motion.
  - The finality line is drawn once with anime.js (SVG line drawing), then holds still.
  - "Seats that signed it" counts up with the engine's count-up helper ([data-count]).
  - The latest transfer changes every third block, with Motion.
  One library per element. The server renders the first block and receipt, so hydration matches,
  and without script the panel is complete and still. Reduced motion: numbers change in place,
  nothing travels and the line is simply there.
  Every figure here is sample content from src/content/site.ts; wire your indexer in its place.
*/

const p = hero.pulse;
const EASE = [0.22, 1, 0.36, 1] as const;

// The finality sparkline, computed once: 160 x 40 units, 3 units of padding top and bottom.
const SPARK_W = 160;
const SPARK_H = 40;
const lo = Math.min(...p.finality) - 0.01;
const hi = Math.max(...p.finality) + 0.01;
const points = p.finality.map((v, i) => [
  (i / (p.finality.length - 1)) * SPARK_W,
  3 + (1 - (v - lo) / (hi - lo)) * (SPARK_H - 6),
]);
const SPARK_D = points.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
const [lastX, lastY] = points[points.length - 1];

export function NetworkPulse() {
  const reduce = useReducedMotion();
  const [block, setBlock] = useState(p.firstBlock);
  const line = useRef<SVGPathElement>(null);
  const dot = useRef<SVGCircleElement>(null);

  // Wall-clock block ticker.
  useEffect(() => {
    const start = Date.now();
    const id = window.setInterval(() => {
      const n = Math.floor((Date.now() - start) / p.blockMs);
      setBlock((b) => (b === p.firstBlock + n ? b : p.firstBlock + n));
    }, 200);
    return () => window.clearInterval(id);
  }, []);

  // anime.js draws the finality line once.
  useEffect(() => {
    const path = line.current;
    const end = dot.current;
    if (!path || !end) return;
    const show = () => {
      path.style.opacity = "1";
      end.style.opacity = "1";
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      show();
      return;
    }
    let gone = false;
    let stop: (() => void) | undefined;
    import("animejs")
      .then(({ createTimeline, svg }) => {
        if (gone) return;
        path.style.opacity = "1";
        const tl = createTimeline({ delay: 450 })
          .add(svg.createDrawable(path), { draw: ["0 0", "0 1"], duration: 1100, ease: "inOutQuad" })
          .add(end, { opacity: [0, 1], duration: 220, ease: "outQuad" });
        stop = () => tl.revert();
      })
      .catch(show);
    return () => {
      gone = true;
      stop?.();
      show();
    };
  }, []);

  const receipt = p.receipts[Math.floor((block - p.firstBlock) / 3) % p.receipts.length];
  // `animate` is the same with and without reduced motion, so the server render always matches.
  const roll = {
    initial: { opacity: 0, y: reduce ? "0%" : "70%" },
    animate: { opacity: 1, y: "0%" },
    exit: { opacity: 0, y: reduce ? "0%" : "-70%" },
  };

  return (
    <section className="pulse" aria-label={p.label}>
      <p className="pulse-head">
        <span className="status-dot" aria-hidden="true" />
        {p.label}
      </p>

      <dl className="pulse-grid">
        <div>
          <dt>{p.blockLabel}</dt>
          <dd className="pulse-figure pulse-roll">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.span
                key={block}
                className="inline-block"
                {...roll}
                transition={{ duration: 0.26, ease: EASE }}
              >
                {formatWhole(block)}
              </motion.span>
            </AnimatePresence>
          </dd>
        </div>
        <div>
          <dt>{p.finalityLabel}</dt>
          <dd className="flex items-end gap-3">
            <span className="pulse-figure">{p.finalityMedian}</span>
            <svg
              className="spark"
              viewBox={`-2 0 ${SPARK_W + 4} ${SPARK_H}`}
              width={SPARK_W / 2}
              height={SPARK_H / 2}
              aria-hidden="true"
              focusable="false"
            >
              <path ref={line} className="spark-line" d={SPARK_D} />
              <circle ref={dot} className="spark-dot" cx={lastX} cy={lastY} r="3.5" />
            </svg>
          </dd>
        </div>
        <div>
          <dt>{p.signedLabel}</dt>
          <dd className="pulse-figure">
            <span data-count>{p.signed}</span>
            <span className="pulse-of"> of {p.seats}</span>
          </dd>
        </div>
      </dl>

      <div className="pulse-receipt">
        <p className="pulse-receipt-label">{p.receiptLabel}</p>
        <div className="pulse-receipt-line">
          <AnimatePresence initial={false} mode="wait">
            <motion.p
              key={receipt.to}
              className="measure-none"
              initial={{ opacity: 0, y: reduce ? 0 : 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduce ? 0 : -6 }}
              transition={{ duration: 0.2, ease: EASE }}
            >
              <strong className="font-semibold">{receipt.amount}</strong> to <span className="pulse-addr">{receipt.to}</span>,{" "}
              {receipt.memo}. <span className="pulse-final">Final in {receipt.final}</span>
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
