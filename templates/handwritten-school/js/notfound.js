/* notfound.js: the 404 page. A paper aeroplane loops in, nose-dives and lands on the line; the ring is drawn. */
import { M, reduced, $, $$, drawMarks, pend } from "./site.js";
import { plane } from "./drawing.js";
const el = $("[data-nf]");
el.innerHTML = plane();
pend(document);
drawMarks($$(".draw"), { duration: 700, start: 900 });
if (!reduced && M) M.animate(el, { x: [-260, -60, 40, 0], y: [-120, -160, -40, 0], rotate: [-20, 30, 70, 12], opacity: [0, 1, 1, 1] }, { duration: 1.4, ease: "easeInOut" });
