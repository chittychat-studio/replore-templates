/*
  home.js: the Elsewhere home page. One scroll behaviour per section (Motion 14.6.0, vendored) and one sequence
  (anime.js 4.5.0, vendored):
    hero      the shutters swing open onto a night sky (anime.js, on load); then the hero pins and scrolling walks
              you through the window: everything here grows around the pane until the night beyond fills the
              screen, and the next section is that night.
    works     the sky inside each window drifts against its ground as the wall scrolls past.
    get       the three items rise in one after another as the list arrives.
    drop      the line between the stages draws up to today's stage as the section scrolls in; the countdown and
              the stage marker follow the visitor's clock.
    map       the sixty-four squares settle into place row by row.
  Reduced motion: shutters open, no pinning or zoom, everything in its final state.
  Original work for the Cardzo template gallery. MIT licence.
*/
import { S, esc, reduce, ready } from "./site.js";
import { art, altText, no } from "./art.js";
import { animate as aAnimate } from "../vendor/anime/anime.esm.min.js";

const M = window.Motion;
const pad = (n) => String(n).padStart(2, "0");
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/* Hero ------------------------------------------------------------------------------------- */
function hero() {
  const sec = document.querySelector(".hero");
  const stage = document.querySelector("[data-stage]");
  const zoom = document.querySelector("[data-zoom]");
  const copy = document.querySelector("[data-hero-copy]");
  const away = document.querySelectorAll(".hero__cap, .hero__cue");
  const sky = document.querySelector(".elsewhere img");
  const shutters = document.querySelectorAll("[data-shutter]");
  if (!stage) return;

  const open = () => shutters.forEach((s) => s.classList.add("is-open"));
  if (reduce) { open(); sec.classList.add("is-static"); return; }
  shutters.forEach((s, i) => aAnimate(s, {
    rotateY: [0, s.dataset.shutter === "l" ? -116 : 116],
    duration: 1500, delay: 700 + i * 140, ease: "outQuart",
    onComplete: () => s.classList.add("is-open"),
  }));
  if (!M) return;

  const frac = (name) => parseFloat(getComputedStyle(stage).getPropertyValue(name)) / 100;
  let target = 8;
  const measure = () => {
    const px = frac("--px"), py = frac("--py"), pw = frac("--pw"), ph = frac("--ph");
    const cx = px + pw / 2, cy = py + ph / 2;
    target = Math.max((2 * Math.max(cx, 1 - cx)) / pw, (2 * Math.max(cy, 1 - cy)) / ph) * 1.08;
  };
  measure();
  window.addEventListener("resize", measure);
  M.scroll((p) => {
    const e = clamp((p - 0.06) / 0.8);
    const s = 1 + (target - 1) * e * e * e;
    zoom.style.transform = `scale(${s.toFixed(4)})`;
    sky.style.transform = `scale(${(1.14 - 0.14 * e).toFixed(4)})`;
    const c = clamp(p / 0.22);
    copy.style.opacity = String(1 - c);
    copy.style.transform = `translateY(${(-40 * c).toFixed(1)}px)`;
    away.forEach((a) => { a.style.opacity = String(1 - c); });
  }, { target: sec, offset: ["start start", "end end"] });
}

/* Statement -------------------------------------------------------------------------------- */
function statement() {
  const el = document.querySelector("[data-statement]");
  if (!el || !S.statement) return;
  el.innerHTML = S.statement.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("") + `<p class="mono statement__sign">${esc(S.statement.sign)}</p>`;
}

