/* notfound.js: the 404 page. A line is written onto the blank page with the nib. */
import { $, write, M, reduced } from "./site.js";
const box = $("[data-nf-writing]");
write(box, "nothing was written here. try today's page instead", { perChar: 50, delay: 500 });
if (M && !reduced) M.animate($("#nf-title"), { opacity: [0, 1], y: [12, 0] }, { duration: 0.3 });
