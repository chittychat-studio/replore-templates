/*
  flow.js (Hearth): the five-step setup flow, used compact in the home hero and in full on setup.html. Each answer
  is passed to the clay house (js/house.js), so the house builds as the flow moves on: walls and the name sign,
  one pebble per housemate, roof and a window per room, door and garden, chimney smoke.
  Validation with inline messages, Back and Continue, a five-pebble progress track, keyboard friendly.
  Answers are kept in this browser only (localStorage, wrapped in try/catch) so the hero and setup.html share them.
  Motion: each step slides in (Motion animate, transform and opacity, under 300 ms); reduced motion swaps instantly.
  Original work for the Cardzo template gallery. MIT licence.
*/
const S = window.SITE || {};
const KEY = "hearth-setup-v1";
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

export function freshState() {
  const d = S.setup || {};
  return {
    step: 2,
    name: d.name || "",
    date: "",
    mates: (d.mates || []).map((n, i) => ({ name: n, colour: S.colours[i % S.colours.length] })),
    rooms: d.rooms || 3,
    sizes: [14, 11, 11, 9],
    chores: [...(d.picked || [])],
    cadence: "weekly"
  };
}
export function loadState() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || "null");
    if (s && typeof s.name === "string" && Array.isArray(s.mates)) {
      s.mates = s.mates.filter((m) => m && typeof m.name === "string" && /^#[0-9A-Fa-f]{6}$/.test(m.colour)).slice(0, 6);
      s.rooms = Math.max(1, Math.min(4, Number(s.rooms) || 3));
      s.step = Math.max(1, Math.min(5, Number(s.step) || 1));
      return { ...freshState(), ...s };
    }
  } catch (e) { /* storage blocked */ }
  return freshState();
}
const saveState = (st) => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* ignore */ } };

const TITLES = ["Name your home", "Who shares your front door?", "How many bedrooms?", "Which chores does your house do?", "Your home is ready"];

