/*
  dream-scene.js: the impossible objects. A still dusk sea with one object standing in it, its
  reflection, drifting clouds and a low moon. The only bright light comes from inside the object.
  Variants (opts.variant): "door" (hero), "stairs", "arch", "stone", "chair", "ladder".
  setProgress(0..1): scroll progress through the hero (Motion scroll in home.js); the camera glides toward the
  object and lowers a little, eased so it never jumps.
  The hero lets the sky photograph show through (transparent above the horizon).
  three.js 0.186.1, vendored. Lazy, DPR capped at 2, paused off screen and in hidden tabs,
  wall-clock timing, a single still frame under reduced motion. Matte materials, no bloom, no glow.
  Original work for the Cardzo template gallery. MIT licence.
*/
import * as THREE from "../vendor/three/three.module.js";

const C = {
  sea: "#1E343C", stone: "#D9D0C2", dark: "#22343A", light: "#F2B544", cloud: "#EDE6DA", moon: "#EDE6DA", rose: "#C9A3A0", fog: "#6F8486"
};

// a soft-edged strip for the light on the water: fades along its length and at its sides
function fadeTexture() {
  const c = document.createElement("canvas"); c.width = 64; c.height = 256;
  const g = c.getContext("2d");
  const img = g.createImageData(64, 256);
  for (let y = 0; y < 256; y++) for (let x = 0; x < 64; x++) {
    const side = Math.sin((x / 63) * Math.PI), along = Math.pow(y / 255, 1.4);
    const i = (y * 64 + x) * 4; img.data[i] = img.data[i + 1] = img.data[i + 2] = 255; img.data[i + 3] = 255 * side * side * along;
  }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

// the light inside an object: brightest at its heart, deeper amber at its edges (painted, not bloom)
let lampTex = null;
function lampTexture() {
  if (lampTex) return lampTex;
  const c = document.createElement("canvas"); c.width = c.height = 128;
  const g = c.getContext("2d");
  const img = g.createImageData(128, 128);
  const a = [255, 236, 190], b = [214, 138, 52];
  for (let y = 0; y < 128; y++) for (let x = 0; x < 128; x++) {
    const d = Math.min(1, Math.hypot((x - 64) / 64, (y - 70) / 72));
    const k = d * d;
    const i = (y * 128 + x) * 4;
    for (let j = 0; j < 3; j++) img.data[i + j] = a[j] + (b[j] - a[j]) * k;
    img.data[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  lampTex = new THREE.CanvasTexture(c); lampTex.colorSpace = THREE.SRGBColorSpace;
  return lampTex;
}

function box(w, h, d, color, x, y, z) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ color, roughness: 0.9 }));
  m.position.set(x, y, z);
  return m;
}

function cloud(seed, scale) {
  const g = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color: C.cloud, roughness: 1, transparent: true, opacity: 0.92 });
  const n = 7;
  for (let i = 0; i < n; i++) {
    const r = 0.5 + ((Math.sin(seed * 7.1 + i * 3.3) + 1) / 2) * 0.55;
    const s = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16), mat);
    s.position.set((i - n / 2) * 0.55, Math.sin(i * 1.7 + seed) * 0.18 + r * 0.3, Math.cos(i * 2.1 + seed) * 0.3);
    s.scale.y = 0.75;
    g.add(s);
  }
  g.scale.setScalar(scale);
  return g;
}

