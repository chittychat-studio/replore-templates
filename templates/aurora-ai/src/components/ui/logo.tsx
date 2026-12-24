import Link from "next/link";
import { MARK_ARCH, MARK_BAR, MARK_DOT, MARK_VIEWBOX } from "@/lib/mark";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";

/** The mark alone. The point inside the arch takes the accent. */
export function Mark({
  className,
  title,
  dotColor = "var(--accent-text)",
}: {
  className?: string;
  title?: string;
  /** CSS colour for the point; defaults to the accent. Pass "currentColor" for a one-colour mark. */
  dotColor?: string;
}) {
  const [x, y, w, h] = MARK_VIEWBOX;
  return (
    <svg
      viewBox={`${x} ${y} ${w} ${h}`}
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      focusable="false"
    >
      <path d={MARK_ARCH} fill="currentColor" />
      <path d={MARK_BAR} fill="currentColor" />
      <path d={MARK_DOT} style={{ fill: dotColor }} />
    </svg>
  );
}

/** Mark plus wordmark, linking home. */
export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn("inline-flex min-h-11 items-center gap-2.5 text-ink no-underline", className)}
      aria-label={`${site.name}, home`}
    >
      <Mark className="h-[1.05rem] w-auto" />
      <span className="font-heading text-[1.3125rem] font-semibold tracking-[-0.03em]">{site.name}</span>
    </Link>
  );
}
