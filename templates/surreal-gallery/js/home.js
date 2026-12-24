/*
  home.js: the home page.
  - Signature: the door in the sea (js/dream-scene.js, three.js) opens and its light spreads over the
    water, over a graded sky and sea photograph. Lazy, still image until it starts. As the hero scrolls
    away the camera glides toward the door (Motion scroll progress, the same one site.js uses for the title).
  - The hero title letters surface one by one (anime.js stagger, transform and opacity).
  - The works hang is built from content.js; each painting unveils as it reaches the screen (Motion).
  - Booking dialog and newsletter form.
  Reduced motion: no letter rise, no unveil, the scene draws one still frame.
  Original work for the Cardzo template gallery. MIT licence.
*/
import { animate, stagger } from "../vendor/anime/anime.esm.min.js";
import { sceneProgress } from "./scroll-motion.js";

const S = window.SITE || {};
const M = window.Motion;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// the scene
const fig = document.querySelector("[data-dream]");
if (fig && location.protocol !== "file:") {
  const go = () => import("./dream-scene.js").then((m) => {
    const scene = m.mountDream(fig);
    if (scene && !reduce) sceneProgress((p) => scene.setProgress(p), fig.closest(".hero"));
  }).catch(() => { /* the still stays */ });
  ("requestIdleCallback" in window) ? requestIdleCallback(go, { timeout: 500 }) : setTimeout(go, 150);
}

// title letters
const title = document.querySelector("[data-letters]");
if (title && !reduce) {
  const text = title.textContent;
  title.setAttribute("aria-label", text);
  title.innerHTML = text.split(" ").map((w) => `<span class="w" aria-hidden="true" style="display:inline-block;white-space:nowrap">${[...w].map((c) => `<span class="ch">${esc(c)}</span>`).join("")}</span>`).join(" ");
  animate(title.querySelectorAll(".ch"), { opacity: [0, 1], translateY: ["0.35em", "0em"], duration: 900, delay: stagger(45, { start: 250 }), ease: "out(3)" });
}

// the hang
const hang = document.querySelector("[data-hang]");
if (hang && S.works) {
  hang.innerHTML = S.works.map((w) => `
    <figure class="work">
      <a href="exhibition.html#${esc(w.slug)}">
        <div class="work__frame"><img src="${esc(w.img)}" width="${w.w}" height="${w.h}" alt="${esc(w.title)}, ${esc(w.year)}: ${esc(w.text)}" loading="lazy"></div>
        <figcaption><span class="work__n">${esc(w.n)}</span><span class="work__t">${esc(w.title)}</span><span class="work__m">${esc(w.year)}, ${esc(w.medium.toLowerCase())}</span></figcaption>
      </a>
    </figure>`).join("");
  if (M && !reduce) {
    const frames = hang.querySelectorAll(".work");
    frames.forEach((f) => { f.style.opacity = "0"; f.style.transform = "translateY(40px)"; });
    M.inView(frames, (f) => {
      M.animate(f, { opacity: 1, transform: "translateY(0px)" }, { duration: 1.1, ease: [0.16, 1, 0.3, 1] });
    }, { margin: "0px 0px -12% 0px" });
  }
}

// booking dialog (sample: nothing is sent)
const dlg = document.querySelector("[data-book-dialog]");
document.querySelectorAll("[data-book]").forEach((b) => b.addEventListener("click", () => {
  if (!dlg) return;
  dlg.querySelector("[data-book-msg]").textContent = "";
  dlg.showModal();
  if (M && !reduce) M.animate(dlg, { opacity: [0, 1], transform: ["translateY(12px)", "translateY(0px)"] }, { duration: 0.26, ease: [0.22, 1, 0.36, 1] });
}));
dlg?.querySelector("[data-book-form]").addEventListener("submit", (e) => {
  if (e.submitter?.value !== "ok") return;
  e.preventDefault();
  const fd = new FormData(e.target);
  dlg.querySelector("[data-book-msg]").textContent = `Held: ${fd.get("n")} tickets, ${fd.get("day")} at ${fd.get("time")}. This sample site does not send anything.`;
});

// newsletter (sample: nothing is sent)
const form = document.querySelector("[data-letter]");
form?.addEventListener("submit", (e) => {
  e.preventDefault();
  const input = form.querySelector("input");
  const msg = form.querySelector("[data-letter-msg]");
  if (!input.checkValidity()) { msg.textContent = "That email address does not look complete."; input.focus(); return; }
  msg.textContent = "Thank you. The next letter goes out with the next exhibition (sample, nothing was sent).";
  form.reset();
});
