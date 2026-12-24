/*
  render.js: makes the product images in assets/toys/ and the hero still (assets/toys/hero-stack.webp)
  from the same models the site uses (js/toys.js), so the shop and the live hero always match.
  Original work for the Cardzo template gallery. MIT licence.
*/
import * as THREE from "../vendor/three/three.module.js";
import * as T from "../js/toys.js";
import { HERO_VIEW, buildHero } from "../js/stacker-scene.js";

const canvas = document.getElementById("c");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NoToneMapping;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;

const JOBS = [
  ["stacker-bright", (p) => T.stacker(p).group, "bright"],
  ["stacker-sea", (p) => T.stacker(p).group, "sea"],
  ["rainbow-bright", T.rainbow, "bright"],
  ["rainbow-berry", T.rainbow, "berry"],
  ["car-bright", T.car, "bright"],
  ["car-sea", T.car, "sea"],
  ["rolypoly-berry", T.rolypoly, "berry"],
  ["rolypoly-sea", T.rolypoly, "sea"],
  ["blocks-bright", T.blocks, "bright"],
  ["rocket-bright", T.rocket, "bright"]
];

function shoot(obj, w, h, view, floating) {
  renderer.setSize(w, h, false);
  const scene = new THREE.Scene();
  T.lights(scene);
  scene.add(obj);
  if (!floating) {
    scene.add(T.contactShadow(view?.shadow || 7));
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.ShadowMaterial({ opacity: 0.16 }));
    ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  }
  const cam = new THREE.PerspectiveCamera(view?.fov || 28, w / h, 0.1, 100);
  if (view) { cam.position.set(...view.pos); cam.lookAt(...view.look); }
  else {
    const box = new THREE.Box3().setFromObject(obj), c = box.getCenter(new THREE.Vector3()), s = box.getSize(new THREE.Vector3());
    const r = Math.max(s.x, s.y, s.z) * 0.74;
    const d = r / Math.tan(THREE.MathUtils.degToRad(14)) * 1.05;
    cam.position.set(c.x + d * 0.42, c.y + d * 0.38, c.z + d * 0.82);
    cam.lookAt(c.x, c.y - s.y * 0.04, c.z);
  }
  renderer.render(scene, cam);
  if (floating || view) return canvas.toDataURL("image/webp", 0.88);
  // fade the floor and its shadow out toward the edges, so no shadow is cut by the image edge
  const c2 = document.createElement("canvas");
  c2.width = w; c2.height = h;
  const x = c2.getContext("2d");
  x.drawImage(canvas, 0, 0);
  x.globalCompositeOperation = "destination-in";
  const g = x.createRadialGradient(w / 2, h * 0.52, Math.min(w, h) * 0.3, w / 2, h * 0.52, Math.min(w, h) * 0.5);
  g.addColorStop(0, "rgba(0,0,0,1)");
  g.addColorStop(1, "rgba(0,0,0,0)");
  x.fillStyle = g;
  x.fillRect(0, 0, w, h);
  return c2.toDataURL("image/webp", 0.88);
}

window.renderAll = () => {
  const out = {};
  for (const [name, make, pal] of JOBS) {
    const o = make(T.PALETTES[pal]);
    o.rotation.y = name.startsWith("car") ? -0.5 : name.startsWith("rainbow") ? -0.35 : 0.3;
    out[`assets/toys/${name}.webp`] = shoot(o, 900, 900);
  }
  // loose clay shapes for the hero and closing card corners
  const half = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.62, 40, 90, Math.PI * 1.15), T.clay("#F6A6B2"));
  half.rotation.set(0.5, -0.3, 0.4);
  out["assets/toys/deco-ring.webp"] = shoot(half, 600, 600, null, true);
  const tri = new THREE.Shape();
  const R = 1.6, rr = 0.55;
  const pts = [0, 1, 2].map((i) => { const a = Math.PI / 2 + (i * 2 * Math.PI) / 3; return [Math.cos(a) * R, Math.sin(a) * R]; });
  pts.forEach(([x, y], i) => {
    const [px, py] = pts[(i + 2) % 3], [nx, ny] = pts[(i + 1) % 3];
    const ax = x + (px - x) * (rr / R), ay = y + (py - y) * (rr / R), bx = x + (nx - x) * (rr / R), by = y + (ny - y) * (rr / R);
    if (i === 0) tri.moveTo(ax, ay); else tri.lineTo(ax, ay);
    tri.quadraticCurveTo(x, y, bx, by);
  });
  tri.closePath();
  const triGeo = new THREE.ExtrudeGeometry(tri, { depth: 0.7, bevelEnabled: true, bevelThickness: 0.35, bevelSize: 0.35, bevelSegments: 10, curveSegments: 24 });
  triGeo.center();
  const triM = new THREE.Mesh(triGeo, T.clay("#7FC8F8"));
  triM.rotation.set(-0.35, 0.45, 0.2);
  out["assets/toys/deco-tri.webp"] = shoot(triM, 600, 600, null, true);
  out["assets/toys/hero-stack.webp"] = shoot(buildHero(T.PALETTES.bright).group, HERO_VIEW.w, HERO_VIEW.h, HERO_VIEW);
  return out;
};
