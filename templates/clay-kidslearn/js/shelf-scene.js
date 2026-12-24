/*
  shelf-scene.js: the hero's signature moment. Five clay pieces (A, b, 3, c, 5) start lying flat on a long clay
  shelf, as if just cut out of a sheet, then stand up one after another and wobble to rest. Press one (mouse,
  touch, or the buttons over the canvas with the keyboard) and it squashes like dough and springs back while
  the caption says its sound. After the intro the letters breathe a little and lean toward a fine pointer.
  three.js 0.186.1 (vendored). Rules: imported only when the hero is near, pixel ratio capped at 2, paused off
  screen and in hidden tabs, wall-clock timing, final pose only under reduced motion; the still image
  (assets/clay/hero.webp, rendered from this view) stays up if WebGL is missing. Scroll: setProgress(0..1),
  fed by Motion scroll from home.js, turns the shelf and lets it settle as the hero leaves.
  Original work for the Cardzo template gallery. MIT licence.
*/
import * as THREE from "../vendor/three/three.module.js";
import { letter, clayMat, lights, shadowFloor, COLORS } from "./clay.js";

export const PIECES = [
  { char: "A", color: COLORS.tomato, ry: 0.22, rz: -0.05 },
  { char: "b", color: COLORS.sky, ry: 0.08, rz: 0.04 },
  { char: "3", color: COLORS.butter, ry: -0.05, rz: -0.03 },
  { char: "c", color: COLORS.mint, ry: -0.12, rz: 0.06 },
  { char: "5", color: COLORS.pink, ry: -0.24, rz: -0.04 }
];
const GAP = 2.5, STAND = 0.62, STAGGER = 0.2, START = 0.35;
const clamp01 = (t) => Math.max(0, Math.min(1, t));
const outBack = (t) => { const c = 1.9; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };

function roundedSlab(w, h, d, r) {
  const s = new THREE.Shape();
  const x = -w / 2, y = -d / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + d - r); s.quadraticCurveTo(x + w, y + d, x + w - r, y + d);
  s.lineTo(x + r, y + d); s.quadraticCurveTo(x, y + d, x, y + d - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  const g = new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: true, bevelThickness: 0.14, bevelSize: 0.14, bevelSegments: 6, curveSegments: 16 });
  g.rotateX(Math.PI / 2);
  g.translate(0, 0, 0);
  return g;
}

export async function buildShelf() {
  const group = new THREE.Group();
  const slab = new THREE.Mesh(roundedSlab(GAP * 5 + 0.5, 0.32, 1.9, 0.55), clayMat(COLORS.paper));
  slab.receiveShadow = true; slab.castShadow = true;
  slab.position.y = 0;           // extruded downward from y = 0
  group.add(slab);
  const pieces = [];
  for (let i = 0; i < PIECES.length; i++) {
    const P = PIECES[i];
    const m = await letter(P.char, P.color);
    const s = 2.0 / m.userData.size.h;                // every piece 2 units tall
    const pivot = new THREE.Group();                  // pivot on the front bottom edge: lying flat it faces up, then it stands
    pivot.position.set((i - 2) * GAP, 0.15, -0.35);
    const holder = new THREE.Group();
    holder.rotation.y = P.ry;
    holder.rotation.z = P.rz;
    m.scale.setScalar(s);
    m.position.z = -m.userData.size.d * s / 2;
    holder.add(m);
    pivot.add(holder);
    group.add(pivot);
    pieces.push({ pivot, holder, mesh: m, base: s, pressAt: -10 });
  }
  return { group, pieces };
}

