/*
  rooms.js: the rooms page. Renders every room from content.js, fills the request form from the room you pick
  (or from the home page's booking strip, via the address), checks the form, and shows its states: missing
  fields, a room too small for the party, the two-night rule in high season, and a held request with a total.
  Nothing is sent. Motion 14.6.0 lifts each room in as it arrives (transform and opacity only).
  Original work for the Cardzo template gallery. MIT licence.
*/
const S = window.SITE || {};
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function suites() {
  const box = document.getElementById("suites");
  if (!box || !S.rooms) return;
  box.innerHTML = S.rooms.map((r) => `
    <article class="suite" id="room-${esc(r.id)}" aria-labelledby="room-${esc(r.id)}-t">
      <figure class="suite__photo"><img src="${esc(r.img)}" width="${r.w}" height="${r.h}" alt="${esc(r.name)}: ${esc(r.note)}" loading="lazy"></figure>
      <div>
        <h2 id="room-${esc(r.id)}-t">${esc(r.name)}</h2>
        <p>${esc(r.note)}</p>
        <dl class="suite__specs">
          <div><dt class="caps">Bed</dt><dd>${esc(r.bed)}</dd></div>
          <div><dt class="caps">Size</dt><dd>${r.size} m²</dd></div>
          <div><dt class="caps">Sleeps</dt><dd>Up to ${r.guests}</dd></div>
          <div><dt class="caps">Looks</dt><dd>${esc(r.view)}</dd></div>
        </dl>
        <p class="suite__price">from €${r.price} <small>a night, breakfast in</small></p>
        <a class="button suite__go" href="#request" data-room="${esc(r.id)}" data-press>Ask for this room</a>
      </div>
    </article>`).join("");
  box.addEventListener("click", (e) => {
    const a = e.target.closest("[data-room]");
    if (a) document.getElementById("req-room").value = a.dataset.room;
  });
  const M = window.Motion;
  if (!M || reduce) return;
  box.querySelectorAll(".suite").forEach((el) => { el.style.opacity = "0"; el.style.transform = "translateY(20px)"; });
  M.inView(box.querySelectorAll(".suite"), (el) => {
    M.animate(el, { opacity: 1, transform: "translateY(0px)" }, { duration: 0.42, ease: [0.22, 1, 0.36, 1] });
  }, { margin: "0px 0px -10% 0px" });
}

function form() {
  const f = document.getElementById("req");
  if (!f) return;
  const room = document.getElementById("req-room"), arrive = document.getElementById("req-arrive");
  const nights = document.getElementById("req-nights"), guests = document.getElementById("req-guests");
  const email = document.getElementById("req-email"), msg = document.getElementById("req-msg"), held = document.getElementById("req-held");
  room.innerHTML = S.rooms.map((r) => `<option value="${esc(r.id)}">${esc(r.name)}, up to ${r.guests}</option>`).join("");
  const today = new Date().toISOString().slice(0, 10);
  arrive.min = today;
  // from the home page strip: ?arrive=YYYY-MM-DD&nights=2&guests=2
  const q = new URLSearchParams(location.search);
  if (q.get("arrive")) arrive.value = q.get("arrive");
  if (q.get("nights")) nights.value = q.get("nights");
  if (q.get("guests")) {
    guests.value = q.get("guests");
    const fit = S.rooms.find((r) => r.guests >= Number(q.get("guests")));
    if (fit) room.value = fit.id;
  }
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    held.classList.remove("is-on"); msg.classList.remove("is-ok");
    [arrive, email].forEach((x) => x.removeAttribute("aria-invalid"));
    const r = S.rooms.find((x) => x.id === room.value);
    const n = Number(nights.value), g = Number(guests.value);
    if (!arrive.value || arrive.value < today) { arrive.setAttribute("aria-invalid", "true"); msg.textContent = "Choose an arrival date from today on."; arrive.focus(); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) { email.setAttribute("aria-invalid", "true"); msg.textContent = "Add an email address so we can write back."; email.focus(); return; }
    if (g > r.guests) { msg.textContent = `${r.name} sleeps ${r.guests}. Beam Suite and The Loft sleep four.`; room.focus(); return; }
    const m = Number(arrive.value.slice(5, 7));
    const season = m >= 7 && m <= 9 ? 2 : (m >= 4 && m <= 6) || m === 10 ? 1 : 0;
    if (season === 2 && n < 2) { msg.textContent = "From July to September we ask for two nights at least."; nights.focus(); return; }
    const per = (S.rates[r.id] || [r.price])[season];
    const d = new Date(arrive.value + "T12:00:00");
    const when = d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
    msg.classList.add("is-ok");
    msg.textContent = "Request held for two days (sample: nothing was sent).";
    held.innerHTML = `<span class="caps">Held for you</span><strong>${esc(r.name)}, ${n} night${n > 1 ? "s" : ""} from ${esc(when)}</strong><span>${g} guest${g > 1 ? "s" : ""}, ${per} a night, ${per * n} in all with breakfast.</span>`;
    held.classList.add("is-on");
    if (window.Motion && !reduce) window.Motion.animate(held, { opacity: [0, 1], transform: ["translateY(8px)", "translateY(0px)"] }, { duration: 0.28, ease: [0.22, 1, 0.36, 1] });
  });
}

suites();
form();
