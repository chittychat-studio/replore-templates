/*
  content.ts: lookups over the data files, used by pages and components. No content lives here.
*/
import { event, rooms, tracks } from "../data/event";
import { sessions } from "../data/sessions";
import { speakers } from "../data/speakers";
import type { DayNumber, EventDay, Session, SessionFormat, Speaker } from "../data/types";

/* Time ----------------------------------------------------------------------------------- */

const pad = (n: number) => String(n).padStart(2, "0");

export function minutes(clock: string): number {
  const [h = "0", m = "0"] = clock.split(":");
  return Number(h) * 60 + Number(m);
}

export function dayInfo(day: DayNumber): EventDay {
  const d = event.days.find((x) => x.day === day);
  if (!d) throw new Error(`No day ${day} in event.days`);
  return d;
}

/** Exact instant of a clock time on an event day, as an ISO string with the event's offset. */
export function isoAt(day: DayNumber, clock: string): string {
  const [h = "0", m = "0"] = clock.split(":");
  return `${dayInfo(day).date}T${pad(Number(h))}:${pad(Number(m))}:00${event.utcOffset}`;
}

export const sessionStart = (s: Session) => isoAt(s.day, s.start);
export const sessionEnd = (s: Session) => isoAt(s.day, s.end);
export const durationMin = (s: Session) => minutes(s.end) - minutes(s.start);

/** "Thursday 15 April" in English, read in the event's own time zone. */
export function dayLabel(day: DayNumber, opts: { year?: boolean; short?: boolean } = {}): string {
  const d = new Date(`${dayInfo(day).date}T12:00:00${event.utcOffset}`);
  return new Intl.DateTimeFormat("en-GB", {
    weekday: opts.short ? "short" : "long",
    day: "numeric",
    month: opts.short ? "short" : "long",
    year: opts.year ? "numeric" : undefined,
    timeZone: event.timezone,
  }).format(d);
}

/** "15 and 16 April 2027", from the first and last day. */
export function dateRangeLabel(): string {
  const first = event.days[0];
  const last = event.days[event.days.length - 1];
  if (!first || !last) return "";
  const a = new Date(`${first.date}T12:00:00${event.utcOffset}`);
  const b = new Date(`${last.date}T12:00:00${event.utcOffset}`);
  const fmt = (d: Date, o: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("en-GB", { ...o, timeZone: event.timezone }).format(d);
  if (first.date === last.date) return fmt(a, { day: "numeric", month: "long", year: "numeric" });
  const sameMonth = first.date.slice(0, 7) === last.date.slice(0, 7);
  return sameMonth
    ? `${fmt(a, { day: "numeric" })} and ${fmt(b, { day: "numeric", month: "long", year: "numeric" })}`
    : `${fmt(a, { day: "numeric", month: "long" })} to ${fmt(b, { day: "numeric", month: "long", year: "numeric" })}`;
}

/** "15–16 Apr" style short range for tight spots (uses an en dash, as typography wants). */
export function dateRangeShort(): string {
  const first = event.days[0];
  const last = event.days[event.days.length - 1];
  if (!first || !last) return "";
  const a = new Date(`${first.date}T12:00:00${event.utcOffset}`);
  const b = new Date(`${last.date}T12:00:00${event.utcOffset}`);
  const day = (d: Date) => new Intl.DateTimeFormat("en-GB", { day: "numeric", timeZone: event.timezone }).format(d);
  const month = new Intl.DateTimeFormat("en-GB", { month: "long", timeZone: event.timezone }).format(b);
  return `${day(a)}–${day(b)} ${month}`;
}

/* Lookups -------------------------------------------------------------------------------- */

const speakerMap = new Map(speakers.map((s) => [s.slug, s]));

export function speaker(slug: string): Speaker {
  const s = speakerMap.get(slug);
  if (!s) throw new Error(`Unknown speaker "${slug}" in sessions.ts`);
  return s;
}

export const roomName = (id: string) => rooms.find((r) => r.id === id)?.name ?? id;
export const trackOf = (id?: string) => tracks.find((t) => t.id === id);

const FORMAT_LABEL: Record<SessionFormat, string> = {
  keynote: "Keynote",
  talk: "Talk",
  workshop: "Workshop",
  panel: "Panel",
  break: "Break",
};
export const formatLabel = (f: SessionFormat) => FORMAT_LABEL[f];

export const bySchedule = (a: Session, b: Session) =>
  a.day - b.day ||
  minutes(a.start) - minutes(b.start) ||
  rooms.findIndex((r) => r.id === a.room) - rooms.findIndex((r) => r.id === b.room);

/** Every session that gets a page and a calendar file. */
export const programme = (): Session[] => sessions.filter((s) => s.format !== "break").sort(bySchedule);

export const sessionsFor = (slug: string): Session[] =>
  sessions.filter((s) => s.speakers.includes(slug)).sort(bySchedule);

export const sessionsOnDay = (day: DayNumber): Session[] => sessions.filter((s) => s.day === day).sort(bySchedule);

/** Sessions on a day grouped by start time, for the schedule's time rail. */
export function slotsOnDay(day: DayNumber): { start: string; items: Session[] }[] {
  const out: { start: string; items: Session[] }[] = [];
  for (const s of sessionsOnDay(day)) {
    const last = out[out.length - 1];
    if (last && last.start === s.start) last.items.push(s);
    else out.push({ start: s.start, items: [s] });
  }
  return out;
}

/** Speakers in the order they appear in speakers.ts, only those with a session. */
export const speakingSpeakers = (): Speaker[] => speakers.filter((s) => sessionsFor(s.slug).length > 0);

/** Figures for the key numbers band, counted from the data so they are always true. */
export function keyNumbers() {
  const prog = programme();
  const roomIds = new Set(prog.map((s) => s.room));
  return [
    { value: event.days.length, label: event.days.length === 1 ? "day" : "days" },
    { value: roomIds.size, label: "rooms" },
    { value: prog.filter((s) => s.format !== "workshop").length, label: "talks and panels" },
    { value: prog.filter((s) => s.format === "workshop").length, label: "workshops" },
    { value: speakingSpeakers().length, label: "speakers" },
    { value: event.capacity, label: "seats" },
  ];
}

export const formatNumber = (n: number) => new Intl.NumberFormat("en-GB").format(n);
export const formatPrice = (n: number, currency = "EUR") =>
  new Intl.NumberFormat("en-GB", { style: "currency", currency, maximumFractionDigits: 0 }).format(n);

/** Initials from the first and last word, by grapheme, for placeholder portraits. */
export function initials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const first = (w?: string) => {
    if (!w) return "";
    const seg = typeof Intl !== "undefined" && "Segmenter" in Intl
      ? Array.from(new Intl.Segmenter("en", { granularity: "grapheme" }).segment(w), (g) => g.segment)[0]
      : w[0];
    return (seg ?? "").toLocaleUpperCase("en");
  };
  if (words.length === 1) return first(words[0]);
  return first(words[0]) + first(words[words.length - 1]);
}

export const speakerNames = (s: Session) => s.speakers.map((slug) => speaker(slug).name);

/** "Ines Varga" / "Ines Varga and Joaquín Ferrer" / "A, B and C". */
export function joinNames(names: string[]): string {
  if (names.length <= 1) return names[0] ?? "";
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}