/* Works wall ------------------------------------------------------------------------------- */
function works() {
  const wall = document.querySelector("[data-wall]");
  const chips = document.querySelector("[data-skies]");
  const empty = document.querySelector("[data-wall-empty]");
  const count = document.querySelector("[data-wall-count]");
  if (!wall || !S.works) return;
  wall.innerHTML = S.works.map((w) => `
    <li class="piece piece--${esc(w.shape)}" data-sky-kind="${esc(w.sky)}">
      <a href="piece.html?n=${w.n}" aria-label="${esc(no(w.n))}, ${esc(w.title)}">
        <figure>
          <div role="img" aria-label="${esc(altText(w))}">${art(w)}</div>
          <figcaption>
            <span class="piece__no mono">${esc(no(w.n))}</span>
            <span class="piece__title">${esc(w.title)}</span>
            <span class="piece__sky mono">${esc(w.sky)}</span>
          </figcaption>
        </figure>
      </a>
    </li>`).join("");
  chips.innerHTML = S.skies.map((s, i) => `<button class="chip" type="button" data-f="${esc(s.id)}" aria-pressed="${i === 0}">${esc(s.label)}</button>`).join("");
  const items = [...wall.children];
  const setCount = (n) => { count.textContent = `${pad(n)} shown of 12 previewed, 64 in the edition`; };
  setCount(items.length);
  chips.addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (!b) return;
    chips.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", String(c === b)));
    let n = 0;
    items.forEach((it) => {
      const on = b.dataset.f === "all" || it.dataset.skyKind === b.dataset.f;
      it.hidden = !on;
      if (on) n++;
      if (on && M && !reduce) M.animate(it, { opacity: [0, 1], transform: ["translateY(14px)", "translateY(0px)"] }, { duration: 0.32, ease: [0.22, 1, 0.36, 1] });
    });
    empty.hidden = n > 0;
    setCount(n);
  });
  if (!M || reduce) return;
  items.forEach((it) => {
    const img = it.querySelector("[data-sky]");
    M.scroll((p) => { img.style.transform = `translateY(${(-9 + p * 18).toFixed(2)}%) scale(1.22)`; }, { target: it, offset: ["start end", "end start"] });
    it.style.opacity = "0";
    it.style.transform = "translateY(24px)";
  });
  M.inView(items, (el) => {
    const i = items.indexOf(el) % 3;
    M.animate(el, { opacity: 1, transform: "translateY(0px)" }, { duration: 0.45, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] });
  }, { margin: "0px 0px -8% 0px" });
}

/* What you get ----------------------------------------------------------------------------- */
function get() {
  const el = document.querySelector("[data-get]");
  if (!el || !S.get) return;
  el.innerHTML = S.get.map((g) => `
    <li class="getitem">
      <span class="getitem__n mono">${esc(g.n)}</span>
      <div><h3 class="getitem__t">${esc(g.title)}</h3><p>${esc(g.body)}</p></div>
      <span class="getitem__tag mono">${esc(g.tag)}</span>
    </li>`).join("");
  el.dataset.rise = "kids";
}

