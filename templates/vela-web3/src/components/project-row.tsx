import type { Project } from "@/content/site";

/** One app as a full-width row: name, what it does, its category and whether it is live. */
export function ProjectRow({ p }: { p: Project }) {
  return (
    <a
      href={p.href}
      className="group link-quiet grid gap-x-8 gap-y-2 rounded-[var(--radius-l)] px-(--space-s) py-(--space-s) text-ink transition-colors duration-200 hover:bg-surface sm:grid-cols-[minmax(0,13rem)_minmax(0,1fr)_auto] sm:items-baseline"
    >
      <span className="font-heading text-[1.5rem] font-semibold leading-tight tracking-[-0.015em]">{p.name}</span>
      <span className="text-muted">{p.summary}</span>
      <span className="flex items-center gap-3 sm:justify-end">
        <span className="text-caption text-muted">{p.category}</span>
        <span className={p.status === "Live" ? "pill pill-live" : "pill"}>{p.status}</span>
      </span>
    </a>
  );
}
