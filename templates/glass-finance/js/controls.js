/*
  controls.js: the sample card controls. Each switch is a real button with role="switch"; pressing it flips
  aria-checked and says what changed in a polite live line. Classic script, works from disk.
  Original work for Cardzo. MIT licence.
*/
(function () {
  document.addEventListener("click", function (e) {
    var s = e.target.closest("[data-toggles] .switch");
    if (!s) return;
    var on = s.getAttribute("aria-checked") !== "true";
    s.setAttribute("aria-checked", on ? "true" : "false");
    var label = document.getElementById(s.getAttribute("aria-labelledby"));
    var name = label ? label.firstChild.textContent.trim() : "Setting";
    var out = document.querySelector("[data-toggle-status]");
    if (out) out.textContent = name + (on ? " is on" : " is off") + " (sample, nothing changed on a real card).";
  });
})();
