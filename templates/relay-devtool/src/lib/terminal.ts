/*
  terminal.ts: turns the sample events in content.ts (hero.terminal.events) into terminal rows.
  Shared by the server render (the first rows, shown without script) and the hero script that
  keeps the stream going.
*/
import { hero } from "../content";

export type TermEvent = (typeof hero.terminal.events)[number] & { retryIn?: string; attempt?: number };
export interface Row { time: string; source: string; type: string; code: string; note: string; state: "ok" | "held"; status: number }

const BASE = 14 * 3600 + 2 * 60 + 10; // 14:02:10, the sample clock's start
const pad = (n: number) => String(n).padStart(2, "0");

/** Row n of the endless stream (events loop), with a sample clock two seconds apart. */
export function rowAt(n: number): Row {
  const list = hero.terminal.events as readonly TermEvent[];
  const e = list[n % list.length]!;
  const s = BASE + n * 2;
  const time = `${pad(Math.floor(s / 3600) % 24)}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`;
  if (e.status === 200) {
    return { time, source: e.source, type: e.type, code: "200", note: e.attempt ? `attempt ${e.attempt}` : `${e.ms} ms`, state: "ok", status: 200 };
  }
  return {
    time,
    source: e.source,
    type: e.type,
    code: e.status === 0 ? "timeout" : String(e.status),
    note: e.retryIn ? `retry ${e.retryIn}` : "held",
    state: "held",
    status: e.status,
  };
}

export const VISIBLE_ROWS = 6;
