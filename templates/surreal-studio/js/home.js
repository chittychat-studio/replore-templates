/*
  home.js: the Oblique home page. One scroll behaviour per section (Motion 14.6.0 scroll() and inView):
    hero        the impossible stair (three.js, js/stair-scene.js) turns away as the hero leaves, and the gap
                in the stair opens; the plate label changes with it; the step counter follows the ball.
    statement   the two little photographs open between the words like doors, linked to scroll.
    work        the section pins and the colonnade of five arched rooms walks past (scroll-linked translate);
                each photograph drifts inside its arch; a progress rule fills. Filters dim the other rooms.
    disciplines each rule draws across as its row arrives.
    process     the stair drawn flat; scrolling the four flights lights their treads, one flight at a time.
    studio      the photograph drifts inside its frame (site.js parallax); today's visiting day is marked.
    brief       chips, validation, sending and sent states. The form posts nowhere until you give it an action.
  Original work for the Cardzo template gallery. MIT licence.
*/
import { S, esc, reduce, ready, themeName, onTheme } from "./site.js";
import { steps as stairSteps, projector, FLIGHT_STEPS, N } from "./stair-geom.js";

const M = window.Motion;
const pad = (n) => String(n).padStart(2, "0");

/* Hero: the stair ----------------------------------------------------------------------- */
function hero() {
  const plate = document.getElementById("plate");
  const canvas = plate?.querySelector("canvas");
  if (!plate || !canvas) return;
  const label = plate.querySelector('[data-text="hero.plate"]');
  const flightEl = document.getElementById("step-flight");
  const stepEl = document.getElementById("step-n");
  const flightOf = (i) => { let k = i; for (let f = 0; f < 4; f++) { if (k < FLIGHT_STEPS[f]) return [f, k]; k -= FLIGHT_STEPS[f]; } return [3, 0]; };
  const onStep = (i) => {
    const [f] = flightOf(i);
    flightEl.textContent = `Flight ${pad(f + 1)} of 04`;
    stepEl.textContent = `step ${pad(i + 1)} of ${N}`;
  };

  let gl = true;
  try { const c = document.createElement("canvas"); gl = !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { gl = false; }
  if (!gl) return;

  import("./stair-scene.js").then(({ init }) => {
    const scene = init(canvas, { theme: themeName(), onStep });
    plate.dataset.scene = "live";
    onTheme((t) => scene.setTheme(t));
    let visible = true;
    const run = () => (visible && !reduce && !document.hidden ? scene.start() : scene.stop());
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); }, { rootMargin: "80px" }).observe(plate);
    document.addEventListener("visibilitychange", run);
    if (reduce) scene.renderOnce(3 * 620);
    run();
    if (M && !reduce) {
      let turned = false;
      M.scroll((p) => {
        const t = Math.max(0, (p - 0.12) / 0.7);
        scene.setTurn(t);
        const now = t > 0.35;
        if (now !== turned) { turned = now; label.textContent = now ? S.hero.turned : S.hero.plate; }
      }, { target: document.querySelector(".hero"), offset: ["start start", "end start"] });
    }
  }).catch(() => { /* the still image stays */ });
}

/* Statement: the inset photographs open with scroll ------------------------------------- */
function statement() {
  const insets = document.querySelectorAll(".inset");
  if (!M || reduce || !insets.length) return;
  const sec = document.querySelector(".statement");
  M.scroll((p) => {
    insets.forEach((el, i) => {
      const local = Math.min(1, Math.max(0, (p - 0.18 - i * 0.08) / 0.3));
      const e = 1 - Math.pow(1 - local, 3);
      el.style.transform = `scaleX(${(0.04 + e * 0.96).toFixed(3)})`;
      el.style.opacity = String(0.3 + e * 0.7);
    });
  }, { target: sec, offset: ["start end", "end start"] });
}

