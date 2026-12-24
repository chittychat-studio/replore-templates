/*
  onboarding.js (Teamhouse): the sample checklist page. Tasks come from window.SITE.checklist (content.js),
  grouped by who does them. Ticking a task lights one more window of the little house (Motion), moves the
  progress bar and names the next open task. Filters (all, still to do, done) with an empty state, an add-task
  form with validation, and a reset. Ticks are kept in this browser only (localStorage, wrapped in try/catch).
  Original work for the Cardzo template gallery. MIT licence.
*/
const S = window.SITE || {};
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const M = window.Motion;
const KEY = "teamhouse-checklist-v1";
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const owners = ["People", "IT", "Manager", "Buddy", "Rui"];

const base = () => (S.checklist || []).map((t) => ({ ...t }));
let tasks = base();
try {
  const saved = JSON.parse(localStorage.getItem(KEY) || "null");
  if (Array.isArray(saved) && saved.length && saved.every((t) => t && typeof t.task === "string")) tasks = saved;
} catch (e) { /* storage blocked: use the sample */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(tasks)); } catch (e) { /* ignore */ } };

let filter = "all";
const groupsEl = document.querySelector("[data-groups]");
const emptyEl = document.querySelector("[data-empty]");
const doneEl = document.querySelector("[data-done]");
const totalEl = document.querySelector("[data-total]");
const bar = document.querySelector("[data-bar]");
const nextEl = document.querySelector("[data-next]");
const wins = [...document.querySelectorAll(".ob-house .win")];
let first = true;

function render() {
  const shown = tasks.filter((t) => filter === "all" || (filter === "done" ? t.done : !t.done));
  groupsEl.innerHTML = owners.map((o) => {
    const mine = shown.filter((t) => t.owner === o);
    if (!mine.length) return "";
    const all = tasks.filter((t) => t.owner === o);
    const d = all.filter((t) => t.done).length;
    return `<section class="card ob-group" aria-label="${esc(o)}"><h2>${esc(o)}<span>${d} of ${all.length}</span></h2>
      <ul class="ob-list">${mine.map((t) => `<li class="ob-item${t.done ? " is-done" : ""}" data-id="${esc(t.id)}">
        <label><input type="checkbox"${t.done ? " checked" : ""}><span class="tick" aria-hidden="true"></span>
        <span class="ob-item__t">${esc(t.task)}</span><span class="ob-item__due">${esc(t.due)}</span></label></li>`).join("")}</ul></section>`;
  }).join("");
  emptyEl.hidden = shown.length > 0;
  if (!shown.length) emptyEl.querySelector("[data-empty-text]").textContent =
    filter === "done" ? "Nothing is ticked yet. The first task is usually the welcome note." : "Every task is done. Rui is ready for Monday.";
  progress();
}

function progress() {
  const d = tasks.filter((t) => t.done).length;
  doneEl.textContent = d;
  totalEl.textContent = tasks.length;
  const pct = tasks.length ? Math.round((d / tasks.length) * 100) : 0;
  bar.setAttribute("aria-valuenow", String(pct));
  bar.firstElementChild.style.transform = `scaleX(${pct / 100})`;
  const next = tasks.find((t) => !t.done);
  nextEl.textContent = next ? `Next: ${next.task} (${next.owner}, ${next.due})` : "All done. Every window is lit.";
  const n = tasks.length ? Math.round((d / tasks.length) * wins.length) : 0;
  wins.forEach((w, i) => {
    const on = i < n;
    const was = w.dataset.on === "1";
    if (on === was && !first) return;
    w.dataset.on = on ? "1" : "0";
    if (first || reduce || !M) { w.style.opacity = on ? "1" : "0"; return; }
    /* a window flickers on like a lamp, or goes dark */
    M.animate(w, { opacity: on ? [0, 1, 0.55, 1] : 0 }, { duration: on ? 0.5 : 0.2 });
  });
  first = false;
}

groupsEl.addEventListener("change", (e) => {
  const li = e.target.closest(".ob-item");
  if (!li) return;
  const t = tasks.find((x) => x.id === li.dataset.id);
  if (!t) return;
  t.done = e.target.checked;
  save();
  li.classList.toggle("is-done", t.done);
  const g = li.closest(".ob-group");
  if (g) {
    const all = tasks.filter((x) => x.owner === t.owner);
    g.querySelector("h2 span").textContent = `${all.filter((x) => x.done).length} of ${all.length}`;
  }
  progress();
  if (filter !== "all") setTimeout(render, reduce ? 0 : 320);
});

const chips = [...document.querySelectorAll("[data-filter] .chip")];
chips.forEach((c) => c.addEventListener("click", () => {
  filter = c.dataset.f;
  chips.forEach((x) => x.setAttribute("aria-pressed", String(x === c)));
  render();
  if (M && !reduce && groupsEl.children.length) M.animate([...groupsEl.children], { opacity: [0, 1], transform: ["translateY(10px)", "translateY(0px)"] }, { duration: 0.28, delay: M.stagger(0.05) });
}));
document.querySelector("[data-show-all]").addEventListener("click", () => document.querySelector('[data-f="all"]').click());

const form = document.querySelector("[data-add]");
const err = form.querySelector("[data-err]");
const input = form.querySelector('input[name="task"]');
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (text.length < 3) {
    input.setAttribute("aria-invalid", "true");
    err.classList.remove("is-ok");
    err.textContent = text ? "A few more words, please: at least three letters." : "Write the task first.";
    input.focus();
    return;
  }
  input.removeAttribute("aria-invalid");
  const owner = form.querySelector("select").value;
  const t = { id: "u" + Date.now(), owner, task: text, due: "Mon", done: false };
  tasks.push(t);
  save();
  input.value = "";
  if (filter === "done") document.querySelector('[data-f="all"]').click(); else render();
  const li = groupsEl.querySelector(`[data-id="${t.id}"]`);
  if (li && M && !reduce) M.animate(li, { opacity: [0, 1], transform: ["translateX(-12px)", "translateX(0px)"] }, { duration: 0.3 });
  err.classList.add("is-ok");
  err.textContent = `Added to ${owner}'s list.`;
});
input.addEventListener("input", () => { input.removeAttribute("aria-invalid"); err.textContent = ""; });

document.querySelector("[data-reset]").addEventListener("click", () => {
  tasks = base();
  try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ }
  render();
});

render();

/* Hero arrival once, then scroll-driven: the house drifts up as the hero scrolls away (Motion scroll),
   and the groups deal in when the list comes into view (Motion inView). */
if (M && !reduce) {
  const house = document.querySelector(".ob-house");
  M.scroll(M.animate(house, { transform: ["translateY(0px)", "translateY(-24px)"] }, { ease: "linear" }), { target: document.querySelector(".ob-hero"), offset: ["start start", "end start"] });
  M.animate([...document.querySelectorAll(".ob-hero .container > div:first-child > *")], { opacity: [0, 1], transform: ["translateY(16px)", "translateY(0px)"] }, { duration: 0.42, delay: M.stagger(0.07) });
  M.animate(".ob-progress", { opacity: [0, 1], transform: ["translateY(16px)", "translateY(0px)"] }, { duration: 0.42, delay: 0.2 });
  M.inView(".ob-main", () => {
    M.animate([...document.querySelectorAll(".ob-group")], { opacity: [0, 1], transform: ["translateY(18px)", "translateY(0px)"] }, { duration: 0.4, delay: M.stagger(0.06) });
  }, { margin: "0px 0px -10% 0px" });
}
