/*
  Pieces of the product, built in HTML and CSS from site.ts (no screenshots, no grey boxes).
  Each is a real-looking slice of the app: the home bento, the pinned story and the guardrails
  section use them. Replace them with your own product's UI, or screenshots at 2x in the same slots.
*/
import { crewSection, guardrails, howItWorks } from "@/config/site";
import { cn, formatCount } from "@/lib/cn";

type Props = { className?: string };

/** One agent on the roster: what it does, the tools it holds, how much it ran this week. */
export function AgentFragment({ agent, className }: Props & { agent: (typeof crewSection.roster)[number] }) {
  return (
    <div className={cn("ui ui-panel flex h-full flex-col p-5", className)}>
      <div className="flex items-center justify-between gap-3">
        <p className="agent-tag text-[1.0625rem]" style={{ "--tag": "var(--ink)" } as React.CSSProperties}>
          {agent.name}
        </p>
        <span className="chip">{agent.team}</span>
      </div>
      <p className="mt-3 text-muted">{agent.line}</p>
      <ul role="list" className="mt-auto flex flex-wrap gap-1.5 pt-5" aria-label={`${agent.name} tools`}>
        {agent.tools.map((t) => (
          <li key={t} className="chip bg-surface font-medium">
            {t}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-caption text-muted">
        <span className="font-semibold text-ink">{formatCount(agent.runs)}</span> runs this week
      </p>
    </div>
  );
}

/** A thread: one task's hand-offs, in order, with the person who signed it off. */
export function ThreadFragment({ className }: Props) {
  const t = crewSection.thread;
  return (
    <div className={cn("ui ui-panel p-5", className)}>
      <div className="flex items-center justify-between gap-3">
        <p className="font-semibold">{t.title}</p>
        <span className="chip">Closed</span>
      </div>
      <ol className="thread-list mt-4 grid gap-1.5">
        {t.lines.map((l, i) => (
          <li
            key={l.time}
            className="py-1"
            style={{ "--knot": i === t.lines.length - 1 ? "var(--accent)" : "var(--ink)" } as React.CSSProperties}
          >
            <span className="ui-time ui-mono mr-2 text-muted">{l.time}</span>
            <span className="font-semibold">{l.who}</span> <span className="text-muted">{l.text}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Daily spend for one agent against its limit. */
export function BudgetFragment({ className }: Props) {
  const b = crewSection.budget;
  const pct = Math.round((b.used / b.limit) * 100);
  return (
    <div className={cn("ui ui-panel p-5", className)}>
      <div className="flex items-baseline justify-between gap-3">
        <p className="font-semibold">
          Billing <span className="font-normal text-muted">&middot; {b.title}</span>
        </p>
        <p className="ui-time text-muted">
          <span className="font-semibold text-ink">
            {b.unit}
            {b.used.toFixed(2)}
          </span>{" "}
          of {b.unit}
          {b.limit}
        </p>
      </div>
      <div
        className="mt-4 h-3 overflow-hidden rounded-panel bg-surface-2"
        role="meter"
        aria-valuemin={0}
        aria-valuemax={b.limit}
        aria-valuenow={b.used}
        aria-label={`${b.title}: ${b.unit}${b.used} of ${b.unit}${b.limit}`}
      >
        <div className="h-full bg-ink" style={{ width: `${pct}%` }} />
      </div>
      <p className="mt-3 text-muted">{b.note}</p>
    </div>
  );
}

/** Step 1 of the story: the job brief and the plan Weft made from it. */
export function BriefFragment({ className }: Props) {
  const b = howItWorks.brief;
  return (
    <div className={cn("ui ui-panel p-5 sm:p-6", className)}>
      <p className="text-caption font-semibold text-muted">New job</p>
      <p className="mt-1 text-[1.125rem] font-semibold">{b.name}</p>
      <p className="mt-3 rounded-panel bg-surface p-4 leading-[1.55]">{b.text}</p>
      <p className="mt-5 text-caption font-semibold text-muted">Plan</p>
      <ol className="thread-list mt-2 grid gap-1">
        {b.plan.map((p, i) => (
          <li key={p} className="py-1" style={{ "--knot": i === b.plan.length - 1 ? "var(--accent)" : "var(--ink)" } as React.CSSProperties}>
            {p}
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Step 2: read, draft and write, tool by tool, for one agent. */
export function PermissionsFragment({ className }: Props) {
  const cols = ["read", "draft", "write"] as const;
  return (
    <div className={cn("ui ui-panel p-5 sm:p-6", className)}>
      <p className="text-caption font-semibold text-muted">Billing can</p>
      <table className="mt-3 w-full text-left">
        <thead>
          <tr className="text-muted">
            <th scope="col" className="pb-2 font-medium">
              Tool
            </th>
            {cols.map((c) => (
              <th key={c} scope="col" className="w-16 pb-2 text-center font-medium capitalize">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {howItWorks.permissions.map((row) => (
            <tr key={row.tool} className="[&>*]:py-2.5 [&:not(:last-child)>*]:border-b [&>*]:border-line">
              <th scope="row" className="font-semibold">
                {row.tool}
              </th>
              {cols.map((c) => (
                <td key={c} className="text-center">
                  {row[c] ? (
                    <span className="inline-grid h-6 min-w-9 place-items-center rounded-panel bg-ink px-1.5 text-caption font-semibold text-bg">Yes</span>
                  ) : (
                    <span className="inline-grid h-6 min-w-9 place-items-center rounded-panel bg-surface px-1.5 text-caption text-muted">No</span>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Step 3: sign-off rules. */
export function RulesFragment({ className }: Props) {
  return (
    <div className={cn("ui ui-panel p-5 sm:p-6", className)}>
      <p className="text-caption font-semibold text-muted">Sign-off rules</p>
      <ul role="list" className="mt-3 grid gap-2">
        {howItWorks.rules.map((r, i) => (
          <li key={r.when} className={cn("grid gap-1 rounded-panel p-4 sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:gap-3", i === 0 ? "bg-accent-wash" : "bg-surface")}>
            <span className="font-semibold">{r.when}</span>
            <span className="text-caption text-muted">stops for</span>
            <span>{r.then}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-caption text-muted">Approvers get a summary in chat or email and decide in one click.</p>
    </div>
  );
}

/** The guardrails section's audit log, set on the colour field. */
export function AuditFragment({ className }: Props) {
  return (
    <div className={cn("ui rounded-panel bg-field-step p-5 text-field-ink sm:p-6", className)}>
      <div className="flex items-center justify-between gap-3">
        <p className="font-semibold">Run 4790 &middot; audit log</p>
        <span className="text-caption text-field-muted">Kept 1 year</span>
      </div>
      <ol className="mt-4 grid gap-2">
        {guardrails.log.map((l) => (
          <li key={l.text} className="grid grid-cols-[auto_1fr] items-baseline gap-x-4 gap-y-1 sm:grid-cols-[auto_1fr_auto]">
            <span className="ui-time ui-mono text-field-muted">{l.time}</span>
            <span>{l.text}</span>
            <span
              className={cn(
                "col-start-2 w-fit rounded-panel px-2 py-0.5 text-caption font-semibold sm:col-start-3",
                l.tag === "Approved" ? "bg-accent text-accent-ink" : "bg-field text-field-ink",
              )}
            >
              {l.tag}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
