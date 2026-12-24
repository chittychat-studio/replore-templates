/*
  clay.js: Little Lump's clay pieces, built in three.js 0.186.1 (vendored) from simple shapes.
  - letter(char): a glyph of the page's display face (Grandstander), traced from the web font with the engine
    kit (rasterize + traceContours), extruded with a deep round bevel and smoothed so it reads as rolled clay.
  - pot(), bead(), snake(): the counting pot, its beads and the tracing snake.
  Matte clay only: MeshPhysicalMaterial, roughness 0.85, a dusty sheen, no metal, no gloss, no glow.
  Used live by the hero (js/shelf-scene.js) and by tools/render.html to make the still images in assets/clay/.
  Original work for the Cardzo template gallery. MIT licence.
*/
import * as THREE from "../vendor/three/three.module.js";
import { mergeVertices } from "../vendor/three/addons/BufferGeometryUtils.js";
import { rasterize, traceContours } from "./kit.js";

export const COLORS = {
  tomato: "#F2674A", butter: "#FFC94A", sky: "#7CC4F2", mint: "#7FD3A8", pink: "#F59AB0", plum: "#5B3A70", paper: "#FFF4E2"
};

export function clayMat(color) {
  return new THREE.MeshPhysicalMaterial({
    color, roughness: 0.86, metalness: 0, sheen: 0.35, sheenRoughness: 1, sheenColor: new THREE.Color("#ffffff")
  });
}
const mesh = (geo, color) => { const m = new THREE.Mesh(geo, clayMat(color)); m.castShadow = true; m.receiveShadow = true; return m; };

const FONT = { family: '"Grandstander", "Baloo 2", system-ui, sans-serif', weight: 800 };
const U = 100;

/* a clay glyph: bottom at y = 0, centred on x and z, about 1 unit tall */
export async function letter(char, color) {
  const img = await rasterize({ text: char, font: FONT }, { height: 360, padding: 10 });
  const shapes = traceContours(img, { epsilon: 0.6, unitHeight: U });
  let geo = new THREE.ExtrudeGeometry(shapes, {
    depth: 0.22 * U, steps: 1, curveSegments: 4,
    bevelEnabled: true, bevelThickness: 0.16 * U, bevelSize: 0.075 * U, bevelSegments: 7
  });
  geo.deleteAttribute("normal");
  geo.deleteAttribute("uv");
  geo = mergeVertices(geo, 0.01 * U);
  geo.computeVertexNormals();          // smooth normals everywhere: the bevel rolls into the face like soft clay
  geo.scale(1 / U, 1 / U, 1 / U);
  geo.computeBoundingBox();
  const bb = geo.boundingBox;
  geo.translate(-(bb.min.x + bb.max.x) / 2, -bb.min.y, -(bb.min.z + bb.max.z) / 2);
  const m = mesh(geo, color);
  m.userData.size = { w: bb.max.x - bb.min.x, h: bb.max.y - bb.min.y, d: bb.max.z - bb.min.z };
  return m;
}

/* the counting pot: a turned bowl with a thick rolled lip */
export function pot(color = COLORS.sky) {
  const g = new THREE.Group();
  const pts = [];
  for (let i = 0; i <= 16; i++) {
    const t = i / 16;
    pts.push(new THREE.Vector2(0.55 + Math.sin(t * Math.PI * 0.9) * 0.38 - t * 0.05, t * 1.0));
  }
  pts.unshift(new THREE.Vector2(0, 0));
  const body = mesh(new THREE.LatheGeometry(pts, 64), color);
  body.material.side = THREE.DoubleSide;
  g.add(body);
  const lip = mesh(new THREE.TorusGeometry(0.5, 0.09, 24, 64), color);
  lip.rotation.x = Math.PI / 2;
  lip.position.y = 1.0;
  g.add(lip);
  return g;
}

export function bead(color, r = 0.2) {
  const m = mesh(new THREE.SphereGeometry(r, 32, 24), color);
  m.scale.y = 0.86;
  return m;
}

/* a rolled clay snake along an S curve, with a round head */
export function snake(color = COLORS.mint) {
  const g = new THREE.Group();
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.9, 1.7, 0), new THREE.Vector3(0.1, 1.95, 0), new THREE.Vector3(-0.75, 1.55, 0),
    new THREE.Vector3(-0.4, 1.0, 0), new THREE.Vector3(0.45, 0.8, 0), new THREE.Vector3(0.8, 0.35, 0),
    new THREE.Vector3(0.2, -0.05, 0), new THREE.Vector3(-0.8, 0.15, 0)
  ]);
  g.add(mesh(new THREE.TubeGeometry(curve, 160, 0.17, 24, false), color));
  const head = mesh(new THREE.SphereGeometry(0.23, 32, 24), color);
  head.position.copy(curve.getPoint(0));
  g.add(head);
  const tail = mesh(new THREE.SphereGeometry(0.17, 24, 16), color);
  tail.position.copy(curve.getPoint(1));
  g.add(tail);
  [-1, 1].forEach((s) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.045, 16, 12), new THREE.MeshStandardMaterial({ color: "#3A2346", roughness: 0.6 }));
    eye.position.copy(curve.getPoint(0)).add(new THREE.Vector3(0.06 + s * 0.02, 0.07 * s + 0.02, 0.2));
    g.add(eye);
  });
  return g;
}

/* soft studio light: sky fill, one warm key that casts a soft shadow, a cool rim */
export function lights(scene) {
  scene.add(new THREE.HemisphereLight("#ffffff", "#c9b8a8", 1.55));
  const key = new THREE.DirectionalLight("#fff6ea", 2.2);
  key.position.set(-4, 9, 7);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.radius = 6;
  key.shadow.camera.left = -8; key.shadow.camera.right = 8; key.shadow.camera.top = 6; key.shadow.camera.bottom = -4;
  key.shadow.bias = -0.0005;
  scene.add(key);
  const rim = new THREE.DirectionalLight("#dff0ff", 0.8);
  rim.position.set(5, 3, -6);
  scene.add(rim);
}

export function shadowFloor(opacity = 0.18) {
  const f = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ opacity }));
  f.rotation.x = -Math.PI / 2;
  f.receiveShadow = true;
  return f;
}
