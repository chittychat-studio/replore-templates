/*
  schedule.ts: the schedule's behaviour.

    - Day tabs (WAI-ARIA tabs: arrow keys, Home, End; one tab stop).
    - Track and format filters; breaks show only when nothing is filtered. A day with no match
      shows its empty state with a reset.
    - Times in the event's zone or the reader's own; the choice is remembered.
    - While the event runs: the sessions on now are marked, past ones step back, a bar shows
      the current time between slots, and "Jump to now" scrolls to it. Updated every minute.
    - The state lives in the URL (?day=2&track=systems&format=talk&tz=local) so a view can be
      shared. Add ?now=2027-04-15T11:20 to preview the live marker.

  Without this script the page shows both days in full, in event time.
*/
import { clock } from "./now";

const root = document.querySelector<HTMLElement>("[data-days]");
if (root) init(root);

function init(root: HTMLElement) {
  const eventZone = root.dataset.timezone ?? "Europe/Amsterdam";
  const offset = root.dataset.offset ?? "+02:00";
  const nowFn = clock(offset);
  const localZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-tab]"));
  const panels = Array.from(root.querySelectorAll<HTMLElement>(".day"));
  const controls = document.querySelector<HTMLElement>("[data-controls]");
  const daybar = document.querySelector<HTMLElement>("[data-daybar]");
  const status = document.querySelector<HTMLElement>("[data-status]");
  const nowJump = document.querySelector<HTMLAnchorElement>("[data-now-jump]");
  const localLabel = document.querySelector<HTMLElement>("[data-local-label]");
  const radios = (name: string) => Array.from(document.querySelectorAll<HTMLInputElement>(`input[name="${name}"]`));
  const value = (name: string) => radios(name).find((r) => r.checked)?.value ?? "all";
  const setValue = (name: string, v: string) => {
    const r = radios(name).find((x) => x.value === v);
    if (r) r.checked = true;
  };

  const params = new URLSearchParams(location.search);
  const store = {
    get(k: string) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k: string, v: string) { try { localStorage.setItem(k, v); } catch { /* storage blocked */ } },
  };

  /* Tabs ------------------------------------------------------------------------------- */

  panels.forEach((p) => {
    const tab = tabs.find((t) => t.dataset.tab === p.dataset.day);
    p.setAttribute("role", "tabpanel");
    if (tab) p.setAttribute("aria-labelledby", tab.id);
    p.tabIndex = -1;
  });

  let activeDay = "1";
  const selectDay = (day: string, focus = false) => {
    if (!panels.some((p) => p.dataset.day === day)) day = panels[0]?.dataset.day ?? "1";
    activeDay = day;
    for (const t of tabs) {
      const on = t.dataset.tab === day;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      if (on && focus) t.focus();
    }
    for (const p of panels) p.hidden = p.dataset.day !== day;
    applyFilters();
    syncUrl();
  };

  tabs.forEach((t, i) => {
    t.addEventListener("click", () => selectDay(t.dataset.tab ?? "1"));
    t.addEventListener("keydown", (e) => {
      let next = -1;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (i + 1) % tabs.length;
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = tabs.length - 1;
      if (next < 0) return;
      e.preventDefault();
      selectDay(tabs[next]?.dataset.tab ?? "1", true);
    });
  });

  /* Filters ---------------------------------------------------------------------------- */

  function applyFilters() {
    const track = value("track");
    const format = value("format");
    const filtered = track !== "all" || format !== "all";
    const panel = panels.find((p) => p.dataset.day === activeDay);
    let shown = 0;
    for (const p of panels) {
      let inPanel = 0;
      for (const slot of Array.from(p.querySelectorAll<HTMLElement>(".slot"))) {
        let inSlot = 0;
        for (const item of Array.from(slot.querySelectorAll<HTMLElement>(".session"))) {
          const isBreak = item.dataset.format === "break";
          const ok = isBreak
            ? !filtered
            : (track === "all" || item.dataset.track === track) && (format === "all" || item.dataset.format === format);
          item.hidden = !ok;
          if (ok) { inSlot++; if (!isBreak) inPanel++; }
        }
        slot.hidden = inSlot === 0;
      }
      const empty = p.querySelector<HTMLElement>("[data-empty]");
      if (empty) empty.hidden = inPanel > 0;
      const list = p.querySelector<HTMLElement>(".slots");
      if (list) list.hidden = inPanel === 0;
      if (p === panel) shown = inPanel;
    }
    if (status) {
      const name = panel?.querySelector(".day__title")?.textContent ?? "";
      status.textContent = `${name}: ${shown} ${shown === 1 ? "session" : "sessions"} shown.`;
    }
    placeNow();
  }

  for (const name of ["track", "format"]) {
    radios(name).forEach((r) => r.addEventListener("change", () => { applyFilters(); syncUrl(); }));
  }
  root.querySelectorAll<HTMLButtonElement>("[data-clear]").forEach((b) =>
    b.addEventListener("click", () => {
      setValue("track", "all");
      setValue("format", "all");
      applyFilters();
      syncUrl();
      radios("track")[0]?.focus();
    })
  );

  /* Time zone -------------------------------------------------------------------------- */

  const times = Array.from(root.querySelectorAll<HTMLTimeElement>("time[data-t]"));
  times.forEach((t) => { t.dataset.event = t.textContent ?? ""; });
  const fmtTime = (zone: string) => new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: zone });
  const fmtDay = (zone: string) => new Intl.DateTimeFormat("en-CA", { timeZone: zone });
  const fmtWeekday = (zone: string) => new Intl.DateTimeFormat("en-GB", { weekday: "short", timeZone: zone });

  const zoneName = (() => {
    try {
      const part = new Intl.DateTimeFormat("en-GB", { timeZone: localZone, timeZoneName: "short" })
        .formatToParts(new Date(root.querySelector<HTMLTimeElement>("time[data-t]")?.dataset.t ?? Date.now()))
        .find((p) => p.type === "timeZoneName")?.value;
      return part ? `${localZone.split("/").pop()?.replace(/_/g, " ")} (${part})` : localZone;
    } catch { return localZone; }
  })();
  const sameOffset = (() => {
    const sample = times[0]?.dataset.t;
    if (!sample) return true;
    const d = new Date(sample);
    return fmtTime(localZone).format(d) === fmtTime(eventZone).format(d);
  })();
  if (localLabel) localLabel.textContent = sameOffset ? `Your time (same as ${eventZone.split("/").pop()})` : `Your time, ${zoneName}`;
  const localRadio = radios("tz").find((r) => r.value === "local");
  if (localRadio && sameOffset) localRadio.disabled = true;

  function applyZone() {
    const useLocal = value("tz") === "local" && !sameOffset;
    for (const t of times) {
      if (!useLocal) { t.textContent = t.dataset.event ?? ""; continue; }
      const d = new Date(t.dataset.t ?? "");
      let text = fmtTime(localZone).format(d);
      // Mark times that fall on a different calendar day where the reader is.
      if (fmtDay(localZone).format(d) !== fmtDay(eventZone).format(d)) text += ` ${fmtWeekday(localZone).format(d)}`;
      t.textContent = text;
    }
  }
  radios("tz").forEach((r) =>
    r.addEventListener("change", () => {
      store.set("schedule-tz", value("tz"));
      applyZone();
      syncUrl();
    })
  );

  /* Now -------------------------------------------------------------------------------- */

  let nowLine: HTMLElement | null = null;
  function placeNow() {
    const t = nowFn();
    const items = Array.from(root.querySelectorAll<HTMLElement>(".session"));
    const first = Math.min(...items.map((i) => Date.parse(i.dataset.start ?? "")));
    const last = Math.max(...items.map((i) => Date.parse(i.dataset.end ?? "")));
    const live = t >= first && t < last;
    for (const i of items) {
      const s = Date.parse(i.dataset.start ?? "");
      const e = Date.parse(i.dataset.end ?? "");
      const on = live && t >= s && t < e;
      i.toggleAttribute("data-live", on);
      i.toggleAttribute("data-past", live && t >= e);
      const chip = i.querySelector<HTMLElement>("[data-live-chip]");
      if (chip) chip.hidden = !on;
    }
    nowLine?.remove();
    nowLine = null;
    if (nowJump) nowJump.hidden = true;
    if (!live) return;

    const panel = panels.find((p) => !p.hidden);
    if (!panel) return;
    const slots = Array.from(panel.querySelectorAll<HTMLElement>(".slot")).filter((s) => !s.hidden);
    const dayStart = Math.min(...slots.map((s) => Date.parse(s.dataset.slotStart ?? "")));
    const dayEnd = Math.max(...Array.from(panel.querySelectorAll<HTMLElement>(".session")).map((i) => Date.parse(i.dataset.end ?? "")));
    if (!(t >= dayStart && t < dayEnd)) return;

    const next = slots.find((s) => Date.parse(s.dataset.slotStart ?? "") > t);
    nowLine = document.createElement("li");
    nowLine.className = "now-line";
    nowLine.id = "now";
    nowLine.setAttribute("aria-label", "Current time");
    const label = document.createElement("span");
    label.className = "now-line__label";
    label.textContent = `Now, ${(value("tz") === "local" && !sameOffset ? fmtTime(localZone) : fmtTime(eventZone)).format(new Date(t))}`;
    nowLine.appendChild(label);
    const list = panel.querySelector(".slots");
    if (list) {
      if (next) list.insertBefore(nowLine, next);
      else list.appendChild(nowLine);
    }
    if (nowJump) nowJump.hidden = false;
  }

  nowJump?.addEventListener("click", (e) => {
    const target = document.getElementById("now");
    if (!target) return;
    e.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  });

  /* URL state -------------------------------------------------------------------------- */

  function syncUrl() {
    const p = new URLSearchParams(location.search);
    const set = (k: string, v: string, def: string) => (v === def ? p.delete(k) : p.set(k, v));
    set("day", activeDay, "1");
    set("track", value("track"), "all");
    set("format", value("format"), "all");
    set("tz", value("tz"), "event");
    const q = p.toString();
    history.replaceState(null, "", `${location.pathname}${q ? `?${q}` : ""}${location.hash}`);
  }

  /* Sticky offsets --------------------------------------------------------------------- */

  if (daybar && "ResizeObserver" in window) {
    new ResizeObserver(() => {
      document.documentElement.style.setProperty("--daybar-h", `${daybar.offsetHeight}px`);
    }).observe(daybar);
  }

  /* Start ------------------------------------------------------------------------------ */

  if (params.get("track")) setValue("track", params.get("track") ?? "all");
  if (params.get("format")) setValue("format", params.get("format") ?? "all");
  setValue("tz", params.get("tz") ?? store.get("schedule-tz") ?? "event");
  applyZone();

  // During the event, open on today unless a day was asked for.
  let startDay = params.get("day");
  if (!startDay) {
    const today = fmtDay(eventZone).format(new Date(nowFn()));
    const todayPanel = panels.find((p) => {
      const first = p.querySelector<HTMLElement>(".session");
      return first && fmtDay(eventZone).format(new Date(first.dataset.start ?? "")) === today;
    });
    startDay = todayPanel?.dataset.day ?? "1";
  }
  selectDay(startDay);
  root.setAttribute("data-ready", "");
  controls?.removeAttribute("hidden");

  if (location.hash === "#now") {
    requestAnimationFrame(() => document.getElementById("now")?.scrollIntoView({ block: "start" }));
  }

  // Keep "now" honest: re-check every minute while the tab is visible.
  let timer = window.setInterval(placeNow, 60000);
  document.addEventListener("visibilitychange", () => {
    window.clearInterval(timer);
    if (!document.hidden) { placeNow(); timer = window.setInterval(placeNow, 60000); }
  });
}