/* Work: colonnade ------------------------------------------------------------------------ */
function work() {
  const track = document.querySelector("[data-track]");
  const chips = document.querySelector("[data-filters]");
  const count = document.querySelector("[data-count]");
  const bar = document.querySelector("[data-bar]");
  const sec = document.querySelector(".work");
  if (!track || !S.projects) return;
  track.innerHTML = S.projects.map((p) => `
    <li class="room" data-tags="${esc(p.tags.join(" "))}">
      <a href="work.html?p=${esc(p.slug)}">
        <div class="room__meta mono"><span>Plate ${esc(p.plate)}</span><span>${esc(p.year)}</span></div>
        <div class="room__arch"><img src="${esc(p.image)}" width="900" height="1200" alt="${esc(p.alt)}" loading="lazy"></div>
        <h3 class="room__title">${esc(p.title)}</h3>
        <p class="room__client">${esc(p.client)}</p>
        <p class="room__disc mono">${esc(p.discipline)}</p>
      </a>
    </li>`).join("");
  chips.innerHTML = S.filters.map((f, i) => `<button class="chip" type="button" data-f="${esc(f.id)}" aria-pressed="${i === 0}">${esc(f.label)}</button>`).join("");
  const rooms = [...track.children];
  const setCount = (n) => { count.textContent = `${pad(n)} of ${pad(rooms.length)} rooms lit`; };
  setCount(rooms.length);
  chips.addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (!b) return;
    chips.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", String(c === b)));
    const f = b.dataset.f;
    let n = 0;
    rooms.forEach((r) => {
      const on = f === "all" || r.dataset.tags.split(" ").includes(f);
      r.classList.toggle("is-off", !on);
      r.querySelector("a").tabIndex = on ? 0 : -1;
      if (on) n++;
    });
    setCount(n);
  });

  // Pinned travel on wide screens: the section is as tall as the track is wide.
  const wide = window.matchMedia("(min-width: 861px)");
  const measure = () => {
    const travel = Math.max(0, track.scrollWidth - document.documentElement.clientWidth);
    sec.style.setProperty("--travel", wide.matches ? `${travel}px` : "0px");
    return travel;
  };
  if (reduce || !M) sec.classList.add("is-static");
  let travel = measure();
  window.addEventListener("resize", () => { travel = measure(); });
  if (!M) return;
  const imgs = rooms.map((r) => r.querySelector("img"));
  M.scroll((p) => {
    if (wide.matches && !reduce) track.style.transform = `translateX(${(-p * travel).toFixed(1)}px)`;
    else track.style.transform = "";
    bar.style.transform = `scaleX(${p.toFixed(3)})`;
    if (!reduce) imgs.forEach((img, i) => img.style.setProperty("--py", `${(-10 + p * 8 - i * 1.5).toFixed(2)}%`));
  }, { target: sec, offset: ["start start", "end end"] });
}

/* Disciplines: rules draw ----------------------------------------------------------------- */
function disciplines() {
  const list = document.querySelector("[data-disciplines]");
  if (!list || !S.disciplines) return;
  list.innerHTML = S.disciplines.map((d) => `
    <li class="disc__row">
      <span class="disc__n mono">${esc(d.n)}</span>
      <h3 class="disc__name">${esc(d.name)}</h3>
      <p class="disc__body">${esc(d.body)}</p>
      <p class="disc__out mono">${esc(d.out)}</p>
    </li>`).join("");
  if (!M || reduce) return;
  [...list.children].forEach((row) => {
    row.style.setProperty("--draw", "0");
    const kids = [...row.children];
    kids.forEach((k) => { k.style.opacity = "0"; k.style.transform = "translateY(16px)"; });
    M.inView(row, () => {
      M.animate(0, 1, { duration: 0.9, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => row.style.setProperty("--draw", v.toFixed(3)) });
      kids.forEach((k, i) => M.animate(k, { opacity: 1, transform: "translateY(0px)" }, { duration: 0.4, delay: 0.12 + i * 0.06, ease: [0.16, 1, 0.3, 1] }));
    }, { margin: "0px 0px -15% 0px" });
  });
}

