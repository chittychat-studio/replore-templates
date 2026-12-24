"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type Sample = { lang: string; file: string; code: string };

/* A small highlighter for the three samples: comments, strings and a few keywords. */
const TOKENS =
  /((?<![:\w])\/\/.*$|^\s*#.*$)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\]|\\.)*'|`[^`]*`)|\b(import|from|const|let|await|new|use|fn|async|println|curl)\b/gm;

function highlight(code: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let i = 0;
  for (const m of code.matchAll(TOKENS)) {
    const at = m.index ?? 0;
    if (at > last) out.push(code.slice(last, at));
    const cls = m[1] ? "tok-c" : m[2] ? "tok-s" : "tok-k";
    out.push(
      <span key={i++} className={cls}>
        {m[0]}
      </span>,
    );
    last = at + m[0].length;
  }
  if (last < code.length) out.push(code.slice(last));
  return out;
}

/** Code samples in tabs (arrow keys move between them), with a copy button that confirms. */
export function CodeTabs({ samples }: { samples: Sample[] }) {
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState<"idle" | "done" | "failed">("idle");
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const id = useId();

  useEffect(() => {
    if (copied === "idle") return;
    const t = window.setTimeout(() => setCopied("idle"), 2000);
    return () => window.clearTimeout(t);
  }, [copied]);

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const n = samples.length;
    let next = -1;
    if (e.key === "ArrowRight") next = (active + 1) % n;
    else if (e.key === "ArrowLeft") next = (active - 1 + n) % n;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = n - 1;
    if (next < 0) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(samples[active].code);
      setCopied("done");
    } catch {
      setCopied("failed");
    }
  };

  const sample = samples[active];
  return (
    <div className="code-card">
      <div className="flex items-center justify-between gap-3 px-3 pt-3">
        <div role="tablist" aria-label="Language" className="flex flex-wrap gap-1">
          {samples.map((s, i) => (
            <button
              key={s.lang}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${id}-tab-${i}`}
              aria-selected={i === active}
              aria-controls={`${id}-panel`}
              tabIndex={i === active ? 0 : -1}
              className="tab"
              onClick={() => setActive(i)}
              onKeyDown={onKey}
            >
              {s.lang}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={copy}
          className={cn("tab", copied === "done" && "text-field-ink")}
          aria-label={`Copy the ${sample.lang} sample`}
        >
          {copied === "done" ? "Copied" : copied === "failed" ? "Select it" : "Copy"}
        </button>
        <span className="sr-only" role="status" aria-live="polite">
          {copied === "done" ? "Copied to the clipboard" : copied === "failed" ? "Copy failed. Select the code and copy it." : ""}
        </span>
      </div>
      <p className="measure-none px-(--space-m) pt-4 text-caption text-field-muted">{sample.file}</p>
      <pre id={`${id}-panel`} role="tabpanel" aria-labelledby={`${id}-tab-${active}`} tabIndex={0} className="min-h-[22rem]">
        <code>{highlight(sample.code)}</code>
      </pre>
    </div>
  );
}
