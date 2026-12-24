/*
  exhibition.js: one room per painting, built from content.js works. Each painting unveils from a
  slight scale as it reaches the screen (Motion). Reduced motion: shown at once.
  Original work for the Cardzo template gallery. MIT licence.
*/
const S = window.SITE || {};
const M = window.Motion;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const root = document.querySelector("[data-rooms]");
if (root && S.works) {
  root.innerHTML = S.works.map((w) => `
    <article class="room" id="${esc(w.slug)}" aria-labelledby="h-${esc(w.slug)}">
      <figure class="room__img"><img src="${esc(w.img)}" width="${w.w}" height="${w.h}" alt="${esc(w.title)}: ${esc(w.text)}" loading="lazy"></figure>
      <div class="room__text">
        <p class="label">${esc(w.n)}</p>
        <h2 id="h-${esc(w.slug)}">${esc(w.title)}</h2>
        <p>${esc(w.text)}</p>
        <dl><dt>Year</dt><dd>${esc(w.year)}</dd><dt>Medium</dt><dd>${esc(w.medium)}</dd><dt>Size</dt><dd>${esc(w.size)}</dd></dl>
      </div>
    </article>`).join("");
  if (location.hash) document.querySelector(location.hash)?.scrollIntoView();
  if (M && !reduce) {
    const imgs = root.querySelectorAll(".room__img img");
    imgs.forEach((i) => { i.style.opacity = "0"; i.style.transform = "scale(1.06)"; });
    M.inView(imgs, (i) => { M.animate(i, { opacity: 1, transform: "scale(1)" }, { duration: 1.2, ease: [0.16, 1, 0.3, 1] }); }, { margin: "0px 0px -10% 0px" });
  }
}
