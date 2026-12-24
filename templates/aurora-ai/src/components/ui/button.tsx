import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "quiet" | "ink" | "field" | "field-quiet";

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: "md" | "sm";
  className?: string;
};

/** A link styled as a button. Internal paths use next/link; mailto and hash links use <a>. */
export function ButtonLink({ href, children, variant = "primary", size = "md", className }: Props) {
  const classes = cn("btn", `btn-${variant}`, size === "sm" && "btn-sm", className);
  const inner = (
    <span className="btn-label">{children}</span>
  );
  if (href.startsWith("/") && !href.startsWith("//")) {
    return (
      <Link href={href} className={classes}>
        {inner}
      </Link>
    );
  }
  return (
    <a href={href} className={classes}>
      {inner}
    </a>
  );
}
