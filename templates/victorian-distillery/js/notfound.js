/* notfound.js: the 404 page. An empty bottle draws itself and its label fades away, like the angels' share. */
import { $, M, reduced, drawIn } from "./site.js";
import { bottle } from "./engraving.js";

const el = $("[data-nf]");
el.innerHTML = bottle({ name: "Empty Bottle", label: "No. 404", abv: 0, cl: 70, ink: "copper" });
drawIn(el, { duration: 1100, each: 14, start: 200 });
drawIn($("[data-rule-slot]"), { duration: 600, each: 30, start: 700 });
if (!reduced && M) M.animate(el.querySelectorAll("path.label, .label__rule, text"), { opacity: [1, 0.15] }, { duration: 2.4, delay: 1.6 });
