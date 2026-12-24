/*
  notes.js: the notes page. One row per note from content.js, with a thin bar that shows roughly when in the
  day you notice it; the bar draws across as the row enters (Motion, scaleX only; static under reduced motion).
  Original work for the Cardzo template gallery. MIT licence.
*/
const S = window.SITE || {};
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
// when each tier is noticeable, as a share of a day on skin (sample guidance)
const WHEN = { top: ["First 15 minutes", 0.15], heart: ["About 15 minutes to 6 hours", 0.6], base: ["6 hours to the next morning", 1] };

const box = document.getElementById("pyramid");
if (box && S.notes) {
  box.innerHTML = S.notes.map((n, i) => `
    <article class="tier">
      <figure class="tier__img"><img src="${esc(n.img)}" width="900" height="1125" loading="${i ? "lazy" : "eager"}" alt="${esc(n.alt)}"></figure>
      <div>
        <p class="mono">0${i + 1}, ${esc(n.tier)}</p>
        <h2 class="tier__name">${esc(n.name)}</h2>
        <p class="mono tier__time">${esc(WHEN[n.key][0])}</p>
        <div class="tier__bar" aria-hidden="true"><span style="width:${WHEN[n.key][1] * 100}%"></span></div>
      </div>
      <div>
        <p>${esc(n.long)}</p>
        <p class="mono" style="margin-top:1rem">${esc(n.caption)}</p>
      </div>
    </article>`).join("");
  if (!reduce && window.Motion) {
    box.querySelectorAll(".tier").forEach((t) => {
      const bar = t.querySelector(".tier__bar span");
      bar.style.transform = "scaleX(0)";
      window.Motion.inView(t, () => { window.Motion.animate(bar, { transform: "scaleX(1)" }, { duration: 1.2, ease: [0.16, 1, 0.3, 1] }); }, { amount: 0.4 });
    });
  }
}
