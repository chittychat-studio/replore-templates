/*
  admissions.js: the Starting school page. Five numbered steps that rise in as they arrive and drift apart a
  little as you scroll (Motion), a first-day packing list whose ticks are drawn in green felt-tip (anime.js) and
  remembered on this device, and the parents' questions as sticky notes that open.
*/
import { M, reduced, EASE, $, $$, esc, watch, drawMarks, pend } from "./site.js";
import { STEPS, BRING, FAQ } from "./content.js";
import { TICK } from "./drawing.js";

$("[data-steps]").innerHTML = STEPS.map((s) => `<li class="stepcard" data-reveal><span class="stepcard__n" aria-hidden="true">${s.n}</span><div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div></li>`).join("");
$("[data-faq]").innerHTML = FAQ.map(([q, a]) => `<details data-reveal><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("");

const KEY = "wren-bring";
let saved = [];
try { saved = JSON.parse(localStorage.getItem(KEY) || "[]"); if (!Array.isArray(saved)) saved = []; } catch (e) { saved = []; }
const list = $("[data-bring]");
list.innerHTML = BRING.map((b, i) => `<li><label><input type="checkbox" data-i="${i}"${saved.includes(i) ? " checked" : ""}><span class="box">${TICK}</span><span class="bring__t">${esc(b)}</span></label></li>`).join("");
const count = () => {
  const n = $$("input:checked", list).length;
  $("[data-bring-count]").textContent = n === BRING.length ? "all packed. See you in September!" : `${n} of ${BRING.length} packed`;
};
list.addEventListener("change", (e) => {
  const i = Number(e.target.dataset.i);
  const tick = $(".draw", e.target.parentElement);
  if (e.target.checked && tick && !reduced) { tick.setAttribute("data-pending", ""); drawMarks([tick], { duration: 300 }); }
  const on = $$("input:checked", list).map((x) => Number(x.dataset.i));
  try { localStorage.setItem(KEY, JSON.stringify(on)); } catch (err) { /* private window: the list lasts this visit */ }
  count();
});
count();

/* Hero entrance. */
const rise = $$("[data-rise]");
if (reduced || !M) rise.forEach((el) => (el.style.opacity = 1));
else rise.forEach((el, i) => M.animate(el, { opacity: [0, 1], y: [18, 0] }, { duration: 0.3, delay: 0.06 + i * 0.07, ease: EASE }));
pend($(".pagehead"));
drawMarks($$(".pagehead .draw"), { duration: 700, start: 400 });

watch();

/* Scroll: the step cards fan out a little as the list passes; the sticky notes lift. */
if (M && M.scroll && !reduced) {
  $$(".stepcard").forEach((c, i) => M.scroll(M.animate(c, { x: [i % 2 ? 30 : -30, 0] }, { ease: "linear" }), { target: c, offset: ["start end", "start 60%"] }));
  $$(".faq details").forEach((d, i) => M.scroll(M.animate(d, { y: [20 + (i % 3) * 14, 0] }, { ease: "linear" }), { target: $(".faq"), offset: ["start end", "start 50%"] }));
}
