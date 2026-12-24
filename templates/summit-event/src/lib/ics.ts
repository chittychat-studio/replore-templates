/*
  ics.ts: iCalendar (RFC 5545) files for one session or the whole programme, written at build
  time by src/pages/talks/[slug].ics.ts and src/pages/schedule.ics.ts. Times are written in UTC,
  so every calendar app shows them in the reader's own time zone.
*/
import { event } from "../data/event";
import { venue } from "../data/venue";
import type { Session } from "../data/types";
import { formatLabel, joinNames, roomName, sessionEnd, sessionStart, speakerNames } from "./content";

const CRLF = "\r\n";

/** 20270415T073000Z */
function utcStamp(iso: string | Date): string {
  const d = typeof iso === "string" ? new Date(iso) : iso;
  return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

/** Escape TEXT values (RFC 5545 3.3.11). */
function text(value: string): string {
  return value.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
}

/** Fold lines longer than 75 octets (RFC 5545 3.1), without splitting a UTF-8 character. */
function fold(line: string): string {
  const enc = new TextEncoder();
  if (enc.encode(line).length <= 75) return line;
  const parts: string[] = [];
  let current = "";
  let size = 0;
  for (const ch of line) {
    const n = enc.encode(ch).length;
    const limit = parts.length === 0 ? 75 : 74; // continuation lines start with a space
    if (size + n > limit) {
      parts.push(current);
      current = "";
      size = 0;
    }
    current += ch;
    size += n;
  }
  parts.push(current);
  return parts.join(`${CRLF} `);
}

function vevent(s: Session, site: URL, stamp: string): string[] {
  const url = new URL(`/talks/${s.slug}/`, site).href;
  const who = joinNames(speakerNames(s));
  const description = [
    `${formatLabel(s.format)}${who ? ` by ${who}` : ""}.`,
    s.abstract[0] ?? "",
    `Details: ${url}`,
  ]
    .filter(Boolean)
    .join("\n\n");
  return [
    "BEGIN:VEVENT",
    `UID:${s.slug}-${event.days[0]?.date ?? ""}@${site.hostname}`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${utcStamp(sessionStart(s))}`,
    `DTEND:${utcStamp(sessionEnd(s))}`,
    `SUMMARY:${text(`${s.title} (${event.fullName})`)}`,
    `DESCRIPTION:${text(description)}`,
    `LOCATION:${text(`${roomName(s.room)}, ${venue.name}, ${venue.address.join(", ")}`)}`,
    `URL:${url}`,
    "END:VEVENT",
  ];
}

/** A complete calendar file for the given sessions. */
export function calendar(list: Session[], site: URL | undefined, name = event.fullName): string {
  const base = site ?? new URL("https://example.com");
  const stamp = utcStamp(new Date());
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    `PRODID:-//${text(event.organiser)}//${text(event.fullName)}//EN`,
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    `X-WR-CALNAME:${text(name)}`,
    ...list.flatMap((s) => vevent(s, base, stamp)),
    "END:VCALENDAR",
  ];
  return lines.map(fold).join(CRLF) + CRLF;
}

export const icsHeaders = { "Content-Type": "text/calendar; charset=utf-8" };
