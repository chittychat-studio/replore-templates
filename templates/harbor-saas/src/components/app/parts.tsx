"use client";

/*
  Small pieces of the Harbor app, shared by the demo app at /app and by the product views on the
  marketing pages, so the site always shows the real interface and never a screenshot.
*/
import Link from "next/link";
import { app, exceptions, lanes, stageLabels } from "@/config/site";
import type { Stage } from "@/config/types";
import { formatNumber } from "@/lib/format";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";
import { vars } from "@/lib/vars";

export function StageChip({ stage }: { stage: Stage }) {
  return (
    <span className="chip" data-stage={stage}>
      {stageLabels[stage]}
    </span>
  );
}

/** Lane counts: received, picking, packed, dispatched. */
export function LaneCounts({ className }: { className?: string }) {
  return (
    <ul role="list" className={cn("grid grid-cols-2 gap-3 xl:grid-cols-4", className)}>
      {lanes.map((l) => {
        const up = l.delta.startsWith("+");
        return (
          <li key={l.stage} className="ui-panel p-4">
            <div className="flex items-center justify-between gap-2">
              <StageChip stage={l.stage} />
              <span className={cn("ui-num text-[0.8125rem] font-semibold", up ? "text-ok" : "text-muted")}>
                {l.delta}
                <span className="sr-only"> against yesterday</span>
              </span>
            </div>
            <div className="mt-4 flex items-end justify-between gap-3">
              <p className="ui-num font-heading text-[2rem] font-semibold leading-none tracking-[-0.02em]">{formatNumber(l.count)}</p>
              <Spark values={l.trend} hot={l.stage === "dispatched"} />
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/** The last seven hours as a small line, so each count shows which way it is moving. */
function Spark({ values, hot = false }: { values: number[]; hot?: boolean }) {
  const W = 72;
  const H = 28;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const pts = values.map((v, i) => `${((i / (values.length - 1)) * W).toFixed(1)},${(H - 2 - ((v - min) / span) * (H - 4)).toFixed(1)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} className="shrink-0" aria-hidden="true" focusable="false">
      <polyline points={pts} fill="none" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" style={{ stroke: hot ? "var(--accent)" : "var(--muted)" }} />
    </svg>
  );
}

/** Dispatched per hour: today as solid bars, last week as a quiet bar behind. Drawn in SVG. */
export function Throughput({ className }: { className?: string }) {
  const data = app.overview.throughput;
  const max = Math.max(...data.flatMap((d) => [d.today, d.last]));
  const W = 560;
  const H = 200;
  const slot = W / data.length;
  const bar = slot * 0.36;
  const total = data.reduce((s, d) => s + d.today, 0);
  const peak = data.reduce((best, d, i) => (d.today > data[best].today ? i : best), 0);
  return (
    <section className={cn("ui-panel p-5", className)} aria-labelledby="throughput-title" data-reveal="fade">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 id="throughput-title" className="font-body text-[0.9375rem] font-semibold tracking-normal">
          {app.overview.throughputTitle}
        </h3>
        <p className="text-[0.8125rem] text-muted">{app.overview.throughputNote}</p>
      </div>
      <svg viewBox={`0 -34 ${W} ${H + 58}`} className="mt-4 w-full" role="img" aria-label={`${formatNumber(total)} orders dispatched so far today, sample data.`}>
        {data.map((d, i) => {
          const x = i * slot + slot / 2;
          const hl = (d.last / max) * H;
          const ht = (d.today / max) * H;
          return (
            <g key={d.hour}>
              <rect className="bar" style={vars({ "--i": i }, { fill: "var(--surface-2)" })} x={x - bar - 1} y={H - hl} width={bar} height={hl} />
              <rect className="bar" style={vars({ "--i": i }, { fill: "var(--accent)" })} x={x + 1} y={H - ht} width={bar} height={Math.max(ht, 0)} />
              {i === peak ? (
                <g aria-hidden="true">
                  <rect x={x + 1 + bar / 2 - 34} y={H - ht - 30} width={68} height={22} rx={3} style={{ fill: "var(--ink)" }} />
                  <text x={x + 1 + bar / 2} y={H - ht - 15} textAnchor="middle" style={{ fill: "var(--bg)", fontSize: 12, fontWeight: 600 }}>
                    {app.overview.peakLabel} {d.today}
                  </text>
                </g>
              ) : null}
              <text x={x} y={H + 18} textAnchor="middle" style={{ fill: "var(--muted)", fontSize: 12 }}>
                {d.hour}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="mt-3 flex gap-5 text-[0.8125rem] text-muted">
        <span className="inline-flex items-center gap-2">
          <span className="size-2.5 bg-accent" aria-hidden="true" /> Today
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="size-2.5 bg-surface-2" aria-hidden="true" /> Last week
        </span>
      </div>
    </section>
  );
}

/** Carrier cut-offs with how many orders still have to make each one. */
export function Cutoffs({ className }: { className?: string }) {
  return (
    <section className={cn("ui-panel p-5", className)} aria-labelledby="cutoffs-title">
      <h3 id="cutoffs-title" className="font-body text-[0.9375rem] font-semibold tracking-normal">
        {app.overview.cutoffTitle}
      </h3>
      <ul role="list" className="mt-4 grid gap-4">
        {app.overview.cutoffs.map((c) => {
          const done = 1 - c.left / c.total;
          return (
            <li key={c.carrier}>
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-semibold">
                  {c.carrier} <span className="ui-num font-normal text-muted">{c.time}</span>
                </span>
                <span className="ui-num text-[0.8125rem] text-muted">
                  {c.left} of {c.total} to go
                </span>
              </div>
              <div className="mt-2 h-2 bg-surface" aria-hidden="true">
                <div className="h-full bg-ink" style={{ width: `${Math.round(done * 100)}%` }} />
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** Held orders that need a person. */
export function Exceptions({ className, linked = true }: { className?: string; linked?: boolean }) {
  return (
    <section className={cn("ui-panel p-5", className)} aria-labelledby="exceptions-title">
      <h3 id="exceptions-title" className="flex items-center gap-2 font-body text-[0.9375rem] font-semibold tracking-normal">
        {app.overview.exceptionsTitle}
        <span className="chip chip-plain ui-num" data-stage="held">
          {exceptions.length}
        </span>
      </h3>
      <ul role="list" className="mt-3 grid">
        {exceptions.map((e, i) => (
          <li key={e.order} className={cn("flex items-start gap-3 py-3", i > 0 && "border-t border-line")}>
            <span className="mt-1.5 size-2.5 shrink-0 bg-danger" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <p className="font-semibold">{e.title}</p>
              <p className="mt-0.5 text-[0.8125rem] text-muted">
                {linked ? (
                  <Link href={`/app/orders/${e.order}`} className="ui-num font-semibold text-ink">
                    {e.order}
                  </Link>
                ) : (
                  <span className="ui-num font-semibold text-ink">{e.order}</span>
                )}
                {" · "}
                {e.owner} · {e.age}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

/**
 * Share of orders that made their cut-off today, as a ring. Motion draws the ring once when it
 * scrolls into view (pathLength, so only the stroke's dash moves); reduced motion shows it full.
 */
export function OnTime({ className }: { className?: string }) {
  const o = app.overview.onTime;
  const reduce = useReducedMotion();
  const R = 26;
  return (
    <section className={cn("ui-panel flex items-center gap-5 p-5", className)} aria-labelledby="ontime-title">
      <svg viewBox="0 0 64 64" width={72} height={72} className="shrink-0 -rotate-90" aria-hidden="true" focusable="false">
        <circle cx={32} cy={32} r={R} fill="none" strokeWidth={8} style={{ stroke: "var(--surface-2)" }} />
        <motion.circle
          cx={32}
          cy={32}
          r={R}
          fill="none"
          strokeWidth={8}
          style={{ stroke: "var(--accent)" }}
          initial={{ pathLength: o.value / 100 }}
          whileInView={reduce ? undefined : { pathLength: [0, o.value / 100] }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div>
        <h3 id="ontime-title" className="font-body text-[0.9375rem] font-semibold tracking-normal">
          {app.overview.onTimeTitle}
        </h3>
        <p className="ui-num mt-1 font-heading text-[2rem] font-semibold leading-none tracking-[-0.02em]">{o.value}%</p>
        <p className="mt-1 text-[0.8125rem] text-muted">
          {o.note}. {o.target}.
        </p>
      </div>
    </section>
  );
}
