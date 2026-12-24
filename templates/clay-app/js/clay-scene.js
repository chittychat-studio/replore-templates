/*
  clay-scene.js: the welcome moment. Soft clay pebbles, a ring and a capsule pop out around the phone,
  squash as they land, then float. Matte clay (no gloss, no glow), colours from the palette, so it
  follows light and dark. three.js 0.186.1 (vendored).
  Rules: lazy (starts when the hero is near), device pixel ratio capped at 2, paused off screen and in
  hidden tabs, wall-clock timing, one still frame under reduced motion, still image kept on any failure.
  Scroll: setProgress(0..1) (fed by Motion scroll from home.js) lifts and turns the ring of shapes as the
  hero leaves, so the scene and the page move as one.
  Original work for the Cardzo template gallery. MIT licence.
*/
import * as THREE from "../vendor/three/three.module.js";

const css = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

// a lumpy pebble: a squashed sphere with a little low-frequency noise, so it reads as hand-made
function pebbleGeometry(seed, sx, sy, sz) {
  const g = new THREE.SphereGeometry(1, 64, 48);
  const p = g.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const n = Math.sin(v.x * 2.1 + seed) * Math.sin(v.y * 2.7 + seed * 1.7) * Math.sin(v.z * 1.9 + seed * 0.6);
    v.multiplyScalar(1 + n * 0.06);
    p.setXYZ(i, v.x * sx, v.y * sy, v.z * sz);
  }
  g.computeVertexNormals();
  return g;
}

const SHAPES = [
  // kind, colour role, position, scale, delay (s)
  { kind: "pebble", c: "--peach", p: [-3.3, 2.0, -0.5], s: [0.95, 0.72, 0.85], d: 0.0 },
  { kind: "torus", c: "--butter", p: [3.7, 2.9, -1.4], s: [1.15, 1.15, 1.15], d: 0.12 },
  { kind: "pebble", c: "--mint", p: [4.0, -0.9, 0.6], s: [1.1, 0.86, 1.0], d: 0.24 },
  { kind: "capsule", c: "--lilac", p: [-3.1, -1.7, 0.3], s: [0.55, 0.55, 0.55], d: 0.36 },
  { kind: "pebble", c: "--butter", p: [-1.9, -3.1, -0.8], s: [0.55, 0.42, 0.5], d: 0.48 },
  { kind: "pebble", c: "--lilac", p: [2.2, -2.9, -0.4], s: [0.62, 0.5, 0.56], d: 0.6 },
  { kind: "pebble", c: "--peach", p: [1.6, 3.3, -2.2], s: [0.42, 0.34, 0.4], d: 0.72 },
  { kind: "pebble", c: "--mint", p: [-2.4, 3.4, -2.6], s: [0.36, 0.3, 0.34], d: 0.84 }
];

