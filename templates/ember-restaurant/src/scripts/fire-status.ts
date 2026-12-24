/*
  fire-status: what the oven is doing right now, in the restaurant's own time zone.
  Pure functions (zonedNow, statusAt) are separate from the DOM so they are easy to test.
*/
import type { Day } from "../content/site";
import { toMinutes } from "../lib/format";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/** Day of week (0 = Sunday) and minutes since midnight, in the given IANA time zone. */
export function zonedNow(tz: string, now = new Date()): { day: number; minutes: number; date: string } {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: tz, weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
    year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return {
    day: Math.max(0, WEEKDAYS.indexOf(get("weekday"))),
    minutes: Number(get("hour")) * 60 + Number(get("minute")),
    date: `${get("year")}-${get("month")}-${get("day")}`,
  };
}

export type FireState = "open" | "lit" | "later" | "closed";

export function statusAt(hours: Day[], day: number, minutes: number): { state: FireState; text: string } {
  const today = hours.find((d) => d.day === day);
  const services = [...(today?.services ?? [])].sort((a, b) => toMinutes(a.opens) - toMinutes(b.opens));

  for (const s of services) {
    if (minutes >= toMinutes(s.opens) && minutes < toMinutes(s.closes)) {
      if (minutes < toMinutes(s.lastSeating)) {
        return { state: "open", text: `Open now for ${s.name.toLowerCase()}. Last table at ${s.lastSeating}.` };
      }
      return { state: "open", text: `Last tables of the ${s.name.toLowerCase()} service. Open until ${s.closes}.` };
    }
  }

  const later = services.find((s) => minutes < toMinutes(s.opens));
  if (later) {
    const lit = today?.fireLit && minutes >= toMinutes(today.fireLit);
    return lit
      ? { state: "lit", text: `The fire is lit. Doors open at ${later.opens}.` }
      : { state: "later", text: `Opens today at ${later.opens}${today?.fireLit ? `. The fire is lit at ${today.fireLit}` : ""}.` };
  }

  for (let i = 1; i <= 7; i++) {
    const d = hours.find((x) => x.day === (day + i) % 7);
    if (d && d.services.length) {
      const first = [...d.services].sort((a, b) => toMinutes(a.opens) - toMinutes(b.opens))[0];
      const when = i === 1 ? "tomorrow" : d.name;
      return { state: "closed", text: `Closed now. The next service is ${when} at ${first.opens}.` };
    }
  }
  return { state: "closed", text: "Closed now." };
}

/** Wire every [data-fire-status] on the page; updates each minute while the tab is visible. */
export function initFireStatus(): () => void {
  const els = Array.from(document.querySelectorAll<HTMLElement>("[data-fire-status]"));
  if (!els.length) return () => {};
  let timer = 0;
  const update = () => {
    for (const el of els) {
      try {
        const { hours, tz } = JSON.parse(el.dataset.config || "{}") as { hours: Day[]; tz: string };
        const now = zonedNow(tz);
        const s = statusAt(hours, now.day, now.minutes);
        el.dataset.state = s.state;
        const text = el.querySelector("[data-fire-status-text]");
        if (text) text.textContent = s.text;
      } catch {
        /* keep the static text */
      }
    }
    window.clearTimeout(timer);
    timer = window.setTimeout(update, 60_000 - (Date.now() % 60_000) + 50);
  };
  const onVis = () => { if (!document.hidden) update(); else window.clearTimeout(timer); };
  document.addEventListener("visibilitychange", onVis);
  update();
  return () => { window.clearTimeout(timer); document.removeEventListener("visibilitychange", onVis); };
}

/** Mark today's row in every hours table. */
export function markToday(tz: string): void {
  const { day } = zonedNow(tz);
  for (const row of document.querySelectorAll<HTMLElement>(`[data-hours-table] [data-day="${day}"]`)) {
    row.classList.add("is-today");
    row.querySelector<HTMLElement>(".hours__today")?.removeAttribute("hidden");
  }
}
