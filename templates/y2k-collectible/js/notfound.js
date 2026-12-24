/* notfound.js: the 404 page. A chrome drop charm falls in, bounces once and settles on its ring. */
import { M, reduced, $ } from "./site.js";
import { charm } from "./charms.js";

const el = $("[data-nf]");
el.innerHTML = charm("drop", { label: "A chrome drop charm" });
if (!reduced && M) M.animate($(".charm", el), { y: [-160, 0], rotate: [-30, 0], opacity: [0, 1] }, { type: "spring", stiffness: 220, damping: 9 });
