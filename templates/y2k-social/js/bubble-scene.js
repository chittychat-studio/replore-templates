/*
  bubble-scene.js: the hero's signature. A mirror-chrome speech bubble, inflated like a balloon, floats in
  front of the page and "types": three glossy dots (cherry, mint, butter) bounce one after another on its face.
  When the away message beside it finishes typing (the page fires "gp:sent"), the dots pop and the bubble
  gives one squash and a quick half turn, then floats on.
  The chrome reflects a small studio baked once into an environment map: a white softbox overhead, a cherry
  card on the left, a mint card on the right and a butter strip low in front, so the Y2K colours run across the
  metal as it turns. Ink room by night, pearl room by day.
  Scroll: site.js passes { scroll: { p } } in the options; Motion's scroll() keeps p at the hero's exit
  progress, so the bubble lifts and turns away as the hero leaves.
  Mounted by engine/three/runner.js: lazy, pixel ratio capped at 2, paused off screen, one still frame under
  reduced motion, static fallback image until the first frame. Wall-clock timing.
  Original work for Cardzo. MIT licence.
*/
import { sceneBase, THREE, clamp01, ease, lightness, disposeObject } from "../engine/three/kit.js";
import { mergeVertices } from "../engine/three/vendor/three/addons/BufferGeometryUtils.js";

const CHERRY = 0xff3b5c, MINT = 0x3debc4, BUTTER = 0xffe15a;

/** The Y2K studio: bright softbox, three colour cards, a dark or pearl room. */
function chromeStudio(renderer, light) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = new THREE.Scene();
  const roomTone = light ? 0.62 : 0.03;
  env.add(new THREE.Mesh(new THREE.BoxGeometry(20, 14, 20), new THREE.MeshBasicMaterial({ color: new THREE.Color(roomTone, roomTone, roomTone * 1.12), side: THREE.BackSide })));
  const card = (hex, k, pos, size) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(...size), new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(k) }));
    m.position.set(...pos);
    env.add(m);
  };
  card(0xffffff, 6, [0, 8, 1], [10, 0.2, 5]);          // overhead softbox
  card(0xffffff, 3.2, [0, 3.2, 9.8], [8, 2.6, 0.2]);   // front fill, the bright upper face
  if (light) card(0x10122a, 1, [0, -0.6, 9.7], [24, 1.3, 0.2]); // a dark horizon line across the face, the classic chrome look
  card(CHERRY, 2.2, [-9.6, 1, 1], [0.2, 7, 5]);        // cherry card, left
  card(MINT, 2.0, [9.6, 1.4, -0.5], [0.2, 7, 5]);      // mint card, right
  card(BUTTER, 1.8, [0, -5.8, 4], [12, 0.2, 3]);       // butter strip, low in front
  card(0xffffff, 1.4, [-3, 3, -9.8], [5, 3, 0.2]);     // back kicker
  card(0xffffff, 2.6, [6, -1.2, 9.6], [3, 5, 0.2]);    // tall front strip, a bright streak down the right
  card(0xdfe6f2, light ? 0.9 : 0.5, [0, -6.9, 0], [20, 0.2, 20]); // pale floor: the lower half reads silver
  const rt = pmrem.fromScene(env, 0.025);
  disposeObject(env);
  pmrem.dispose();
  return { texture: rt.texture, dispose: () => rt.dispose() };
}

