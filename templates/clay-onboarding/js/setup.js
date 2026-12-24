/*
  setup.js (Hearth): the full setup page. The same flow as the home hero (js/flow.js) in its full form (move-in
  date, room sizes, rota cadence), driving the same clay house (js/house.js). On a small screen the house sits
  above the card; on a wide one it stays in view (sticky) while you answer. Scroll-driven: the house turns a
  little as the page scrolls (Motion scroll).
  Original work for the Cardzo template gallery. MIT licence.
*/
import { mountFlow } from "./flow.js";
import { mountHouse } from "./house.js";

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const fig = document.querySelector("[data-house]");
let house = null;
try { house = mountHouse(fig, { cam: [7.5, 6.6, 12.5], look: [0, 1.4, 0] }); } catch (e) { house = null; }
const noop = { setStage() {}, setName() {}, setMates() {}, setRooms() {} };
mountFlow(document.querySelector("[data-flow]"), { full: true, house: house || noop });

const M = window.Motion;
if (M && !reduce) {
  M.animate(".setup .sec-head > *", { opacity: [0, 1], transform: ["translateY(14px)", "translateY(0px)"] }, { duration: 0.4, delay: M.stagger(0.06) });
  M.animate(".setup__stage", { opacity: [0, 1], transform: ["scale(.97)", "scale(1)"] }, { duration: 0.45, ease: [0.22, 1, 0.36, 1] });
  M.animate(".setup__card", { opacity: [0, 1], transform: ["translateY(18px)", "translateY(0px)"] }, { duration: 0.42, delay: 0.12 });
  if (house) M.scroll((p) => house.setProgress(p), { target: document.querySelector(".setup"), offset: ["start start", "end start"] });
}
