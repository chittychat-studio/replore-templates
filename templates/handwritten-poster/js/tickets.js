/*
  tickets.js: the ticket form. Pick a stub (from content.js tickets), set how many, add a name and
  email; the total updates, and "Reserve" shows a paper stub. Sample only: nothing is sent.
  Original work for the Cardzo template gallery. MIT licence.
*/
const S = window.SITE || {};
const M = window.Motion;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const form = document.querySelector("[data-buy]");
const choice = document.querySelector("[data-choice]");
const qtyOut = document.querySelector("[data-qty]");
const total = document.querySelector("[data-total]");
const msg = document.querySelector("[data-msg]");
const want = new URLSearchParams(location.search).get("t");
let qty = 2;

if (choice && S.tickets) {
  choice.insertAdjacentHTML("beforeend", S.tickets.map((t, i) => `
    <label class="opt"><span><input type="radio" name="t" value="${esc(t.id)}" ${(want ? want === t.id : i === 0) ? "checked" : ""}> <b>${esc(t.name)}</b></span><span>£${t.price} each</span></label>`).join(""));
}
const current = () => S.tickets.find((t) => t.id === new FormData(form).get("t")) || S.tickets[0];
const update = () => { qtyOut.textContent = String(qty); total.textContent = `£${current().price * qty}`; };
form?.addEventListener("change", update);
document.querySelectorAll("[data-step]").forEach((b) => b.addEventListener("click", () => { qty = Math.min(6, Math.max(1, qty + Number(b.dataset.step))); update(); }));
update();

form?.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = form.name.value.trim(), email = form.email;
  if (!name) { msg.textContent = "We need a name for the door list."; form.name.focus(); return; }
  if (!email.checkValidity()) { msg.textContent = "That email does not look right."; email.focus(); return; }
  const t = current();
  const out = document.querySelector("[data-stubout]");
  out.querySelector("[data-out-name]").textContent = `${t.name} x ${qty}`;
  out.querySelector("[data-out-price]").textContent = `£${t.price * qty}`;
  out.querySelector("[data-out-line]").textContent = `On the door list as ${name}. Stubs go to ${email.value}.`;
  out.querySelector("[data-out-serial]").textContent = `LH-14-${t.id.slice(0, 3).toUpperCase()}-${String(Date.now()).slice(-4)}`;
  out.classList.add("is-on");
  msg.textContent = "Reserved. This is a sample site, so nothing was charged or sent.";
  if (M && !reduce) M.animate(out, { opacity: [0, 1], transform: ["translateY(16px) rotate(-1deg)", "translateY(0px) rotate(-1deg)"] }, { duration: 0.3, ease: [0.22, 1, 0.36, 1] });
});
