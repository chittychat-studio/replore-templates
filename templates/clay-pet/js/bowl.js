/*
  bowl.js (Crumb): the signature. A matte clay food bowl that fills with clay kibble (little bones, fish and
  rings) to the portion the dial works out: each piece falls into the bowl and squashes as it lands on the pile;
  lowering the portion lifts the top pieces back out. three.js 0.186.1 (vendored), MeshPhysicalMaterial with high
  roughness and a little sheen (matte clay), no tone mapping so the palette stays true. Rules: pixel ratio capped at
  2, paused off screen and in hidden tabs, wall-clock timing, final pose only under reduced motion; the figure's
  still image stays if WebGL is missing.
  API: mountBowl(figure, opts) -> { setCount(n), setColours(bowl, kibble[]), setProgress(p) }.
  Original work for the Cardzo template gallery. MIT licence.
*/
import * as THREE from "../vendor/three/three.module.js";

const clay = (color, side = THREE.FrontSide) => new THREE.MeshPhysicalMaterial({ color, side, roughness: 0.82, metalness: 0, sheen: 0.3, sheenRoughness: 1, sheenColor: new THREE.Color("#ffffff") });

function bowlGeometry() {
  const P = [[0, 0.3], [1.3, 0.3], [1.85, 0.62], [2.2, 1.25], [2.32, 1.52], [2.42, 1.64], [2.56, 1.62], [2.64, 1.5], [2.5, 1.05], [2.15, 0.38], [1.8, 0.04], [1.6, 0], [0, 0]];
  const pts = [];
  // smooth the profile a little with a Catmull-Rom curve
  const curve = new THREE.CatmullRomCurve3(P.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, "centripetal");
  curve.getPoints(80).forEach((v) => pts.push(new THREE.Vector2(Math.max(0, v.x), v.y)));
  const g = new THREE.LatheGeometry(pts, 96);
  g.computeVertexNormals();
  return g;
}
/* kibble shapes: a bone, a fish and a ring biscuit, each about 0.5 units long */
function boneGeometry() {
  const parts = [new THREE.CapsuleGeometry(0.075, 0.3, 6, 12)];
  parts[0].rotateZ(Math.PI / 2);
  [[-0.2, 0.06], [-0.2, -0.06], [0.2, 0.06], [0.2, -0.06]].forEach(([x, y]) => { const s = new THREE.SphereGeometry(0.085, 14, 10); s.translate(x, y, 0); parts.push(s); });
  const g = merge(parts);
  g.scale(1.75, 1.75, 0.9);   // a flat bone biscuit
  g.rotateX(Math.PI / 2);
  return g;
}
function fishGeometry() {
  const body = new THREE.SphereGeometry(0.17, 18, 12); body.scale(1.45, 0.8, 0.9);
  const tail = new THREE.ConeGeometry(0.12, 0.18, 12); tail.rotateZ(Math.PI / 2); tail.scale(1, 1, 0.45); tail.translate(-0.28, 0, 0);
  const g = merge([body, tail]);
  g.scale(1.6, 1.6, 1.1);
  g.rotateX(Math.PI / 2);     // lies flat
  return g;
}
function ringGeometry() {
  const g = new THREE.TorusGeometry(0.19, 0.1, 14, 28);   // a ring biscuit, lying flat
  g.rotateX(Math.PI / 2);
  return g;
}
// a small, dependency-free geometry merge (position + normal only)
function merge(list) {
  const pos = [], nor = [], idx = [];
  let off = 0;
  list.forEach((g) => {
    const gi = g.index ? g.toNonIndexed() : g;
    const p = gi.attributes.position.array, n = gi.attributes.normal.array;
    for (let i = 0; i < p.length; i++) { pos.push(p[i]); nor.push(n[i]); }
    for (let i = 0; i < p.length / 3; i++) idx.push(off + i);
    off += p.length / 3;
  });
  const out = new THREE.BufferGeometry();
  out.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  out.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
  out.setIndex(idx);
  return out;
}

/* Spots in the bowl, filled from the bottom up: rings on each layer, a small mound above the rim. */
function spots(max = 140) {
  const out = [];
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let L = 0; out.length < max && L < 9; L++) {
    const y = 0.48 + L * 0.24;
    let R = 1.3 + (y - 0.3) * 0.62 - 0.08;
    if (y > 1.45) R = Math.max(0.2, 2.0 - (y - 1.45) * 2.2);
    for (let r = (L % 2) * 0.2; r <= R && out.length < max; r += 0.56) {
      const n = r < 0.1 ? 1 : Math.floor((2 * Math.PI * r) / 0.58);
      for (let k = 0; k < n && out.length < max; k++) {
        const a = (k / n) * Math.PI * 2 + L * 0.7 + rnd() * 0.3;
        out.push({ x: Math.cos(a) * r + (rnd() - 0.5) * 0.06, y: y + (rnd() - 0.5) * 0.05, z: Math.sin(a) * r + (rnd() - 0.5) * 0.06, ry: rnd() * Math.PI * 2, rx: (rnd() - 0.5) * 0.45, rz: (rnd() - 0.5) * 0.45, k: Math.floor(rnd() * 3) });
      }
    }
  }
  return out;
}

const clamp01 = (t) => Math.max(0, Math.min(1, t));
const squash = (t) => { if (t <= 0 || t >= 1) return [1, 1]; const k = Math.sin(t * Math.PI * 2.2) * Math.exp(-t * 4.5) * 0.3; return [1 + k * 0.6, 1 - k]; };

