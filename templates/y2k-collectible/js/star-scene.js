/*
  star-scene.js: the hero's 3D moment. A mirror-chrome four-point star charm, bevelled and thick like a cast
  pendant, hangs from a small jump ring and turns slowly in front of the wireframe globe. The chrome reflects a
  studio baked once into an environment map: a white softbox overhead, an acid-lime card on the left, a
  signal-orange card on the right and a black horizon strip, so the poster's colours run across the metal.
  Scroll: site.js passes { scroll: { p } }; Motion's scroll() keeps p at the hero's exit progress, so the charm
  turns a quarter and rises as the hero leaves. Pointer tilt on fine pointers only.
  Mounted by engine/three/runner.js: lazy, pixel ratio capped at 2, paused off screen, one still frame under
  reduced motion, SVG still until the first frame. Wall-clock timing. Original work, MIT licence.
*/
import { sceneBase, THREE, clamp01, ease, lightness, disposeObject } from "../engine/three/kit.js";

const LIME = 0xd2ff3a, ORANGE = 0xff6a1a;

function studio(renderer, light) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = new THREE.Scene();
  const tone = light ? 0.66 : 0.04;
  env.add(new THREE.Mesh(new THREE.BoxGeometry(20, 14, 20), new THREE.MeshBasicMaterial({ color: new THREE.Color(tone, tone, tone * 1.06), side: THREE.BackSide })));
  const card = (hex, k, pos, size) => { const m = new THREE.Mesh(new THREE.BoxGeometry(...size), new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(k) })); m.position.set(...pos); env.add(m); };
  card(0xffffff, 6, [0, 8, 1], [10, 0.2, 5]);           // overhead softbox
  card(0xffffff, 3, [0, 3, 9.8], [8, 2.4, 0.2]);        // front fill
  card(0x0b0c0e, 1, [0, -0.5, 9.7], [24, 1.2, 0.2]);    // black horizon across the face
  card(LIME, 2.4, [-9.6, 1, 1], [0.2, 7, 5]);           // lime card, left
  card(ORANGE, 2.1, [9.6, 1.2, -0.5], [0.2, 7, 5]);     // orange card, right
  card(0xffffff, 2.4, [5, -1, 9.6], [2.6, 5, 0.2]);     // a bright streak down the right
  card(0xdfe3e8, light ? 0.9 : 0.45, [0, -6.9, 0], [20, 0.2, 20]);
  const rt = pmrem.fromScene(env, 0.02);
  disposeObject(env); pmrem.dispose();
  return { texture: rt.texture, dispose: () => rt.dispose() };
}

/* A four-point star: long points top and bottom, shorter sides, concave curves between them. */
function starShape(r = 1, side = 0.78, waist = 0.2) {
  const s = new THREE.Shape();
  const pts = [[0, r], [side, 0], [0, -r], [-side, 0]];
  s.moveTo(0, r);
  for (let i = 0; i < 4; i++) {
    const [x1, y1] = pts[i], [x2, y2] = pts[(i + 1) % 4];
    const cx = (x1 + x2) * waist, cy = (y1 + y2) * waist; // pulled towards the centre: concave sides
    s.quadraticCurveTo(cx, cy, x2, y2);
  }
  return s;
}

export default function create(canvas, opts = {}) {
  let group, env = null;
  return sceneBase(canvas, opts, {
    camera: { fov: 30, position: [0, 0, 7.4] },
    renderer: { toneMapping: "neutral", exposure: 1.05 },
    setup(ctx) {
      const low = ctx.quality === "low";
      const geo = new THREE.ExtrudeGeometry(starShape(1.55, 1.15, 0.16), { depth: 0.34, bevelEnabled: true, bevelThickness: 0.16, bevelSize: 0.12, bevelSegments: low ? 4 : 10, curveSegments: low ? 18 : 48 });
      geo.center();
      const chrome = new THREE.MeshPhysicalMaterial({ color: 0xeef1f4, metalness: 1, roughness: 0.07, clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 1.2 });
      const star = new THREE.Mesh(geo, chrome);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.055, low ? 12 : 24, low ? 32 : 64), chrome);
      ring.position.set(0, 1.78, 0);
      ring.rotation.y = Math.PI / 2;
      // a small lime enamel dot at the heart of the star, like the pin version
      const gem = new THREE.Mesh(new THREE.SphereGeometry(0.17, 32, 24), new THREE.MeshPhysicalMaterial({ color: LIME, roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.05 }));
      gem.position.set(0, 0, 0.36); gem.scale.set(1, 1, 0.5);
      group = new THREE.Group();
      group.add(star, ring, gem);
      group.rotation.set(0.08, -0.5, 0.06);
      ctx.scene.add(group);
    },
    theme(ctx, c) {
      if (env) env.dispose();
      env = studio(ctx.renderer, lightness(c.bg) > 0.5);
      ctx.scene.environment = env.texture;
    },
    resize(ctx, w, h) { ctx.camera.position.z = w / h < 0.95 ? 9 : 7.4; },
    frame(ctx, dt, time) {
      const intro = ctx.reduced ? 1 : ease.outExpo(clamp01(time / 1.1));
      const sp = opts.scroll ? clamp01(opts.scroll.p) : 0;
      const sway = ctx.reduced ? 0 : Math.sin(time * 0.55) * 0.5;
      group.scale.setScalar(0.7 + intro * 0.3);
      group.position.y = (ctx.reduced ? 0 : Math.sin(time * 0.9) * 0.07) + (1 - intro) * -0.5 + sp * 0.6;
      group.rotation.y = -0.5 + sway + ctx.pointer.x * 0.35 + sp * 1.6;
      group.rotation.x = 0.08 - ctx.pointer.y * 0.2 + sp * 0.2;
      group.rotation.z = (ctx.reduced ? 0 : Math.sin(time * 0.7) * 0.05);
    },
    dispose() { if (env) env.dispose(); },
  });
}
