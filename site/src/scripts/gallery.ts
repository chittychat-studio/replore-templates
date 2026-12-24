// Search, filters and "Show more". Without JavaScript every template is simply listed.
import { animate, stagger } from "motion";
const $ = <T extends Element>(s: string) => document.querySelector<T>(s)!;
const cards = [...document.querySelectorAll<HTMLElement>(".card")];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches, step = matchMedia("(max-width: 640px)").matches ? 8 : 18;
const input = $<HTMLInputElement>("#find"), style = $<HTMLSelectElement>("[data-style-pick]"), more = $<HTMLButtonElement>("[data-more]"), count = $("[data-count]");
const chips = [...document.querySelectorAll<HTMLButtonElement>(".chip")];
const start = new URLSearchParams(location.search);
let group = start.get("for") || "", limit = Math.max(step, +(start.get("show") || 0));
input.value = start.get("q") || ""; style.value = start.get("style") || "";
if (!chips.some((c) => c.dataset.group === group)) group = "";
if (style.selectedIndex < 0) style.value = "";

function paint(moved: "filter" | "more" | "none") {
  const words = input.value.toLowerCase().split(/\s+/).filter(Boolean), was = new Set(cards.filter((c) => !c.hidden));
  const hits = cards.filter((c) => (!group || c.dataset.group === group) && (!style.value || c.dataset.style === style.value) && words.every((w) => c.dataset.find!.includes(w.replace(/s$/, ""))));
  const show = new Set(hits.slice(0, limit));
  cards.forEach((c) => { c.hidden = !show.has(c); });
  chips.forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.group === group)));
  more.hidden = hits.length <= limit;
  count.classList.toggle("sr-only", hits.length === cards.length);   // the headline already gives the full number
  count.textContent = hits.length ? `${hits.length} template${hits.length === 1 ? "" : "s"}` : "Nothing matches. Try one word, or choose All.";
  const p = new URLSearchParams();
  if (input.value.trim()) p.set("q", input.value.trim());
  if (group) p.set("for", group);
  if (style.value) p.set("style", style.value);
  if (limit > step) p.set("show", String(limit));   // so Back returns to the same place
  history.replaceState(null, "", location.pathname + (p.size ? "?" + p : ""));
  const fresh = [...show].filter((c) => moved === "filter" || !was.has(c)).slice(0, 12);
  if (!calm && moved !== "none" && fresh.length) animate(fresh, { opacity: [0, 1], transform: ["translateY(14px)", "translateY(0px)"] }, { duration: 0.35, delay: stagger(0.03), ease: [0.22, 1, 0.36, 1] });
  if (moved === "more") [...show].find((c) => !was.has(c))?.querySelector("a")?.focus({ preventScroll: true });
}
let wait = 0;
input.addEventListener("input", () => { clearTimeout(wait); wait = window.setTimeout(() => { limit = step; paint("filter"); }, 140); });
$("[data-find-form]").addEventListener("submit", (e) => { e.preventDefault(); clearTimeout(wait); limit = step; paint("filter"); input.blur(); $("[data-bar]").scrollIntoView({ behavior: calm ? "auto" : "smooth" }); });
chips.forEach((c) => c.addEventListener("click", () => { group = c.dataset.group!; limit = step; paint("filter"); }));
style.addEventListener("change", () => { limit = step; paint("filter"); });
more.addEventListener("click", () => { limit += step; paint("more"); });
$<HTMLElement>("[data-bar]").hidden = false;
paint("none");
// the three designs at the top are dealt from one stack
if (!calm) document.querySelectorAll<HTMLElement>(".stage a").forEach((a, i) => { const at = getComputedStyle(a).transform; animate(a, { transform: ["translate(60px,30px) rotate(0deg)", at === "none" ? "none" : at], opacity: [0, 1] }, { duration: 0.7, delay: 0.08 * i, ease: [0.22, 1, 0.36, 1] }).then(() => { a.style.transform = ""; a.style.opacity = ""; }); });
