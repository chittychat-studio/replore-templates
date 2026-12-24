/*
  skyline.js: the hero scene (three.js). Hourly candles of the hero pair stand in a row like a night skyline on a
  wet floor; three more markets stand behind in the fog. Bodies are lit from the top down (a gradient texture
  tinted green for up, red for down), each with a dim reflection under the floor line. The camera trucks slowly
  along the row; the page scroll (Motion) raises and pulls it back. The newest candle follows the live sample price.
  Rules: device pixel ratio capped at 2, renders only while on screen and the tab is visible, one still frame under
  reduced motion, wall-clock time. Original work for Cardzo. MIT licence.
*/
import * as THREE from "../engine/three/vendor/three/three.module.js";

const UP = new THREE.Color("#3DFFA2"), DOWN = new THREE.Color("#FF3B4E");
const TUP = new THREE.Color("#1F8F62"), TDOWN = new THREE.Color("#8F2733");

function gradientTexture() {
  const c = document.createElement("canvas"); c.width = 4; c.height = 128;
  const g = c.getContext("2d"), grd = g.createLinearGradient(0, 0, 0, 128);
  grd.addColorStop(0, "#ffffff"); grd.addColorStop(0.12, "#d9d9d9"); grd.addColorStop(1, "#1a1a1a");
  g.fillStyle = grd; g.fillRect(0, 0, 4, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function createSkyline(canvas, { rows, still = false }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog("#04070A", 16, 52);
  const camera = new THREE.PerspectiveCamera(38, 2, 0.1, 120);
  const tex = gradientTexture();
  const box = new THREE.BoxGeometry(1, 1, 1);
  box.translate(0, 0.5, 0); // origin at the bottom face
  const dummy = new THREE.Object3D();
  const group = new THREE.Group(); scene.add(group);
  const live = [];

  rows.forEach((row, ri) => {
    const n = row.candles.length, z = -ri * 9, scale = ri === 0 ? 1 : 0.9;
    const lo = Math.min(...row.candles.map((c) => c[2])), hi = Math.max(...row.candles.map((c) => c[1]));
    const H = (ri === 0 ? 8 : 7), base = ri === 0 ? 3 : 4;
    const y = (p) => base + ((p - lo) / (hi - lo)) * H;
    const width = 0.86 * scale, gap = 1.5 * scale, x0 = -(n - 1) * gap / 2 + (ri % 2 ? 0.5 : 0);
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: ri > 0, opacity: ri === 0 ? 1 : 0.55 - ri * 0.15, fog: true });
    const bodies = new THREE.InstancedMesh(box, mat, n);
    const wickMat = new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: ri === 0 ? 0.55 : 0.3, fog: true });
    const wicks = new THREE.InstancedMesh(box, wickMat, n);
    const reflMat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: ri === 0 ? 0.12 : 0.05, depthWrite: false, fog: true });
    const refl = new THREE.InstancedMesh(box, reflMat, n);
    // the tower under each candle: from the floor to the body, dark glass lit from the top
    const towerMat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: ri === 0 ? 0.42 : 0.22, fog: true, depthWrite: true });
    const towers = new THREE.InstancedMesh(box, towerMat, n);
    const place = (i, c) => {
      const [o, h, l, cl] = c, top = y(Math.max(o, cl)), bot = y(Math.min(o, cl)), up = cl >= o;
      const x = x0 + i * gap;
      dummy.position.set(x, bot, z); dummy.scale.set(width, Math.max(0.12, top - bot), width); dummy.updateMatrix();
      bodies.setMatrixAt(i, dummy.matrix); bodies.setColorAt(i, up ? UP : DOWN);
      dummy.position.set(x, y(l), z); dummy.scale.set(0.05, Math.max(0.06, y(h) - y(l)), 0.035); dummy.updateMatrix();
      wicks.setMatrixAt(i, dummy.matrix); wicks.setColorAt(i, up ? UP : DOWN);
      dummy.position.set(x, 0, z); dummy.scale.set(width * 0.92, Math.max(0.01, bot), width * 0.92); dummy.updateMatrix();
      towers.setMatrixAt(i, dummy.matrix); towers.setColorAt(i, up ? TUP : TDOWN);
      // reflection: the whole tower mirrored under the floor, squashed
      dummy.position.set(x, 0, z); dummy.scale.set(width, -top * 0.55, width); dummy.updateMatrix();
      refl.setMatrixAt(i, dummy.matrix); refl.setColorAt(i, up ? UP : DOWN);
    };
    row.candles.forEach((c, i) => place(i, c));
    [towers, bodies, wicks, refl].forEach((m) => { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; group.add(m); });
    if (ri === 0) live.push({ row, place, bodies, wicks, refl, towers, n, lo, hi });
  });

  // floor: a fine grid fading into the fog, and a dark sheen plane that dims the reflections
  const grid = new THREE.GridHelper(120, 120, "#1d6b4f", "#0f2d24");
  grid.position.y = 0.001; grid.material.transparent = true; grid.material.opacity = 0.55; scene.add(grid);
  const sheen = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.MeshBasicMaterial({ color: "#04070A", transparent: true, opacity: 0.55, depthWrite: false }));
  sheen.rotation.x = -Math.PI / 2; sheen.position.y = 0.0005; scene.add(sheen);

  let W = 0, Hh = 0, progress = 0, running = false, raf = 0, last = performance.now(), t = 0;
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h || (w === W && h === Hh)) return;
    W = w; Hh = h; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now; t += dt;
    resize();
    const p = progress;
    const truck = Math.sin(t * 0.05) * 7;
    camera.position.set(truck + 5, 1.6 + p * 8, 16 + p * 10);
    camera.lookAt(truck * 0.5 + 3, 6.8 - p * 1.5, -6);
    renderer.render(scene, camera);
    if (running) raf = requestAnimationFrame(frame);
  }
  const api = {
    start() { if (running || still) return; running = true; last = performance.now(); raf = requestAnimationFrame(frame); },
    stop() { running = false; cancelAnimationFrame(raf); },
    once() { resize(); frame(performance.now()); },
    setProgress(p) { progress = p; if (!running) api.once(); },
    // the newest candle follows the live price
    tick(price) {
      const L = live[0]; if (!L) return;
      const c = L.row.candles[L.n - 1]; c[3] = price; c[1] = Math.max(c[1], price); c[2] = Math.min(c[2], price);
      L.place(L.n - 1, c);
      [L.bodies, L.wicks, L.refl, L.towers].forEach((m) => { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; });
      if (!running) api.once();
    },
    dispose() { api.stop(); renderer.dispose(); },
  };
  return api;
}
