import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "quiet" | "ink" | "line";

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
  if (href.startsWith("/") && !href.startsWith("//")) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={classes}>
      {children}
    </a>
  );
}
