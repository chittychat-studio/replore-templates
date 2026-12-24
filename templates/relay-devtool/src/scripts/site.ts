/*
  site.ts: behaviour shared by every page. Theme switch, small-screen menu, header edge on scroll,
  once-only reveals, code tabs (remembered language) and copy buttons. The hero scene and its
  terminal start only on pages that have them.
*/
import { initThemeToggle } from "../engine/motion/view-transitions.js";
import { reveal } from "../engine/motion/reveal.js";

/* Theme ----------------------------------------------------------------------------------- */
const toggle = document.querySelector<HTMLButtonElement>("[data-theme-toggle]");
if (toggle) initThemeToggle(toggle);

/* Small-screen menu ----------------------------------------------------------------------- */
const menuButton = document.querySelector<HTMLButtonElement>("[data-menu-toggle]");
const menu = document.querySelector<HTMLElement>("[data-menu]");
if (menuButton && menu) {
  const setOpen = (open: boolean) => {
    menuButton.setAttribute("aria-expanded", String(open));
    menu.hidden = !open;
  };
  menuButton.addEventListener("click", () => setOpen(menu.hidden));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !menu.hidden) { setOpen(false); menuButton.focus(); }
  });
  matchMedia("(min-width: 56em)").addEventListener("change", (e) => { if (e.matches) setOpen(false); });
}

/* Header edge once the page scrolls ------------------------------------------------------- */
const header = document.querySelector<HTMLElement>("[data-header]");
const sentinel = document.createElement("div");
sentinel.setAttribute("aria-hidden", "true");
sentinel.style.cssText = "position:absolute;top:0;left:0;width:1px;height:8px;pointer-events:none";
document.body.prepend(sentinel);
if (header) {
  new IntersectionObserver(([e]) => {
    if (e) header.toggleAttribute("data-scrolled", !e.isIntersecting);
  }).observe(sentinel);
}

/* Reveals --------------------------------------------------------------------------------- */
reveal();

/* Code tabs ------------------------------------------------------------------------------- */
const LANG_KEY = "tern-lang";
const groups = Array.from(document.querySelectorAll<HTMLElement>("[data-tabs]"));

function select(group: HTMLElement, tab: HTMLButtonElement, focus = false) {
  const tabs = Array.from(group.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  for (const t of tabs) {
    const on = t === tab;
    t.setAttribute("aria-selected", String(on));
    t.tabIndex = on ? 0 : -1;
    const panel = document.getElementById(t.getAttribute("aria-controls") || "");
    if (panel) panel.toggleAttribute("data-inactive", !on);
  }
  if (focus) tab.focus();
}

function selectLang(lang: string) {
  for (const g of groups) {
    const tab = g.querySelector<HTMLButtonElement>(`[role="tab"][data-lang="${CSS.escape(lang)}"]`);
    if (tab) select(g, tab);
  }
}

for (const group of groups) {
  const tabs = Array.from(group.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  group.addEventListener("click", (e) => {
    const tab = (e.target as Element).closest<HTMLButtonElement>('[role="tab"]');
    if (!tab) return;
    const lang = tab.dataset.lang || "";
    // Keep the clicked tab where it is on screen while other groups on the page change too.
    const before = tab.getBoundingClientRect().top;
    selectLang(lang);
    select(group, tab);
    const shift = tab.getBoundingClientRect().top - before;
    if (shift) window.scrollBy(0, shift);
    try { localStorage.setItem(LANG_KEY, lang); } catch { /* storage blocked */ }
  });
  group.addEventListener("keydown", (e) => {
    const current = (e.target as Element).closest<HTMLButtonElement>('[role="tab"]');
    if (!current) return;
    const i = tabs.indexOf(current);
    let next = -1;
    if (e.key === "ArrowRight") next = (i + 1) % tabs.length;
    else if (e.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = tabs.length - 1;
    if (next < 0) return;
    e.preventDefault();
    const tab = tabs[next];
    if (tab) select(group, tab, true);
  });
}
try {
  const saved = localStorage.getItem(LANG_KEY);
  if (saved) selectLang(saved);
} catch { /* storage blocked */ }

/* Copy buttons ---------------------------------------------------------------------------- */
document.addEventListener("click", async (e) => {
  const button = (e.target as Element).closest<HTMLButtonElement>("[data-copy]");
  if (!button) return;
  const box = button.closest(".code, .sdk");
  if (!box) return;
  const active = box.querySelector('[role="tabpanel"]:not([data-inactive]) [data-code]') || box.querySelector("[data-code]");
  const text = active?.textContent ?? "";
  const label = button.querySelector("[data-copy-label]");
  const say = (msg: string) => { if (label) label.textContent = msg; };
  try {
    await navigator.clipboard.writeText(text);
    button.setAttribute("data-copied", "");
    say("Copied");
  } catch {
    say("Press Ctrl+C");
    const sel = getSelection();
    if (sel && active) { const r = document.createRange(); r.selectNodeContents(active); sel.removeAllRanges(); sel.addRange(r); }
  }
  window.setTimeout(() => { button.removeAttribute("data-copied"); say("Copy"); }, 1800);
});

/* Hero: the relay field and its terminal -------------------------------------------------- */
const fig = document.querySelector<HTMLElement>("[data-relay-scene]");
if (fig) {
  import("../engine/three/runner.js").then(({ mountScene }) => {
    mountScene(fig, { scene: () => import("../scenes/relay-grid.js") });
  });
}
const terminal = document.querySelector<HTMLElement>("[data-terminal]");
if (terminal) {
  import("./terminal").then(({ startTerminal }) => startTerminal(terminal));
}
