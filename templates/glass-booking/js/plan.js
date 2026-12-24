/*
  plan.js: the stages and request page (ES module).
  - Stages are worked out from the trail in content.js (distance, metres up and down between huts); the nights you
    booked are marked, the others dimmed.
  - The request shows each night with your bunks or waitlist, and the total; the form validates on send and shows
    sending and sent states (a sample: nothing leaves the browser).
  - Motion (scroll-driven): the route line draws down the stages as you scroll (Motion scroll, scaleY); stages
    rise in with inView.
  Original work for Cardzo. MIT licence.
*/
import "../engine/vendor/motion/motion.js";

const M = globalThis.Motion;
const SB = window.SB, X = window.SBX;
const motionOk = document.documentElement.classList.contains("motion-ok");
const $ = (s) => document.querySelector(s);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const T = X.trip(), legs = X.legs(T);

/* header copy */
$("[data-pl-title]").textContent = `${legs.length === 5 ? "Five" : legs.length} night${legs.length > 1 ? "s" : ""} from ${SB.huts[T.start].name}`;
$("[data-pl-lede]").textContent = `${X.longDate(T.date)} to ${X.longDate(X.addDays(T.date, legs.length))}, ${T.walkers} walker${T.walkers > 1 ? "s" : ""}. Check the stages, then send one request: Saddleback asks every hut on your route at once.`;

/* stages */
const trail = SB.trail;
const climb = (k0, k1) => {
  let up = 0, down = 0;
  const pts = trail.filter(([k]) => k >= k0 && k <= k1);
  for (let i = 1; i < pts.length; i++) { const d = pts[i][1] - pts[i - 1][1]; if (d > 0) up += d; else down -= d; }
  return [up, down];
};
const stops = [{ name: SB.start.name, alt: SB.start.alt, km: 0 }, ...SB.huts.map((h, i) => ({ ...h, i })), { name: SB.finish.name, alt: SB.finish.alt, km: trail[trail.length - 1][0] }];
const times = ["3 h 50 min", ...SB.huts.map((h) => h.next)];
const ol = $("[data-stages]");
for (let s = 1; s < stops.length; s++) {
  const a = stops[s - 1], b = stops[s];
  const [up, down] = climb(a.km, b.km);
  const isHut = s < stops.length - 1;
  const booked = isHut && legs.some((l) => l.hut === b.i);
  const li = el("li", `stage${isHut ? " stage--hut" : ""}${isHut && !booked ? " stage--off" : ""}`);
  const card = el("div", "stage__card pane");
  const top = el("p", "stage__top");
  const leg = legs.find((l) => l.hut === b.i);
  top.append(el("span", null, `Stage ${s}`), el("span", null, isHut ? (booked ? `Night ${legs.indexOf(leg) + 1}, ${X.shortDate(leg.date)}` : "Not in your trip") : "Bus to the valley"));
  const facts = el("p", "stage__facts");
  const f = (k, v) => { const sp = el("span", null, `${k} `); sp.append(el("b", null, v)); facts.append(sp); };
  f("From", a.name); f("Distance", `${(b.km - a.km).toFixed(1)} km`); f("Up", `${X.nf.format(up)} m`); f("Down", `${X.nf.format(down)} m`); f("Time", times[s - 1]);
  card.append(top, el("h3", "stage__name", `${b.name}, ${X.nf.format(b.alt)} m`), facts);
  li.append(el("i", "stage__dot"), card);
  ol.append(li);
}

/* request summary */
const rn = $("[data-req-nights]");
let sum = 0;
legs.forEach((l, k) => {
  const h = SB.huts[l.hut], p = X.price(l.hut, T.member);
  sum += p * T.walkers;
  const picks = (T.picks[k] || []).slice().sort((x, y) => x - y);
  const li = el("li");
  li.append(el("span", "n", `N${k + 1} ${X.shortDate(l.date)}`), el("span", null, h.name), el("span", "mono", X.money(p * T.walkers)));
  let line;
  if (l.dorm.free === 0) line = el("span", "b w", T.wait.includes(k) ? "Full: on the waitlist" : "Full: request goes on the waitlist");
  else if (picks.length) line = el("span", "b", `Bunks ${picks.map((n) => String(n).padStart(2, "0")).join(", ")}${picks.length < T.walkers ? `, ${T.walkers - picks.length} on the waitlist` : ""}`);
  else line = el("span", "b", "Bunks: the hut chooses");
  li.append(line); rn.append(li);
});
$("[data-req-walkers]").textContent = `${T.walkers} walker${T.walkers > 1 ? "s" : ""}, half board${T.member ? ", member prices" : ""}`;
$("[data-req-total]").textContent = X.money(sum);

/* form */
const form = $("[data-form]"), status = $("[data-status]"), send = $("[data-send]");
const rules = [
  ["f-name", "e-name", (v) => v.trim().length > 1],
  ["f-email", "e-email", (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim())],
];
const check = (id, eid, ok) => { const i = document.getElementById(id), e = document.getElementById(eid), good = ok(i.value); i.setAttribute("aria-invalid", String(!good)); if (good) i.removeAttribute("aria-describedby"); else i.setAttribute("aria-describedby", eid); e.hidden = good; return good; };
rules.forEach(([id, eid, ok]) => document.getElementById(id).addEventListener("blur", (ev) => { if (ev.target.value) check(id, eid, ok); }));
form.addEventListener("submit", (e) => {
  e.preventDefault();
  let good = rules.map(([id, eid, ok]) => check(id, eid, ok)).every(Boolean);
  const terms = $("[data-terms]"); $("#e-terms").hidden = terms.checked; if (!terms.checked) good = false;
  if (!good) { status.textContent = "Check the highlighted fields."; const bad = form.querySelector('[aria-invalid="true"]') || terms; bad.focus(); return; }
  send.setAttribute("aria-busy", "true"); send.textContent = "Sending to the huts"; status.textContent = "Sending your request.";
  setTimeout(() => {
    form.hidden = true;
    const ref = `SB-${T.date.slice(5).replace("-", "")}-${String(Math.floor(1000 + Math.random() * 9000))}`;
    $("[data-ref]").textContent = ref;
    const done = $("[data-done]"); done.hidden = false; done.focus();
    if (motionOk) M.animate(done, { opacity: [0, 1], transform: ["translateY(12px)", "none"] }, { duration: 0.4, ease: [0.22, 1, 0.36, 1] });
  }, 900);
});

/* scroll-driven motion */
if (motionOk) {
  const rail = $("[data-rail]");
  M.scroll((p) => { rail.style.transform = `scaleY(${Math.min(1, p * 1.15).toFixed(4)})`; }, { target: $(".stages__wrap"), offset: ["start 70%", "end 60%"] });
  const items = [...document.querySelectorAll(".stage")];
  items.forEach((it) => { if (it.getBoundingClientRect().top > innerHeight) { it.style.opacity = "0"; M.inView(it, () => { M.animate(it, { opacity: [0, 1], transform: ["translateY(18px)", "none"] }, { duration: 0.4, ease: [0.22, 1, 0.36, 1] }); }, { amount: 0.4 }); } });
  M.animate([...document.querySelectorAll(".plan__head > *, .req__card")], { opacity: [0, 1], transform: ["translateY(16px)", "none"] }, { duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: M.stagger(0.07) });
}
