/*
  format.ts: dates and money, written the same way everywhere on the site.
*/

/** "21 October 2026" from "2026-10-21", without time zone surprises. */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(Date.UTC(y ?? 1970, (m ?? 1) - 1, d ?? 1));
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(date);
}

/** "£2,750" from 2750 and "£". Whole units only. */
export function formatMoney(value: number, currency: string): string {
  return `${currency}${Math.round(value).toLocaleString("en-GB")}`;
}
