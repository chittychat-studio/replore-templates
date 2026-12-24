/*
  tagwall.js: "Tag the wall". A canvas over the brick photo that visitors spray on with a mouse, finger or pen.
  Each pointer move lays a burst of random dots around the nozzle (denser in the middle, like a real can), plus a
  rare drip when the can rests. Colour and cap come from the can rack form; "Clear wall" wipes it.
  When the wall first comes into view, a short sample tag is sprayed by itself (wall-clock timing) so people see
  what it does; under reduced motion that tag is drawn at once instead. Classic script: works from disk too.
  Original work for Cardzo. MIT licence.
*/
(function () {
  function init() {
    var wall = document.querySelector("[data-tagwall]");
    if (!wall) return;
    var canvas = wall.querySelector("[data-tag-canvas]");
    var panel = wall.querySelector("[data-tag-panel]");
    var ctx = canvas.getContext("2d");
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    var drawing = false, last = null, demoDone = false;

    function size() {
      var r = canvas.getBoundingClientRect();
      var keep = null;
      if (canvas.width) { keep = document.createElement("canvas"); keep.width = canvas.width; keep.height = canvas.height; keep.getContext("2d").drawImage(canvas, 0, 0); }
      canvas.width = Math.round(r.width * dpr);
      canvas.height = Math.round(r.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (keep) ctx.drawImage(keep, 0, 0, keep.width / dpr, keep.height / dpr);
    }
    function colour() { var c = panel.querySelector("input[name=can]:checked"); return c ? c.value : "#C6F432"; }
    function cap() { var c = panel.querySelector("input[name=cap]:checked"); return c ? Number(c.value) : 26; }

    function burst(x, y, col, radius, n) {
      ctx.fillStyle = col;
      for (var i = 0; i < n; i++) {
        var a = Math.random() * Math.PI * 2;
        var d = Math.pow(Math.random(), 1.8) * radius;
        var s = Math.random() * 1.4 + 0.4;
        ctx.globalAlpha = 0.18 + Math.random() * 0.5;
        ctx.fillRect(x + Math.cos(a) * d, y + Math.sin(a) * d, s, s);
      }
      ctx.globalAlpha = 0.85;
      ctx.beginPath(); ctx.arc(x, y, radius * 0.42, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1;
    }
    function drip(x, y, col, radius) {
      var len = 20 + Math.random() * 50;
      ctx.fillStyle = col; ctx.globalAlpha = 0.9;
      ctx.fillRect(x - 1.5, y, 3, len);
      ctx.beginPath(); ctx.arc(x, y + len, 3, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1;
    }
    function strokeTo(x, y, col, r) {
      if (!last) { burst(x, y, col, r, 60); last = { x: x, y: y }; return; }
      var dx = x - last.x, dy = y - last.y, dist = Math.hypot(dx, dy), steps = Math.max(1, Math.round(dist / (r * 0.25)));
      for (var i = 1; i <= steps; i++) burst(last.x + dx * i / steps, last.y + dy * i / steps, col, r, 26);
      if (dist < 1.5 && Math.random() < 0.06) drip(x, y + r * 0.3, col, r);
      last = { x: x, y: y };
    }
    function point(e) { var r = canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }

    canvas.addEventListener("pointerdown", function (e) { drawing = true; last = null; canvas.setPointerCapture(e.pointerId); var p = point(e); strokeTo(p.x, p.y, colour(), cap()); });
    canvas.addEventListener("pointermove", function (e) { if (!drawing) return; var p = point(e); strokeTo(p.x, p.y, colour(), cap()); });
    ["pointerup", "pointercancel", "pointerleave"].forEach(function (t) { canvas.addEventListener(t, function () { drawing = false; last = null; }); });
    wall.querySelector("[data-tag-clear]").addEventListener("click", function () { ctx.clearRect(0, 0, canvas.width, canvas.height); });

    // The sample tag: the letters K D as a few strokes, in lime with an orange underline.
    function demoPath(w, h) {
      var s = Math.min(w, h) / 320, ox = w * 0.1, oy = h * 0.22;
      var P = function (pts) { return pts.map(function (p) { return { x: ox + p[0] * s, y: oy + p[1] * s }; }); };
      return [
        { c: "#121212", r: 22, pts: P([[0, 0], [4, 150]]) },
        { c: "#121212", r: 22, pts: P([[80, 0], [10, 78], [90, 150]]) },
        { c: "#121212", r: 22, pts: P([[130, 0], [134, 150]]) },
        { c: "#121212", r: 22, pts: P([[132, 2], [200, 20], [228, 75], [200, 130], [134, 150]]) },
        { c: "#FF5A1F", r: 14, pts: P([[-10, 190], [120, 176], [250, 194]]) },
      ];
    }
    function lerpPts(pts, n) {
      var out = [];
      for (var i = 0; i < pts.length - 1; i++) for (var k = 0; k < n; k++) { var t = k / n; out.push({ x: pts[i].x + (pts[i + 1].x - pts[i].x) * t, y: pts[i].y + (pts[i + 1].y - pts[i].y) * t }); }
      out.push(pts[pts.length - 1]);
      return out;
    }
    function demo() {
      if (demoDone) return; demoDone = true;
      var r = canvas.getBoundingClientRect();
      var strokes = demoPath(r.width, r.height).map(function (s) { return { c: s.c, r: s.r, pts: lerpPts(s.pts, 18) }; });
      if (reduce) {
        strokes.forEach(function (s) { last = null; s.pts.forEach(function (p) { strokeTo(p.x, p.y, s.c, s.r); }); });
        last = null; return;
      }
      var total = strokes.reduce(function (a, s) { return a + s.pts.length; }, 0);
      var start = performance.now(), dur = 2200, done = 0;
      function frame(now) {
        var target = Math.min(total, Math.round(((now - start) / dur) * total));
        while (done < target) {
          var idx = done, si = 0;
          while (idx >= strokes[si].pts.length) { idx -= strokes[si].pts.length; si++; }
          if (idx === 0) last = null;
          var p = strokes[si].pts[idx];
          strokeTo(p.x, p.y, strokes[si].c, strokes[si].r);
          done++;
        }
        if (done < total) requestAnimationFrame(frame); else last = null;
      }
      requestAnimationFrame(frame);
    }

    size();
    var rt;
    window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(size, 150); });
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { io.disconnect(); demo(); } }, { threshold: 0.4 });
      io.observe(canvas);
    } else demo();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
