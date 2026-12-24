/*
  radar.js: the hero's 3D radar plate. A disc seen in perspective with range rings, tick marks and a dot field; one
  thin tower per asset (height = how much answers on it); an amber sweep wedge that turns once every six seconds and
  lights each tower as it passes; one open tower in red with a pulse ring at its base. Mono labels are HTML,
  placed each frame by projecting the tower tops (transform only).

  mountRadar(fig, { assets, reduced, onFound }) -> { setFixed(name, bool), setProgress(0..1), destroy() }
    setProgress(p) is the hero's scroll progress (Motion scroll, from enhance.js): as the hero leaves, the plate
    tips toward the reader and turns a little, so the scene and the page move as one.
    onFound(asset) fires the first time the sweep passes the open tower.
  Rules kept: pixel ratio capped at 2, paused off screen and in hidden tabs, wall-clock timing, one still frame under
  reduced motion, the static image stays until the first frame is drawn (data-state="live").
  Original work for Cardzo. MIT licence.
*/
import * as THREE from "../engine/three/vendor/three/three.module.js";

const AMBER = new THREE.Color(0xffb020), RED = new THREE.Color(0xff3b3b), IDLE = new THREE.Color(0x5f6c71), RING = 0x26302f;

export function mountRadar(fig, { assets = [], reduced = false, onFound = () => {} } = {}) {
  const canvas = fig.querySelector("[data-radar-canvas]");
  const labelsBox = fig.querySelector("[data-radar-labels]");
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 4 / 3, 0.1, 100);
  const group = new THREE.Group();
  scene.add(group);
  const R = 4.6;
  const disposables = [];
  const keep = (o) => { disposables.push(o); return o; };

  // ---- plate: rings, spokes, ticks, dot field ----
  const lineMat = keep(new THREE.LineBasicMaterial({ color: RING, transparent: true, opacity: 0.95 }));
  const outerMat = keep(new THREE.LineBasicMaterial({ color: 0xffb020, transparent: true, opacity: 0.45 }));
  [0.25, 0.5, 0.75, 1].forEach((k) => {
    const pts = [];
    for (let i = 0; i <= 128; i++) { const t = (i / 128) * Math.PI * 2; pts.push(new THREE.Vector3(Math.cos(t) * R * k, 0, Math.sin(t) * R * k)); }
    const g = keep(new THREE.BufferGeometry().setFromPoints(pts));
    group.add(new THREE.Line(g, k === 1 ? outerMat : lineMat));
  });
  const seg = [];
  for (let i = 0; i < 72; i++) {
    const t = (i / 72) * Math.PI * 2, long = i % 6 === 0;
    const a = R * (long ? 1.04 : 1.0), b = R * (long ? 1.1 : 1.04);
    seg.push(Math.cos(t) * a, 0, Math.sin(t) * a, Math.cos(t) * b, 0, Math.sin(t) * b);
  }
  for (let i = 0; i < 4; i++) { const t = (i / 4) * Math.PI * 2 + Math.PI / 4; seg.push(0, 0, 0, Math.cos(t) * R, 0, Math.sin(t) * R); }
  const segGeo = keep(new THREE.BufferGeometry());
  segGeo.setAttribute("position", new THREE.Float32BufferAttribute(seg, 3));
  group.add(new THREE.LineSegments(segGeo, lineMat));
  const dots = [];
  for (let x = -R; x <= R; x += 0.23) for (let z = -R; z <= R; z += 0.23) if (x * x + z * z < R * R * 0.98) dots.push(x, 0, z);
  const dotGeo = keep(new THREE.BufferGeometry());
  dotGeo.setAttribute("position", new THREE.Float32BufferAttribute(dots, 3));
  const dotMat = keep(new THREE.PointsMaterial({ color: 0x3a464b, size: 1.6, sizeAttenuation: false, transparent: true, opacity: 0.7 }));
  group.add(new THREE.Points(dotGeo, dotMat));

  // ---- sweep wedge (shader: bright leading edge, a trail that fades behind it) ----
  const sweepGeo = keep(new THREE.CircleGeometry(R, 96));
  sweepGeo.rotateX(-Math.PI / 2);
  const sweepMat = keep(new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uAngle: { value: 0 }, uR: { value: R } },
    vertexShader: "varying vec2 vP; void main(){ vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
    fragmentShader: `
      varying vec2 vP; uniform float uAngle; uniform float uR;
      void main(){
        float a = atan(-vP.y, vP.x);
        float d = mod(uAngle - a, 6.2831853);
        float trail = exp(-d * 2.6) * 0.42;
        float edge = smoothstep(0.035, 0.0, d) * 0.9;
        float r = length(vP) / uR;
        float fade = smoothstep(1.0, 0.92, r) * (0.35 + 0.65 * r);
        gl_FragColor = vec4(vec3(1.0, 0.69, 0.13) * (trail + edge) * fade, 1.0);
      }`
  }));
  const sweep = new THREE.Mesh(sweepGeo, sweepMat);
  sweep.position.y = 0.002;
  group.add(sweep);

  // ---- towers ----
  const towers = assets.map((as) => {
    const ang = (as.a * Math.PI) / 180, rr = as.r * R, h = 0.35 + as.h * 0.9;
    const x = Math.cos(ang) * rr, z = -Math.sin(ang) * rr;
    const box = keep(new THREE.BoxGeometry(0.16, h, 0.16)); box.translate(0, h / 2, 0);
    const fill = new THREE.Mesh(box, keep(new THREE.MeshBasicMaterial({ color: 0x0d1012, transparent: true, opacity: 0.85 })));
    const edges = keep(new THREE.EdgesGeometry(box));
    const edgeMat = keep(new THREE.LineBasicMaterial({ color: IDLE.clone(), transparent: true }));
    const frame = new THREE.LineSegments(edges, edgeMat);
    const pad = new THREE.Mesh(keep(new THREE.PlaneGeometry(0.42, 0.42).rotateX(-Math.PI / 2)), keep(new THREE.MeshBasicMaterial({ color: 0xffb020, transparent: true, opacity: 0, depthWrite: false })));
    pad.position.y = 0.004;
    const t = new THREE.Group(); t.position.set(x, 0, z); t.add(fill, frame, pad); group.add(t);
    let ring = null;
    if (as.open) {
      ring = new THREE.Mesh(keep(new THREE.RingGeometry(0.2, 0.24, 48).rotateX(-Math.PI / 2)), keep(new THREE.MeshBasicMaterial({ color: 0xff3b3b, transparent: true, depthWrite: false })));
      ring.position.y = 0.006; t.add(ring);
      const beamGeo = keep(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, h, 0), new THREE.Vector3(0, h + 0.9, 0)]));
      t.add(new THREE.Line(beamGeo, keep(new THREE.LineBasicMaterial({ color: 0xff3b3b, transparent: true, opacity: 0.8 }))));
    }
    const label = document.createElement("span");
    label.className = "tag" + (as.open ? " tag--hot" : "");
    label.textContent = as.open ? `${as.name} :${as.port}` : as.name;
    labelsBox.appendChild(label);
    return { as, ang: ((ang % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2), h, group: t, edgeMat, pad, ring, label, flash: 0, open: !!as.open, top: new THREE.Vector3() };
  });

  // ---- camera, size ----
  let W = 1, H = 1;
  const stage = fig.querySelector(".radar__stage") || fig;
  function size() {
    const r = stage.getBoundingClientRect(); W = Math.max(1, r.width); H = Math.max(1, r.height);
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    const narrow = camera.aspect < 1.1;
    camera.fov = narrow ? 33 : 30;
    camera.position.set(0, narrow ? 9.6 : 8.6, narrow ? 10.2 : 12.8);
    camera.lookAt(0, narrow ? 0.1 : 0.55, narrow ? 0.4 : 0);
    camera.updateProjectionMatrix();
  }
  size();

  // ---- pointer: drag to turn, hover to tilt a little ----
  let yaw = -0.12, yawGoal = -0.12, tilt = 0, tiltGoal = 0, dragX = null;
  fig.addEventListener("pointerdown", (e) => { dragX = e.clientX; fig.setPointerCapture(e.pointerId); });
  fig.addEventListener("pointermove", (e) => {
    const r = stage.getBoundingClientRect();
    tiltGoal = ((e.clientY - r.top) / r.height - 0.5) * 0.12;
    if (dragX !== null) { yawGoal = Math.max(-0.9, Math.min(0.9, yawGoal + (e.clientX - dragX) * 0.005)); dragX = e.clientX; }
    if (!running) requestAnimationFrame(frame);
  });
  const endDrag = () => { dragX = null; };
  fig.addEventListener("pointerup", endDrag); fig.addEventListener("pointercancel", endDrag);

  // ---- loop on the wall clock ----
  const PERIOD = 6.0;
  const openT = towers.find((t) => t.open);
  let running = false, visible = false, raf = 0, last = performance.now(), t0 = performance.now(), prevAngle = 0, found = false, scrollP = 0;
  const v = new THREE.Vector3();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const angle = reduced ? (openT ? openT.ang - 0.25 : 1) : (((now - t0) / 1000 / PERIOD) * Math.PI * 2) % (Math.PI * 2);
    sweepMat.uniforms.uAngle.value = angle;
    const k = reduced ? 1 : 1 - Math.pow(0.004, dt);
    yaw += (yawGoal - yaw) * k; tilt += (tiltGoal - tilt) * k;
    group.rotation.y = yaw + scrollP * 0.5; group.rotation.x = tilt + scrollP * 0.32;

    towers.forEach((t) => {
      const passed = reduced ? false : (prevAngle <= angle ? (t.ang > prevAngle && t.ang <= angle) : (t.ang > prevAngle || t.ang <= angle));
      if (passed) { t.flash = 1; if (t.open && !found) { found = true; onFound(t.as); } }
      t.flash = Math.max(0, t.flash - dt / 1.4);
      const base = t.open ? RED : IDLE;
      t.edgeMat.color.copy(base).lerp(t.open ? RED : AMBER, t.flash);
      t.edgeMat.opacity = t.open ? 1 : 0.75 + t.flash * 0.25;
      t.pad.material.opacity = t.open ? 0 : t.flash * 0.35;
      if (t.ring) {
        const p = reduced ? 0.35 : ((now - t0) / 1600) % 1;
        const s = 1 + p * 3.2; t.ring.scale.set(s, 1, s); t.ring.material.opacity = (1 - p) * 0.9;
      }
      t.top.set(0, t.h + (t.open ? 0.95 : 0.12), 0);
      t.group.localToWorld(v.copy(t.top));
      v.project(camera);
      const x = (v.x * 0.5 + 0.5) * W, y = (-v.y * 0.5 + 0.5) * H;
      t.label.style.transform = `translate(${x.toFixed(1)}px, ${(y - 14).toFixed(1)}px) translateX(-50%)`;
    });
    prevAngle = angle;
    if (reduced && openT && !found) { found = true; onFound(openT.as); }
    renderer.render(scene, camera);
    if (fig.dataset.state !== "live") fig.dataset.state = "live";
    if (running) raf = requestAnimationFrame(frame);
  }
  function start() { if (reduced) { requestAnimationFrame(frame); return; } if (running) return; running = true; last = performance.now(); raf = requestAnimationFrame(frame); }
  function stop() { running = false; cancelAnimationFrame(raf); }
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !document.hidden) start(); else stop(); }, { threshold: 0.05 });
  io.observe(fig);
  const onVis = () => { if (document.hidden) stop(); else if (visible) start(); };
  document.addEventListener("visibilitychange", onVis);
  const ro = new ResizeObserver(() => { size(); if (!running) requestAnimationFrame(frame); });
  ro.observe(stage);

  return {
    setProgress(p) {
      scrollP = Math.max(0, Math.min(1, p || 0));
      if (!running && visible) requestAnimationFrame(frame);
    },
    setFixed(name, isFixed) {
      const t = towers.find((x) => x.as.name === name);
      if (!t || !t.as.open) return;
      t.open = !isFixed;
      if (t.ring) t.ring.visible = !isFixed;
      t.group.children.forEach((c) => { if (c.isLine && !c.isLineSegments) c.visible = !isFixed; });
      t.label.className = "tag" + (isFixed ? "" : " tag--hot");
      t.label.textContent = isFixed ? `${t.as.name} closed` : `${t.as.name} :${t.as.port}`;
      if (!running) requestAnimationFrame(frame);
    },
    destroy() { stop(); io.disconnect(); ro.disconnect(); document.removeEventListener("visibilitychange", onVis); disposables.forEach((d) => d.dispose && d.dispose()); renderer.dispose(); labelsBox.innerHTML = ""; }
  };
}
