"use client";
/*
  ScreensCarousel: every app screen in a flat phone, on the sun field. A native scroll-snap
  track (swipe, trackpad, Shift+wheel and arrow keys all work without script), with previous
  and next buttons and a position counter added on top.
*/
import { useEffect, useRef, useState } from "react";
import { site } from "@/config/site";
import { PhoneFrame } from "@/components/phone-frame";

export function ScreensCarousel() {
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const total = site.screens.length;

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const items = Array.from(el.children) as HTMLElement[];
    const seen = new Map<Element, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) seen.set(e.target, e.intersectionRatio);
        // The first slide that is mostly in view is the current one.
        const first = items.findIndex((it) => (seen.get(it) ?? 0) >= 0.6);
        if (first >= 0) setIndex(first);
      },
      { root: el, threshold: [0, 0.6, 1] },
    );
    items.forEach((it) => io.observe(it));
    return () => io.disconnect();
  }, []);

  const go = (dir: -1 | 1) => {
    const el = track.current;
    if (!el) return;
    const items = Array.from(el.children) as HTMLElement[];
    const next = Math.max(0, Math.min(total - 1, index + dir));
    const target = items[next];
    if (!target) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pad = parseFloat(getComputedStyle(el).scrollPaddingInlineStart) || 0;
    el.scrollTo({ left: target.offsetLeft - pad, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section className="screens field-section" aria-labelledby="screens-title">
      <div className="shell screens__head">
        <div className="screens__intro">
          <h2 id="screens-title" className="screens__title">
            {site.screensHeading}
          </h2>
          <p className="screens__lead">{site.screensLead}</p>
        </div>
        <div className="screens__controls">
          <p className="screens__count" aria-live="polite">
            <span className="tabular">{index + 1}</span> of {total}
          </p>
          <button type="button" className="round-btn round-btn--text" onClick={() => go(-1)} disabled={index === 0} aria-label="Previous screen">
            Previous
          </button>
          <button type="button" className="round-btn round-btn--text" onClick={() => go(1)} disabled={index === total - 1} aria-label="Next screen">
            Next
          </button>
        </div>
      </div>
      <ul ref={track} className="screens__track" role="list" tabIndex={0} aria-label="App screens, scroll sideways">
        {site.screens.map((s, i) => (
          <li className="screens__slide" key={s.id} aria-roledescription="slide" aria-label={`${i + 1} of ${total}: ${s.title}`}>
            <PhoneFrame screen={s.id} />
            <div className="screens__caption">
              <h3>{s.title}</h3>
              <p>{s.caption}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
