/*
  lesson.js: the sample lesson page. Fraction bars (fractions.js), a quick check with feedback,
  and the explain-back note (kept in this browser only), plus the step list that follows scroll.
  Original work for the Cardzo template gallery. MIT licence.
*/
import { mountLesson } from "./fractions.js";

document.querySelectorAll("[data-lesson]").forEach(mountLesson);

const check = document.querySelector("[data-check]");
check?.addEventListener("submit", (e) => {
  e.preventDefault();
  const out = check.querySelector("[data-check-out]");
  const v = new FormData(check).get("q1");
  out.className = "check__out";
  if (!v) { out.textContent = "Pick an answer first."; return; }
  if (v === "b") { out.textContent = "Right. 1/2 is 3/6 and 1/3 is 2/6, so together they make 5/6."; out.classList.add("is-right"); }
  else { out.textContent = "Not quite. Cut both into sixths first: 1/2 is 3/6 and 1/3 is 2/6."; out.classList.add("is-wrong"); }
});

const KEY = "okapi-note-4.2";
const explain = document.querySelector("[data-explain]");
if (explain) {
  const ta = explain.querySelector("textarea");
  try { ta.value = localStorage.getItem(KEY) || ""; } catch { /* storage blocked: the note just is not kept */ }
  explain.addEventListener("submit", (e) => {
    e.preventDefault();
    const out = explain.querySelector("[data-explain-out]");
    if (!ta.value.trim()) { out.textContent = "Write a sentence first."; return; }
    try { localStorage.setItem(KEY, ta.value); out.textContent = "Saved on this device."; }
    catch { out.textContent = "Could not save in this browser, but your note is still on the page."; }
  });
}

// highlight the step in view
const links = [...document.querySelectorAll(".toc a")];
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    links.forEach((a) => a.toggleAttribute("aria-current", a.getAttribute("href") === "#" + en.target.id));
    links.forEach((a) => { if (a.hasAttribute("aria-current")) a.setAttribute("aria-current", "step"); });
  });
}, { rootMargin: "-30% 0px -60% 0px" });
document.querySelectorAll(".lstep").forEach((s) => io.observe(s));
