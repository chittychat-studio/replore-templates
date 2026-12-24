/* notfound.js: the 404 page. An empty engraved bottle draws itself and tips over once. */
import { $, drawIn, reduced } from "./site.js";
import { bottle } from "./engraving.js";
const el = $("[data-nf-bottle]");
el.innerHTML = bottle("tall");
$(".art--bottle", el).style.transformOrigin = "50% 92%";
drawIn(el, { duration: 1100, each: 14, start: 200 });
drawIn($("[data-rule-slot]"), { duration: 700, each: 30, start: 600 });
if (!reduced && window.Motion) window.Motion.animate($(".art--bottle", el), { rotate: [0, -8, 4, -84] }, { duration: 1.4, delay: 1.6, ease: [0.5, 0, 0.75, 0] });
