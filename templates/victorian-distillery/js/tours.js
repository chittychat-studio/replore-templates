/*
  tours.js: the tours page. The next sessions are worked out from today (Fridays and Saturdays); a sold-out session
  is struck through; choosing one fills the admission card, the guests stepper keeps within the places left and the
  total updates; the form checks name, email and age and then stamps the card (Motion). Session days rise in as
  they arrive (Motion inView) and the card follows the scroll on wide screens (Motion scroll).
*/
import { $, $$, M, reduced, EASE, money, drawIn, watch, sessions } from "./site.js";
import { TOUR } from "./content.js";

const list = sessions(12);
const byDay = new Map();
list.forEach((s, i) => { const k = s.day.toDateString(); if (!byDay.has(k)) byDay.set(k, []); byDay.get(k).push({ ...s, i }); });
const long = (d) => d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
$("[data-sessions]").innerHTML = [...byDay.values()].map((ss) => `<div class="day" data-reveal><h3>${long(ss[0].day)}</h3><div class="slots">${ss.map((s) =>
  `<button class="slot" type="button" aria-pressed="false" data-i="${s.i}"${s.left === 0 ? " disabled" : ""}><span class="slot__t">${s.t}</span><span class="slot__left">${s.left === 0 ? "sold out" : `${s.left} of ${TOUR.cap} left`}</span></button>`).join("")}</div></div>`).join("");

let pick = null, guests = 2;
const when = $("[data-when]"), out = $("[data-guests]"), total = $("[data-total]"), msg = $("[data-book-msg]");
const upd = () => {
  const max = pick ? pick.left : TOUR.cap;
  guests = Math.max(1, Math.min(max, guests));
  out.textContent = guests;
  total.textContent = money(guests * TOUR.price);
  $("[data-step='-1']").disabled = guests <= 1;
  $("[data-step='1']").disabled = guests >= max;
};
$("[data-sessions]").addEventListener("click", (e) => {
  const b = e.target.closest(".slot"); if (!b || b.disabled) return;
  $$(".slot").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
  pick = list[Number(b.dataset.i)];
  when.textContent = `${long(pick.day)} at ${pick.t}. ${pick.left} places left.`;
  msg.textContent = "";
  upd();
  if (M && !reduced) M.animate($("[data-ticket]"), { rotate: [-1.5, 0], y: [-6, 0] }, { duration: 0.3, ease: EASE });
});
$$("[data-step]").forEach((b) => b.addEventListener("click", () => { guests += Number(b.dataset.step); upd(); }));
upd();

const f = $("[data-book]"), done = $("[data-book-done]");
f.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = f.elements.name.value.trim(), email = f.elements.email.value.trim();
  const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  f.elements.name.setAttribute("aria-invalid", String(!name)); f.elements.email.setAttribute("aria-invalid", String(!okEmail));
  if (!pick) { msg.textContent = "Choose a time first."; return; }
  if (!name) { msg.textContent = "A name for the list at the door, please."; f.elements.name.focus(); return; }
  if (!okEmail) { msg.textContent = "That email address looks incomplete."; f.elements.email.focus(); return; }
  if (!f.elements.age.checked) { msg.textContent = "Tours are for over 18s only."; f.elements.age.focus(); return; }
  $("[data-book-summary]").textContent = `${name}, ${guests} ${guests === 1 ? "place" : "places"} on ${long(pick.day)} at ${pick.t}. ${money(guests * TOUR.price)} to pay at the door. A note is on its way to ${email}.`;
  f.hidden = true; done.hidden = false;
  if (M && !reduced) M.animate($(".stamp", done), { scale: [1.8, 1], opacity: [0, 1], rotate: [-18, -5] }, { duration: 0.3, ease: EASE });
});
$("[data-again]").addEventListener("click", () => { f.hidden = false; done.hidden = true; });

const rise = $$("[data-rise]");
if (reduced || !M) rise.forEach((el) => (el.style.opacity = 1));
else rise.forEach((el, i) => M.animate(el, { opacity: [0, 1], y: [18, 0] }, { duration: 0.32, delay: 0.05 + i * 0.07, ease: EASE }));
$$(".ticket .cf").forEach((c) => drawIn(c, { duration: 500, each: 30 }));
if (M && M.scroll && !reduced && window.matchMedia("(min-width: 960px)").matches) M.scroll(M.animate($("[data-ticket]"), { y: [0, 60] }, { ease: "linear" }), { target: $(".book"), offset: ["start start", "end end"] });
watch();
