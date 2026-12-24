import type { CSSProperties } from "react";

/** Inline style with CSS custom properties, typed: vars({ "--index": 2 }, { fill: "red" }). */
export function vars(custom: Record<`--${string}`, string | number>, base: CSSProperties = {}): CSSProperties {
  return { ...base, ...custom } as CSSProperties;
}
