import Link from "next/link";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";

/**
 * The Harbor mark: a square bollard with two mooring lines, one path, currentColor, with the
 * orange tag on top. Replace the path with your own mark; keep it one filled shape.
 */
export function Mark({ className, tag = "var(--accent)" }: { className?: string; tag?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M4 12h24v4h-6v12H10V16H4z" />
      <path fill={tag} d="M10 4h12v6H10z" />
    </svg>
  );
}

export function Logo({ className, href = "/" }: { className?: string; href?: string }) {
  return (
    <Link
      href={href}
      className={cn("inline-flex min-h-11 items-center gap-2.5 font-heading text-[1.3125rem] font-bold tracking-[-0.02em] no-underline", className)}
      aria-label={`${site.name}, home`}
    >
      <Mark className="size-7" />
      <span aria-hidden="true">{site.name}</span>
    </Link>
  );
}
