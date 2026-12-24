/*
  house.js (Hearth): the signature. A matte clay house that builds itself as the setup flow moves on. Stage 0 is
  a grass island; 1 lays the floor, walls and roof with the home's name on a little sign; 2 brings one clay pebble
  per housemate; 3 sets one window per room; 4 adds the door, a bush and the chore flag; 5 adds the
  chimney, which then puffs. Every piece drops in and squashes like dough when it lands.
  three.js 0.186.1 (vendored), MeshPhysicalMaterial with high roughness and a little sheen (matte clay), no tone
  mapping so the palette stays true. Rules: pixel ratio capped at 2, paused off screen and in hidden tabs,
  wall-clock timing, final pose only under reduced motion; the figure's SVG still stays if WebGL is missing.
  API: mountHouse(figure) -> { setStage(n), setMates(colours), setRooms(n), setName(text), setProgress(p) }.
  Original work for the Cardzo template gallery. MIT licence.
*/
import * as THREE from "../vendor/three/three.module.js";

export const C = {
  grass: "#A8DBC5", grassSide: "#8CC9AF", floor: "#F6D776", wall: "#FFF1DE", roof: "#F4A98A", trim: "#3A2340",
  door: "#7FBFA4", window: "#F6D776", pane: "#B9D3F0", chimney: "#E98E72", smoke: "#FFFFFF", bush: "#8CC9AF", flag: "#F4A98A", sign: "#FFF7EA"
};

const clay = (color) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.8, metalness: 0, sheen: 0.3, sheenRoughness: 1, sheenColor: new THREE.Color("#ffffff") });

// a box with round edges: vertices of a subdivided box are pulled onto a rounded hull
function roundedBox(w, h, d, r, seg = 8) {
  const g = new THREE.BoxGeometry(w, h, d, seg, seg, seg);
  const p = g.attributes.position;
  const v = new THREE.Vector3(), inner = new THREE.Vector3();
  const hx = w / 2 - r, hy = h / 2 - r, hz = d / 2 - r;
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    inner.set(THREE.MathUtils.clamp(v.x, -hx, hx), THREE.MathUtils.clamp(v.y, -hy, hy), THREE.MathUtils.clamp(v.z, -hz, hz));
    v.sub(inner).normalize().multiplyScalar(r).add(inner);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
}
// a soft disc (an island, a pebble base) turned from a rounded profile
function softDisc(radius, height, seg = 72) {
  const pts = [new THREE.Vector2(0, 0)], r = height / 2;
  for (let i = 0; i <= 12; i++) { const a = -Math.PI / 2 + (i / 12) * Math.PI; pts.push(new THREE.Vector2(radius - r + Math.cos(a) * r, r + Math.sin(a) * r)); }
  pts.push(new THREE.Vector2(0, height));
  return new THREE.LatheGeometry(pts, seg);
}
const at = (o, x, y, z) => { o.position.set(x, y, z); return o; };
const mesh = (geo, color) => { const m = new THREE.Mesh(geo, clay(color)); m.castShadow = true; m.receiveShadow = true; return m; };