export function mountFlow(root, { full = false, house = null, onDone = null } = {}) {
  let saved = false;
  try { saved = !!localStorage.getItem(KEY); } catch (e) { saved = false; }
  let st = loadState();
  if (full && !saved) st.step = 1;
  if (!full && st.step > 5) st.step = 1;
  const M = window.Motion;

  const sync = () => {
    if (!house) return;
    house.setName(st.name || "Our home");
    house.setMates(st.mates.map((m) => m.colour));
    house.setRooms(st.rooms);
    house.setStage(st.step);
  };

  function body() {
    const s = st.step;
    if (s === 1) return `
      <label class="fld"><span>Home name</span><input name="name" value="${esc(st.name)}" maxlength="24" autocomplete="off" placeholder="For example: Elm Street" aria-describedby="flow-err"></label>
      ${full ? `<label class="fld"><span>Move-in date <em>(optional)</em></span><input name="date" type="date" value="${esc(st.date)}"></label>` : ""}`;
    if (s === 2) return `
      <ul class="mates" aria-label="Housemates">${st.mates.map((m, i) => `<li class="mate"><span class="mate__dot" style="background:${m.colour}" aria-hidden="true"></span>${esc(m.name)}<button type="button" class="mate__x" data-rm="${i}" aria-label="Remove ${esc(m.name)}">&times;</button></li>`).join("")}</ul>
      <div class="add-row"><label class="sr-only" for="mate-in">Housemate's first name</label><input id="mate-in" name="mate" maxlength="16" autocomplete="off" placeholder="Add a first name" aria-describedby="flow-err"><button type="button" class="pill-btn" data-add>Add</button></div>
      <p class="hint">${st.mates.length} of 6 places. Each person gets an invite link.</p>`;
    if (s === 3) return `
      <div class="stepper" role="group" aria-label="Bedrooms"><button type="button" class="stepper__b" data-room="-1" aria-label="One fewer room">&minus;</button><output aria-live="polite">${st.rooms}</output><button type="button" class="stepper__b" data-room="1" aria-label="One more room">+</button></div>
      <p class="hint">One window lights up on the house for each room.</p>
      ${full ? `<div class="sizes">${Array.from({ length: st.rooms }, (_, i) => `<label class="fld fld--s"><span>Room ${i + 1}, m&sup2;</span><input name="size${i}" type="number" min="4" max="40" inputmode="numeric" value="${st.sizes[i] ?? 10}"></label>`).join("")}</div>` : ""}`;
    if (s === 4) return `
      <div class="chips" role="group" aria-label="Chores">${(S.setup.chores || []).map((c) => `<button type="button" class="chip" aria-pressed="${st.chores.includes(c)}" data-chore="${esc(c)}">${esc(c)}</button>`).join("")}</div>
      ${full ? `<fieldset class="cad"><legend>Rotate the rota</legend><label><input type="radio" name="cad" value="weekly"${st.cadence === "weekly" ? " checked" : ""}> Every week</label><label><input type="radio" name="cad" value="fortnightly"${st.cadence === "fortnightly" ? " checked" : ""}> Every two weeks</label></fieldset>` : ""}
      <p class="hint">${st.chores.length} picked. Pick at least two.</p>`;
    const first = st.mates[0]?.name || "Someone";
    return `
      <dl class="summary">
        <div><dt>Home</dt><dd>${esc(st.name)}</dd></div>
        <div><dt>Housemates</dt><dd>${st.mates.length}: ${st.mates.map((m) => esc(m.name)).join(", ")}</dd></div>
        <div><dt>Bedrooms</dt><dd>${st.rooms}</dd></div>
        <div><dt>Chores</dt><dd>${st.chores.map(esc).join(", ")}${full ? `, ${st.cadence === "weekly" ? "every week" : "every two weeks"}` : ""}</dd></div>
      </dl>
      <p class="hint">The first rota starts on Monday. ${esc(first)} is on ${esc((st.chores[0] || "dishes").toLowerCase())}.</p>`;
  }

  function render(dir = 0) {
    const s = st.step;
    root.innerHTML = `
      <div class="flow__top"><span class="pill pill--butter">Step ${s} of 5</span><span class="flow__k">${["Name", "Housemates", "Rooms", "Chores", "Done"][s - 1]}</span></div>
      <h3 class="flow__title" id="flow-title" tabindex="-1">${esc(s === 5 ? `${st.name} is ready` : TITLES[s - 1])}</h3>
      <div class="flow__body" data-body>${body()}</div>
      <p class="flow__err" id="flow-err" aria-live="polite" data-err></p>
      <div class="flow__nav">
        ${s > 1 ? `<button type="button" class="button button--quiet" data-back>Back</button>` : "<span></span>"}
        ${s < 5 ? `<button type="button" class="button" data-next>${s === 4 ? "Finish setup" : "Continue"}</button>`
                : full ? `<a class="button" href="index.html#chores">See the first rota</a>` : `<a class="button" href="setup.html">Open the full setup</a>`}
      </div>
      <ol class="track" aria-label="Progress">${[1, 2, 3, 4, 5].map((n) => `<li class="${n < s ? "is-done" : n === s ? "is-on" : ""}"><span class="sr-only">Step ${n}${n < s ? ", done" : n === s ? ", current" : ""}</span></li>`).join("")}</ol>
      ${s === 5 ? `<button type="button" class="linkish flow__again" data-again>Start again</button>` : ""}`;
    if (dir && M && !reduce) M.animate(root.querySelector("[data-body]"), { opacity: [0, 1], transform: [`translateX(${dir * 18}px)`, "translateX(0px)"] }, { duration: 0.26, ease: [0.22, 1, 0.36, 1] });
    if (dir) root.querySelector("#flow-title").focus({ preventScroll: true });
    sync();
    saveState(st);
    if (s === 5 && onDone) onDone(st);
  }

  const err = (msg, field) => {
    const e = root.querySelector("[data-err]");
    e.textContent = msg || "";
    root.querySelectorAll("[aria-invalid]").forEach((x) => x.removeAttribute("aria-invalid"));
    if (field) { field.setAttribute("aria-invalid", "true"); field.focus(); }
    if (msg && M && !reduce) M.animate(root.querySelector("[data-body]"), { transform: ["translateX(0px)", "translateX(-6px)", "translateX(6px)", "translateX(0px)"] }, { duration: 0.28 });
  };

  function addMate() {
    const inp = root.querySelector('[name="mate"]');
    const v = inp.value.trim();
    if (!v) return err("Write a first name to add someone.", inp);
    if (v.length > 16) return err("Keep it to a first name.", inp);
    if (st.mates.some((m) => m.name.toLowerCase() === v.toLowerCase())) return err(`${v} is already in the house.`, inp);
    if (st.mates.length >= 6) return err("Six people is the most a home can have here.", inp);
    const used = st.mates.map((m) => m.colour);
    const colour = S.colours.find((c) => !used.includes(c)) || S.colours[st.mates.length % S.colours.length];
    st.mates.push({ name: v, colour });
    render(0);
    root.querySelector('[name="mate"]').focus();
  }

  function next() {
    const s = st.step;
    if (s === 1) {
      const inp = root.querySelector('[name="name"]');
      const v = inp.value.trim();
      if (v.length < 2) return err("Give your home a name of at least two letters.", inp);
      st.name = v;
      const d = root.querySelector('[name="date"]'); if (d) st.date = d.value;
    }
    if (s === 2 && st.mates.length < 2) return err("Add at least one housemate besides you.", root.querySelector('[name="mate"]'));
    if (s === 3 && full) {
      for (let i = 0; i < st.rooms; i++) {
        const f = root.querySelector(`[name="size${i}"]`), n = Number(f.value);
        if (!(n >= 4 && n <= 40)) return err(`Room ${i + 1} needs a size between 4 and 40 m².`, f);
        st.sizes[i] = n;
      }
    }
    if (s === 4) {
      if (st.chores.length < 2) return err("Pick at least two chores.");
      const c = root.querySelector('[name="cad"]:checked'); if (c) st.cadence = c.value;
    }
    st.step = Math.min(5, s + 1);
    render(1);
  }

  root.addEventListener("click", (e) => {
    const t = e.target.closest("button, a");
    if (!t) return;
    if (t.matches("[data-next]")) next();
    else if (t.matches("[data-back]")) { st.step = Math.max(1, st.step - 1); render(-1); }
    else if (t.matches("[data-add]")) addMate();
    else if (t.matches("[data-rm]")) { st.mates.splice(Number(t.dataset.rm), 1); render(0); }
    else if (t.matches("[data-room]")) { st.rooms = Math.max(1, Math.min(4, st.rooms + Number(t.dataset.room))); render(0); }
    else if (t.matches("[data-chore]")) {
      const c = t.dataset.chore;
      st.chores = st.chores.includes(c) ? st.chores.filter((x) => x !== c) : [...st.chores, c];
      t.setAttribute("aria-pressed", String(st.chores.includes(c)));
      root.querySelector(".hint").textContent = `${st.chores.length} picked. Pick at least two.`;
      err("");
      saveState(st);
    } else if (t.matches("[data-again]")) { st = { ...freshState(), step: 1 }; render(-1); }
  });
  root.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" || !e.target.matches("input")) return;
    e.preventDefault();
    if (e.target.name === "mate") addMate(); else next();
  });
  root.addEventListener("input", (e) => { if (e.target.matches("input")) err(""); });

  render(0);
  return { get state() { return st; } };
}
