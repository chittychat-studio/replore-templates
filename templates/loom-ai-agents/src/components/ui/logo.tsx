import Link from "next/link";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";

/*
  The sample mark: two warp threads and one weft thread passing over the first and under the
  second. Drawn in the ink with the weft in the accent. Replace with your own mark; app/icon.svg
  draws the same shapes for the browser tab (edit it by hand to match).
*/
export function Mark({ size = 26, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false" className={className}>
      {/* warp, left: drawn under the weft */}
      <rect x="7" y="3" width="6" height="26" rx="1.5" fill="currentColor" />
      {/* weft: over the left warp... */}
      <rect x="3" y="13" width="26" height="6" rx="1.5" fill="var(--accent)" />
      {/* ...and under the right warp */}
      <rect x="19" y="3" width="6" height="26" rx="1.5" fill="currentColor" />
      <rect x="17.5" y="13" width="1.5" height="6" fill="var(--bg)" />
      <rect x="25" y="13" width="1.5" height="6" fill="var(--bg)" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn("inline-flex min-h-11 items-center gap-2.5 text-ink no-underline", className)}
      aria-label={`${site.name}, home`}
    >
      <Mark />
      <span className="font-heading text-[1.4rem] leading-none font-normal tracking-[-0.015em]">{site.name}</span>
    </Link>
  );
}