/* Process: the stair drawn flat ---------------------------------------------------------- */
function processMap() {
  const svg = document.querySelector("[data-stairmap]");
  const list = document.querySelector("[data-flights]");
  if (!svg || !list || !S.flights) return;
  list.innerHTML = S.flights.map((f) => `
    <li class="flight">
      <p class="flight__n mono">${esc(f.n)}</p>
      <h3 class="flight__name">${esc(f.name)}</h3>
      <p class="flight__body">${esc(f.body)}</p>
      <p class="flight__weeks mono">${esc(f.weeks)}</p>
    </li>`).join("");

  const P = projector();
  const st = stairSteps();
  const H = 0.55;               // drawn column height under each tread
  const faces = [];
  st.forEach((s) => {
    const c = (dx, dy, dz) => P(s.x + dx, s.y + dy, s.z + dz);
    const top = [c(-0.5, 0, -0.5), c(0.5, 0, -0.5), c(0.5, 0, 0.5), c(-0.5, 0, 0.5)];
    const fz = [c(-0.5, 0, 0.5), c(0.5, 0, 0.5), c(0.5, -H, 0.5), c(-0.5, -H, 0.5)];
    const fx = [c(0.5, 0, -0.5), c(0.5, 0, 0.5), c(0.5, -H, 0.5), c(0.5, -H, -0.5)];
    const d = P(s.x, s.y, s.z).d;
    faces.push({ pts: fz, d, cls: "side", s }, { pts: fx, d, cls: "side", s }, { pts: top, d: d + 0.001, cls: "tread", s });
  });
  faces.sort((a, b) => a.d - b.d);
  const all = faces.flatMap((f) => f.pts);
  const minX = Math.min(...all.map((p) => p.x)), maxX = Math.max(...all.map((p) => p.x));
  const minY = Math.min(...all.map((p) => p.y)), maxY = Math.max(...all.map((p) => p.y));
  const W = 600, Hh = 420, m = 72;
  const k = Math.min((W - 2 * m) / (maxX - minX), (Hh - 2 * m) / (maxY - minY));
  const tx = (p) => (m + (p.x - minX) * k + ((W - 2 * m) - (maxX - minX) * k) / 2).toFixed(1);
  const ty = (p) => (m + (maxY - p.y) * k).toFixed(1);
  svg.innerHTML = faces.map((f) => `<polygon class="${f.cls === "tread" ? "tread" : "tread tread--side"}" data-flight="${f.s.flight}" data-i="${f.s.index}" points="${f.pts.map((p) => tx(p) + "," + ty(p)).join(" ")}"${f.cls === "side" ? ' style="fill:var(--surface-2)"' : ""}/>`).join("");
  // Flight labels: outside the loop, pushed away from the drawing's centre past the middle tread of each flight.
  const cx = st.reduce((a, s) => a + Number(tx(P(s.x, s.y, s.z))), 0) / st.length;
  const cy = st.reduce((a, s) => a + Number(ty(P(s.x, s.y, s.z))), 0) / st.length;
  FLIGHT_STEPS.forEach((n, f) => {
    const first = st.findIndex((s) => s.flight === f);
    const mid = st[first + Math.floor(n / 2)];
    const p = P(mid.x, mid.y, mid.z);
    let x = Number(tx(p)), y = Number(ty(p));
    const dx = x - cx, dy = y - cy, len = Math.hypot(dx, dy) || 1;
    x += (dx / len) * 54; y += (dy / len) * 54;
    const t = document.createElementNS("http://www.w3.org/2000/svg", "text");
    t.setAttribute("class", "lbl");
    t.setAttribute("data-flight", String(f));
    t.setAttribute("x", x.toFixed(1));
    t.setAttribute("y", (y + 4).toFixed(1));
    t.setAttribute("text-anchor", dx < -20 ? "end" : dx > 20 ? "start" : "middle");
    t.textContent = ["Flight I", "Flight II", "Flight III", "Flight IV"][f];
    svg.appendChild(t);
  });

  const treads = [...svg.querySelectorAll("polygon.tread:not(.tread--side)")];
  const labels = [...svg.querySelectorAll(".lbl")];
  const items = [...list.children];
  const light = (prog) => {
    const upto = Math.floor(prog * N);
    treads.forEach((t) => {
      const i = Number(t.dataset.i);
      t.classList.toggle("is-on", i < upto);
      t.classList.toggle("is-here", i === Math.min(N - 1, upto));
    });
    const active = Math.min(3, Math.floor(prog * 4));
    labels.forEach((l) => l.classList.toggle("is-on", Number(l.dataset.flight) <= active));
    items.forEach((it, i) => it.style.setProperty("--lit", i === active ? "1" : "0.35"));
  };
  if (!M || reduce) { light(1); items.forEach((it) => it.style.setProperty("--lit", "1")); return; }
  M.scroll((p) => light(Math.min(0.999, Math.max(0, p))), { target: list, offset: ["start 60%", "end 60%"] });
}