/* The drop: stages, countdown, stepper ------------------------------------------------------ */
function drop() {
  const D = S.drop;
  const stagesEl = document.querySelector("[data-stages]");
  if (!D || !stagesEl) return;
  const t = { preview: Date.parse(D.previewFrom), list: Date.parse(D.listFrom), open: Date.parse(D.opens) };
  t.close = t.open + D.hours * 3600e3;
  const fmt = (ms, opts) => new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", ...opts }).format(ms);
  const day = (ms) => fmt(ms, { day: "numeric", month: "long" });
  const time = (ms) => fmt(ms, { hour: "2-digit", minute: "2-digit", hour12: false });
  const stages = [
    { name: "Preview", when: `From ${day(t.preview)}`, body: "Twelve of the sixty-four shown here, with notes from the painter.", from: t.preview, to: t.list },
    { name: "Reminder list", when: `From ${day(t.list)}`, body: "Leave an email for one reminder. The price is published.", from: t.list, to: t.open },
    { name: `Open for ${D.hours} hours`, when: `${day(t.open)}, ${time(t.open)} UTC`, body: `Collect up to ${D.maxPerPerson} windows each, in any order.`, from: t.open, to: t.close },
    { name: "Closed", when: `${day(t.close)}, ${time(t.close)} UTC`, body: "The edition closes for good; uncollected numbers are never issued.", from: t.close, to: Infinity },
  ];
  stagesEl.innerHTML = stages.map((s, i) => `
    <li class="stage" data-i="${i}">
      <span class="stage__dot" aria-hidden="true"></span>
      <p class="mono stage__n">Stage ${pad(i + 1)}<span class="stage__now" hidden>Now</span></p>
      <h3 class="stage__name">${esc(s.name)}</h3>
      <p class="mono stage__when">${esc(s.when)}</p>
      <p class="stage__body small">${esc(s.body)}</p>
    </li>`).join("") + '<li class="stages__line" aria-hidden="true"><span data-stage-line></span></li>';
  document.querySelector("[data-drop-date]").textContent = `Opens ${day(t.open)}, ${time(t.open)} UTC`;

  const els = [...stagesEl.querySelectorAll(".stage")];
  const unit = (k) => document.querySelector(`[data-u="${k}"]`);
  const label = document.querySelector("[data-count-label]");
  const note = document.querySelector("[data-count-note]");
  const track = document.querySelector("[data-track]");
  const buy = document.querySelector("[data-buy]");
  const buyNote = document.querySelector("[data-buy-note]");
  let current = 0;
  const tick = () => {
    const now = Date.now();
    current = Math.max(0, stages.findIndex((s) => now >= s.from && now < s.to));
    if (now < t.preview) current = 0;
    els.forEach((el, i) => {
      el.classList.toggle("is-done", i < current);
      el.classList.toggle("is-now", i === current);
      el.querySelector(".stage__now").hidden = i !== current;
    });
    let goal, from;
    if (now < t.open) { goal = t.open; from = t.list; label.textContent = "Opens in"; note.textContent = `${day(t.open)} at ${time(t.open)} UTC, which is ${new Date(t.open).toLocaleString([], { weekday: "long", hour: "2-digit", minute: "2-digit" })} where you are.`; }
    else if (now < t.close) { goal = t.close; from = t.open; label.textContent = "Closes in"; note.textContent = "The drop is open."; }
    else { goal = now; from = now - 1; label.textContent = "Closed"; note.textContent = "The edition is closed. Every number not collected stays unissued."; }
    let left = Math.max(0, goal - now);
    const d = Math.floor(left / 864e5); left -= d * 864e5;
    const h = Math.floor(left / 36e5); left -= h * 36e5;
    const m = Math.floor(left / 6e4); left -= m * 6e4;
    const sec = Math.floor(left / 1e3);
    unit("d").textContent = pad(d); unit("h").textContent = pad(h); unit("m").textContent = pad(m); unit("s").textContent = pad(sec);
    track.style.transform = `scaleX(${clamp((now - from) / (goal - from)).toFixed(4)})`;
    const live = now >= t.open && now < t.close;
    buy.textContent = live ? "Collect" : now >= t.close ? "See the edition map" : "Remind me";
    buy.setAttribute("href", live ? "#collect" : now >= t.close ? "#map" : "#remind");
    buyNote.textContent = live ? "Connect your checkout here (README, “Collecting”). Plus the network fee, shown before you confirm." : "Plus the network fee, shown before you confirm. The price is a sample until the artist publishes it.";
  };
  tick();
  setInterval(tick, 1000);

  // Stepper and sample total
  let qty = 1;
  const out = document.querySelector("[data-qty]");
  const total = document.querySelector("[data-total]");
  const set = () => {
    out.textContent = String(qty);
    total.textContent = `${qty * D.samplePrice} ${D.currency}`;
    document.querySelector('[data-step="-1"]').disabled = qty <= 1;
    document.querySelector('[data-step="1"]').disabled = qty >= D.maxPerPerson;
  };
  document.querySelectorAll("[data-step]").forEach((b) => b.addEventListener("click", () => { qty = clamp(qty + Number(b.dataset.step), 1, D.maxPerPerson); set(); }));
  set();

  // Scroll: the line between the stages draws up to the current stage.
  const line = document.querySelector("[data-stage-line]");
  const end = (current + 0.5) / stages.length;
  if (!M || reduce) { line.style.transform = `scaleX(${end})`; return; }
  M.scroll((p) => { line.style.transform = `scaleX(${(end * clamp(p * 1.6)).toFixed(4)})`; }, { target: stagesEl, offset: ["start end", "end center"] });
}

