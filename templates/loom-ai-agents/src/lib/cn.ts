/** Join class names, skipping empty values. */
export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

/** Seconds as the product's log shows them: 0.8 s, 12 s, 3 min 12 s. */
export function formatSeconds(s: number): string {
  if (s < 10) return `${s.toFixed(1)} s`;
  if (s < 60) return `${Math.round(s)} s`;
  const m = Math.floor(s / 60);
  return `${m} min ${Math.round(s - m * 60)} s`;
}

/** Whole numbers with thousands separators, in the site's locale. */
export function formatCount(n: number): string {
  return new Intl.NumberFormat("en-US").format(n);
}
