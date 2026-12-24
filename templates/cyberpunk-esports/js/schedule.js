/*
  schedule.js: the season schedule. Every match from content.js as a row with its map scores;
  filter by upcoming, wins or losses; an empty state; the season record worked out from the results.
  Motion: the head arrives once (inView); the title lifts away and the map scores slide in (scroll).
  Original work for Cardzo. MIT licence.
*/
import "../engine/vendor/motion/motion.js";

const M = globalThis.Motion;
const NV = window.NV;
const list = document.querySelector("[data-slist]"), empty = document.querySelector("[data-sempty]");
const motionOk = document.documentElement.classList.contains("motion-ok");
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };

const done = NV.matches.filter((m) => m.status === "done");
const w = done.filter((m) => m.win).length;
const maps = done.flatMap((m) => m.maps || []);
const mapW = maps.filter((s) => { const [a, b] = s.split(" ")[1].split("-").map(Number); return a > b; }).length;
document.querySelector("[data-record]").textContent = `Season record: ${w} won, ${done.length - w} lost // maps ${mapW}-${maps.length - mapW} (sample)`;

function render() {
  const f = document.querySelector('input[name="sf"]:checked').value;
  const rows = NV.matches.filter((m) => f === "all" || (f === "up" && m.status !== "done") || (f === "w" && m.status === "done" && m.win) || (f === "l" && m.status === "done" && !m.win));
  list.replaceChildren(...rows.map((m) => {
    const li = el("li", "srow notch" + (m.status === "next" ? " srow--next" : ""));
    const inn = el("div", "srow__in");
    const d = el("p", "srow__date mono", m.label);
    const mid = el("div", "srow__mid");
    mid.append(el("p", "srow__opp", "vs " + m.opp), el("p", "srow__stage mono", `${m.stage} // ${m.format}${m.note ? " // " + m.note : ""}`));
    const mapsBox = el("div", "srow__maps mono");
    (m.maps || []).forEach((s) => {
      const [name, sc] = s.split(" "); const [a, b] = sc.split("-").map(Number);
      const chip = el("span", "mapchip " + (a > b ? "is-w" : "is-l")); chip.append(el("b", null, name), document.createTextNode(" " + sc));
      mapsBox.append(chip);
    });
    const res = m.status === "done" ? el("span", "tag tag--" + (m.win ? "w" : "l"), (m.win ? "W " : "L ") + m.score) : el("span", "tag " + (m.status === "next" ? "tag--next" : "tag--up"), m.status === "next" ? "Next" : "Upcoming");
    inn.append(d, mid, mapsBox, res);
    const c = el("i", "notch__c"); c.setAttribute("aria-hidden", "true");
    li.append(inn, c);
    return li;
  }));
  empty.hidden = rows.length > 0;
  if (motionOk && rows.length) M.animate(list.children, { opacity: [0, 1], transform: ["translateY(10px)", "translateY(0)"] }, { duration: 0.24, delay: M.stagger(0.04) });
}
document.querySelectorAll('input[name="sf"]').forEach((r) => r.addEventListener("change", render));
document.querySelector("[data-sclear]").addEventListener("click", () => { document.querySelector('input[name="sf"][value="all"]').checked = true; render(); });
render();

/* scroll-linked (Motion scroll): the title block lifts away as the list comes up, and on the first (full) list
   each match's map scores slide in as the row reaches the middle of the screen. Rows a filter draws later sit still. */
if (motionOk) {
  const head = document.querySelector(".spage .head > div");
  if (head) M.scroll(M.animate(head, { transform: ["translateY(0px)", "translateY(-48px)"] }, { ease: "linear" }), { target: head, offset: ["start start", "end start"] });
  list.querySelectorAll(".srow__maps").forEach((el) => M.scroll(M.animate(el, { transform: ["translateX(32px)", "translateX(0px)"] }, { ease: "linear" }), { target: el, offset: ["start end", "center center"] }));
}

/* the page head arrives once (Motion inView), rise and fade, children staggered */
if (motionOk) {
  const head = document.querySelector(".spage .head");
  const parts = [...head.querySelectorAll(".label, .h2, .head__intro")];
  parts.forEach((k) => { k.style.opacity = "0"; });
  M.inView(head, () => { M.animate(parts, { opacity: [0, 1], transform: ["translateY(20px)", "translateY(0)"] }, { duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: M.stagger(0.06) }); });
}