export function mountClay(figure) {
  const canvas = figure.querySelector("canvas");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: false });
  } catch (e) {
    return null; // no WebGL: the still image stays
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.set(0, 0, 12.5);

  const hemi = new THREE.HemisphereLight(0xffffff, 0xc9ae9f, 1.9);
  const key = new THREE.DirectionalLight(0xffffff, 1.9);
  key.position.set(-4, 6, 8);
  const fill = new THREE.DirectionalLight(0xffffff, 0.35);
  fill.position.set(5, -2, 4);
  scene.add(hemi, key, fill);

  const group = new THREE.Group();
  scene.add(group);
  const items = SHAPES.map((sh, i) => {
    let geo;
    if (sh.kind === "torus") geo = new THREE.TorusGeometry(1, 0.42, 40, 80);
    else if (sh.kind === "capsule") geo = new THREE.CapsuleGeometry(0.8, 1.1, 12, 32);
    else geo = pebbleGeometry(i * 1.37, 1, 1, 1);
    const mat = new THREE.MeshStandardMaterial({ color: css(sh.c) || "#F4A98A", roughness: 0.78, metalness: 0 });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(...sh.p);
    mesh.rotation.set(0.4 * Math.sin(i), i * 0.7, 0.3 * Math.cos(i));
    if (sh.kind === "capsule") mesh.rotation.z = 0.9;
    if (sh.kind === "torus") mesh.rotation.x = 1.0;
    group.add(mesh);
    return { mesh, sh, base: new THREE.Vector3(...sh.s), phase: i * 0.9 };
  });

  const recolour = () => items.forEach((it) => it.mesh.material.color.set(css(it.sh.c) || "#F4A98A"));
  const mo = new MutationObserver(() => requestAnimationFrame(() => { recolour(); if (!running) draw(intro ? 99 : 0); }));
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  const mq = matchMedia("(prefers-color-scheme: dark)");
  const onScheme = () => { recolour(); if (!running) draw(99); };
  mq.addEventListener("change", onScheme);

  const resize = () => {
    const r = figure.getBoundingClientRect();
    const w = Math.max(1, r.width), h = Math.max(1, r.height);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // keep the ring of shapes in frame on narrow screens
    // The desktop frame is taller and wider than the stage, so no pebble meets its straight edge.
    const phone = w / h < 0.8;
    camera.position.z = phone ? 16 : 14.1;
    camera.position.x = phone ? 0 : 0.55;
    camera.updateProjectionMatrix();
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(figure);

  // pointer parallax (fine pointers only), eased
  let px = 0, py = 0, tx = 0, ty = 0;
  const onMove = (e) => { tx = (e.clientX / innerWidth - 0.5) * 0.35; ty = (e.clientY / innerHeight - 0.5) * 0.25; };
  if (matchMedia("(hover: hover) and (pointer: fine)").matches && !reduce) addEventListener("pointermove", onMove, { passive: true });

  // landing: scale from 0 with a squash on impact, about 1.2 s in total
  const land = (t) => {
    if (t <= 0) return [0, 0];
    if (t >= 1) return [1, 1];
    const k = 1 - Math.pow(1 - t, 3);
    const squash = Math.sin(Math.min(1, t * 1.6) * Math.PI) * 0.22 * (1 - t);
    return [k * (1 + squash), k * (1 - squash)];
  };

  let start = 0, last = 0, raf = 0, running = false, intro = true, scrollP = 0;
  function draw(time) {
    items.forEach((it) => {
      const t = (time - it.sh.d) / 0.7;
      const [sxz, sy] = land(t);
      it.mesh.scale.set(it.base.x * sxz, it.base.y * sy, it.base.z * sxz);
      const f = Math.max(0, time - 1.4);
      it.mesh.position.y = it.sh.p[1] + Math.sin(f * 0.9 + it.phase) * 0.12;
      it.mesh.rotation.y = it.phase + f * 0.12;
    });
    px += (tx - px) * 0.06; py += (ty - py) * 0.06;
    group.rotation.y = px + scrollP * 0.7; group.rotation.x = py;
    group.position.y = scrollP * 1.8;
    renderer.render(scene, camera);
  }
  function loop(now) {
    if (!running) return;
    const dt = Math.min(0.25, (now - last) / 1000);
    last = now; start += dt;
    draw(start);
    raf = requestAnimationFrame(loop);
  }
  const play = () => { if (running || reduce) return; running = true; last = performance.now(); raf = requestAnimationFrame(loop); };
  const pause = () => { running = false; cancelAnimationFrame(raf); };

  if (reduce) { draw(99); intro = false; }
  else draw(0.0001);
  figure.dataset.state = "live";

  const io = new IntersectionObserver(([e]) => (e.isIntersecting && !document.hidden ? play() : pause()));
  io.observe(figure);
  const onVis = () => (document.hidden ? pause() : figure.getBoundingClientRect().top < innerHeight && play());
  document.addEventListener("visibilitychange", onVis);

  // used to capture the still image (assets/clay-hero.webp) from the finished pose
  figure.snapshot = () => { draw(99); return canvas.toDataURL("image/webp", 0.9); };

  return {
    setProgress(p) { scrollP = Math.min(1, Math.max(0, p)); if (!running && !reduce && start > 0) draw(start); },
    dispose() {
      pause(); io.disconnect(); ro.disconnect(); mo.disconnect();
      mq.removeEventListener("change", onScheme);
      removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
      items.forEach((it) => { it.mesh.geometry.dispose(); it.mesh.material.dispose(); });
      renderer.dispose();
    }
  };
}
