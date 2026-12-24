/*
  scene-mask.js: the Glasshound mask, the template's 3D moment.
  A faceted chrome mask (a low-poly head shell, shaped from an icosphere, flat shaded) with a dark visor and an
  acid yellow slit, lit by a small studio whose one coloured panel is the accent, so the chrome carries a yellow
  streak (a neutral room for the reflections, an accent rim light, a faint cyan fill). It turns in from the side on arrival, breathes slowly and follows the pointer; the slit flickers once.
  Colours come from the theme roles; wall-clock timing via sceneBase; a still frame under reduced motion.
  Scroll: it reads the hero's scroll progress (scroll-state.js, fed by Motion's scroll() in enhance.js); as the hero
  leaves, the mask turns away to its left, tips its chin up and lifts, so the scene and the page move as one.
  Original work for Cardzo. MIT licence.
*/
import { sceneBase, roomEnvironment, THREE, clamp01, ease } from "../engine/three/kit.js";
import { scrollState } from "./scroll-state.js";

function shell() {
  const g = new THREE.IcosahedronGeometry(1, 2).toNonIndexed();
  const p = g.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    // a head: narrower at the jaw, a flat face, a ridge over the brow
    const jaw = v.y < -0.2 ? 1 - (Math.min(0.8, -0.2 - v.y) * 0.55) : 1;
    v.x *= 0.86 * jaw;
    v.y *= 1.12;
    v.z *= 0.92;
    if (v.z > 0.55) v.z = 0.55 + (v.z - 0.55) * 0.35;            // flatten the face
    if (v.y > 0.25 && v.y < 0.45 && v.z > 0.3) v.z += 0.08;       // brow ridge
    // quantise a little so facets read as plates
    v.x = Math.round(v.x * 14) / 14; v.y = Math.round(v.y * 14) / 14; v.z = Math.round(v.z * 14) / 14;
    p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
}

export default function create(canvas, opts = {}) {
  let group, chrome, visorMat, slitMat, env;
  return sceneBase(canvas, opts, {
    camera: { fov: 28, position: [0, 0.1, 7.2], target: [0, 0, 0] },
    renderer: { toneMapping: "aces", exposure: 1.05 },
    setup(ctx) {
      group = new THREE.Group(); ctx.scene.add(group);
      chrome = new THREE.MeshStandardMaterial({ metalness: 1, roughness: 0.26, flatShading: true });
      const head = new THREE.Mesh(shell(), chrome);
      group.add(head);
      visorMat = new THREE.MeshStandardMaterial({ color: 0x0b0e11, metalness: 0.9, roughness: 0.14, flatShading: true });
      // the visor wraps the face: an open band of a faceted cylinder
      const visor = new THREE.Mesh(new THREE.CylinderGeometry(0.84, 0.8, 0.36, 9, 1, false, -1.25, 2.5), visorMat);
      visor.position.set(0, 0.12, 0.02);
      group.add(visor);
      slitMat = new THREE.MeshBasicMaterial({ transparent: true, toneMapped: false });
      slitMat.side = THREE.DoubleSide;
      const slit = new THREE.Mesh(new THREE.CylinderGeometry(0.87, 0.87, 0.075, 24, 1, true, -1.0, 2.0), slitMat);
      slit.position.set(0, 0.12, 0.02);
      group.add(slit);
      // cheek and jaw plates
      [-1, 1].forEach((s) => {
        const plate = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.5, 0.42), chrome);
        plate.position.set(0.66 * s, -0.42, 0.18); plate.rotation.set(0.1, 0.35 * s, 0.12 * s);
        group.add(plate);
        const ear = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.16, 6), visorMat);
        ear.rotation.z = Math.PI / 2; ear.position.set(0.8 * s, 0.05, -0.05);
        group.add(ear);
      });
      const chin = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.16, 0.36), chrome);
      chin.position.set(0, -0.98, 0.3); chin.rotation.x = 0.25;
      group.add(chin);
      ctx.scene.add(new THREE.HemisphereLight(0xffffff, 0x111111, 0.35));
      ctx.rim = new THREE.DirectionalLight(0xffffff, 3.2); ctx.rim.position.set(4, 1.5, -1); ctx.scene.add(ctx.rim);
      ctx.fill = new THREE.DirectionalLight(0x2df6ff, 0.9); ctx.fill.position.set(-4, -1, 2); ctx.scene.add(ctx.fill);
    },
    theme(ctx, c) {
      if (env) env.dispose();
      env = roomEnvironment(ctx.renderer, { intensity: 1.3, wall: 0.18, floor: 0.04 });
      ctx.rim.color.copy(c.accent);
      ctx.scene.environment = env.texture;
      chrome.color.set(0xdfe4e8);
      slitMat.color.copy(c.accent);
    },
    resize(ctx, w, h) {
      group.scale.setScalar(Math.min(1, (w / h) / 0.8));
    },
    frame(ctx, dt, time) {
      const intro = ctx.reduced ? 1 : ease.outExpo(clamp01(time / 1.6));
      const t = ctx.reduced ? 0 : time;
      const s = ctx.reduced ? 0 : scrollState.hero;
      group.rotation.y = (1 - intro) * -1.4 + Math.sin(t * 0.35) * 0.12 + ctx.pointer.x * 0.45 - s * 0.9;
      group.rotation.x = Math.sin(t * 0.27) * 0.04 - ctx.pointer.y * 0.18 - s * 0.3;
      group.position.y = Math.sin(t * 0.6) * 0.04 + s * 0.45;
      // the slit flickers once as the mask comes round, then holds
      const f = time > 0.9 && time < 1.4 ? (Math.sin(time * 70) > 0 ? 1 : 0.15) : 1;
      slitMat.opacity = (ctx.reduced ? 1 : clamp01((time - 0.8) / 0.3)) * f;
    },
    dispose() { if (env) env.dispose(); },
  });
}
