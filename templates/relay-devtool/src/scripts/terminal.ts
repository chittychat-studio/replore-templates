/*
  terminal.ts: keeps the hero terminal relaying sample events. One line every 1.5 seconds by the
  wall clock; the oldest line leaves as a new one arrives. Each line also sends a packet across
  the relay field (a "tern:event" window event).

  It pauses off screen and in background tabs, has a visible Pause button (moving content longer
  than five seconds must be pausable), and stays still under reduced motion, where the rows
  rendered on the server are the whole picture. New lines rise in with Motion's animate().
*/
import { animate } from "motion";
import { rowAt, VISIBLE_ROWS, type Row } from "../lib/terminal";

const STEP_MS = 1500;

function rowEl(r: Row): HTMLElement {
  const el = document.createElement("div");
  el.className = "terminal__row";
  el.dataset.state = r.state;
  const cell = (cls: string, text: string) => {
    const s = document.createElement("span");
    s.className = cls;
    s.textContent = text;
    return s;
  };
  const result = document.createElement("span");
  result.className = "terminal__result";
  result.append(cell("terminal__code", r.code), cell("terminal__note", r.note));
  el.append(cell("terminal__time", r.time), cell("terminal__source", r.source), cell("terminal__type", r.type), result);
  return el;
}

export function startTerminal(root: HTMLElement) {
  const log = root.querySelector<HTMLElement>("[data-terminal-log]");
  const button = root.querySelector<HTMLButtonElement>("[data-terminal-toggle]");
  const label = root.querySelector<HTMLElement>("[data-terminal-label]");
  if (!log) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  if (reduced.matches) return;

  let n = Number(root.dataset.start) || VISIBLE_ROWS;
  let timer = 0;
  let paused = false;
  let onScreen = false;

  const tick = () => {
    const r = rowAt(n++);
    const el = rowEl(r);
    log.append(el);
    // The new line rises into place (Motion); the oldest one leaves with the next tick.
    animate(el, { opacity: [0, 1], transform: ["translate3d(0, 10px, 0)", "translate3d(0, 0, 0)"] }, { duration: 0.32, ease: [0.22, 1, 0.36, 1] });
    while (log.children.length > VISIBLE_ROWS) log.firstElementChild?.remove();
    window.dispatchEvent(new CustomEvent("tern:event", { detail: { status: r.status } }));
  };

  const running = () => onScreen && !paused && !document.hidden && !reduced.matches;
  const sync = () => {
    window.clearInterval(timer);
    timer = 0;
    if (running()) timer = window.setInterval(tick, STEP_MS);
  };

  if (button) {
    button.hidden = false;

    button.addEventListener("click", () => {
      paused = !paused;
      button.toggleAttribute("data-paused", paused);
      if (label) label.textContent = paused ? "Resume" : "Pause";
      sync();
    });
  }
  new IntersectionObserver(([e]) => { onScreen = !!e?.isIntersecting; sync(); }).observe(root);
  document.addEventListener("visibilitychange", sync);
  reduced.addEventListener("change", sync);
}