function buildObject(variant) {
  const g = new THREE.Group();
  const lights = [];
  const warm = new THREE.MeshBasicMaterial({ map: lampTexture() });
  if (variant === "door") {
    g.add(box(0.28, 4.2, 0.4, C.stone, -1.15, 2.1, 0), box(0.28, 4.2, 0.4, C.stone, 1.15, 2.1, 0), box(2.58, 0.3, 0.4, C.stone, 0, 4.35, 0));
    const inner = new THREE.Mesh(new THREE.PlaneGeometry(2.02, 4.2), warm);
    inner.position.set(0, 2.1, -0.05);
    g.add(inner); lights.push(inner);
    const hinge = new THREE.Group();
    hinge.position.set(1.01, 0, 0.1);
    const leaf = box(2.0, 4.15, 0.1, C.dark, -1.0, 2.08, 0);
    hinge.add(leaf);
    hinge.rotation.y = -1.9;
    g.add(hinge);
    g.userData.hinge = hinge;
  } else if (variant === "stairs") {
    for (let i = 0; i < 14; i++) g.add(box(1.6, 0.22, 0.7, C.stone, 0, 0.3 + i * 0.42, -i * 0.55));
    const c = cloud(3, 1.5); c.position.set(0, 6.6, -8); g.add(c);
    const l = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.0), warm); l.position.set(0, 6.4, -7.6); g.add(l); lights.push(l);
  } else if (variant === "arch") {
    const a = new THREE.Mesh(new THREE.TorusGeometry(2, 0.3, 24, 64, Math.PI), new THREE.MeshStandardMaterial({ color: C.stone, roughness: 0.9 }));
    a.position.y = 2.6; g.add(a);
    g.add(box(0.6, 2.6, 0.6, C.stone, -2, 1.3, 0), box(0.6, 2.6, 0.6, C.stone, 2, 1.3, 0));
    const m = new THREE.Mesh(new THREE.CircleGeometry(1.0, 64), warm); m.position.set(0, 2.9, -0.4); g.add(m); lights.push(m);
  } else if (variant === "stone") {
    const s = new THREE.Mesh(new THREE.SphereGeometry(1.9, 64, 48), new THREE.MeshStandardMaterial({ color: C.stone, roughness: 0.95 }));
    s.position.y = 3.4; g.add(s);
    const w = new THREE.Mesh(new THREE.CircleGeometry(0.42, 48), warm); w.position.set(0.3, 3.5, 1.86); g.add(w); lights.push(w);
  } else if (variant === "chair") {
    const ch = new THREE.Group();
    ch.add(box(1.4, 0.16, 1.3, C.rose, 0, 0, 0), box(1.4, 1.5, 0.14, C.rose, 0, 0.8, -0.58));
    [[-0.6, -0.55], [0.6, -0.55], [-0.6, 0.55], [0.6, 0.55]].forEach(([x, z]) => ch.add(box(0.12, 1.2, 0.12, C.rose, x, -0.66, z)));
    ch.rotation.z = Math.PI; ch.position.y = 4.4; ch.rotation.y = 0.5;
    g.add(ch);
    const l = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.9), warm); l.position.set(0, 3.0, -1.2); l.scale.set(1, 0.06, 1); g.add(l); lights.push(l);
  } else if (variant === "ladder") {
    g.add(box(0.12, 8, 0.12, C.stone, -0.5, 4, 0), box(0.12, 8, 0.12, C.stone, 0.5, 4, 0));
    for (let i = 0; i < 16; i++) g.add(box(1.0, 0.08, 0.1, C.stone, 0, 0.4 + i * 0.5, 0));
  }
  return { group: g, lights };
}