function signTexture(text) {
  const cv = document.createElement("canvas");
  cv.width = 512; cv.height = 160;
  const x = cv.getContext("2d");
  x.fillStyle = C.sign; x.fillRect(0, 0, 512, 160);
  x.fillStyle = C.trim;
  x.font = "700 76px Rubik, system-ui, sans-serif";
  x.textAlign = "center"; x.textBaseline = "middle";
  let t = (text || "Our home").slice(0, 16), size = 76;
  while (x.measureText(t).width > 470 && size > 30) { size -= 4; x.font = `700 ${size}px Rubik, system-ui, sans-serif`; }
  x.fillText(t, 256, 84);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* Build the pieces. Each piece: { obj, stage, rest: Vector3, delay } so the animation can drop it in. */
function build() {
  const root = new THREE.Group();
  const pieces = [];
  const add = (obj, stage, delay = 0) => { root.add(obj); pieces.push({ obj, stage, rest: obj.position.clone(), restScale: obj.scale.clone(), delay, t0: -1, on: false }); return obj; };

  // island (always there)
  const island = mesh(softDisc(4.6, 0.7), C.grass);
  island.position.y = -0.7;
  root.add(island);

  // stage 1: floor, walls, sign
  add(at(mesh(roundedBox(4.0, 0.34, 3.3, 0.14), C.floor), 0, 0.17, 0), 1, 0);
  const walls = add(at(mesh(roundedBox(3.5, 2.1, 2.8, 0.22), C.wall), 0, 1.39, 0), 1, 0.25);
  const signMat = new THREE.MeshPhysicalMaterial({ map: signTexture("Our home"), roughness: 0.85 });
  const sign = new THREE.Group();
  const board = new THREE.Mesh(roundedBox(1.7, 0.56, 0.12, 0.06), [clay(C.sign), clay(C.sign), clay(C.sign), clay(C.sign), signMat, clay(C.sign)]);
  board.castShadow = true; board.position.y = 0.9;
  const post = mesh(roundedBox(0.14, 0.95, 0.14, 0.06), C.trim); post.position.y = 0.45;
  sign.add(post, board);
  sign.position.set(2.2, 0, 2.3); sign.rotation.y = -0.25;
  add(sign, 1, 0.5);

  // stage 2: housemate pebbles (set later)
  const mates = new THREE.Group();
  root.add(mates);

  // the roof comes with stage 1; stage 3 sets the windows
  const roof = new THREE.Group();
  const slabL = mesh(roundedBox(2.45, 0.3, 3.3, 0.13), C.roof); slabL.position.set(-0.9, 0.62, 0); slabL.rotation.z = 0.62;
  const slabR = mesh(roundedBox(2.45, 0.3, 3.3, 0.13), C.roof); slabR.position.set(0.9, 0.62, 0); slabR.rotation.z = -0.62;
  // the gable: a soft triangular prism that fills the ends under the roof
  const tri = new THREE.Shape();
  tri.moveTo(-1.62, 0); tri.lineTo(1.62, 0); tri.lineTo(0, 1.16); tri.closePath();
  const gGeo = new THREE.ExtrudeGeometry(tri, { depth: 2.6, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.08, bevelSegments: 4 });
  gGeo.translate(0, 0, -1.3);
  const gable = new THREE.Mesh(gGeo, clay(C.wall));
  gable.position.set(0, -0.02, 0); gable.castShadow = true; gable.receiveShadow = true;
  roof.add(gable, slabL, slabR);
  roof.position.set(0, 2.44, 0);
  add(roof, 1, 0.55);
  const windows = [];
  const winPos = [[-1.0, 1.55, 1.42], [1.0, 1.55, 1.42], [1.76, 1.55, 0.2], [-1.76, 1.55, 0.2]];
  winPos.forEach(([x, y, z], i) => {
    const w = new THREE.Group();
    const frame = mesh(roundedBox(0.78, 0.78, 0.16, 0.08), C.window);
    const pane = mesh(roundedBox(0.52, 0.52, 0.1, 0.05), C.pane); pane.position.z = 0.05;
    w.add(frame, pane);
    w.position.set(x, y, z);
    if (Math.abs(x) > 1.5) w.rotation.y = x > 0 ? Math.PI / 2 : -Math.PI / 2;
    windows.push(add(w, 3, i * 0.12));
  });

  // stage 4: door, bush, chore flag
  const door = new THREE.Group();
  const leaf = mesh(roundedBox(0.8, 1.25, 0.16, 0.1), C.door);
  const knob = mesh(new THREE.SphereGeometry(0.07, 16, 12), C.trim); knob.position.set(0.24, 0, 0.1);
  door.add(leaf, knob); door.position.set(0.05, 0.96, 1.43);
  // the door sits between the two front windows; move them out a little
  add(door, 4, 0);
  const bush = new THREE.Group();
  [[0, 0.32, 0, 0.42], [0.42, 0.26, 0.12, 0.32], [-0.36, 0.24, 0.1, 0.3]].forEach(([x, y, z, r]) => { const b = mesh(new THREE.SphereGeometry(r, 24, 16), C.bush); b.position.set(x, y, z); bush.add(b); });
  bush.position.set(-2.45, 0, -0.6);
  add(bush, 4, 0.25);
  const flag = new THREE.Group();
  const pole = mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.5, 12), C.trim); pole.position.y = 0.75;
  const cloth = mesh(roundedBox(0.62, 0.4, 0.06, 0.03), C.flag); cloth.position.set(0.33, 1.28, 0);
  flag.add(pole, cloth); flag.position.set(2.9, 0, -0.9);
  add(flag, 4, 0.45);

  // stage 5: chimney and smoke
  const chimney = mesh(roundedBox(0.5, 1.0, 0.5, 0.1), C.chimney);
  chimney.position.set(0.95, 3.35, -0.6);
  add(chimney, 5, 0);
  const smoke = [0, 1, 2].map(() => { const s = mesh(new THREE.SphereGeometry(0.24, 20, 14), C.smoke); s.castShadow = false; s.visible = false; root.add(s); return s; });

  return { root, pieces, mates, sign, signMat, windows, smoke, walls };
}

