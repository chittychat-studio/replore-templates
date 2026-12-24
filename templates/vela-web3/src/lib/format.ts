/*
  Number and date formatting, fixed to one locale and the UTC calendar so the server render and the
  browser always agree (no hydration mismatch, no date that moves by time zone).
*/
const LOCALE = "en-US";

const whole = new Intl.NumberFormat(LOCALE, { maximumFractionDigits: 0 });
const compact = new Intl.NumberFormat(LOCALE, { notation: "compact", maximumFractionDigits: 2 });
const day = new Intl.DateTimeFormat(LOCALE, { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const month = new Intl.DateTimeFormat(LOCALE, { month: "short", year: "numeric", timeZone: "UTC" });

export const formatWhole = (n: number) => whole.format(n);
export const formatCompact = (n: number) => compact.format(n);
export const formatPercent = (n: number, digits = 1) => `${n.toFixed(digits)}%`;
export const formatDay = (iso: string) => day.format(new Date(`${iso}T00:00:00Z`));
export const formatMonth = (yearMonth: string) => month.format(new Date(`${yearMonth}-01T00:00:00Z`));
