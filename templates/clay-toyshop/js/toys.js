/*
  toys.js: the clay toy models, built from simple rounded shapes (three.js 0.186.1, vendored).
  Used live by the hero (js/stacker-scene.js) and once by tools/render.html to make the product images
  in assets/toys/. Matte clay: MeshPhysicalMaterial, roughness 0.8, a soft sheen for the dusty rim, no metal,
  no gloss, no glow. Colours are passed in, so a toy can be made in any palette.
  Original work for the Cardzo template gallery. MIT licence.
*/
import * as THREE from "../vendor/three/three.module.js";

export function clay(color) {
  return new THREE.MeshPhysicalMaterial({
    color, roughness: 0.82, metalness: 0, sheen: 0.25, sheenRoughness: 1, sheenColor: new THREE.Color("#ffffff")
  });
}

// a box with round edges: vertices of a subdivided box are pulled onto a rounded hull
export function roundedBox(w, h, d, r, seg = 10) {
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

// a turned shape (base, body) from a soft profile
function lathe(points, seg = 64) {
  return new THREE.LatheGeometry(points.map(([x, y]) => new THREE.Vector2(x, y)), seg);
}
function softDisc(radius, height) {
  const pts = [];
  const r = height / 2;
  pts.push([0, 0]);
  for (let i = 0; i <= 10; i++) { const a = -Math.PI / 2 + (i / 10) * Math.PI; pts.push([radius - r + Math.cos(a) * r, r + Math.sin(a) * r]); }
  pts.push([0, height]);
  return lathe(pts);
}

const mesh = (geo, color) => { const m = new THREE.Mesh(geo, clay(color)); m.castShadow = true; m.receiveShadow = true; return m; };

/* ring stacker: base, peg, five rings, a knob. Returns { group, rings, restY } so the hero can drop the rings. */
export function stacker(c) {
  const group = new THREE.Group();
  group.add(mesh(softDisc(1.75, 0.55), c.base));
  const peg = mesh(new THREE.CapsuleGeometry(0.26, 3.1, 8, 24), c.peg);
  peg.position.y = 2.1;
  group.add(peg);
  const radii = [1.42, 1.24, 1.06, 0.88, 0.7];
  const tubes = [0.5, 0.46, 0.42, 0.38, 0.34];
  const rings = [], restY = [];
  let y = 0.55;
  radii.forEach((R, i) => {
    const t = tubes[i];
    const ring = mesh(new THREE.TorusGeometry(R - t * 0.15, t, 32, 72), c.rings[i % c.rings.length]);
    ring.rotation.x = Math.PI / 2;
    ring.scale.z = 0.86;                     // a little flattened, like pressed clay
    y += t * 0.86;
    ring.position.y = y;
    restY.push(y);
    y += t * 0.86;
    rings.push(ring);
    group.add(ring);
  });
  const knob = mesh(new THREE.SphereGeometry(0.42, 40, 30), c.knob);
  knob.position.y = y + 0.3;
  group.add(knob);
  return { group, rings, restY, knob, knobY: knob.position.y };
}

/* rainbow arch: four nested half rings standing on their ends */
export function rainbow(c) {
  const group = new THREE.Group();
  const radii = [2.0, 1.55, 1.1, 0.68];
  radii.forEach((R, i) => {
    const arc = mesh(new THREE.TorusGeometry(R, 0.24, 28, 80, Math.PI), c.rings[i % c.rings.length]);
    arc.scale.z = 1.5;
    arc.position.y = 0.02;
    group.add(arc);
  });
  group.position.y = 0.24;
  return group;
}

/* pull-along car: a rounded body, a cabin, four fat wheels */
export function car(c) {
  const group = new THREE.Group();
  const body = mesh(roundedBox(3.4, 1.05, 1.7, 0.45), c.body);
  body.position.y = 1.0;
  const cabin = mesh(roundedBox(1.7, 0.95, 1.45, 0.42), c.cabin);
  cabin.position.set(-0.35, 1.85, 0);
  group.add(body, cabin);
  [[-1.05, 0.95], [1.05, 0.95], [-1.05, -0.95], [1.05, -0.95]].forEach(([x, z]) => {
    const w = mesh(new THREE.TorusGeometry(0.36, 0.24, 24, 48), c.wheel);
    w.position.set(x, 0.6, z);
    const hub = mesh(new THREE.SphereGeometry(0.2, 24, 16), c.hub);
    hub.position.set(x, 0.6, z + Math.sign(z) * 0.12);
    hub.scale.z = 0.6;
    group.add(w, hub);
  });
  const knobFront = mesh(new THREE.SphereGeometry(0.18, 20, 14), c.hub);
  knobFront.position.set(1.75, 1.0, 0);
  group.add(knobFront);
  return group;
}

/* roly-poly: a heavy round bottom, a smaller top, a little cap */
export function rolypoly(c) {
  const group = new THREE.Group();
  const bottom = mesh(new THREE.SphereGeometry(1.35, 56, 40), c.body);
  bottom.scale.y = 0.92;
  bottom.position.y = 1.24;
  const top = mesh(new THREE.SphereGeometry(0.82, 48, 36), c.top);
  top.position.y = 2.85;
  const cap = mesh(new THREE.ConeGeometry(0.55, 0.8, 40), c.cap);
  cap.position.y = 3.75;
  const pom = mesh(new THREE.SphereGeometry(0.2, 20, 14), c.top);
  pom.position.y = 4.18;
  const belt = mesh(new THREE.TorusGeometry(1.0, 0.16, 20, 60), c.cap);
  belt.rotation.x = Math.PI / 2;
  belt.position.y = 2.1;
  group.add(bottom, top, cap, pom, belt);
  return group;
}

/* block tower: three soft cubes, turned a little each */
export function blocks(c) {
  const group = new THREE.Group();
  const sizes = [1.5, 1.25, 1.0];
  let y = 0;
  sizes.forEach((s, i) => {
    const b = mesh(roundedBox(s, s, s, 0.3), c.rings[i % c.rings.length]);
    y += s / 2;
    b.position.set(i === 1 ? 0.12 : 0, y, 0);
    b.rotation.y = [0.2, -0.35, 0.5][i];
    y += s / 2;
    group.add(b);
  });
  const side = mesh(roundedBox(1.1, 1.1, 1.1, 0.28), c.rings[3 % c.rings.length]);
  side.position.set(1.55, 0.55, 0.45);
  side.rotation.y = -0.4;
  group.add(side);
  group.position.x = -0.5;
  return group;
}

/* rocket: a turned body, a nose, three fins, a round window */
export function rocket(c) {
  const group = new THREE.Group();
  const pts = [];
  for (let i = 0; i <= 40; i++) {
    const u = i / 40;
    const x = 1.02 * Math.pow(Math.sin(Math.PI * Math.min(1, 0.12 + u * 0.88)), 0.75) * (u < 0.06 ? 0.6 + u * 6.6 : 1);
    pts.push([Math.max(0.001, x), u * 3.35]);
  }
  pts[0][0] = 0; pts[pts.length - 1][0] = 0;
  const body = mesh(lathe(pts), c.body);
  body.position.y = 0.5;
  const nose = mesh(new THREE.SphereGeometry(0.42, 30, 20), c.cap);
  nose.position.y = 3.75;
  const win = mesh(new THREE.TorusGeometry(0.3, 0.12, 16, 40), c.cap);
  win.position.set(0, 2.5, 0.98);
  win.rotation.x = -0.12;
  const glass = mesh(new THREE.SphereGeometry(0.28, 24, 16), c.top);
  glass.scale.z = 0.45;
  glass.position.set(0, 2.5, 0.98);
  group.add(body, nose, win, glass);
  for (let i = 0; i < 3; i++) {
    const fin = mesh(roundedBox(0.26, 1.15, 0.85, 0.12), c.cap);
    const a = (i / 3) * Math.PI * 2 + 0.5;
    fin.position.set(Math.sin(a) * 0.98, 1.25, Math.cos(a) * 0.98);
    fin.rotation.y = a;
    group.add(fin);
  }
  return group;
}

/* a soft round contact shadow, drawn once on a canvas */
export function contactShadow(size = 7, strength = 0.32) {
  const cv = document.createElement("canvas");
  cv.width = cv.height = 128;
  const x = cv.getContext("2d");
  const g = x.createRadialGradient(64, 64, 4, 64, 64, 64);
  g.addColorStop(0, `rgba(40,30,25,${strength})`);
  g.addColorStop(1, "rgba(40,30,25,0)");
  x.fillStyle = g;
  x.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(cv);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
  m.rotation.x = -Math.PI / 2;
  m.position.y = 0.01;
  return m;
}

// the shared light rig: soft sky light, one key from the top left, a weak fill
export function lights(scene) {
  const hemi = new THREE.HemisphereLight(0xffffff, 0xd9c2ad, 1.7);
  const key = new THREE.DirectionalLight(0xffffff, 2.1);
  key.position.set(-5, 9, 7);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.radius = 6;
  key.shadow.camera.left = -14; key.shadow.camera.right = 14; key.shadow.camera.top = 14; key.shadow.camera.bottom = -14; key.shadow.camera.far = 60;
  const fill = new THREE.DirectionalLight(0xffffff, 0.45);
  fill.position.set(6, 2, 5);
  scene.add(hemi, key, fill);
  return { hemi, key, fill };
}

export const PALETTES = {
  bright: { base: "#F7B538", peg: "#EE6C4D", knob: "#EE6C4D", rings: ["#EE6C4D", "#F7B538", "#9ED9A0", "#7FC8F8", "#F6A6B2"], body: "#EE6C4D", cabin: "#7FC8F8", wheel: "#1E5C57", hub: "#F7B538", top: "#FBE3C9", cap: "#134E4A" },
  sea: { base: "#7FC8F8", peg: "#134E4A", knob: "#F7B538", rings: ["#134E4A", "#2F8F87", "#7FC8F8", "#BFE6F7", "#FBE3C9"], body: "#7FC8F8", cabin: "#FBE3C9", wheel: "#134E4A", hub: "#F7B538", top: "#FBE3C9", cap: "#EE6C4D" },
  berry: { base: "#F6A6B2", peg: "#EE6C4D", knob: "#F7B538", rings: ["#C9435B", "#EE6C4D", "#F6A6B2", "#FBE3C9", "#F7B538"], body: "#F6A6B2", cabin: "#F7B538", wheel: "#C9435B", hub: "#FBE3C9", top: "#FBE3C9", cap: "#EE6C4D" }
};