export default function create(canvas, opts = {}) {
  let group, bubble, dots = [], env = null, popAt = -10, onSent = null;

  return sceneBase(canvas, opts, {
    camera: { fov: 30, position: [0, 0, 7.6] },
    renderer: { toneMapping: "neutral", exposure: 1.05 },
    setup(ctx) {
      const low = ctx.quality === "low";
      // A pillow: a sphere pushed out towards a rounded rectangle (superellipse in x and y), so the face is
      // curved and the chrome has something to reflect across it. A cone makes the tail.
      const seg = low ? 48 : 112;
      let geo = new THREE.SphereGeometry(1, seg, Math.round(seg * 0.6));
      const pos = geo.attributes.position;
      const sq = (v, e) => Math.sign(v) * Math.pow(Math.abs(v), e);
      for (let i = 0; i < pos.count; i++) {
        pos.setXYZ(i, sq(pos.getX(i), 0.5) * 1.78, sq(pos.getY(i), 0.56) * 1.2, pos.getZ(i) * 0.66);
      }
      geo.deleteAttribute("normal"); geo.deleteAttribute("uv");
      geo = mergeVertices(geo);
      geo.computeVertexNormals();
      const tailGeo = new THREE.ConeGeometry(0.62, 1.15, low ? 24 : 48, 1, false);
      tailGeo.scale(1, 1, 0.7);
      const tail = new THREE.Mesh(tailGeo);
      tail.position.set(-1.0, -1.08, -0.04);
      tail.rotation.z = 2.55;
      bubble = new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({
        color: 0xeef1f6, metalness: 1, roughness: 0.06, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.15,
      }));
      tail.material = bubble.material;
      group = new THREE.Group();
      group.add(bubble, tail);
      // the typing dots sit on the front face; glossy candy plastic, not metal
      const dotGeo = new THREE.SphereGeometry(0.27, low ? 20 : 40, low ? 14 : 28);
      [CHERRY, MINT, BUTTER].forEach((c, i) => {
        const m = new THREE.Mesh(dotGeo, new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.18, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.04 }));
        m.position.set(-0.8 + i * 0.8, 0.08, 0.6);
        m.scale.set(1, 1, 0.55);
        group.add(m);
        dots.push(m);
      });
      group.rotation.set(0.12, -0.42, -0.08);
      ctx.scene.add(group);
      onSent = () => { popAt = ctx.clock ?? 0; };
      window.addEventListener("gp:sent", onSent);
    },
    theme(ctx, c) {
      if (env) env.dispose();
      env = chromeStudio(ctx.renderer, lightness(c.bg) > 0.5);
      ctx.scene.environment = env.texture;
    },
    resize(ctx, w, h) {
      // keep the whole bubble in frame on tall phone crops
      ctx.camera.position.z = w / h < 0.95 ? 9.6 : 7.6;
    },
    frame(ctx, dt, time) {
      ctx.clock = time;
      const intro = ctx.reduced ? 1 : ease.outExpo(clamp01(time / 1.1));
      const since = time - popAt;
      // squash then settle, and a half turn that eases out, after each sent message
      const pop = since >= 0 && since < 0.9 ? Math.sin((since / 0.9) * Math.PI) * Math.exp(-since * 2.4) : 0;
      // one full turn that eases out (a full turn ends where it began, so nothing jumps)
      const spin = since >= 0 && since < 1.0 && !ctx.reduced ? ease.outExpo(clamp01(since / 1.0)) * Math.PI * 2 : 0;
      const float = ctx.reduced ? 0 : Math.sin(time * 0.9) * 0.08;
      group.scale.set(intro * (1 + pop * 0.12), intro * (1 - pop * 0.1), intro);
      // page scroll (0..1 as the hero leaves, handed in by site.js through Motion's scroll): the bubble rises
      // and turns away with the hero; 0 under reduced motion
      const sp = opts.scroll ? clamp01(opts.scroll.p) : 0;
      group.position.y = float + (1 - intro) * -0.6 + sp * 0.45;
      group.rotation.y = -0.42 + (ctx.reduced ? 0 : Math.sin(time * 0.45) * 0.22) + ctx.pointer.x * 0.28 + spin + sp * 1.1;
      group.rotation.x = 0.12 - ctx.pointer.y * 0.16;
      // typing: each dot rises in turn, a 1.2 s cycle; after a pop all three jump together
      dots.forEach((d, i) => {
        let lift = 0;
        if (!ctx.reduced) {
          const ph = ((time * 1000 - i * 160) % 1200) / 1200;
          lift = ph < 0.4 ? Math.sin((ph / 0.4) * Math.PI) * 0.16 : 0;
        }
        const burst = pop * 0.5;
        d.position.y = 0.08 + lift + burst * 0.4;
        d.scale.set(1 + burst, 1 + burst, 0.55 + burst * 0.5);
      });
    },
    dispose() {
      if (onSent) window.removeEventListener("gp:sent", onSent);
      if (env) env.dispose();
    },
  });
}
