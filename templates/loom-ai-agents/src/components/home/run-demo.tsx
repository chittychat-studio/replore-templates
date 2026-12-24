"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { runDemo } from "@/config/site";
import type { DemoTask } from "@/config/types";
import { cn, formatSeconds } from "@/lib/cn";

/*
  The page's one live thing: run a sample task and watch it pass from agent to agent. Each step
  shows the tool it called and its time; one task hits a tool timeout and retries; two stop for
  a person and wait for your decision. All timing is wall-clock setTimeout, so it plays at the
  same pace on any machine.

  No layout shift: the server and the first client render are the same "ready" state, with every
  step of the task already in the log as a queued line. Running only changes how each line looks
  (opacity, the knot colour, the time column), never how many lines there are, and the outcome
  slot under the log keeps one height for every state it can show. Without script the queued
  plan still reads as the whole task.

  Motion (motion/react) animates the line states and the outcome swap: opacity and transform
  only, ease-out under 300 ms. `initial={false}` means the server HTML already shows the resting
  look, and MotionConfig follows the visitor's reduced-motion setting.
*/

type Phase = "idle" | "running" | "waiting" | "approved" | "returned" | "done";
type Line = "queued" | "working" | "failed" | "done";

/** How long a step "works" on screen: its logged time, compressed, within sensible bounds. */
const stepMs = (s: number) => Math.min(1500, Math.max(650, s * 420));
const EASE = [0.22, 1, 0.36, 1] as const;
const UI = { duration: 0.24, ease: EASE };
const enter = { initial: { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -4 }, transition: UI };

