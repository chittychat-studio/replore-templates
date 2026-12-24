/*
  booking: the reservation form. Limits the date to the booking window, shows only the times
  that run on the chosen day (and none already past today), validates everything, then posts
  to the endpoint in site.ts or opens an email with the booking written out.
*/
import type { Day } from "../content/site";
import { toMinutes, guests } from "../lib/format";
import { zonedNow } from "./fire-status";
import { enhanceForm, send, characterCount, showSuccess } from "./forms";

interface Config {
  tz: string;
  openDays: number[];
  windowDays: number;
  hours: Day[];
  closedNames: string[];
}

const LEAD_MINUTES = 60;

/** "2026-10-23" plus n days, as "YYYY-MM-DD", calendar arithmetic in UTC. */
function addDays(iso: string, n: number): string {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}
const weekday = (iso: string) => new Date(`${iso}T12:00:00Z`).getUTCDay();

export function initBooking(): void {
  const form = document.querySelector<HTMLFormElement>("[data-booking-form]");
  const success = document.querySelector<HTMLElement>("[data-success]");
  if (!form || !success) return;
  const cfg = JSON.parse(form.dataset.config || "{}") as Config;
  const date = form.querySelector<HTMLInputElement>("#b-date")!;
  const hint = form.querySelector<HTMLElement>("[data-slots-hint]");
  const none = form.querySelector<HTMLElement>("[data-slots-none]");
  const slots = Array.from(form.querySelectorAll<HTMLElement>("[data-slot]"));
  const groups = Array.from(form.querySelectorAll<HTMLElement>("[data-slot-group]"));
  const locale = document.documentElement.lang || "en-GB";
  const longDate = (iso: string) => new Intl.DateTimeFormat(locale, { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" })
    .format(new Date(`${iso}T12:00:00Z`));

  const today = () => zonedNow(cfg.tz).date;
  date.min = today();
  date.max = addDays(today(), cfg.windowDays);

  const notes = form.querySelector<HTMLTextAreaElement>("#b-notes");
  const count = form.querySelector<HTMLElement>("[data-count]");
  if (notes && count) characterCount(notes, count);

  function updateSlots() {
    const iso = date.value;
    const valid = /^\d{4}-\d{2}-\d{2}$/.test(iso) && iso >= date.min && iso <= date.max;
    const day = valid ? weekday(iso) : -1;
    const now = zonedNow(cfg.tz);
    let visible = 0;
    for (const s of slots) {
      const input = s.querySelector("input")!;
      const runs = valid && (s.dataset.days || "").split(" ").map(Number).includes(day);
      const past = iso === now.date && toMinutes(s.dataset.time || "00:00") < now.minutes + LEAD_MINUTES;
      const show = runs && !past;
      s.hidden = !show;
      input.disabled = !show;
      if (!show && input.checked) input.checked = false;
      if (show) visible++;
    }
    for (const g of groups) g.hidden = !g.querySelector("[data-slot]:not([hidden])");
    if (hint) hint.textContent = valid && visible ? `Times for ${longDate(iso)}.` : "Choose a date to see the times we have.";
    if (none) none.hidden = !(valid && cfg.openDays.includes(day) && visible === 0);
  }
  date.addEventListener("change", updateSlots);
  date.addEventListener("input", updateSlots);
  updateSlots();

  enhanceForm({
    form,
    rules: {
      date(v) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return "Enter the date as day, month and year";
        if (v < date.min) return "Choose today or a later date";
        if (v > date.max) return `We take bookings up to ${cfg.windowDays} days ahead. Choose an earlier date`;
        if (!cfg.openDays.includes(weekday(v))) {
          return `We are closed on ${cfg.closedNames.join(" and ")}. Choose another day`;
        }
        return null;
      },
    },
    submit(v) {
      const when = `${longDate(v.date)} at ${v.time}`;
      const party = guests(Number(v.party), locale);
      return send({
        endpoint: form.dataset.endpoint || "",
        email: form.dataset.mailto || "",
        subject: `Table request: ${party}, ${when}`,
        lines: [
          "Hello, I would like to book a table.",
          "",
          `Date and time: ${when}`,
          `Party: ${party}`,
          `Name: ${v.name}`,
          `Email: ${v.email}`,
          v.phone ? `Phone: ${v.phone}` : "",
          v.notes ? `Notes: ${v.notes}` : "",
        ].filter((l, i, a) => l !== "" || a[i - 1] !== ""),
        payload: { type: "reservation", date: v.date, time: v.time, party: Number(v.party), name: v.name, email: v.email, phone: v.phone || "", notes: v.notes || "" },
      });
    },
    done(outcome, v) {
      const dl = success.querySelector<HTMLElement>("[data-summary]");
      if (dl) {
        const rows: [string, string][] = [
          ["Date", v.date ? longDate(v.date) : ""], ["Time", v.time || ""],
          ["Party", v.party ? guests(Number(v.party), locale) : ""], ["Name", v.name || ""],
        ];
        dl.replaceChildren(...rows.filter(([, val]) => val).map(([k, val]) => {
          const row = document.createElement("div");
          const dt = document.createElement("dt"); dt.textContent = k;
          const dd = document.createElement("dd"); dd.textContent = val;
          row.append(dt, dd);
          return row;
        }));
      }
      showSuccess(form, success, outcome);
    },
  });

  success.querySelector<HTMLButtonElement>("[data-again]")?.addEventListener("click", () => {
    form.reset();
    updateSlots();
    if (notes && count) notes.dispatchEvent(new Event("input"));
    success.hidden = true;
    form.hidden = false;
    date.focus();
  });
}
