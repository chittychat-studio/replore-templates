/*
  safety.js: the safety page. Fills the visibility table from content.js and runs the tabs
  (click or arrow keys; Home and End jump). Motion fades the new panel in.
  Original work for Cardzo. MIT licence.
*/
import "./shell.js";
import { VISIBILITY } from "./content.js";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const body = $("[data-visibility]");
if (body) body.innerHTML = VISIBILITY.map((r) => `<tr><th scope="row">${esc(r.what)}</th><td data-h="Friends">${esc(r.friends)}</td><td data-h="Everyone else">${esc(r.others)}</td></tr>`).join("");

const tabs = $$("[data-tabs] [role=tab]");
function show(tab, focus) {
  tabs.forEach((t) => {
    const on = t === tab;
    t.setAttribute("aria-selected", String(on));
    t.tabIndex = on ? 0 : -1;
    const panel = document.getElementById(t.getAttribute("aria-controls"));
    panel.hidden = !on;
    if (on && !reduced && window.Motion) window.Motion.animate(panel, { opacity: [0, 1], transform: ["translateY(10px)", "none"] }, { duration: 0.24, ease: [0.22, 1, 0.36, 1] });
  });
  if (focus) tab.focus();
  try { history.replaceState(null, "", "#" + tab.id.slice(2)); } catch (e) { /* file:// */ }
}
tabs.forEach((t, i) => {
  t.addEventListener("click", () => show(t));
  t.addEventListener("keydown", (e) => {
    const k = e.key;
    let n = null;
    if (k === "ArrowRight") n = tabs[(i + 1) % tabs.length];
    if (k === "ArrowLeft") n = tabs[(i + tabs.length - 1) % tabs.length];
    if (k === "Home") n = tabs[0];
    if (k === "End") n = tabs[tabs.length - 1];
    if (n) { e.preventDefault(); show(n, true); }
  });
});
const start = tabs.find((t) => "#" + t.id.slice(2) === location.hash);
if (start) show(start);