/* Studio facts ---------------------------------------------------------------------------- */
function facts() {
  const el = document.querySelector("[data-facts]");
  const st = S.studio;
  if (!el || !st) return;
  const today = new Date().getDay();
  el.innerHTML = st.facts.map((f) => `
    <div class="fact"><p class="fact__label mono">${esc(f.label)}</p><p class="fact__value">${esc(f.value)}</p><p class="fact__more">${esc(f.more)}</p></div>`).join("") + `
    <div class="fact"><p class="fact__label mono">Visiting</p><p class="fact__value">${esc(st.hoursText)}</p>
      <ul class="hours" aria-label="Visiting days">${st.hours.map((h) => `<li${h.day === today ? ' class="is-today" aria-current="date"' : ""}>${esc(h.label.slice(0, 3))}</li>`).join("")}</ul>
      <p class="fact__more">${st.hours.some((h) => h.day === today) ? "Today is a visiting day." : "No visits today; the next is on " + esc(st.hours.find((h) => h.day > today)?.label || st.hours[0].label) + "."}</p></div>`;
  el.dataset.rise = "kids";
}

/* Brief form ------------------------------------------------------------------------------ */
function brief() {
  const form = document.getElementById("brief-form");
  const B = S.brief;
  if (!form || !B) return;
  form.querySelector("[data-types]").innerHTML = B.types.map((t) => `<label><input type="checkbox" name="type" value="${esc(t)}"><span>${esc(t)}</span></label>`).join("");
  form.querySelector("[data-budgets]").innerHTML = B.budgets.map((b, i) => `<label><input type="radio" name="budget" value="${esc(b)}"${i === 1 ? " checked" : ""}><span>${esc(b)}</span></label>`).join("");
  form.querySelector("[data-timelines]").innerHTML = B.timelines.map((t) => `<option>${esc(t)}</option>`).join("");
  const status = form.querySelector(".form__status");
  const send = form.querySelector(".send");
  const label = send.querySelector(".send__label");
  const fieldOf = (name) => form.querySelector(`[data-err="${name}"]`).closest(".fld");
  const check = () => {
    const d = new FormData(form);
    const bad = {
      name: !String(d.get("name") || "").trim(),
      email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(d.get("email") || "")),
      type: !d.getAll("type").length,
      message: String(d.get("message") || "").trim().length < 20,
    };
    Object.entries(bad).forEach(([k, v]) => fieldOf(k).classList.toggle("is-bad", v));
    return Object.keys(bad).find((k) => bad[k]);
  };
  form.addEventListener("input", () => { if (form.dataset.tried) check(); });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    form.dataset.tried = "1";
    const first = check();
    if (first) {
      status.textContent = "A few things are missing; they are marked above.";
      const el = form.querySelector(`[name="${first}"]`);
      el?.focus();
      return;
    }
    send.disabled = true;
    label.textContent = "Sending";
    status.textContent = "";
    // Replace this timeout with a fetch() to your form endpoint (README, "The brief form").
    setTimeout(() => {
      label.textContent = "Sent";
      form.classList.add("is-sent");
      status.classList.add("is-done");
      const name = String(new FormData(form).get("name")).trim().split(" ")[0];
      status.textContent = `Thank you, ${name}. Your brief is with the studio; expect a reply within three working days.`;
    }, 900);
  });
}

hero();
statement();
work();
disciplines();
processMap();
facts();
brief();
ready();
