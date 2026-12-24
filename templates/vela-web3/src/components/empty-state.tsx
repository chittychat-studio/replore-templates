import { Mark } from "./ui/logo";

/** Shown when a search or filter leaves nothing: says why, and how to get results back. */
export function EmptyState({ text, action }: { text: string; action?: { label: string; onClick: () => void } }) {
  return (
    <div className="grid justify-items-start gap-4 rounded-[var(--radius-l)] bg-surface p-(--space-l)" role="status">
      <Mark className="size-10 text-muted" />
      <p className="max-w-[44ch] text-[1.125rem]">{text}</p>
      {action ? (
        <button type="button" className="btn btn-sm btn-ink" onClick={action.onClick}>
          {action.label}
        </button>
      ) : null}
    </div>
  );
}
