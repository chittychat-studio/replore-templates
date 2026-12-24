"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { demo } from "@/config/site";
import type { DemoPassage, DemoQuestion, DemoSource } from "@/config/types";
import { Alert, Doc, SourceIcon } from "@/components/ui/icons";
import { Mark } from "@/components/ui/logo";
import { cn } from "@/lib/cn";

/*
  The live thing: a sample workspace you can question. Pick a question, Aurora "reads" for a
  moment, then answers with numbered citations; open any citation to read its passage with the
  words it relied on highlighted. One question has no answer in the sources, to show the
  not-found state. Everything is sample data from site.ts; nothing is sent anywhere.
*/

type Status = "idle" | "reading" | "done";

const sourceById = new Map<string, DemoSource>(demo.sources.map((s) => [s.id, s]));
const passageById = new Map<string, DemoPassage>(demo.passages.map((p) => [p.id, p]));

function citationsOf(q: DemoQuestion | undefined): string[] {
  if (!q?.answer) return [];
  const seen: string[] = [];
  for (const part of q.answer) if ("cite" in part && !seen.includes(part.cite)) seen.push(part.cite);
  return seen;
}

const kindIcon = { PDF: "pdf", DOC: "wiki", CSV: "sheet", WIKI: "wiki" } as const;

