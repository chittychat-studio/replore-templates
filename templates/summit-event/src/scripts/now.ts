/*
  now.ts: the current time, with a preview override. Add ?now=2027-04-15T11:20 to any page
  URL to see the site as it will look at that moment (event time zone assumed when no offset is
  given): the countdown, the "on now" marker on the schedule and the lit seats all follow.
*/
export function now(offset = "+02:00"): number {
  try {
    const raw = new URLSearchParams(location.search).get("now");
    if (raw) {
      const withZone = /[zZ]|[+-]\d\d:?\d\d$/.test(raw) ? raw : `${raw}${raw.length <= 16 ? ":00" : ""}${offset}`;
      const t = Date.parse(withZone);
      if (Number.isFinite(t)) return t;
    }
  } catch {
    /* no location (should not happen in the browser) */
  }
  return Date.now();
}

/** A clock that keeps ticking from the override, so previews move like the real thing. */
export function clock(offset = "+02:00"): () => number {
  const start = now(offset);
  const t0 = performance.now();
  return () => start + (performance.now() - t0);
}
