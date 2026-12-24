"use client";
/*
  HeroPayment: the product in the hero. One invoice lands on the glass and splits into the three
  pots: the header and amount rise in, three branches draw from the payment to the tax, bills and
  pay rows, the rows follow, then the "split" chip. One anime.js v4 timeline (sequence and SVG
  line drawing), on the wall clock, played once.

  - The amounts come from site.hero.payment and the hero legend shares, worked out the same way
    as the split calculator (the pay row takes the remainder, so the three add up to the cent).
  - Without script, under reduced motion, or if the timeline never runs, everything is simply
    shown: the hidden start state is CSS behind `.js`, with a 3.4 s fail-safe (globals.css, "Hero
    payment").
*/
import { useEffect, useRef } from "react";
import { money, site } from "@/config/site";
import { SorrelMark } from "@/components/icons";

const ROW = 44; // px, one row; the branch drawing is laid out on the same grid

export function HeroPayment() {
  const root = useRef<HTMLDivElement>(null);
  const p = site.hero.payment;
  const legend = site.hero.legend;

  const parts = legend.map((l) => ({ ...l, value: Math.round(p.amount * l.share) / 100 }));
  const last = parts[parts.length - 1];
  last.value = Math.round((p.amount - parts.slice(0, -1).reduce((n, x) => n + x.value, 0)) * 100) / 100;

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let stop: (() => void) | undefined;
    let gone = false;
    import("animejs").then(({ createTimeline, stagger, svg, utils }) => {
      if (gone) return;
      const branches = svg.createDrawable(el.querySelectorAll(".pay__branch"));
      utils.set(branches, { draw: "0 0" });
      const tl = createTimeline({ delay: 650, defaults: { ease: "outExpo" } })
        .add(el.querySelectorAll('[data-seq="head"]'), {
          opacity: [0, 1],
          translateY: [10, 0],
          duration: 520,
          delay: stagger(70),
        })
        .add(el.querySelector(".pay__branches")!, { opacity: [0, 1], duration: 1 }, "-=120")
        .add(branches, { draw: ["0 0", "0 1"], duration: 640, ease: "inOutQuad", delay: stagger(130) }, "<")
        .add(
          el.querySelectorAll('[data-seq="row"]'),
          { opacity: [0, 1], translateX: [-10, 0], duration: 460, delay: stagger(130) },
          "<<+=320",
        )
        .add(el.querySelector('[data-seq="done"]')!, { opacity: [0, 1], scale: [0.94, 1], duration: 380 }, "-=80");
      stop = () => tl.revert();
    });
    return () => {
      gone = true;
      stop?.();
    };
  }, []);

  return (
    <div ref={root} className="pay" role="group" aria-label={`Sample payment: ${p.ref} from ${p.from}, split into three pots`}>
      <div className="pay__top" data-seq="head">
        <SorrelMark size={24} />
        <span className="pay__kind">Payment in</span>
        <span className="pay__when">{p.when}</span>
      </div>
      <p className="pay__from" data-seq="head">
        {p.from}, {p.ref}
      </p>
      <p className="pay__amount" data-seq="head">
        {money(p.amount, { cents: true })}
      </p>

      <div className="pay__split">
        <svg
          className="pay__branches"
          width="40"
          height={ROW * parts.length}
          viewBox={`0 0 40 ${ROW * parts.length}`}
          aria-hidden="true"
          focusable="false"
        >
          {parts.map((part, i) => {
            const y = ROW * i + ROW / 2;
            const d = `M7 0 V${y - 9} Q7 ${y} 16 ${y} H38`;
            return <path key={part.pot} className={`pay__branch pay__branch--${part.pot}`} d={d} />;
          })}
        </svg>
        <ul className="pay__rows" role="list">
          {parts.map((part) => (
            <li key={part.pot} className="pay__row" data-seq="row">
              <span className={`swatch pot-${part.pot}`} aria-hidden="true" />
              <span className="pay__pot">{part.label}</span>
              <span className="pay__share">{part.share}%</span>
              <span className="pay__value">{money(part.value, { cents: true })}</span>
            </li>
          ))}
        </ul>
      </div>

      <span className="chip chip--accent pay__done" data-seq="done">
        {p.done}
      </span>
    </div>
  );
}