export function AskDemo() {
  const [questionId, setQuestionId] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [openCite, setOpenCite] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const question = demo.questions.find((q) => q.id === questionId);
  const cites = useMemo(() => citationsOf(question), [question]);
  const passage = openCite ? passageById.get(openCite) : undefined;
  const citedSources = new Set(cites.map((c) => passageById.get(c)?.sourceId));

  function ask(id: string) {
    window.clearTimeout(timer.current);
    const q = demo.questions.find((x) => x.id === id);
    setQuestionId(id);
    setOpenCite(null);
    setStatus("reading");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    timer.current = window.setTimeout(
      () => {
        setStatus("done");
        // Open the first citation so the passage panel shows what a citation leads to.
        const first = citationsOf(q)[0];
        setOpenCite(first ?? null);
      },
      reduced ? 200 : 950,
    );
  }

  return (
    <div data-ui className="ui rounded-panel bg-surface p-1.5 sm:p-2">
      {/* Window bar */}
      <div className="flex items-center justify-between gap-3 px-3 py-2.5 sm:px-4">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="grid size-7 shrink-0 place-items-center rounded-full bg-ink text-bg">
            <Mark className="h-2.5 w-auto" dotColor="currentColor" />
          </span>
          <span className="truncate font-semibold">{demo.workspace}</span>
          <span className="hidden ui-muted sm:inline">{demo.sources.length} sources</span>
        </div>
        <span className="shrink-0 rounded-full bg-bg px-2.5 py-1 text-[0.75rem] font-medium ui-muted">Sample workspace</span>
      </div>

      <div className="grid gap-1.5 lg:grid-cols-[15.5rem_minmax(0,1fr)_19rem] sm:gap-2">
        {/* Sources */}
        <aside aria-label={demo.sourcesHeading} className="rounded-[14px] bg-bg p-3 sm:p-4">
          <h3 className="font-body text-[0.8125rem] font-semibold tracking-normal ui-muted">{demo.sourcesHeading}</h3>
          <ul className="mt-2.5 grid gap-1 sm:grid-cols-3 lg:grid-cols-1">
            {demo.sources.map((s) => {
              const used = status === "done" && citedSources.has(s.id);
              return (
                <li
                  key={s.id}
                  className={cn(
                    "flex items-start gap-2.5 rounded-lg px-2 py-2 transition-colors duration-200",
                    used ? "bg-accent-wash" : "bg-transparent",
                  )}
                >
                  <SourceIcon name={kindIcon[s.kind]} size={18} className="mt-0.5 shrink-0" />
                  <span className="min-w-0">
                    <span className="block font-medium [overflow-wrap:anywhere]">{s.name}</span>
                    <span className="block text-[0.8125rem] ui-muted">{s.meta}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </aside>

        {/* Conversation */}
        <div className="flex min-h-[26rem] flex-col rounded-[14px] bg-bg p-4 sm:p-5">
          <div aria-live="polite" aria-busy={status === "reading"} className="flex-1">
            {!question ? (
              <div className="grid h-full place-content-center justify-items-center py-10 text-center">
                <Mark className="h-6 w-auto text-ink" />
                <p className="mt-4 max-w-[28ch] text-[0.9375rem] ui-muted">{demo.placeholder}</p>
              </div>
            ) : (
              <div key={question.id}>
                <p className="arrive ml-auto w-fit max-w-[88%] rounded-2xl rounded-br-md bg-surface-2 px-4 py-2.5 text-[0.9375rem]">
                  {question.question}
                </p>

                {status === "reading" ? (
                  <div className="mt-5 flex gap-3">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-ink text-bg">
                      <Mark className="h-2.5 w-auto" dotColor="currentColor" />
                    </span>
                    <div className="flex-1 pt-1">
                      <p className="ui-muted">{demo.readingLabel}</p>
                      <div className="mt-3 grid gap-2" aria-hidden="true">
                        <span className="reading-line w-[92%]" />
                        <span className="reading-line w-[78%]" />
                        <span className="reading-line w-[55%]" />
                      </div>
                    </div>
                  </div>
                ) : null}

                {status === "done" && question.answer ? (
                  <div className="arrive mt-5 flex gap-3">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-ink text-bg">
                      <Mark className="h-2.5 w-auto" dotColor="currentColor" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[0.9375rem] leading-[1.7] sm:text-base">
                        {question.answer.map((part, i) => {
                          if ("text" in part) return <span key={i}>{part.text}</span>;
                          const n = cites.indexOf(part.cite) + 1;
                          const p = passageById.get(part.cite);
                          const src = p ? sourceById.get(p.sourceId) : undefined;
                          return (
                            <button
                              key={i}
                              type="button"
                              className="cite"
                              aria-pressed={openCite === part.cite}
                              aria-label={`Citation ${n}: ${src?.name ?? "source"}, ${p?.location ?? ""}`}
                              onClick={() => setOpenCite(part.cite)}
                            >
                              {n}
                            </button>
                          );
                        })}
                      </p>
                      <ol className="mt-4 grid gap-1">
                        {cites.map((id, i) => {
                          const p = passageById.get(id);
                          const src = p ? sourceById.get(p.sourceId) : undefined;
                          return (
                            <li key={id}>
                              <button
                                type="button"
                                onClick={() => setOpenCite(id)}
                                aria-pressed={openCite === id}
                                className="group flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left transition-colors hover:bg-surface aria-pressed:bg-surface"
                              >
                                <span className="cite group-aria-pressed:bg-accent group-aria-pressed:text-accent-ink">{i + 1}</span>
                                <span className="min-w-0 flex-1 truncate">{src?.name}</span>
                                <span className="hidden shrink-0 ui-muted sm:inline">{p?.location.split(",")[0]}</span>
                              </button>
                            </li>
                          );
                        })}
                      </ol>
                    </div>
                  </div>
                ) : null}

                {status === "done" && !question.answer && question.notFound ? (
                  <div className="arrive mt-5 rounded-xl bg-surface p-4">
                    <p className="flex items-center gap-2 font-semibold">
                      <Alert size={17} className="text-accent-text" />
                      Not found in your sources
                    </p>
                    <p className="mt-2 leading-relaxed">{question.notFound.message}</p>
                    <p className="mt-2 leading-relaxed ui-muted">{question.notFound.suggestion}</p>
                  </div>
                ) : null}
              </div>
            )}
          </div>

          <div className="mt-6">
            <p className="text-[0.8125rem] font-medium ui-muted" id="demo-questions">
              Try a question
            </p>
            <ul className="mt-2 flex flex-wrap gap-2" aria-labelledby="demo-questions">
              {demo.questions.map((q) => (
                <li key={q.id}>
                  <button
                    type="button"
                    onClick={() => ask(q.id)}
                    aria-pressed={questionId === q.id}
                    className="min-h-10 rounded-full bg-surface px-3.5 py-2 text-left text-[0.875rem] font-medium transition-[background-color,color,transform] duration-200 ease-swift hover:bg-surface-2 active:scale-[0.97] aria-pressed:bg-ink aria-pressed:text-bg"
                  >
                    {q.question}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Passage */}
        <aside aria-label={demo.passageHeading} aria-live="polite" className="rounded-[14px] bg-bg p-4 sm:p-5">
          <h3 className="font-body text-[0.8125rem] font-semibold tracking-normal ui-muted">{demo.passageHeading}</h3>
          {passage ? <PassageView key={passage.id} passage={passage} /> : <p className="mt-3 ui-muted">{demo.passageEmpty}</p>}
        </aside>
      </div>
    </div>
  );
}

function PassageView({ passage }: { passage: DemoPassage }) {
  const src = sourceById.get(passage.sourceId);
  const at = passage.text.indexOf(passage.highlight);
  const before = at >= 0 ? passage.text.slice(0, at) : passage.text;
  const after = at >= 0 ? passage.text.slice(at + passage.highlight.length) : "";
  return (
    <div className="arrive mt-3">
      <p className="flex items-start gap-2 font-medium">
        <Doc size={16} className="mt-0.5 shrink-0" />
        <span className="min-w-0 [overflow-wrap:anywhere]">{src?.name}</span>
      </p>
      <p className="mt-1 text-[0.8125rem] ui-muted">{passage.location}</p>
      <blockquote className="mt-4 text-[0.9375rem] leading-[1.7]">
        {before}
        {at >= 0 ? <mark className="passage-mark">{passage.highlight}</mark> : null}
        {after}
      </blockquote>
    </div>
  );
}
