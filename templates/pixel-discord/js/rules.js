/*
  rules.js (Moss Club): the code of conduct page. Renders the rules from content.js, and a one-question check on
  giving useful feedback. Scroll-driven: the side windows step in as they arrive (Motion inView, in steps).
  Original work for the Cardzo template gallery. MIT licence.
*/
const S = window.SITE || {};
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const M = window.Motion;
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const STEP = (n) => (t) => Math.ceil(t * n) / n;

const ol = document.querySelector("[data-rules]");
ol.innerHTML = (S.rules || []).map((r) => `<li><div><b>${esc(r.t)}</b><span>${esc(r.d)}</span></div></li>`).join("");

const out = document.querySelector("[data-quiz-out]");
const answers = [
  "Kind, but it does not say what to change. Add one specific thing.",
  "That is the one: specific, about colour, and easy to try.",
  "That answers a question nobody asked. Stay with their drawing."
];
document.querySelector("[data-quiz]").addEventListener("click", (e) => {
  const b = e.target.closest("[data-a]");
  if (!b) return;
  const a = Number(b.dataset.a);
  document.querySelectorAll("[data-a]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
  out.textContent = answers[a];
  if (M && !reduce) M.animate(out, { opacity: [0, 1] }, { duration: 0.2, ease: STEP(3) });
});

if (M && !reduce) {
  M.animate(".rp .chip-tag, .rp h1", { opacity: [0, 1], transform: ["translateY(12px)", "translateY(0px)"] }, { duration: 0.3, delay: M.stagger(0.06), ease: STEP(4) });
  document.querySelectorAll(".rp .win").forEach((w) => {
    w.style.opacity = "0";
    M.inView(w, () => { M.animate(w, { opacity: [0, 1], transform: ["translateY(16px)", "translateY(0px)"] }, { duration: 0.3, ease: STEP(4) }); }, { margin: "0px 0px -10% 0px" });
  });
  M.animate(ol.children, { opacity: [0, 1], transform: ["translateX(-10px)", "translateX(0px)"] }, { duration: 0.24, delay: M.stagger(0.05, { startDelay: 0.2 }), ease: STEP(3) });
}
