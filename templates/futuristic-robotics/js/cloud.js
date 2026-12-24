/*
  cloud.js: "What it sees", a three.js point cloud of one warehouse bay (three shelves, uprights, stock and the next
  pick in lime), with a scan line that sweeps across it. Shelf view and top view move the camera; Pick next picks
  another box; dragging turns the bay a little.

  Rules kept: loaded only when the section is near the screen, pixel ratio capped at 2, paused off screen and when
  the tab is hidden, one still frame under reduced motion, and the static image underneath stays until the first
  frame is drawn (data-state="live").
  Original work for Cardzo. MIT licence.
*/
import * as THREE from "../engine/three/vendor/three/three.module.js";

export function mountCloud(fig, { reduced = false, onStatus = () => {} } = {}) {
  const canvas = fig.querySelector("[data-cloud-canvas]");
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x07080a, 1);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1.5, 0.05, 50);
  const group = new THREE.Group();
  scene.add(group);

  // ---- build the bay as points (seeded, so it is the same every visit) ----
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const pos = [], col = [], boxes = [];
  const SHELF = [0.62, 0.66, 0.6], BOX = [0.82, 0.86, 0.8];
  const push = (x, y, z, c, j = 0.004) => { pos.push(x + (rnd() - 0.5) * j, y + (rnd() - 0.5) * j, z + (rnd() - 0.5) * j); col.push(c[0], c[1], c[2]); };
  const W = 2.4, D = 0.62, levels = [0.12, 0.92, 1.72];
  // shelf boards: dense on the front lip, sparser on the top
  levels.forEach((y) => {
    for (let i = 0; i < 2600; i++) push(-W / 2 + rnd() * W, y, -D / 2 + rnd() * D, SHELF, 0.006);
    for (let i = 0; i < 900; i++) push(-W / 2 + rnd() * W, y - rnd() * 0.05, D / 2, SHELF);
  });
  // uprights
  [-W / 2, W / 2].forEach((x) => [-D / 2, D / 2].forEach((z) => { for (let i = 0; i < 700; i++) push(x, rnd() * 2.3, z, SHELF, 0.012); }));
  // floor, sparse
  for (let i = 0; i < 2600; i++) push(-2.2 + rnd() * 4.4, 0, -1.4 + rnd() * 3.2, [0.3, 0.34, 0.31], 0.01);
  // stock: boxes on each shelf, points on their front, top and side faces
  levels.forEach((y, li) => {
    let x = -W / 2 + 0.06;
    while (x < W / 2 - 0.25) {
      const w = 0.22 + rnd() * 0.32, h = 0.2 + rnd() * (li === 2 ? 0.34 : 0.48), d = 0.3 + rnd() * 0.25;
      if (x + w > W / 2 - 0.04) break;
      const start = pos.length / 3, z0 = -D / 2 + 0.04, z1 = z0 + d;
      const n = Math.round(260 * (w * h + w * d + h * d) / 0.12);
      for (let i = 0; i < n; i++) {
        const f = rnd();
        if (f < 0.45) push(x + rnd() * w, y + rnd() * h, z1, BOX);
        else if (f < 0.8) push(x + rnd() * w, y + h, z0 + rnd() * d, BOX);
        else push(x + (rnd() < 0.5 ? 0 : w), y + rnd() * h, z0 + rnd() * d, BOX);
      }
      boxes.push({ start, end: pos.length / 3, shelf: li + 1, n: boxes.filter((b) => b.shelf === li + 1).length + 1, cx: x + w / 2, cy: y + h / 2, cz: z1 });
      x += w + 0.04 + rnd() * 0.08;
    }
  });
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  const colors = new THREE.Float32BufferAttribute(col, 3);
  geo.setAttribute("color", colors);
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { uScan: { value: -9 }, uSize: { value: 2.6 * renderer.getPixelRatio() } },
    vertexShader: `
      attribute vec3 color; varying vec3 vC; varying float vS; uniform float uScan; uniform float uSize;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        float d = abs(position.x - uScan);
        vS = smoothstep(0.09, 0.0, d) * step(0.03, position.y);
        vC = color;
        gl_PointSize = uSize * (1.0 + vS * 0.8) * (3.2 / -mv.z);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      varying vec3 vC; varying float vS;
      void main() {
        vec2 p = gl_PointCoord - 0.5; float r = dot(p, p);
        if (r > 0.25) discard;
        vec3 c = mix(vC, vec3(0.78, 1.0, 0.18), vS * 0.85);
        gl_FragColor = vec4(c, smoothstep(0.25, 0.05, r) * (0.75 + vS * 0.25));
      }`
  });
  const points = new THREE.Points(geo, mat);
  group.add(points);
  group.position.y = -0.95;

  // ---- the target ----
  const LIME = [0.78, 1.0, 0.18];
  let target = boxes.findIndex((b) => b.shelf === 2 && b.n === 3);
  if (target < 0) target = 0;
  function paint(i, c) { const b = boxes[i]; for (let k = b.start; k < b.end; k++) colors.setXYZ(k, c[0], c[1], c[2]); }
  function setTarget(i) {
    paint(target, BOX); target = i; paint(target, LIME); colors.needsUpdate = true;
    const b = boxes[target];
    onStatus(`Next pick: shelf ${b.shelf}, box ${b.n}`);
  }
  setTarget(target);

  // ---- camera presets, eased on the wall clock ----
  const views = { front: { p: new THREE.Vector3(0.7, 0.55, 3.3), t: new THREE.Vector3(0, -0.05, 0) }, top: { p: new THREE.Vector3(0.01, 3.6, 0.9), t: new THREE.Vector3(0, -0.6, 0) } };
  const cur = { p: views.front.p.clone(), t: views.front.t.clone() };
  let goal = views.front, yaw = -0.18, yawGoal = -0.18, scrollYaw = 0; // scrollYaw: from Motion's scroll() via progress()
  function size() {
    const r = fig.getBoundingClientRect();
    renderer.setSize(r.width, r.height, false);
    camera.aspect = r.width / Math.max(1, r.height); camera.updateProjectionMatrix();
  }
  size();

  let running = false, visible = false, raf = 0, last = performance.now(), t0 = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const k = reduced ? 1 : 1 - Math.pow(0.002, dt);
    cur.p.lerp(goal.p, k); cur.t.lerp(goal.t, k); yaw += (yawGoal - yaw) * k;
    camera.position.copy(cur.p); camera.lookAt(cur.t);
    group.rotation.y = yaw + scrollYaw;
    mat.uniforms.uScan.value = reduced ? -9 : -1.6 + (((now - t0) / 1000) % 3.2);
    renderer.render(scene, camera);
    if (fig.dataset.state !== "live") fig.dataset.state = "live";
    if (running) raf = requestAnimationFrame(frame);
  }
  function start() { if (running || reduced) { if (reduced) requestAnimationFrame(frame); return; } running = true; last = performance.now(); raf = requestAnimationFrame(frame); }
  function stop() { running = false; cancelAnimationFrame(raf); }
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !document.hidden) start(); else stop(); }, { threshold: 0.05 });
  io.observe(fig);
  const onVis = () => { if (document.hidden) stop(); else if (visible) start(); };
  document.addEventListener("visibilitychange", onVis);
  const ro = new ResizeObserver(() => { size(); if (!running) requestAnimationFrame(frame); });
  ro.observe(fig);

  // drag to turn, within limits
  let dragX = null;
  fig.addEventListener("pointerdown", (e) => { dragX = e.clientX; fig.setPointerCapture(e.pointerId); });
  fig.addEventListener("pointermove", (e) => { if (dragX === null) return; yawGoal = Math.max(-0.7, Math.min(0.7, yawGoal + (e.clientX - dragX) * 0.004)); dragX = e.clientX; if (!running) requestAnimationFrame(frame); });
  fig.addEventListener("pointerup", () => { dragX = null; });

  return {
    progress(p) { scrollYaw = (Math.max(0, Math.min(1, p)) - 0.5) * 0.6; if (!running && visible) requestAnimationFrame(frame); },
    view(name) { goal = views[name] || views.front; if (!running) requestAnimationFrame(frame); },
    next() { let i = target; while (i === target) i = Math.floor(rnd() * boxes.length); setTarget(i); if (!running) requestAnimationFrame(frame); },
    destroy() { stop(); io.disconnect(); ro.disconnect(); document.removeEventListener("visibilitychange", onVis); geo.dispose(); mat.dispose(); renderer.dispose(); }
  };
}
