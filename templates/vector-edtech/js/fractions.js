/*
  fractions.js: the working fraction-bar lesson (home page preview and lesson page).
  Markup: [data-lesson] holding [data-bar="a|b|sum"] bars, [data-cut], [data-merge], [data-status].
  anime.js 4.5.0 (vendored) draws the cut lines and fills the pieces. Transform and opacity only.
  Reduced motion: the same states, set at once.
  Original work for the Cardzo template gallery. MIT licence.
*/
import { animate, stagger } from "../vendor/anime/anime.esm.min.js";

const reduce = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function build(bar) {
  const of = Number(bar.dataset.of);
  const coarse = Number(bar.dataset.coarse || 0);
  const isSum = bar.dataset.bar === "sum";
  bar.textContent = "";
  bar.style.position = "relative";
  const fills = [];
  for (let i = 0; i < of; i++) {
    const cell = document.createElement("span");
    cell.className = "fr__cell";
    const f = document.createElement("span");
    f.className = "fr__fill";
    if (isSum) {
      const a = Number(bar.dataset.fillA), b = Number(bar.dataset.fillB);
      if (i < a) f.classList.add("is-a");
      else if (i < a + b) f.classList.add("is-b");
      else f.style.display = "none";
      f.style.transform = "scaleX(0)";
    } else if (i >= Number(bar.dataset.fill)) {
      f.style.display = "none";
    }
    cell.appendChild(f);
    bar.appendChild(cell);
    fills.push(f);
  }
  // cut lines: coarse ones always shown, fine ones drawn when the bar is cut
  const ticks = [];
  for (let i = 1; i < of; i++) {
    const t = document.createElement("span");
    const isCoarse = isSum ? i % 12 === 0 : coarse && i % (of / coarse) === 0;
    t.className = "fr__tick" + (isCoarse ? " is-coarse" : "");
    t.style.cssText = `position:absolute;top:0;bottom:0;left:calc(${(i / of) * 100}% - 1px);width:2px;background:#1D2B4F;transform-origin:50% 0;${isCoarse || isSum ? "" : "transform:scaleY(0)"}`;
    if (isSum && !isCoarse) { t.style.width = "1px"; t.style.opacity = "0.3"; }
    if (isSum && isCoarse) { t.style.width = "4px"; t.style.background = "#E2502B"; }
    bar.appendChild(t);
    if (!isCoarse && !isSum) ticks.push(t);
  }
  bar.setAttribute("role", "img");
  return { fills: fills.filter((f) => f.style.display !== "none"), ticks };
}

export function mountLesson(root) {
  const bars = Object.fromEntries([...root.querySelectorAll("[data-bar]")].map((b) => [b.dataset.bar, b]));
  if (!bars.a || !bars.b || !bars.sum) return;
  const A = build(bars.a), B = build(bars.b), SUM = build(bars.sum);
  bars.a.setAttribute("aria-label", "Bar A: three quarters filled");
  bars.b.setAttribute("aria-label", "Bar B: two thirds filled");
  bars.sum.setAttribute("aria-label", "Empty bar for the total");
  const cutBtn = root.querySelector("[data-cut]");
  const mergeBtn = root.querySelector("[data-merge]");
  const status = root.querySelector("[data-status]");
  const fr = root.querySelector("[data-fr]") || root;
  let cut = false, merged = false;

  const setCut = (on) => {
    cut = on;
    cutBtn?.setAttribute("aria-pressed", String(on));
    fr.toggleAttribute("data-cut-on", on);
    const ticks = [...A.ticks, ...B.ticks];
    if (reduce()) ticks.forEach((t) => { t.style.transform = on ? "none" : "scaleY(0)"; });
    else animate(ticks, { scaleY: on ? [0, 1] : [1, 0], duration: 260, delay: stagger(18), ease: "out(3)" });
    bars.a.setAttribute("aria-label", on ? "Bar A: 9 of 12 pieces filled" : "Bar A: three quarters filled");
    bars.b.setAttribute("aria-label", on ? "Bar B: 8 of 12 pieces filled" : "Bar B: two thirds filled");
    if (status) status.textContent = on ? "Both bars now use twelfths: 9/12 and 8/12." : "Back to quarters and thirds.";
  };

  const merge = () => {
    if (!cut) setCut(true);
    merged = !merged;
    fr.toggleAttribute("data-merged", merged);
    mergeBtn.textContent = merged ? "Clear the total" : "Add the pieces";
    if (reduce()) SUM.fills.forEach((f) => { f.style.transform = merged ? "none" : "scaleX(0)"; });
    else animate(SUM.fills, { scaleX: merged ? [0, 1] : [1, 0], duration: 220, delay: stagger(merged ? 45 : 12, { start: merged ? 200 : 0 }), ease: "out(3)" });
    bars.sum.setAttribute("aria-label", merged ? "Total: 17 of 24 pieces, one whole and 5 twelfths" : "Empty bar for the total");
    if (status) status.textContent = merged ? "9 + 8 = 17 twelfths. That is one whole and 5/12." : "Total cleared.";
  };

  cutBtn?.addEventListener("click", () => setCut(!cut));
  mergeBtn?.addEventListener("click", merge);
  return { setCut, merge };
}
