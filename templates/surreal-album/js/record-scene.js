/*
  record-scene.js: the hero's impossible object, drawn into the photograph on a 2D canvas.
  Dusk (light theme): a giant record stands on its edge in the salt flat exactly where the sun goes down. The sun is
  behind it, so the record is a silhouette with a lit rim, like an eclipse, and it throws a long shadow across the
  salt toward you. Night (dark theme): the same record stands half sunk in a still salt lake under the Milky Way,
  and the water holds its reflection, so the half above and the half below make one whole circle.
  On arrival it rises out of the horizon (wall clock, about 2.6 s), then turns slowly while a thin stream of sand
  pours off its rim. setPlaying(true) spins it up to a true 33 1/3 rpm and pours more sand.
  Why 2D and not a 3D model: a backlit record is a silhouette, so a flat, carefully lit disc reads as a real object
  in a real photograph, where a rendered 3D material would look pasted on.
  Rules: device pixel ratio capped at 2, paused off screen and in hidden tabs, wall-clock timing; reduced motion
  (or ?still) draws one finished frame with no spin and no sand.
  Original work for the Cardzo template gallery. MIT licence.
*/

// Where the horizon and the sun (dusk) or the water line (night) sit in each photograph, as fractions of the image.
export const SCENES = {
  dusk: { w: 1280, h: 881, x: 0.5158, y: 0.558, mode: "dusk" },
  night: { w: 1280, h: 720, x: 0.5, y: 0.539, mode: "night" }
};

export function sceneFor(theme) { return theme === "dark" ? SCENES.night : SCENES.dusk; }