/* Edition map ------------------------------------------------------------------------------- */
function map() {
  const grid = document.querySelector("[data-grid64]");
  const legend = document.querySelector("[data-legend]");
  if (!grid) return;
  const total = S.drop?.editions || 64;
  const previewed = new Map(S.works.map((w) => [w.n, w]));
  // SAMPLE DATA for the "after" view: a fixed pattern, not a record of anything.
  const sampleCollected = (n) => ((n * 37) % 64) < 41;
  grid.innerHTML = Array.from({ length: total }, (_, i) => {
    const n = i + 1;
    const w = previewed.get(n);
    return w
      ? `<a class="cell is-preview" href="piece.html?n=${n}" data-n="${n}" title="${esc(no(n))}, ${esc(w.title)}"><span>${pad(n)}</span></a>`
      : `<span class="cell" data-n="${n}" title="${esc(no(n))}"><span>${pad(n)}</span></span>`;
  }).join("");
  const cells = [...grid.children];
  const render = (view) => {
    let a = 0;
    cells.forEach((c) => {
      const n = Number(c.dataset.n);
      const col = view === "after" && sampleCollected(n);
      c.classList.toggle("is-collected", col);
      if (col) a++;
    });
    legend.innerHTML = view === "after"
      ? `<span><i class="sw sw--col"></i>Collected: ${a} (sample data)</span><span><i class="sw"></i>Never issued: ${total - a} (sample data)</span><span>Connect your contract to show the real map.</span>`
      : `<span><i class="sw sw--pre"></i>Previewed on this site: ${previewed.size}</span><span><i class="sw"></i>Not yet shown: ${total - previewed.size}</span><span>Nothing is collected before the drop opens.</span>`;
  };
  document.querySelectorAll("[data-view]").forEach((b) => b.addEventListener("click", () => {
    document.querySelectorAll("[data-view]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    render(b.dataset.view);
  }));
  render("before");
  if (!M || reduce) return;
  cells.forEach((c) => { c.style.opacity = "0"; c.style.transform = "translateY(10px) scale(0.92)"; });
  M.inView(grid, () => {
    cells.forEach((c, i) => M.animate(c, { opacity: 1, transform: "translateY(0px) scale(1)" }, { duration: 0.3, delay: Math.floor(i / 8) * 0.06 + (i % 8) * 0.015, ease: [0.22, 1, 0.36, 1] }));
  }, { margin: "0px 0px -15% 0px" });
}

/* Reminder ---------------------------------------------------------------------------------- */
function remind() {
  const form = document.getElementById("remind-form");
  if (!form) return;
  const status = document.querySelector(".remind__status");
  const label = form.querySelector("[data-send]");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const v = form.email.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
      form.classList.add("is-bad");
      status.textContent = "That email address does not look complete.";
      form.email.focus();
      return;
    }
    form.classList.remove("is-bad");
    form.querySelector("button").disabled = true;
    label.textContent = "Saving";
    // Replace this timeout with a fetch() to your email service (README, "The reminder").
    setTimeout(() => {
      label.textContent = "Reminder set";
      status.textContent = `Done. One email to ${v}, sixty minutes before the drop opens.`;
    }, 800);
  });
}

hero();
statement();
works();
get();
drop();
map();
remind();
ready();
