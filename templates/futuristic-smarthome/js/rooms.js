/*
  rooms.js: the app page (ES module). Pick a room; its light, setpoint and blinds follow the schedule at the house
  time you choose, and moving a control holds the room in manual until you resume. The light timeline shows the
  whole day for that room; the plan below lists what the room does and when, with a rail that draws down it as you
  scroll (Motion scroll) and rows that arrive with inView. Original work for Cardzo. MIT licence.
*/
import "../engine/vendor/motion/motion.js";

const M = globalThis.Motion;
const AU = window.AU, X = window.AUX;
const motionOk = document.documentElement.classList.contains("motion-ok");
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

let minute = 1140, roomId = (location.hash.slice(1) && AU.rooms.some((r) => r.id === location.hash.slice(1))) ? location.hash.slice(1) : "living";
const manual = {}; // roomId -> { light, set, blind }
const setpoint = (r, st) => (st.away ? 17 : minute >= 1380 || minute < 360 ? 18 : r.temp);

function list() {
  const ul = $("[data-list]"); ul.textContent = "";
  const st = X.stateAt(minute);
  AU.rooms.forEach((r) => {
    const li = el("li"), b = el("button"); b.type = "button"; b.setAttribute("aria-current", String(r.id === roomId));
    const lv = manual[r.id] ? manual[r.id].light / 100 : st.levels[r.id];
    const dot = el("i", lv > 0 ? "is-lit" : ""); dot.setAttribute("aria-hidden", "true");
    b.append(el("b", null, r.name), dot, el("small", null, `${lv > 0 ? Math.round(lv * 100) + "%" : "OFF"}, ${r.floor ? "UPPER" : "GROUND"} FLOOR`));
    b.addEventListener("click", () => { roomId = r.id; history.replaceState(null, "", `#${r.id}`); draw(); planList(); });
    li.append(b); ul.append(li);
  });
}
function draw() {
  const r = AU.rooms.find((x) => x.id === roomId), st = X.stateAt(minute), man = manual[roomId];
  const light = man ? man.light : Math.round(st.levels[roomId] * 100);
  const set = man ? man.set : setpoint(r, st);
  const blind = man ? man.blind : Math.round(st.blinds * 100);
  $("[data-p-floor]").textContent = r.floor ? "UPPER FLOOR" : "GROUND FLOOR";
  $("[data-p-name]").textContent = r.name;
  const ev = AU.day[st.idx];
  $("[data-p-why]").textContent = man ? "Held by hand." : `${r.aspect}. ${ev ? `Since ${ev.t}: ${ev.title.toLowerCase()}.` : ""}`;
  $("[data-p-temp]").textContent = (st.away ? 17.5 : r.temp).toFixed(1);
  $("[data-c-light]").value = String(light); $("[data-v-light]").textContent = light ? `${light}%` : "OFF";
  $("[data-c-set]").textContent = `${set.toFixed(1)} C`;
  $("[data-c-blind]").value = String(blind); $("[data-v-blind]").textContent = `${blind}%`;
  $("[data-hold]").hidden = !man;
  $("[data-now]").textContent = X.hhmm(minute);
  $("[data-st-time]").textContent = X.hhmm(minute); $("[data-st-out]").textContent = `${X.outsideAt(minute)} C`; $("[data-st-mode]").textContent = st.away ? "AWAY" : "HOME";
  // timeline: light level across the day in 15 minute slices
  const bar = $("[data-tl]"); $$("[data-tl] span").forEach((s) => s.remove());
  for (let m = 360; m < 1380; m += 15) { const s = el("span"); s.style.flex = "1"; s.style.opacity = String(X.stateAt(m).levels[roomId]); bar.append(s); }
  $("[data-tl-now]").style.transform = `translateX(${((minute - 360) / 1020 * bar.clientWidth).toFixed(1)}px)`;
  list();
}
function hold(patch) {
  const r = AU.rooms.find((x) => x.id === roomId), st = X.stateAt(minute);
  manual[roomId] = Object.assign({ light: Math.round(st.levels[roomId] * 100), set: setpoint(r, st), blind: Math.round(st.blinds * 100) }, manual[roomId], patch);
  draw();
}
$("[data-c-light]").addEventListener("input", (e) => hold({ light: +e.target.value }));
$("[data-c-blind]").addEventListener("input", (e) => hold({ blind: +e.target.value }));
$("[data-c-up]").addEventListener("click", () => { const r = AU.rooms.find((x) => x.id === roomId); hold({ set: Math.min(26, (manual[roomId]?.set ?? setpoint(r, X.stateAt(minute))) + 0.5) }); });
$("[data-c-down]").addEventListener("click", () => { const r = AU.rooms.find((x) => x.id === roomId); hold({ set: Math.max(12, (manual[roomId]?.set ?? setpoint(r, X.stateAt(minute))) - 0.5) }); });
$("[data-resume]").addEventListener("click", () => { delete manual[roomId]; draw(); });
$("[data-t]").addEventListener("input", (e) => { minute = +e.target.value; Object.keys(manual).forEach((k) => delete manual[k]); draw(); });
addEventListener("resize", draw);

function planList() {
  const r = AU.rooms.find((x) => x.id === roomId);
  $("[data-pl-title]").textContent = `The ${r.name.toLowerCase()}'s day`;
  const ol = $("[data-plan]"); ol.textContent = "";
  let level = 0;
  AU.day.forEach((ev) => {
    const touches = roomId in ev.set || ev.away != null || ev.blinds != null;
    if (!touches) return;
    if (roomId in ev.set) level = ev.set[roomId];
    const li = el("li"); const d = el("div");
    d.append(el("b", null, ev.title), el("span", "d", ev.text));
    li.append(el("time", null, ev.t), el("i", `dot${level > 0 ? " is-lit" : ""}`), d, el("span", "lv", level > 0 ? `LIGHT ${Math.round(level * 100)}%` : "LIGHT OFF"));
    ol.append(li);
  });
  if (motionOk) M.animate([...ol.children], { opacity: [0, 1], transform: ["translateY(14px)", "translateY(0px)"] }, { duration: 0.35, ease: [0.22, 1, 0.36, 1], delay: M.stagger(0.04) });
}

draw();
planList();
if (motionOk) {
  const rail = $("[data-rail]");
  M.scroll((p) => { rail.style.transform = `scaleY(${Math.min(1, p * 1.2).toFixed(4)})`; }, { target: $(".dayplan__wrap"), offset: ["start 80%", "end 60%"] });
  M.animate([...document.querySelectorAll(".app__head > *, .app__grid")], { opacity: [0, 1], transform: ["translateY(16px)", "translateY(0px)"] }, { duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: M.stagger(0.06) });
}
