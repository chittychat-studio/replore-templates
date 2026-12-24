/*
  fund.js: the safety fund planner (fund.html). Goal = essentials x months; months to goal = what is
  left / monthly amount. Validates every field (empty, not a number, zero). The month squares fill in
  order (Motion, transform and opacity only; reduced motion shows them at once).
  Original work for the Cardzo template gallery. MIT licence.
*/
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const money = (n) => "$" + Math.round(n).toLocaleString("en-US");
const $ = (id) => document.getElementById(id);
const ess = $("f-ess"), have = $("f-have"), put = $("f-put");
const btns = [...document.querySelectorAll(".fund__months .yr")];
let months = 3;

function read(input, errId, { allowZero }) {
  const raw = String(input.value).trim();
  const n = Number(raw.replace(/[,$\s]/g, ""));
  let err = "";
  if (!raw) err = "Add an amount, even a rough one.";
  else if (!Number.isFinite(n) || n < 0) err = "Use numbers only, like 1,500.";
  else if (!allowZero && n === 0) err = "This needs to be more than zero.";
  $(errId).textContent = err;
  input.setAttribute("aria-invalid", String(!!err));
  return err ? null : n;
}

function run(animateIt) {
  const e = read(ess, "e-ess", { allowZero: false });
  const h = read(have, "e-have", { allowZero: true });
  const p = read(put, "e-put", { allowZero: false });
  const track = $("r-track");
  if (e === null || h === null || p === null) {
    $("r-line").textContent = "Fix the highlighted field to see your plan.";
    return;
  }
  const goal = e * months;
  const left = Math.max(0, goal - h);
  const n = Math.ceil(left / p);
  $("r-goal").textContent = money(goal);
  $("r-line").textContent = left === 0
    ? "You are already there. Keep it topped up and start on the Later jar."
    : `At ${money(p)} a month you get there in ${n} month${n === 1 ? "" : "s"}.`;
  const share = Math.min(1, h / goal);
  document.getElementById("jar-pct").textContent = `${Math.round(share * 100)}% there`;
  const fill = document.querySelector(".fund__fill");
  const to = `translateY(${(186 * (1 - share)).toFixed(1)}px)`;
  if (!reduce && window.Motion) window.Motion.animate(fill, { transform: to }, { type: "spring", stiffness: 200, damping: 24 });
  else fill.style.transform = to;
  const shown = Math.min(Math.max(n, 1), 36);
  track.innerHTML = Array.from({ length: shown }, (_, i) => `<span class="fund__month${i === shown - 1 ? " is-goal" : " is-full"}">${i + 1}</span>`).join("");
  $("r-key").textContent = n > 36
    ? "That is more than three years. Try one month of essentials first, or a little more each month."
    : "Each square is a month. Green months are saving; the yellow one is the month you reach the goal.";
  if (animateIt && !reduce && window.Motion) {
    window.Motion.animate(track.children, { opacity: [0, 1], transform: ["scale(0.6)", "scale(1)"] }, { duration: 0.22, delay: window.Motion.stagger(0.02), ease: [0.22, 1, 0.36, 1] });
  }
}

[ess, have, put].forEach((i) => {
  i.addEventListener("input", () => run(false));
  i.addEventListener("change", () => run(true));
});
btns.forEach((b) => b.addEventListener("click", () => {
  months = Number(b.dataset.m);
  btns.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
  run(true);
}));
document.getElementById("fund-form").addEventListener("submit", (e) => e.preventDefault());
run(true);
