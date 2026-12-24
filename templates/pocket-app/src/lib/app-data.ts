/*
  app-data.ts: works out every derived figure in the app screens from the rows in
  src/config/site.ts, so a total, a "left" amount or a date shown on two screens is one value.
  Pure functions, safe on the server and in the browser. Dates use UTC so the server render and
  the browser agree whatever the visitor's time zone.
*/
import { site } from "@/config/site";

/* Formatting ------------------------------------------------------------------------------ */

const wholeMoney = new Intl.NumberFormat(site.locale, {
  style: "currency",
  currency: site.currency,
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});
const centMoney = new Intl.NumberFormat(site.locale, {
  style: "currency",
  currency: site.currency,
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
const plain = new Intl.NumberFormat(site.locale);

/** $1,240 (whole units). Negative values keep their sign. */
export const money = (n: number) => wholeMoney.format(n);
/** $4.99, or $0 for free. */
export const price = (n: number) => (n === 0 ? wholeMoney.format(0) : centMoney.format(n));
/** 2,140 */
export const count = (n: number) => plain.format(n);

const DAY = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTH = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTH_LONG = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function parseDay(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, (m || 1) - 1, d || 1));
}
function addDays(date: Date, days: number): Date {
  return new Date(date.getTime() + days * 86_400_000);
}
const dayMonth = (d: Date) => `${d.getUTCDate()} ${MONTH[d.getUTCMonth()]}`;

/* The weekly number ----------------------------------------------------------------------- */

/** Monthly take-home, minus bills, minus savings, spread over the year's weeks. Never negative. */
export function weeklyNumber(takeHome: number, bills: number, savings: number): number {
  const monthly = takeHome - bills - savings;
  if (!Number.isFinite(monthly) || monthly <= 0) return 0;
  return Math.round((monthly * 12) / 52);
}

/** The number with the sample calculator values: the figure the screens show by default. */
export const defaultWeekly = weeklyNumber(site.calculator.takeHome, site.calculator.bills, site.calculator.savings);

/* This week ------------------------------------------------------------------------------- */

export interface WeekState {
  number: number;
  spent: number;
  left: number;
  over: boolean;
  daysLeft: number;
  perDay: number;
  /** Seven entries from Monday; null for days still to come. */
  byDay: (number | null)[];
  maxDay: number;
  today: number;
  label: string;
  spentShare: number;
}

const weekStart = parseDay(site.app.weekStart);

export function weekState(number: number = defaultWeekly): WeekState {
  const { spentByDay, today } = site.app;
  const spent = spentByDay.reduce((a, b) => a + b, 0);
  const left = number - spent;
  const daysLeft = 7 - today; // today counts as a day left
  const byDay = Array.from({ length: 7 }, (_, i) => (i < spentByDay.length ? spentByDay[i] : null));
  const end = addDays(weekStart, 6);
  const sameMonth = end.getUTCMonth() === weekStart.getUTCMonth();
  const label = `${DAY[weekStart.getUTCDay()]} ${weekStart.getUTCDate()}${sameMonth ? "" : ` ${MONTH[weekStart.getUTCMonth()]}`} to ${DAY[end.getUTCDay()]} ${dayMonth(end)}`;
  return {
    number,
    spent,
    left,
    over: left < 0,
    daysLeft,
    perDay: left > 0 ? Math.floor(left / daysLeft) : 0,
    byDay,
    maxDay: Math.max(1, ...spentByDay),
    today,
    label,
    spentShare: number > 0 ? Math.min(1, spent / number) : 1,
  };
}

/* Jars ------------------------------------------------------------------------------------ */

export interface JarState {
  id: string;
  name: string;
  saved: number;
  goal: number;
  weekly: number;
  share: number;
  remaining: number;
  arrives: string;
  moves: { date: string; amount: number }[];
}

/** Arrival: the Sunday that ends this week, plus the weeks the remaining amount needs. */
export function jars(): JarState[] {
  const sunday = addDays(weekStart, 6);
  return site.app.jars.map((j) => {
    const remaining = Math.max(0, j.goal - j.saved);
    const weeks = j.weekly > 0 ? Math.ceil(remaining / j.weekly) : 0;
    const at = addDays(sunday, weeks * 7);
    const arrives = `${at.getUTCDate()} ${MONTH_LONG[at.getUTCMonth()]}${at.getUTCFullYear() !== sunday.getUTCFullYear() ? ` ${at.getUTCFullYear()}` : ""}`;
    return {
      id: j.id,
      name: j.name,
      saved: j.saved,
      goal: j.goal,
      weekly: j.weekly,
      share: j.goal > 0 ? Math.min(1, j.saved / j.goal) : 0,
      remaining,
      arrives,
      moves: j.moves,
    };
  });
}

/* Look back ------------------------------------------------------------------------------- */

export interface LookBack {
  label: string;
  number: number;
  total: number;
  difference: number;
  under: boolean;
  categories: { name: string; amount: number; usual: number; over: number }[];
  finding: string;
  history: { label: string; spent: number; over: boolean }[];
  weeksUnder: number;
  maxHistory: number;
}

export function lookBack(number: number = defaultWeekly): LookBack {
  const start = addDays(weekStart, -7);
  const end = addDays(weekStart, -1);
  const label = start.getUTCMonth() === end.getUTCMonth()
    ? `${start.getUTCDate()} to ${dayMonth(end)}`
    : `${dayMonth(start)} to ${dayMonth(end)}`;
  const categories = [...site.app.lastWeek.categories]
    .map((c) => ({ ...c, over: c.amount - c.usual }))
    .sort((a, b) => b.amount - a.amount);
  const total = categories.reduce((a, c) => a + c.amount, 0);
  const worst = categories.reduce<(typeof categories)[number] | null>(
    (w, c) => (c.over > 0 && (!w || c.over > w.over) ? c : w),
    null,
  );
  const finding = worst
    ? `${worst.name} ran ${money(worst.over)} over its usual.`
    : "Every category stayed at or under its usual.";
  const history = [...site.app.earlierWeeks, { label: dayMonth(start), spent: total }].map((h) => ({
    ...h,
    over: h.spent > number,
  }));
  return {
    label,
    number,
    total,
    difference: Math.abs(number - total),
    under: total <= number,
    categories,
    finding,
    history,
    weeksUnder: history.filter((h) => !h.over).length,
    maxHistory: Math.max(number, ...history.map((h) => h.spent)),
  };
}

/* Ratings --------------------------------------------------------------------------------- */

export function ratingSummary() {
  const dist = site.ratings.distribution; // five stars first
  const total = dist.reduce((a, b) => a + b, 0);
  const weighted = dist.reduce((a, n, i) => a + n * (5 - i), 0);
  const average = total > 0 ? weighted / total : 0;
  return {
    total,
    average: average.toFixed(1),
    rows: dist.map((n, i) => ({ stars: 5 - i, count: n, share: total > 0 ? n / total : 0 })),
  };
}