export function mountShelf(figure, { onPress } = {}) {
  const canvas = figure.querySelector("canvas");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true }); }
  catch (e) { return null; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  lights(scene);
  scene.add(shadowFloor(0.14));
  const camera = new THREE.PerspectiveCamera(26, 2, 0.1, 100);
  let shelf = null, clock = 0, last = 0, raf = 0, running = false, alive = true, scrollP = 0;
  const END = START + PIECES.length * STAGGER + STAND + 0.5;

  function fit() {
    const r = figure.getBoundingClientRect();
    const w = Math.max(1, r.width), h = Math.max(1, r.height);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // keep the whole shelf (about 12.4 wide) in view at any width
    const halfW = 6.8, halfH = 1.75;
    const t = Math.tan((camera.fov * Math.PI) / 360);
    const dist = Math.max(halfH / t, halfW / (t * camera.aspect));
    camera.position.set(0, dist * 0.3, dist);
    camera.lookAt(0, 1.1, 0);
    camera.updateProjectionMatrix();
  }
  fit();
  const ro = new ResizeObserver(() => { fit(); if (!running) draw(); });
  ro.observe(figure);

  // a press: wider and shorter, then a damped wobble back
  const squash = (t) => {
    if (t < 0 || t > 1.4) return [1, 1];
    const k = (t < 0.12 ? t / 0.12 : Math.cos((t - 0.12) * 9) * Math.exp(-(t - 0.12) * 4.2)) * 0.3;
    return [1 + k * 0.55, 1 - k];
  };

  let px = 0, tx = 0;
  const onMove = (e) => { const r = figure.getBoundingClientRect(); tx = ((e.clientX - r.left) / r.width - 0.5) * 0.3; };
  if (matchMedia("(hover: hover) and (pointer: fine)").matches && !reduce) addEventListener("pointermove", onMove, { passive: true });

  function pose(t) {
    if (!shelf) return;
    shelf.pieces.forEach((p, i) => {
      const f = reduce ? 1 : clamp01((t - START - i * STAGGER) / STAND);
      p.pivot.rotation.x = Math.PI / 2 * (1 - outBack(f));
      const idle = Math.max(0, t - END);
      const breathe = reduce ? 0 : Math.sin(idle * 1.6 + i * 0.9) * 0.012 * Math.min(1, idle);
      const [sx, sy] = reduce ? [1, 1] : squash(t - p.pressAt);
      p.holder.scale.set(sx, sy + breathe, sx);
    });
  }
  function draw() {
    pose(clock);
    if (shelf) { px += (tx - px) * 0.06; shelf.group.rotation.y = px - scrollP * 0.22; shelf.group.position.y = -scrollP * 0.7; }
    renderer.render(scene, camera);
  }
  function loop(now) {
    if (!running) return;
    clock += Math.min(0.1, (now - last) / 1000);   // wall clock, capped so a stalled tab does not jump
    last = now;
    draw();
    raf = requestAnimationFrame(loop);
  }
  const play = () => { if (running || reduce || !alive) return; running = true; last = performance.now(); raf = requestAnimationFrame(loop); };
  const pause = () => { running = false; cancelAnimationFrame(raf); };

  function press(i) {
    if (!shelf || !shelf.pieces[i]) return;
    shelf.pieces[i].pressAt = clock;
    onPress?.(i);
    if (reduce) { draw(); return; }
    play();
  }

  // pick a piece under the pointer
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
  canvas.addEventListener("pointerdown", (e) => {
    if (!shelf) return;
    const r = canvas.getBoundingClientRect();
    ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    const hit = ray.intersectObjects(shelf.pieces.map((p) => p.mesh))[0];
    if (hit) press(shelf.pieces.findIndex((p) => p.mesh === hit.object));
  });

  const io = new IntersectionObserver(([e]) => (e.isIntersecting && !document.hidden ? play() : pause()));
  const onVis = () => (document.hidden ? pause() : figure.getBoundingClientRect().bottom > 0 && play());
  document.addEventListener("visibilitychange", onVis);

  const ready = buildShelf().then((s) => {
    if (!alive) return;
    shelf = s;
    scene.add(s.group);
    clock = reduce ? END + 1 : 0;
    draw();
    figure.dataset.state = "live";
    io.observe(figure);
  });

  return {
    ready,
    press,
    replay() { if (reduce) return; clock = 0; play(); },
    // scroll progress (0..1) of the hero, from Motion scroll in home.js: the shelf turns and settles as the hero leaves
    setProgress(p) { scrollP = Math.min(1, Math.max(0, p)); if (!running && shelf && !reduce) draw(); },
    dispose() {
      alive = false; pause(); io.disconnect(); ro.disconnect();
      removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
      scene.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } });
      renderer.dispose();
    }
  };
}
