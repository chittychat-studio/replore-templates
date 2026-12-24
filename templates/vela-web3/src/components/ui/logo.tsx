/*
  The Vela mark: a solid centre on one tilted ring of seats, the hero scene drawn flat.
  Edit the wordmark text in src/content/site.ts (site.name).
*/
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={cn("shrink-0", className)} aria-hidden="true" focusable="false">
      <ellipse cx="16" cy="16" rx="14" ry="6.5" transform="rotate(-24 16 16)" fill="none" stroke="currentColor" strokeWidth="2.4" strokeDasharray="0.1 4.2" strokeLinecap="round" />
      <circle cx="16" cy="16" r="6.5" fill="currentColor" />
      <circle cx="27.2" cy="10.6" r="2.4" fill="var(--accent)" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Mark className="size-8" />
      <span className="font-heading text-[1.45rem] font-bold leading-none tracking-[-0.025em]">{site.name}</span>
    </span>
  );
}
