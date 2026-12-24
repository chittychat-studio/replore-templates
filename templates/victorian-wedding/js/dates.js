/*
  dates.js: the dates page. A month calendar read from DIARY in js/content.js (open, held, taken), a date that can
  arrive from the invitation (?date=YYYY-MM-DD), and the enquiry letter with its states. Motion runs the month
  change; the sealed reply reuses the wax seal drawing.
*/
import { DIARY } from "./content.js";
import { $, $$, esc, reduced, longDate, toast } from "./site.js";
import { seal } from "./engraving.js";

const M = window.Motion;
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const FIRST = { y: 2027, m: 3 }, LAST = { y: 2027, m: 9 }; // April to October 2027
const iso = (y, m, d) => `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
const statusOf = (k) => DIARY[k] || "open";

const grid = $("[data-cal-grid]"), title = $("[data-cal-month]"), prev = $("[data-cal-prev]"), next = $("[data-cal-next]");
const chosenEl = $("[data-chosen]");
let view = { ...FIRST }, chosen = null;

const q = new URLSearchParams(location.search).get("date");
if (q && /^\d{4}-\d{2}-\d{2}$/.test(q)) {
  const [y, m] = q.split("-").map(Number);
  if (y === 2027 && m - 1 >= FIRST.m && m - 1 <= LAST.m) { view = { y, m: m - 1 }; chosen = q; }
}

function renderMonth(dir = 0) {
  const { y, m } = view;
  title.textContent = `${MONTHS[m]} ${y}`;
  prev.disabled = y === FIRST.y && m === FIRST.m;
  next.disabled = y === LAST.y && m === LAST.m;
  const first = new Date(y, m, 1), days = new Date(y, m + 1, 0).getDate();
  const lead = (first.getDay() + 6) % 7; // weeks start on Monday
  let html = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => `<span class="cal__dow" aria-hidden="true">${d}</span>`).join("");
  html += Array.from({ length: lead }, () => `<span class="cal__day is-blank" aria-hidden="true"></span>`).join("");
  for (let d = 1; d <= days; d++) {
    const k = iso(y, m, d), st = statusOf(k);
    const label = { open: "", held: "held", taken: "taken" }[st];
    html += `<button type="button" class="cal__day" data-k="${k}" data-status="${st}" aria-pressed="${k === chosen}" ${st === "taken" ? "disabled" : ""} aria-label="${esc(longDate(k))}, ${st}">${d}<small>${label}</small></button>`;
  }
  grid.innerHTML = html;
  if (dir && !reduced && M) M.animate(grid, { opacity: [0, 1], x: [dir * 24, 0] }, { duration: 0.3, ease: [0.22, 1, 0.36, 1] });
}
function choose(k) {
  if (statusOf(k) === "taken") { chosen = null; chosenEl.textContent = `${longDate(k)} is already taken. Choose another date, or ask and we will tell you if it frees up.`; return; }
  chosen = k;
  $$(".cal__day[data-k]", grid).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.k === k)));
  const st = statusOf(k);
  chosenEl.textContent = st === "held" ? `${longDate(k)}: held by another couple. We will put you next in line.` : `${longDate(k)}: open.`;
}
grid.addEventListener("click", (e) => { const b = e.target.closest(".cal__day[data-k]"); if (b && !b.disabled) choose(b.dataset.k); });
prev.addEventListener("click", () => { view.m -= 1; renderMonth(-1); });
next.addEventListener("click", () => { view.m += 1; renderMonth(1); });
renderMonth();
if (chosen) choose(chosen);

/* The enquiry letter. */
const form = $("[data-enquiry]"), err = $("[data-enq-err]"), letter = $("[data-letter]");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const fd = new FormData(form);
  const names = String(fd.get("names") || "").trim(), email = String(fd.get("email") || "").trim();
  const problems = [];
  const nIn = $("[name=names]", form), eIn = $("[name=email]", form);
  nIn.setAttribute("aria-invalid", String(!names));
  const okMail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  eIn.setAttribute("aria-invalid", String(!okMail));
  if (!names) problems.push("your names");
  if (!okMail) problems.push("an email we can reply to");
  if (fd.get("kind") === "date" && !chosen) problems.push("a date on the calendar (or choose a viewing first)");
  if (problems.length) {
    err.hidden = false; err.textContent = "Please add " + problems.join(", ") + ".";
    (!names ? nIn : !okMail ? eIn : grid).focus?.();
    return;
  }
  err.hidden = true;
  const parts = names.split(/\s+and\s+|\s*&\s*/i);
  const ini = (s) => ((s || "").match(/[A-Za-z]/) || ["H"])[0].toUpperCase();
  letter.innerHTML = `${seal(ini(parts[0]), ini(parts[1] || parts[0]))}<h3>Your letter is on its way</h3>
    <p>Thank you, ${esc(names)}. ${fd.get("kind") === "date" && chosen ? `We will write within two days about <em>${esc(longDate(chosen))}</em>.` : "We will write within two days with viewing times."}</p>
    <p class="small muted">Sample: nothing was sent.</p><button class="btn btn--line" type="button" data-again>Write another</button>`;
  form.hidden = true; letter.hidden = false; letter.focus();
  if (!reduced && M) M.animate($(".seal", letter), { opacity: [0, 1], scale: [1.6, 1], rotate: [-12, 0] }, { duration: 0.36, ease: [0.22, 1, 0.36, 1] });
  toast("Letter sealed (sample)");
});
letter.addEventListener("click", (e) => { if (e.target.closest("[data-again]")) { letter.hidden = true; form.hidden = false; $("[name=names]", form).focus(); } });