export function mountBowl(figure, opts = {}) {
  const canvas = figure.querySelector("canvas");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches || opts.still;
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: !!opts.still }); } catch (e) { return null; }
  if (!renderer.getContext()) return null;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const hemi = new THREE.HemisphereLight(0xffffff, 0xd9c2ab, 2.15);
  const key = new THREE.DirectionalLight(0xffffff, 2.3);
  key.position.set(-4, 10, 6); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 4;
  Object.assign(key.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, far: 30 });
  const fill = new THREE.DirectionalLight(0xffffff, 0.5); fill.position.set(5, 3, 6);
  scene.add(hemi, key, fill);

  const root = new THREE.Group();
  scene.add(root);
  const bowlMat = clay(opts.bowl || "#F3CF6B", THREE.DoubleSide);
  const bowl = new THREE.Mesh(bowlGeometry(), bowlMat);
  bowl.castShadow = true; bowl.receiveShadow = true;
  root.add(bowl);
  // a soft contact shadow under the bowl
  const cv = document.createElement("canvas"); cv.width = cv.height = 128;
  const cx = cv.getContext("2d"); const gr = cx.createRadialGradient(64, 64, 6, 64, 64, 64);
  gr.addColorStop(0, "rgba(30,18,12,.45)"); gr.addColorStop(1, "rgba(30,18,12,0)"); cx.fillStyle = gr; cx.fillRect(0, 0, 128, 128);
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 7.2), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv), transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2; shadow.position.y = -0.01;
  root.add(shadow);

  const geos = [boneGeometry(), fishGeometry(), ringGeometry()];
  let mats = (opts.kibble || ["#E2A877", "#C07C4A", "#D69A5F"]).map(clay);
  const SPOTS = spots(90);
  const pieces = SPOTS.map((s) => {
    const m = new THREE.Mesh(geos[s.k], mats[s.k]);
    m.castShadow = true; m.receiveShadow = true; m.visible = false;
    m.rotation.set(s.rx, s.ry, s.rz);
    root.add(m);
    return { m, s, t0: -1, out: -1, on: false };
  });

  const camera = new THREE.PerspectiveCamera(opts.fov || 32, 1, 0.1, 100);
  camera.position.set(...(opts.cam || [0, 5.9, 6.9]));
  camera.lookAt(...(opts.look || [0, 0.75, 0]));
  const resize = () => {
    const r = figure.getBoundingClientRect();
    renderer.setSize(Math.max(1, r.width), Math.max(1, r.height), false);
    camera.aspect = r.width / Math.max(1, r.height);
    camera.updateProjectionMatrix();
    if (!running) draw();
  };

  let clock = 0, last = 0, raf = 0, running = false, scrollP = 0, want = 0, px = 0, tx = 0;
  const DROP = 0.42, SQ = 0.4, GAP = 0.035;
  function setCount(n) {
    want = Math.max(0, Math.min(pieces.length, Math.round(n)));
    let k = 0;
    pieces.forEach((p, i) => {
      if (i < want && !p.on) { p.on = true; p.out = -1; p.t0 = clock + k * GAP; k++; }
      else if (i >= want && p.on) { p.on = false; p.out = clock + (pieces.length - i) * 0.004; }
    });
    if (reduce || !running) draw();
    if (!reduce) play();
  }
  function pose() {
    pieces.forEach((p) => {
      const { m, s } = p;
      if (!p.on) {
        if (p.out < 0 || reduce) { m.visible = false; return; }
        const t = clock - p.out;               // lifted out: up and shrink
        if (t > 0.35) { m.visible = false; p.out = -1; return; }
        m.position.set(s.x, s.y + t * 6, s.z); m.scale.setScalar(Math.max(0.01, 1 - t / 0.35)); return;
      }
      const t = reduce ? 9 : clock - p.t0;
      m.visible = t >= 0;
      if (!m.visible) return;
      const f = clamp01(t / DROP);
      m.position.set(s.x * (0.6 + 0.4 * f), s.y + (1 - f * f) * 4.2, s.z * (0.6 + 0.4 * f));
      const [a, b] = squash((t - DROP) / SQ);
      m.scale.set(a, b, a);
    });
  }
  function draw() {
    pose();
    px += (tx - px) * 0.06;
    root.rotation.y = (opts.yaw ?? 0.3) + clock * (reduce ? 0 : 0.06) + px + scrollP * 0.9;
    renderer.render(scene, camera);
  }
  function loop(now) {
    if (!running) return;
    clock += Math.min(0.1, (now - last) / 1000);
    last = now;
    draw();
    raf = requestAnimationFrame(loop);
  }
  const play = () => { if (running || reduce || !visible) return; running = true; last = performance.now(); raf = requestAnimationFrame(loop); };
  const pause = () => { running = false; cancelAnimationFrame(raf); };
  let visible = true;

  const onMove = (e) => { const r = figure.getBoundingClientRect(); tx = ((e.clientX - r.left) / r.width - 0.5) * 0.5; };
  if (matchMedia("(hover: hover) and (pointer: fine)").matches && !reduce) addEventListener("pointermove", onMove, { passive: true });
  new ResizeObserver(resize).observe(figure);
  resize();
  figure.dataset.state = "live";
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting && !document.hidden; visible ? play() : pause(); });
  io.observe(figure);
  document.addEventListener("visibilitychange", () => { visible = !document.hidden && figure.getBoundingClientRect().bottom > 0; visible ? play() : pause(); });

  return {
    setCount,
    setColours(bowlHex, kib) {
      if (bowlHex) bowlMat.color.set(bowlHex);
      if (kib) kib.forEach((h, i) => mats[i] && mats[i].color.set(h));
      if (!running) draw();
    },
    setProgress(p) { scrollP = clamp01(p); if (!running) draw(); }
  };
}
