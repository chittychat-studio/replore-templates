/*
  rain.js: rain on a window pane, drawn with the 2D canvas. Our own code.
    mountRain(canvas, { reduced, intensity }) -> { setIntensity(0..1), stop() }
  - Beads: many small drops that sit on the glass; they appear while it rains and slowly evaporate when it stops.
  - Runners: bigger drops that slide down with a little wobble, collect beads in their path and leave a short
    clear trail.
  - Each drop is a small lens: a dark rim below, a bright highlight above, a faint fill. No images.
  - Wall-clock timing (dt capped), device pixel ratio capped at 2, paused off screen and in hidden tabs.
  - Reduced motion: one still frame of beads, nothing moves.
  Original work for Cardzo. MIT licence.
*/
export function mountRain(canvas, opts = {}) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  let W = 0, H = 0, dpr = 1, raf = 0, last = 0, running = false, onScreen = true;
  let intensity = opts.intensity ?? 0.6, shown = intensity;
  const beads = [], runners = [];
  const rand = (a, b) => a + Math.random() * (b - a);

  function resize() {
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function bead(x, y, r) { beads.push({ x, y, r, life: 1 }); }
  function seed(n) { for (let i = 0; i < n; i++) bead(rand(0, W), rand(0, H), rand(1.2, 3.6)); }

  function drawDrop(x, y, r, a) {
    if (r < 0.5 || a <= 0.01) return;
    ctx.globalAlpha = a;
    ctx.fillStyle = "rgba(6, 20, 40, 0.34)";                // dark rim, lower edge of the lens
    ctx.beginPath(); ctx.ellipse(x, y + r * 0.22, r, r * 1.02, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "rgba(200, 222, 245, 0.2)";             // the lens body, mostly clear
    ctx.beginPath(); ctx.ellipse(x, y, r * 0.9, r * 0.96, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "rgba(255, 255, 255, 0.5)";             // a small bright catchlight
    ctx.beginPath(); ctx.arc(x - r * 0.32, y - r * 0.4, Math.max(0.45, r * 0.2), 0, Math.PI * 2); ctx.fill();
  }

  function step(dt) {
    // new beads while it rains
    const spawn = shown * 160 * dt;
    for (let i = 0; i < spawn; i++) bead(rand(0, W), rand(0, H), rand(1.2, 3.4));
    // evaporate when dry
    const fade = shown < 0.05 ? dt * 0.35 : 0;
    // new runners
    if (Math.random() < shown * dt * 3.2 && runners.length < 14) runners.push({ x: rand(0, W), y: rand(-20, H * 0.5), r: rand(3, 5.5), v: rand(40, 90), wob: rand(0, 6.28), trail: [] });
    for (let i = runners.length - 1; i >= 0; i--) {
      const d = runners[i];
      d.y += d.v * dt * (0.6 + d.r / 6);
      d.wob += dt * 3; d.x += Math.sin(d.wob) * 6 * dt;
      d.trail.push({ x: d.x, y: d.y, a: 0.5 });
      if (d.trail.length > 26) d.trail.shift();
      // collect beads in the path
      for (let j = beads.length - 1; j >= 0; j--) {
        const b = beads[j];
        if (Math.abs(b.y - d.y) < d.r + b.r && Math.abs(b.x - d.x) < d.r + b.r) { d.r = Math.min(7, d.r + b.r * 0.08); beads.splice(j, 1); }
      }
      if (d.y - 40 > H) runners.splice(i, 1);
    }
    for (let j = beads.length - 1; j >= 0; j--) { const b = beads[j]; b.life -= fade; if (b.life <= 0) beads.splice(j, 1); }
    if (beads.length > 900) beads.splice(0, beads.length - 900);
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (const b of beads) drawDrop(b.x, b.y, b.r, b.life * 0.95);
    for (const d of runners) {
      ctx.globalAlpha = 0.18; ctx.strokeStyle = "rgba(235, 244, 255, 1)"; ctx.lineWidth = d.r * 0.9; ctx.lineCap = "round";
      ctx.beginPath(); d.trail.forEach((p, k) => (k ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y))); ctx.stroke();
      drawDrop(d.x, d.y, d.r, 1);
    }
    ctx.globalAlpha = 1;
  }

  function loop(now) {
    if (!running) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    shown += (intensity - shown) * Math.min(1, dt * 2.5);
    step(dt); draw();
    raf = requestAnimationFrame(loop);
  }
  function start() { if (running || opts.reduced) return; running = true; last = performance.now(); raf = requestAnimationFrame(loop); }
  function stop() { running = false; cancelAnimationFrame(raf); }
  function sync() { if (onScreen && !document.hidden) start(); else stop(); }

  resize(); seed(Math.round(intensity * 380)); draw();
  addEventListener("resize", () => { resize(); draw(); });
  document.addEventListener("visibilitychange", sync);
  new IntersectionObserver((e) => { onScreen = e[0].isIntersecting; sync(); }).observe(canvas);
  sync();
  return {
    setIntensity(v) {
      intensity = Math.max(0, Math.min(1, v));
      if (opts.reduced) { if (intensity === 0) { beads.length = 0; } draw(); }
    },
    stop,
  };
}
