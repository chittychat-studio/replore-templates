import { store } from "@/config/store";

const money = new Intl.NumberFormat(store.locale, { style: "currency", currency: store.currency });
const moneyShort = new Intl.NumberFormat(store.locale, {
  style: "currency",
  currency: store.currency,
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

/** Cents to a price: 6800 -> "$68". Whole amounts drop the cents; others keep two places. */
export function formatMoney(cents: number): string {
  const value = Math.round(cents) / 100;
  return Number.isInteger(value) ? moneyShort.format(value) : money.format(value);
}

/** Always two decimal places, for totals: 6800 -> "$68.00". */
export function formatMoneyExact(cents: number): string {
  return money.format(Math.round(cents) / 100);
}

const pluralRules = new Intl.PluralRules(store.locale);
/** plural(1, "item", "items") -> "1 item"; plural(3, ...) -> "3 items". */
export function plural(n: number, one: string, other: string): string {
  return `${n.toLocaleString(store.locale)} ${pluralRules.select(n) === "one" ? one : other}`;
}

const dayFormat = new Intl.DateTimeFormat(store.locale, { weekday: "short", month: "short", day: "numeric" });
const longDate = new Intl.DateTimeFormat(store.locale, { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

export function formatDay(d: Date): string {
  return dayFormat.format(d);
}

/** An ISO date (yyyy-mm-dd) as "September 28, 2026", read in UTC so it never shifts a day. */
export function formatIsoDate(iso: string): string {
  return longDate.format(new Date(`${iso}T00:00:00Z`));
}
