/*
  player.js: the trailer frame. The video never autoplays; the button plays and pauses the silent loop, and the
  video loads only when asked (preload="none"). Swap the files for your real trailer.
  Original work for Cardzo. MIT licence.
*/
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-player]").forEach(function (box) {
      var v = box.querySelector("video"), b = box.querySelector("[data-play]"), note = box.querySelector("[data-play-note]");
      if (!v || !b) return;
      function sync() {
        var on = !v.paused;
        b.setAttribute("aria-label", on ? "Pause the mood loop" : "Play the mood loop");
        b.querySelector(".i-play").hidden = on; b.querySelector(".i-pause").hidden = !on;
        if (note) note.hidden = on;
      }
      b.addEventListener("click", function () { if (v.paused) { v.play().catch(function () {}); } else { v.pause(); } });
      v.addEventListener("play", sync); v.addEventListener("pause", sync);
      sync();
    });
  });
})();