export function RunDemo() {
  const tasks = runDemo.tasks;
  const [taskId, setTaskId] = useState(tasks[0].id);
  const [phase, setPhase] = useState<Phase>("idle");
  const [done, setDone] = useState(0); // steps finished
  const [failing, setFailing] = useState(false); // current step showing its tool error
  const timers = useRef<number[]>([]);
  const task = tasks.find((t) => t.id === taskId) as DemoTask;
  const runNumber = 4813 + tasks.findIndex((t) => t.id === taskId);

  const clear = useCallback(() => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  }, []);
  useEffect(() => clear, [clear]);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  const start = () => {
    clear();
    setDone(0);
    setFailing(false);
    setPhase("running");
    let at = 350;
    task.steps.forEach((s, i) => {
      if (s.retry) {
        later(() => setFailing(true), at + 900);
        at += 900 + 1300;
        later(() => setFailing(false), at);
      }
      at += stepMs(s.seconds);
      later(() => setDone(i + 1), at);
    });
    later(() => setPhase(task.approval ? "waiting" : "done"), at + 250);
  };

  const pick = (id: string) => {
    if (id === taskId) return;
    clear();
    setTaskId(id);
    setPhase("idle");
    setDone(0);
    setFailing(false);
  };

  const lineState = (i: number): Line => {
    if (phase === "idle") return "queued";
    if (phase !== "running") return "done";
    if (i < done) return "done";
    if (i === done) return failing ? "failed" : "working";
    return "queued";
  };

  const total = task.steps.reduce((sum, s) => sum + s.seconds, 0);
  const finished = phase === "approved" || phase === "done" || phase === "returned";
  const knot: Record<Line, string> = {
    queued: "var(--surface-2)",
    working: "var(--accent)",
    failed: "var(--danger)",
    done: "var(--ink)",
  };

  return (
    <MotionConfig reducedMotion="user">
      <section id="run" aria-labelledby="run-title" className="band scroll-mt-(--header-h)">
        <div className="shell">
          <div className="grid gap-x-10 gap-y-5 lg:grid-cols-12 lg:items-end">
            <h2 id="run-title" data-reveal className="section-title lg:col-span-6">
              {runDemo.title}
            </h2>
            <p data-reveal className="text-intro leading-[1.42] text-muted lg:col-span-5 lg:col-start-8">
              {runDemo.lead}
            </p>
          </div>

          <div className="mt-(--space-xl) grid gap-6 lg:grid-cols-12">
            {/* The task and where it came from */}
            <div className="lg:col-span-5">
              <div role="group" aria-label="Sample tasks" className="grid gap-2">
                {tasks.map((t) => {
                  const on = t.id === taskId;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      aria-pressed={on}
                      onClick={() => pick(t.id)}
                      className={cn(
                        "flex min-h-14 items-center justify-between gap-4 rounded-panel px-5 text-left text-[1.0625rem] font-semibold transition-colors duration-200",
                        on ? "bg-ink text-bg" : "bg-surface text-ink hover:bg-surface-2",
                      )}
                    >
                      {t.label}
                      <span className={cn("text-caption font-medium", on ? "text-bg/70" : "text-muted")}>
                        {t.approval ? "Needs a person" : "Runs alone"}
                      </span>
                    </button>
                  );
                })}
              </div>

              <figure className="ui mt-6 rounded-panel bg-surface p-5">
                <figcaption className="flex flex-wrap items-baseline justify-between gap-2 text-muted">
                  <span>
                    From <span className="font-semibold text-ink">{task.from}</span>
                  </span>
                  <span className="ui-time">09:41</span>
                </figcaption>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.blockquote key={task.id} className="mt-3 text-[1.0625rem] leading-[1.5] text-ink" {...enter}>
                    &ldquo;{task.request}&rdquo;
                  </motion.blockquote>
                </AnimatePresence>
              </figure>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button type="button" className="btn btn-primary" onClick={start} disabled={phase === "running"}>
                  {phase === "idle" ? runDemo.start : runDemo.again}
                  <span aria-hidden="true" className="btn-arrow">
                    &rarr;
                  </span>
                </button>
                <p className="text-caption text-muted" aria-live="polite">
                  {phase === "running" ? "Running" : phase === "waiting" ? runDemo.waiting : null}
                </p>
              </div>
            </div>

            {/* The run log */}
            <div className="ui rounded-panel bg-surface p-3 sm:p-4 lg:col-span-7">
              <div className="ui-panel p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-semibold">
                    Run {runNumber} <span className="font-normal text-muted">&middot; {task.label}</span>
                  </p>
                  <StatusChip phase={phase} />
                </div>

                <ol className="thread-list mt-5 grid gap-1" aria-label="Run log">
                  {task.steps.map((s, i) => {
                    const st = lineState(i);
                    const showRetry = Boolean(s.retry) && (st === "failed" || st === "done");
                    return (
                      <motion.li
                        key={`${task.id}-${i}`}
                        className="rounded-panel py-2.5 pr-2"
                        data-line={st}
                        initial={false}
                        animate={{ opacity: st === "queued" ? 0.55 : 1 }}
                        transition={UI}
                        style={{ "--knot": knot[st], "--knot-ground": "var(--bg)" } as React.CSSProperties}
                      >
                        <div className="flex items-baseline justify-between gap-4">
                          <p>
                            <span
                              className="agent-tag mr-2"
                              style={{ "--tag": st === "working" ? "var(--accent)" : "var(--muted)" } as React.CSSProperties}
                            >
                              {s.agent}
                            </span>
                            <span className={st === "working" ? "text-muted" : undefined}>{s.action}</span>
                          </p>
                          <span className="ui-time shrink-0 text-muted">
                            {st === "working" || st === "failed" ? (
                              <span className="working-dots" aria-label="Working">
                                <i />
                                <i />
                                <i />
                              </span>
                            ) : st === "queued" ? (
                              "queued"
                            ) : (
                              formatSeconds(s.seconds)
                            )}
                          </span>
                        </div>
                        {s.tool ? <p className="ui-mono mt-1 text-muted">{s.tool}</p> : null}
                        {s.retry ? (
                          // Always in the layout so the log keeps its height; it shows once it happens.
                          <motion.p
                            className={cn("mt-1.5 font-semibold", st === "failed" ? "text-danger" : "text-muted")}
                            aria-hidden={!showRetry}
                            initial={false}
                            animate={{ opacity: showRetry ? 1 : 0 }}
                            transition={UI}
                          >
                            {st === "failed" ? "Tool timed out. Retrying." : s.retry}
                          </motion.p>
                        ) : null}
                      </motion.li>
                    );
                  })}
                </ol>

                {/* One slot with one height for every outcome, so nothing under it moves. */}
                <div className="mt-4 grid min-h-[12.5rem] content-start">
                  <AnimatePresence mode="wait" initial={false}>
                    {phase === "idle" || phase === "running" ? (
                      <motion.p key="pending" className="rounded-panel bg-surface px-4 py-6 text-center text-muted" {...enter}>
                        {phase === "idle" ? (
                          <>Nothing has run yet. Press &ldquo;{runDemo.start}&rdquo; to hand this task to the crew.</>
                        ) : (
                          <>
                            Step {Math.min(done + 1, task.steps.length)} of {task.steps.length}.{" "}
                            {task.approval ? "This task stops for a person at the end." : "This task can close on its own."}
                          </>
                        )}
                      </motion.p>
                    ) : null}

                    {task.approval && phase === "waiting" ? (
                      <motion.div key="approval" className="rounded-panel bg-accent-wash p-5" {...enter}>
                        <p className="text-caption font-semibold text-accent-text">{task.approval.rule}</p>
                        <p className="mt-2 text-[1.0625rem] font-semibold">{task.approval.title}</p>
                        <p className="mt-1 text-muted">{task.approval.detail}</p>
                        <div className="mt-4 flex flex-wrap gap-2">
                          <button type="button" className="btn btn-sm btn-ink" onClick={() => setPhase("approved")}>
                            {task.approval.approve}
                          </button>
                          <button type="button" className="btn btn-sm btn-quiet bg-bg" onClick={() => setPhase("returned")}>
                            {task.approval.sendBack}
                          </button>
                        </div>
                      </motion.div>
                    ) : null}

                    {finished ? (
                      <motion.div key={`result-${phase}`} className="rounded-panel bg-surface p-5" role="status" {...enter}>
                        <p className="text-caption font-semibold text-muted">
                          {phase === "returned" ? "Sent back" : phase === "approved" ? "Approved by you" : "Closed on its own"}
                        </p>
                        <p className="mt-2">{phase === "returned" ? task.returned : task.done}</p>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>

                <p className="mt-4 text-caption text-muted">
                  {task.steps.length} steps, {formatSeconds(total)} of agent time. Sample run.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

function StatusChip({ phase }: { phase: Phase }) {
  const map: Record<Phase, { label: string; cls: string }> = {
    idle: { label: "Ready", cls: "chip" },
    running: { label: "Running", cls: "chip chip-wash" },
    waiting: { label: "Waiting for you", cls: "chip chip-accent" },
    approved: { label: "Approved", cls: "chip" },
    returned: { label: "Sent back", cls: "chip" },
    done: { label: "Closed", cls: "chip" },
  };
  const s = map[phase];
  return <span className={s.cls}>{s.label}</span>;
}
