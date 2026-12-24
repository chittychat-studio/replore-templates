/*
  scene-pebble.js: the Tidepool pebble, the template's 3D moment.
  A smooth sea-glass pebble (a squashed sphere with a little low-frequency noise) in a clear, tinted physical glass
  material with a small companion pebble. It settles in on arrival, rocks gently like something in shallow water and
  tilts toward the pointer, and rolls over as the hero scrolls away. Mint tint from the theme's accent role on the figure.
  Wall-clock timing via sceneBase; a still frame under reduced motion; paused off screen by the runner.
  Original work for Cardzo. MIT licence.
*/
import { sceneBase, roomEnvironment, noise2, THREE, clamp01, ease } from "../engine/three/kit.js";

function pebble(seed, sx, sy, sz) {
  const g = new THREE.SphereGeometry(1, 96, 64);
  const n = noise2(seed);
  const p = g.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const d = 1 + 0.06 * n(v.x * 1.3 + v.z * 0.7, v.y * 1.3 - v.z * 0.4);
    p.setXYZ(i, v.x * sx * d, v.y * sy * d, v.z * sz * d);
  }
  g.computeVertexNormals();
  return g;
}

export default function create(canvas, opts = {}) {
  let group, big, small, mat, env;
  return sceneBase(canvas, opts, {
    camera: { fov: 30, position: [0, 0.2, 6.5], target: [0, 0, 0] },
    renderer: { toneMapping: "aces", exposure: 1.1 },
    setup(ctx) {
      group = new THREE.Group(); ctx.scene.add(group);
      mat = new THREE.MeshPhysicalMaterial({
        roughness: 0.12, metalness: 0, transmission: 1, thickness: 1.4, ior: 1.45,
        clearcoat: 1, clearcoatRoughness: 0.08, attenuationDistance: 2.2, transparent: true, opacity: 0.96,
      });
      big = new THREE.Mesh(pebble(4, 1.25, 0.78, 1.0), mat);
      big.rotation.set(0.35, 0.2, -0.25);
      group.add(big);
      small = new THREE.Mesh(pebble(9, 0.42, 0.3, 0.38), mat);
      small.position.set(-0.95, -0.7, 0.6);
      group.add(small);
      env = roomEnvironment(ctx.renderer, { intensity: 1.4, wall: 0.45, floor: 0.2 });
      ctx.scene.environment = env.texture;
      const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(-3, 4, 4); ctx.scene.add(key);
    },
    theme(ctx, c) {
      mat.color.copy(c.accent).lerp(new THREE.Color(1, 1, 1), 0.35);
      mat.attenuationColor.copy(c.accent);
      mat.sheenColor = c.accent.clone();
    },
    resize(ctx, w, h) { group.scale.setScalar(Math.min(1, (w / h) / 0.9)); },
    frame(ctx, dt, time) {
      const intro = ctx.reduced ? 1 : ease.outCubic(clamp01(time / 1.4));
      const t = ctx.reduced ? 1.2 : time;
      group.position.y = (1 - intro) * 0.8 + Math.sin(t * 0.7) * 0.06;
      big.rotation.z = -0.25 + Math.sin(t * 0.5) * 0.08;
      big.rotation.y = 0.2 + t * 0.12;
      small.position.y = -0.7 + Math.sin(t * 0.9 + 1) * 0.05;
      // scroll: the pebble rolls over and sinks a little as the hero leaves (ctx.progress 0..1 from Motion's scroll())
      const sp = ctx.progress || 0;
      group.rotation.y = ctx.pointer.x * 0.5 + sp * 1.4;
      group.rotation.x = -ctx.pointer.y * 0.3 + sp * 0.4;
      group.position.y -= sp * 0.5;
      mat.opacity = 0.96 * intro;
    },
    dispose() { if (env) env.dispose(); },
  });
}