export function mountDream(figure, opts = {}) {
  const canvas = figure.querySelector("canvas");
  const variant = opts.variant || figure.dataset.variant || "door";
  const transparentSky = opts.transparentSky ?? figure.hasAttribute("data-photo-sky");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch (e) { return null; }
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;

  const scene = new THREE.Scene();
  // the sky and the sea are a graded photograph behind the canvas; the canvas draws the object,
  // its reflection on the water, the path of light and the moon. Horizon = the canvas's middle.
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 200);
  const camBase = new THREE.Vector3(0, 1.6, 15);
  camera.position.copy(camBase);
  const look = new THREE.Vector3(0, 1.6, 0); // level gaze: the horizon sits on the canvas's middle line

  scene.add(new THREE.HemisphereLight("#BFD0CE", "#22343A", 1.5));
  const key = new THREE.DirectionalLight("#F6E3C8", 1.4); key.position.set(-6, 8, 6); scene.add(key);


  const world = new THREE.Group();
  scene.add(world);
  // where the object stands: opts.place or data-place="x y z" (the hero puts the door off to the right, far out)
  const place = (opts.place || (figure.dataset.place || "0 0 0").split(" ").map(Number));
  world.position.set(place[0] || 0, 0, place[2] || 0);
  const { group, lights } = buildObject(variant);
  world.add(group);
  const mirror = group.clone(true);
  mirror.scale.y = -1;
  mirror.traverse((o) => { if (o.material) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity *= 0.32; o.material.depthWrite = false; } });
  const skyOnly = variant === "chair" || variant === "stairs"; // these float in open sky: no water, no reflection
  if (!skyOnly) world.add(mirror);

  // a strip of light on the water from the object toward the viewer
  const path = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 16), new THREE.MeshBasicMaterial({ color: C.light, transparent: true, opacity: 0.28, map: fadeTexture(), depthWrite: false }));
  const placePath = () => {
    // lay the strip from the object's foot toward the viewer
    const wx = world.position.x, wz = world.position.z, dx = -wx, dz = camBase.z - 1 - wz, len = Math.hypot(dx, dz);
    path.scale.set(1 + len / 40, len / 16, 1);
    path.position.set(wx + dx / 2, 0.01, wz + dz / 2);
    path.rotation.set(-Math.PI / 2, 0, Math.atan2(dx, dz));
  };
  placePath();
  if (lights.length && !skyOnly) scene.add(path);

  const moon = new THREE.Mesh(new THREE.SphereGeometry(1.1, 48, 32), new THREE.MeshStandardMaterial({ color: C.moon, roughness: 1, emissive: "#3a3226" }));
  moon.position.set(variant === "stone" ? -6 : world.position.x + 5.5, 7.2, world.position.z - 14);
  if (variant !== "arch") scene.add(moon);

  const clouds = [], cloudBase = [];

  const resize = () => {
    const r = figure.getBoundingClientRect();
    const w = Math.max(1, r.width), h = Math.max(1, r.height);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.fov = w / h < 0.9 ? 48 : 32;
    // on narrow screens bring an off-centre object back into frame
    world.position.x = (place[0] || 0) * Math.min(1, (w / h) / 1.5) * (w / h < 0.9 ? 0.6 : 1);
    world.position.z = (place[2] || 0) - (w / h < 0.9 && place[2] ? 14 : 0);
    placePath();
    camera.updateProjectionMatrix();
  };
  resize();
  const ro = new ResizeObserver(resize); ro.observe(figure);

  let px = 0, py = 0, tx = 0, ty = 0, sp = 0, spTo = 0;
  const onMove = (e) => { tx = (e.clientX / innerWidth - 0.5); ty = (e.clientY / innerHeight - 0.5); };
  if (!reduce && matchMedia("(hover: hover) and (pointer: fine)").matches) addEventListener("pointermove", onMove, { passive: true });

  const ease = (t) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);
  function draw(t) {
    // intro (1.2 s): the light inside the object comes on and the path spreads over the water
    const k = ease(t / 1.2);
    lights.forEach((l) => { l.material.transparent = true; l.material.opacity = 0.15 + 0.85 * k; });
    path.material.opacity = 0.28 * k;
    if (group.userData.hinge) {
      const a = -0.2 - 1.7 * ease((t - 0.1) / 1.1);
      group.userData.hinge.rotation.y = a;
      mirror.children.forEach((c) => { if (c.isGroup && c.position.x > 1) c.rotation.y = a; });
    }
    clouds.forEach((c, i) => { c.position.x = cloudBase[i][0] + Math.sin(t * 0.05 + i * 1.3) * 2.4; c.position.y = cloudBase[i][1] + Math.sin(t * 0.2 + i) * 0.08; });
    moon.position.y = 7.2 + Math.sin(t * 0.25) * 0.15 + (world.position.z < -5 ? 2 : 0);
    group.position.y = Math.sin(t * 0.4) * 0.05;
    px += (tx - px) * 0.04; py += (ty - py) * 0.04;
    sp += (spTo - sp) * 0.08;
    camera.position.set(camBase.x + px * 1.2 + Math.sin(t * 0.08) * 0.4, camBase.y - sp * 0.35, camBase.z - sp * 4.5);
    look.x = camera.position.x * 0.6;
    camera.lookAt(look);
    renderer.render(scene, camera);
  }

  let clock = 0, last = 0, raf = 0, running = false;
  const loop = (now) => { if (!running) return; clock += Math.min(0.25, (now - last) / 1000); last = now; draw(clock); raf = requestAnimationFrame(loop); };
  const play = () => { if (running || reduce) return; running = true; last = performance.now(); raf = requestAnimationFrame(loop); };
  const pause = () => { running = false; cancelAnimationFrame(raf); };
  draw(reduce ? 30 : 0.001);
  figure.dataset.state = "live";
  const io = new IntersectionObserver(([e]) => (e.isIntersecting && !document.hidden ? play() : pause()));
  io.observe(figure);
  const onVis = () => { if (document.hidden) pause(); };
  document.addEventListener("visibilitychange", onVis);
  figure.snapshot = (t = 30) => { draw(t); return canvas.toDataURL("image/webp", 0.88); };
  const setProgress = (p) => { spTo = Math.min(1, Math.max(0, p)); };
  return { play, pause, setProgress, dispose() { pause(); io.disconnect(); ro.disconnect(); removeEventListener("pointermove", onMove); document.removeEventListener("visibilitychange", onVis); renderer.dispose(); } };
}
