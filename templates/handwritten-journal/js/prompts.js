/*
  prompts.js: the prompt library. Circle a theme (the ring is drawn in teal felt-tip by anime.js) to filter; copy a
  prompt to the clipboard. Cards rise in as they arrive (Motion inView) and the columns drift apart slightly as
  you scroll (Motion scroll).
*/
import { M, reduced, EASE, $, $$, esc, pend, drawPens, toast, watch } from "./site.js";
import { LIBRARY } from "./content.js";
import { RING } from "./doodles.js";

const themes = ["everything", ...new Set(LIBRARY.map((p) => p.theme))];
const tEl = $("[data-themes]"), lib = $("[data-lib]"), empty = $("[data-empty]");
tEl.innerHTML = themes.map((t, i) => `<button type="button" aria-pressed="${i === 0}" data-t="${esc(t)}">${RING}${esc(t)}</button>`).join("");
pend(tEl);
const ring = (b) => { const p = $(".pen", b); p.setAttribute("data-pending", ""); drawPens([p], { duration: 420 }); };
const draw = (theme) => {
  const list = LIBRARY.filter((p) => theme === "everything" || p.theme === theme);
  lib.innerHTML = list.map((p) => `<li><p class="lib__theme">${esc(p.theme)}</p><p class="lib__q">${esc(p.q)}</p><button class="lib__copy" type="button" data-q="${esc(p.q)}">copy</button></li>`).join("");
  empty.hidden = list.length > 0;
  if (M && !reduced) M.animate($$("li", lib), { opacity: [0, 1], y: [16, 0] }, { duration: 0.3, delay: M.stagger(0.04), ease: EASE });
};
tEl.addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  $$("button", tEl).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
  ring(b); draw(b.dataset.t);
});
lib.addEventListener("click", async (e) => {
  const b = e.target.closest(".lib__copy"); if (!b) return;
  try { await navigator.clipboard.writeText(b.dataset.q); toast("Copied. Write it tonight."); } catch (err) { toast("Copy did not work here: select the words instead."); }
});
draw("everything");

const rise = $$("[data-rise]");
if (reduced || !M) rise.forEach((el) => (el.style.opacity = 1));
else rise.forEach((el, i) => M.animate(el, { opacity: [0, 1], y: [18, 0] }, { duration: 0.32, delay: 0.05 + i * 0.07, ease: EASE }));
setTimeout(() => ring($("button", tEl)), reduced ? 0 : 500);
if (M && M.scroll && !reduced) M.scroll(M.animate(lib, { y: [30, -10] }, { ease: "linear" }), { target: lib, offset: ["start end", "end start"] });
watch();
