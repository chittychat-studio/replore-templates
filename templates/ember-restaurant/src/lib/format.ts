/* Formatting shared by pages (build time) and scripts (in the browser). */

/** A price with the currency symbol, no pence when whole: 26 -> "£26", 9.5 -> "£9.50". */
export function money(value: number, locale: string, currency: string): string {
  const whole = Number.isInteger(value);
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(value);
}

/** The bare number with grouping, for prices printed beside a currency heading. */
export function amount(value: number, locale: string): string {
  return new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }).format(value);
}

/** "17:30" -> minutes since midnight. */
export function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return (h || 0) * 60 + (m || 0);
}

/** Minutes since midnight -> "17:30". */
export function fromMinutes(min: number): string {
  const h = Math.floor(min / 60) % 24;
  const m = min % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

/** A guest count with the right plural: 1 -> "1 guest", 4 -> "4 guests". */
export function guests(n: number, locale = "en-GB"): string {
  const rule = new Intl.PluralRules(locale).select(n);
  return `${n} ${rule === "one" ? "guest" : "guests"}`;
}