export function resolvedTheme() {
  const t = document.documentElement.getAttribute("data-theme");
  if (t === "light" || t === "dark") return t;
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

/* Where the record lands on screen for an object-fit: cover photo in a W x H box. */
export function layout(W, H, sc = sceneFor(resolvedTheme())) {
  const s = Math.max(W / sc.w, H / sc.h);
  const dw = sc.w * s, dh = sc.h * s;
  const x = (W - dw) / 2 + sc.x * dw;
  const y = (H - dh) / 2 + sc.y * dh;
  const r = W < 700 ? Math.min(W * 0.36, H * 0.22) : Math.min(W * 0.165, H * 0.3);
  return { x, y, r };
}

const TAU = Math.PI * 2;
const RPM_33 = 100 / 3 / 60;       // revolutions per second at 33 1/3 rpm
const IDLE = 0.05;                 // a slow idle turn

/* The record face, drawn once per size: grooves, five track gaps, the label and the spindle hole. */
function drawFace(R, night) {
  const c = document.createElement("canvas");
  c.width = c.height = Math.ceil(R * 2);
  const g = c.getContext("2d");
  g.translate(R, R);
  g.fillStyle = night ? "#07080c" : "#100e12";
  g.beginPath(); g.arc(0, 0, R, 0, TAU); g.fill();
  // grooves: hairline rings with a slight random lift, and five smoother, darker gaps between tracks
  // (track gaps are uneven, like real songs of different lengths)
  const gaps = [0.905, 0.81, 0.735, 0.62, 0.53];
  const step = Math.max(0.7, R / 340);
  let band = 0.03;
  for (let r = R * 0.975; r > R * 0.37; r -= step) {
    const f = r / R;
    const gap = gaps.find((q) => Math.abs(q - f) < 0.005);
    if (Math.random() < 0.04) band = 0.015 + Math.random() * 0.035;   // loud and quiet passages cut differently
    g.strokeStyle = gap ? "rgba(255,255,255,0.012)" : `rgba(255,255,255,${band * (0.6 + Math.random() * 0.8)})`;
    g.lineWidth = step * 0.55;
    g.beginPath(); g.arc(0, 0, r, 0, TAU); g.stroke();
  }
  // the lead-in lip at the edge
  g.strokeStyle = "rgba(255,255,255,0.07)"; g.lineWidth = Math.max(1, R * 0.012);
  g.beginPath(); g.arc(0, 0, R * 0.985, 0, TAU); g.stroke();
  // label: terracotta, in shade (the light is behind the record)
  const L = R * 0.33;
  g.fillStyle = night ? "#4a2e2c" : "#8a4b3b";
  g.beginPath(); g.arc(0, 0, L, 0, TAU); g.fill();
  g.strokeStyle = night ? "rgba(233,210,176,0.18)" : "rgba(243,237,228,0.35)"; g.lineWidth = Math.max(1, R * 0.004);
  g.beginPath(); g.arc(0, 0, L * 0.9, 0, TAU); g.stroke();
  g.fillStyle = night ? "rgba(233,214,190,0.62)" : "rgba(246,232,214,0.88)";
  g.textAlign = "center"; g.textBaseline = "alphabetic";
  g.font = `italic ${Math.round(L * 0.34)}px "Instrument Serif", Georgia, serif`;
  g.fillText("Salt Hours", 0, -L * 0.3);
  g.font = `400 ${Math.max(7, Math.round(L * 0.1))}px "IBM Plex Mono", ui-monospace, monospace`;
  g.fillText("M I R A   V A L E", 0, L * 0.42);
  g.fillText("S I D E  A   3 3 1/3", 0, L * 0.6);
  g.fillStyle = night ? "#0b0d16" : "#1a1620";
  g.beginPath(); g.arc(0, 0, Math.max(2, R * 0.018), 0, TAU); g.fill();
  return c;
}

export function mountRecord(figure, { still = false } = {}) {
  const canvas = figure.querySelector("canvas");
  const ctx = canvas && canvas.getContext("2d");
  if (!ctx) return null;
  const reduce = still || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  let W = 1, H = 1, L = { x: 0, y: 0, r: 1 }, sc = sceneFor(resolvedTheme()), face = null;
  const mirror = document.createElement("canvas");
  const RISE = 2.6;
  let clock = reduce ? 99 : 0, last = 0, raf = 0, running = false;
  let spin = -0.6, speed = IDLE, target = IDLE, pour = 1;

  // sand: a pool of grains that leave the rim, fall and vanish at the horizon
  const N = 420;
  const gx = new Float32Array(N), gy = new Float32Array(N), vx = new Float32Array(N), vy = new Float32Array(N);
  const alive = new Uint8Array(N);

  function fit() {
    const b = figure.getBoundingClientRect();
    W = Math.max(1, b.width); H = Math.max(1, b.height);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    sc = sceneFor(resolvedTheme());
    L = layout(W, H, sc);
    face = drawFace(L.r * dpr, sc.mode === "night");
    const hero = figure.closest(".hero") || figure;
    hero.style.setProperty("--hx", `${L.x}px`); hero.style.setProperty("--hy", `${L.y}px`); hero.style.setProperty("--hr", `${L.r}px`);
    figure.dataset.scene = sc.mode;
  }

  const ease = (t) => 1 - Math.pow(1 - t, 3);
  function centreY() {
    const t = Math.min(1, clock / RISE);
    const end = L.y - L.r * 0.06;               // a little more than half above the line
    const start = L.y + L.r * 1.05;             // hidden below it
    return start + (end - start) * ease(t);
  }

  function disc(cx, cy, alpha = 1) {
    const R = L.r;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(cx, cy);
    ctx.rotate(spin);
    ctx.drawImage(face, -R, -R, R * 2, R * 2);
    ctx.restore();
  }

  function sheen(cx, cy, night) {
    if (!ctx.createConicGradient) return;
    const R = L.r;
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, R * 0.97, 0, TAU); ctx.arc(cx, cy, R * 0.36, 0, TAU, true); ctx.clip("evenodd");
    const g = ctx.createConicGradient(-Math.PI / 2.6, cx, cy);
    const c = night ? "150,168,214" : "190,204,226";
    const a = night ? 0.12 : 0.24;
    [[0, 0], [0.05, a], [0.13, 0], [0.5, 0], [0.55, a * 0.75], [0.63, 0], [1, 0]].forEach(([o, al]) => g.addColorStop(o, `rgba(${c},${al})`));
    ctx.globalCompositeOperation = "screen";
    ctx.fillStyle = g;
    ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
    ctx.restore();
  }

  function rim(cx, cy, night) {
    const R = L.r;
    const g = ctx.createLinearGradient(0, L.y, 0, cy - R);
    if (night) { g.addColorStop(0, "rgba(200,210,235,0.35)"); g.addColorStop(1, "rgba(200,210,235,0.08)"); }
    else { g.addColorStop(0, "rgba(255,226,170,0.95)"); g.addColorStop(0.55, "rgba(255,220,180,0.55)"); g.addColorStop(1, "rgba(255,236,214,0.25)"); }
    ctx.save();
    ctx.strokeStyle = g; ctx.lineWidth = night ? 1 : 1.6;
    ctx.beginPath(); ctx.arc(cx, cy, R - 0.4, 0, TAU); ctx.stroke();
    ctx.restore();
  }

  function draw(dt) {
    const night = sc.mode === "night";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    if (L.r < 8 || !face) return;               // not laid out yet (hidden or zero-size box)
    const cx = L.x, cy = centreY(), R = L.r, p = Math.min(1, clock / RISE);
    const chord = Math.sqrt(Math.max(0, R * R - (L.y - cy) * (L.y - cy)));

    if (!night) {
      // the long shadow across the salt, toward the viewer (multiply keeps the salt's texture showing)
      if (chord > 0) {
        ctx.save();
        ctx.globalCompositeOperation = "multiply";
        if ("filter" in ctx) ctx.filter = `blur(${Math.max(3, R * 0.05)}px)`;
        const g = ctx.createLinearGradient(0, L.y, 0, H);
        g.addColorStop(0, `rgba(52,46,60,${0.7 * p})`);
        g.addColorStop(0.5, `rgba(92,84,100,${0.42 * p})`);
        g.addColorStop(1, `rgba(150,140,156,${0.2 * p})`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(cx - chord, L.y + 1);
        ctx.lineTo(cx + chord, L.y + 1);
        ctx.lineTo(cx + chord * 2.1, H + 20);
        ctx.lineTo(cx - chord * 2.1, H + 20);
        ctx.closePath(); ctx.fill();
        ctx.restore();
      }
      // the sun's glare wrapping round the edge
      ctx.save();
      ctx.beginPath(); ctx.rect(0, 0, W, L.y); ctx.clip();
      ctx.globalCompositeOperation = "screen";
      const h = ctx.createRadialGradient(cx, L.y, R * 0.95, cx, L.y, R * 1.7);
      h.addColorStop(0, "rgba(255,214,150,0.55)");
      h.addColorStop(0.35, "rgba(255,206,150,0.18)");
      h.addColorStop(1, "rgba(255,206,150,0)");
      ctx.fillStyle = h;
      ctx.fillRect(cx - R * 2, L.y - R * 2, R * 4, R * 2);
      ctx.restore();
    }

    // the record, above the line only
    ctx.save();
    ctx.beginPath(); ctx.rect(0, 0, W, L.y); ctx.clip();
    disc(cx, cy);
    sheen(cx, cy, night);
    rim(cx, cy, night);
    ctx.restore();

    if (night) {
      // its reflection in the still water: the visible half, mirrored about the water line, drawn once into a
      // buffer and then copied back in thin strips that drift sideways a little more the further down they are
      const top = L.y, h = Math.max(0, Math.min(H, top + (top - (cy - R))) - top);
      if (h > 1) {
        const bw = Math.ceil(R * 2 * dpr) + 2, bh = Math.ceil(h * dpr) + 1;
        if (mirror.width !== bw || mirror.height !== bh) { mirror.width = bw; mirror.height = bh; }
        const m = mirror.getContext("2d");
        m.setTransform(1, 0, 0, 1, 0, 0);
        m.clearRect(0, 0, bw, bh);
        m.setTransform(dpr, 0, 0, -dpr, (R - cx) * dpr, 0);
        m.translate(0, -top);
        m.translate(cx, cy); m.rotate(spin); m.drawImage(face, -R, -R, R * 2, R * 2);
        const strip = 2;
        for (let y = 0; y < h; y += strip) {
          const d = y / R;
          const off = reduce ? 0 : Math.sin((top + y) * 0.11 + clock * 1.4) * (0.4 + d * 2.6);
          const sh = Math.min(strip, h - y);
          ctx.globalAlpha = Math.max(0.12, 0.5 - d * 0.32);
          ctx.drawImage(mirror, 0, y * dpr, bw, sh * dpr, cx - R + off, top + y, bw / dpr, sh);
        }
        ctx.globalAlpha = 1;
      }
    }

    sand(dt, cx, cy, night);
  }

  function sand(dt, cx, cy, night) {
    const on = !reduce && clock > RISE * 0.9;
    const R = L.r;
    // the grains leave the rim at about two o'clock as it turns
    const a = -0.62;
    const ex = cx + Math.cos(a) * R, ey = cy + Math.sin(a) * R;
    if (ey >= L.y) return;
    const spawn = on ? Math.round((night ? 40 : 70) * pour * dt * 6) : 0;
    let made = 0;
    ctx.save();
    ctx.fillStyle = night ? "rgba(196,204,226,0.75)" : "rgba(255,232,196,0.95)";
    for (let i = 0; i < N; i++) {
      if (!alive[i]) {
        if (made < spawn) {
          alive[i] = 1; made++;
          gx[i] = ex + (Math.random() - 0.5) * 2; gy[i] = ey + (Math.random() - 0.5) * 2;
          vx[i] = (26 + Math.random() * 34) * (R / 240) * pour; vy[i] = -4 - Math.random() * 8;
        }
        continue;
      }
      vy[i] += 260 * (R / 240) * dt;
      gx[i] += vx[i] * dt; gy[i] += vy[i] * dt;
      if (gy[i] >= L.y) { alive[i] = 0; continue; }
      const s = 0.6 + (i % 3) * 0.3;
      ctx.fillRect(gx[i], gy[i], s, s);
    }
    ctx.restore();
  }

  function loop(now) {
    if (!running) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now; clock += dt;
    speed += (target - speed) * Math.min(1, dt * 1.6);
    spin += speed * dt * TAU;
    draw(dt);
    raf = requestAnimationFrame(loop);
  }
  const play = () => { if (running || reduce) return; running = true; last = performance.now(); raf = requestAnimationFrame(loop); };
  const pause = () => { running = false; cancelAnimationFrame(raf); };

  fit();
  draw(0);
  figure.dataset.state = "live";

  const ro = new ResizeObserver(() => { fit(); if (!running) draw(0); });
  ro.observe(figure);
  const io = new IntersectionObserver(([e]) => (e.isIntersecting && !document.hidden ? play() : pause()));
  io.observe(figure);
  const onVis = () => (document.hidden ? pause() : figure.getBoundingClientRect().bottom > 0 && play());
  document.addEventListener("visibilitychange", onVis);
  // re-light the scene when the theme changes (the photograph swaps between dusk and night)
  const retheme = () => { fit(); alive.fill(0); if (!running) draw(0); };
  const mo = new MutationObserver(retheme);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  const mq = matchMedia("(prefers-color-scheme: dark)");
  mq.addEventListener?.("change", retheme);
  document.fonts?.ready.then(() => { face = drawFace(L.r * dpr, sc.mode === "night"); if (!running) draw(0); });

  return {
    setPlaying(on) { target = on ? RPM_33 : IDLE; pour = on ? 2.2 : 1; },
    dispose() {
      pause(); io.disconnect(); ro.disconnect(); mo.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      mq.removeEventListener?.("change", retheme);
    }
  };
}
