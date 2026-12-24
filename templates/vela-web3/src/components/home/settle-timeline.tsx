"use client";

import { useEffect, useRef } from "react";
import { settle } from "@/content/site";

/*
  How a transfer becomes final, drawn to time: the track fills from 0 to 940 ms once, in about
  the real 940 ms, when it scrolls into view. Without script, or with reduced motion, it is
  simply full. The three stages are a real ordered list placed under their moment on the track.
*/
export function SettleTimeline() {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) return; // already on screen: leave it full
    el.setAttribute("data-armed", "");
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          // one frame later, so the empty state paints before the transition starts
          requestAnimationFrame(() => el.setAttribute("data-played", ""));
          io.disconnect();
        }
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      el.removeAttribute("data-armed");
      el.removeAttribute("data-played");
    };
  }, []);

  return (
    <section className="shell band" aria-labelledby="settle-title">
      <div className="grid gap-x-8 gap-y-6 lg:grid-cols-12">
        <h2 id="settle-title" className="band-title lg:col-span-6">
          {settle.title}
        </h2>
        <p className="text-intro leading-[1.4] lg:col-span-5 lg:col-start-8 lg:max-w-[34ch] lg:self-end">{settle.intro}</p>
      </div>

      <div className="mt-(--space-2xl)">
        <div ref={track} className="track" role="presentation">
          <div className="track-fill" />
        </div>
        <ol className="mt-(--space-m) grid gap-y-8 md:grid-cols-3 md:gap-x-8">
          {settle.steps.map((s) => (
            <li key={s.title} className="relative md:text-left">
              <p className="font-heading text-[clamp(1.75rem,1.3rem+1.6vw,2.75rem)] font-semibold leading-none tracking-[-0.02em]">
                {s.title}
              </p>
              <p className="mt-2 text-caption font-semibold text-accent-text">{s.at}</p>
              <p className="mt-3 max-w-[32ch]">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
