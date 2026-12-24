/*
  shell.js: shared by every page. The day/night switch (remembered on this device) and the phone menu.
  Original work for Cardzo. MIT licence.
*/
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const root = document.documentElement;
root.classList.add("ready");

/* ---------- theme and menu ---------- */
function syncTheme() {
  const night = root.dataset.theme === "dark";
  $$("[data-theme-toggle]").forEach((b) => b.setAttribute("aria-label", night ? "Switch to the day menu" : "Switch to the night menu"));
}
$$("[data-theme-toggle]").forEach((b) => b.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try { localStorage.setItem("dn-theme", next); } catch (e) {}
  syncTheme();
}));
syncTheme();
const menuBtn = $("[data-menu]");
menuBtn?.addEventListener("click", () => {
  const open = menuBtn.getAttribute("aria-expanded") !== "true";
  menuBtn.setAttribute("aria-expanded", String(open));
  $(".dn-head").classList.toggle("is-open", open);
});
$$("#dn-nav a").forEach((a) => a.addEventListener("click", () => { menuBtn?.setAttribute("aria-expanded", "false"); $(".dn-head")?.classList.remove("is-open"); }));

/* Esc closes the open phone menu and gives focus back to its button. */
document.addEventListener("keydown", function (e) {
  if (e.key !== "Escape") return;
  var b = document.querySelector('header button[aria-expanded="true"]');
  if (b) { b.click(); b.focus(); }
});