function contactShadow(size, strength = 0.22) {
  const cv = document.createElement("canvas");
  cv.width = cv.height = 128;
  const x = cv.getContext("2d");
  const g = x.createRadialGradient(64, 64, 4, 64, 64, 64);
  g.addColorStop(0, `rgba(58,35,64,${strength})`); g.addColorStop(1, "rgba(58,35,64,0)");
  x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv), transparent: true, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.position.y = -0.72;
  return m;
}

const clamp01 = (t) => Math.max(0, Math.min(1, t));
const easeIn = (t) => t * t;
// landing squash: wider and shorter on impact, settling with a damped wobble
const squash = (t) => { if (t <= 0 || t >= 1) return [1, 1]; const k = Math.sin(t * Math.PI * 2.2) * Math.exp(-t * 4.5) * 0.22; return [1 + k * 0.6, 1 - k]; };

export function mountHouse(figure, opts = {}) {
  const canvas = figure.querySelector("canvas");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); } catch (e) { return null; }
  if (!renderer.getContext()) return null;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const hemi = new THREE.HemisphereLight(0xffffff, 0xd8c3b0, 1.75);
  const key = new THREE.DirectionalLight(0xffffff, 2.0);
  key.position.set(-5, 10, 7); key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 5;
  Object.assign(key.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, far: 40 });
  const fill = new THREE.DirectionalLight(0xffffff, 0.5); fill.position.set(6, 3, 6);
  scene.add(hemi, key, fill);

  const H = build();
  scene.add(H.root, contactShadow(11));
  H.root.rotation.y = opts.yaw ?? 0.08;

  const camera = new THREE.PerspectiveCamera(opts.fov || 30, 1, 0.1, 100);
  const camPos = opts.cam || [7.8, 7.0, 14.2];
  camera.position.set(...camPos);
  const look = opts.look || [0, 1.25, 0];
  camera.lookAt(...look);

  const resize = () => {
    const r = figure.getBoundingClientRect();
    renderer.setSize(Math.max(1, r.width), Math.max(1, r.height), false);
    camera.aspect = r.width / Math.max(1, r.height);
    camera.updateProjectionMatrix();
    if (!running) draw();
  };
  const ro = new ResizeObserver(resize);

  let stage = 0, clock = 0, last = 0, raf = 0, running = false, scrollP = 0, rooms = 4, mateCount = 0;
  let px = 0, tx = 0;

  const enable = (p, on) => {
    if (p.on === on) return;
    p.on = on;
    p.t0 = on ? clock + p.delay : -1;
  };
  const DROP = 0.38, SQ = 0.45;
  function pose() {
    H.pieces.forEach((p) => {
      const isWin = H.windows.includes(p.obj);
      const want = stage >= p.stage && (!isWin || H.windows.indexOf(p.obj) < rooms);
      enable(p, want);
      if (!p.on) { p.obj.visible = false; return; }
      const t = reduce ? 9 : clock - p.t0;
      p.obj.visible = t >= 0;
      const f = clamp01(t / DROP);
      p.obj.position.y = p.rest.y + (1 - easeIn(f)) * 5;
      const [sx, sy] = squash((t - DROP) / SQ);
      p.obj.scale.set(p.restScale.x * sx, p.restScale.y * sy, p.restScale.z * sx);
    });
    H.mates.children.forEach((m, i) => {
      const t = reduce ? 9 : clock - m.userData.t0;
      m.visible = stage >= 2 && t >= 0;
      const f = clamp01(t / DROP);
      const hop = stage >= 2 && !reduce ? Math.max(0, Math.sin((clock - END_HOP) * 2.4 + i * 1.3)) * 0.12 : 0;
      m.position.y = m.userData.y + (1 - easeIn(f)) * 4 + (t > 1.2 ? hop : 0);
      const [sx, sy] = squash((t - DROP) / SQ);
      m.scale.set(sx, sy, sx);
    });
    // smoke: three puffs rise, swell and fade in turn once the chimney is on
    H.smoke.forEach((s, i) => {
      if (stage < 5 || reduce) { s.visible = stage >= 5 && reduce && i === 0; if (s.visible) { s.position.set(0.95, 4.2, -0.6); s.scale.setScalar(1); } return; }
      const c = ((clock * 0.45 + i / 3) % 1);
      s.visible = true;
      s.position.set(0.95 + c * 0.6, 4.05 + c * 1.8, -0.6 - c * 0.2);
      s.scale.setScalar(0.5 + c * 0.9);
      s.material.opacity = 1 - c; s.material.transparent = true;
    });
  }
  const END_HOP = 0;

  function draw() {
    pose();
    px += (tx - px) * 0.05;
    H.root.rotation.y = (opts.yaw ?? 0.08) + Math.sin(clock * 0.35) * (reduce ? 0 : 0.08) + px + scrollP * 0.8;
    renderer.render(scene, camera);
  }
  function loop(now) {
    if (!running) return;
    clock += Math.min(0.1, (now - last) / 1000);
    last = now;
    draw();
    raf = requestAnimationFrame(loop);
  }
  const play = () => { if (running || reduce) return; running = true; last = performance.now(); raf = requestAnimationFrame(loop); };
  const pause = () => { running = false; cancelAnimationFrame(raf); };

  const onMove = (e) => { const r = figure.getBoundingClientRect(); tx = ((e.clientX - r.left) / r.width - 0.5) * 0.4; };
  if (matchMedia("(hover: hover) and (pointer: fine)").matches && !reduce) addEventListener("pointermove", onMove, { passive: true });

  ro.observe(figure);
  resize();
  draw();
  figure.dataset.state = "live";
  const io = new IntersectionObserver(([e]) => (e.isIntersecting && !document.hidden ? play() : pause()));
  io.observe(figure);
  document.addEventListener("visibilitychange", () => (document.hidden ? pause() : figure.getBoundingClientRect().bottom > 0 && play()));

  const api = {
    setStage(n) { stage = Math.max(0, Math.min(5, n)); if (!running) draw(); },
    setRooms(n) { rooms = Math.max(1, Math.min(4, n)); if (!running) draw(); },
    setName(text) { H.signMat.map.dispose(); H.signMat.map = signTexture(text); H.signMat.needsUpdate = true; if (!running) draw(); },
    // one pebble per housemate, in their colour, in an arc in front of the house
    setMates(colours) {
      const old = H.mates.children.map((m) => m.material.color.getHexString());
      while (H.mates.children.length > colours.length) H.mates.remove(H.mates.children[H.mates.children.length - 1]);
      colours.forEach((c, i) => {
        let m = H.mates.children[i];
        if (!m) {
          m = mesh(new THREE.CapsuleGeometry(0.27, 0.3, 8, 20), c);
          m.userData.t0 = clock + (mateCount === 0 ? i * 0.12 : 0);
          H.mates.add(m);
        } else if (old[i] !== new THREE.Color(c).getHexString()) m.material.color.set(c);
        // a row on the front lawn, left of the door
        m.userData.y = 0.42;
        m.position.set(-2.9 + i * 0.66, 0.42, 2.55 - i * 0.04);
      });
      mateCount = colours.length;
      if (!running) draw();
    },
    setProgress(p) { scrollP = clamp01(p); if (!running) draw(); },
    replay() { if (reduce) return; H.pieces.forEach((p) => { p.on = false; }); H.mates.children.forEach((m, i) => { m.userData.t0 = clock + i * 0.12; }); play(); }
  };
  return api;
}
