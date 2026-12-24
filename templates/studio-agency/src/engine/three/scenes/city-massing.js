/*
  city-massing: an architect's massing model. Blocks of plain volumes rise out of the ground
  plate street by street; the project's own site is picked out in the accent. Soft sun shadows.
  Purpose: architecture, real estate, urban planning, a property or construction firm.

  opts
    blocks    grid size in city blocks (default 6; 4 on low quality)
    seed      layout seed (default 3)
    site      [col, row] of the block that is the project (default: the middle)
    mode      "auto" (rises once) or "scroll" (setProgress drives the rise, for a pinned story)
  The camera is long and narrow (fov 18) so the model reads almost as an axonometric drawing.
  All buildings are one InstancedMesh: one draw call however many volumes.
  Original work for the Cardzo template engine. MIT licence.
*/
import { sceneBase, THREE, noise2, clamp01, ease } from "../kit.js";

export default function create(canvas, opts = {}) {
  let mesh, ground, siteIds = new Set(), items = [], sun, mat, groundMat;
  const tmp = new THREE.Object3D();
  const col = new THREE.Color();

  return sceneBase(canvas, opts, {
    camera: { fov: 18, position: [16, 15, 16], target: [0, 0.6, 0] },
    renderer: { shadows: true },
    setup(ctx) {
      const low = ctx.quality === "low";
      const B = opts.blocks || (low ? 4 : 6); // blocks per side
      const LOTS = 3;                          // lots per block side
      const lot = 0.5, street = 0.42;
      const blockSize = LOTS * lot;
      const span = B * blockSize + (B - 1) * street;
      const n = noise2(opts.seed ?? 3);
      const [sc, sr] = opts.site || [Math.floor(B / 2), Math.floor(B / 2) - (B % 2 ? 0 : 1)];

      for (let bx = 0; bx < B; bx++) for (let bz = 0; bz < B; bz++) {
        const ox = -span / 2 + bx * (blockSize + street);
        const oz = -span / 2 + bz * (blockSize + street);
        const isSite = bx === sc && bz === sr;
        for (let lx = 0; lx < LOTS; lx++) for (let lz = 0; lz < LOTS; lz++) {
          // Courtyard blocks leave the middle lot open; the site is one tall slab and a podium.
          if (!isSite && lx === 1 && lz === 1 && (bx + bz) % 2 === 0) continue;
          const x = ox + lx * lot + lot / 2, z = oz + lz * lot + lot / 2;
          const d = Math.hypot(x, z) / (span / 2);
          const h0 = 0.25 + Math.pow(n(x * 0.55 + 2, z * 0.55 + 9), 2) * 2.4 * (1.15 - d * 0.75);
          let h = Math.max(0.18, h0);
          let w = lot * 0.86, dpt = lot * 0.86;
          if (isSite) {
            h = lx === 1 && lz === 1 ? 3.6 : 0.42; // tower on a podium
            w = lot * 0.98; dpt = lot * 0.98;
          }
          items.push({ x, z, w, d: dpt, h, delay: d * 0.35 + Math.random() * 0.1, site: isSite });
        }
      }

      const geo = new THREE.BoxGeometry(1, 1, 1);
      geo.translate(0, 0.5, 0);
      mat = new THREE.MeshStandardMaterial({ roughness: 0.88, metalness: 0 });
      mesh = new THREE.InstancedMesh(geo, mat, items.length);
      mesh.castShadow = !low;
      mesh.receiveShadow = !low;
      items.forEach((it, i) => { if (it.site) siteIds.add(i); });
      ctx.scene.add(mesh);

      groundMat = new THREE.MeshStandardMaterial({ roughness: 1 });
      ground = new THREE.Mesh(new THREE.BoxGeometry(span + 1.6, 0.12, span + 1.6), groundMat);
      ground.position.y = -0.06;
      ground.receiveShadow = !low;
      ctx.scene.add(ground);

      ctx.scene.add(new THREE.HemisphereLight(0xffffff, 0x8a8a8a, 1.25));
      sun = new THREE.DirectionalLight(0xffffff, 2.4);
      sun.position.set(-7, 12, 5);
      if (!low) {
        sun.castShadow = true;
        sun.shadow.mapSize.set(1536, 1536);
        const s = span / 2 + 2;
        Object.assign(sun.shadow.camera, { left: -s, right: s, top: s, bottom: -s, near: 1, far: 40 });
        sun.shadow.bias = -0.0008;
        sun.shadow.normalBias = 0.02;
        sun.shadow.radius = 4;
      }
      ctx.scene.add(sun);
      ctx.span = span;
    },
    theme(ctx, c) {
      const block = c.surface.clone().lerp(c.bg, 0.25);
      items.forEach((it, i) => mesh.setColorAt(i, siteIds.has(i) ? c.accent : block));
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      groundMat.color.copy(c.surface2);
    },
    resize(ctx, w, h) {
      // Distance that keeps the whole plate in frame: by height, and by width on tall screens.
      const tanH = Math.tan((ctx.camera.fov * Math.PI) / 360) * 2;
      const need = Math.max((ctx.span * 1.05) / tanH, (ctx.span * 1.5) / (tanH * (w / h)));
      ctx.dist = need / 0.935;
    },
    frame(ctx, dt, time) {
      // Auto intro: every block starts at a third of its height (the first frame already reads
      // as a city) and is up within 1.2s of wall-clock time.
      const scroll = opts.mode === "scroll";
      const g = scroll ? ctx.progress * 1.2 : ctx.reduced ? 99 : time;
      const floor = scroll ? 0 : 0.32;
      items.forEach((it, i) => {
        const t = floor + (1 - floor) * ease.outExpo(clamp01((g - it.delay) / 0.75));
        tmp.position.set(it.x, 0, it.z);
        tmp.scale.set(it.w, Math.max(0.001, it.h * t), it.d);
        tmp.updateMatrix();
        mesh.setMatrixAt(i, tmp.matrix);
      });
      mesh.instanceMatrix.needsUpdate = true;
      const a = Math.PI / 4 + (ctx.reduced ? 0 : Math.sin(time * 0.06) * 0.22) + ctx.pointer.x * 0.12;
      const dist = ctx.dist || 26;
      ctx.camera.position.set(Math.sin(a) * dist * 0.7, dist * (0.62 - ctx.pointer.y * 0.04), Math.cos(a) * dist * 0.7);
      ctx.camera.lookAt(ctx.target);
    },
  });
}
