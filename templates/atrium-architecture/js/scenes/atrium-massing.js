/*
  atrium-massing: the template's signature moment. An architect's massing model: the city
  blocks rise first, then the project's own building rises out of its block in the accent.
  setProgress(p) (from sceneBase; enhance.js feeds it Motion scroll progress) walks the camera a
  little round the model as its section scrolls away.
  setForm(form) sinks the current building and raises another in its place (the hero's
  project switcher), so the visitor sees one plot answer three briefs.

  Built on the engine's sceneBase (engine/three/kit.js): DPR cap, pause off screen, reduced
  motion still frame, theme colours, dispose. The block layout comes from
  window.AtriumDraw.layoutCity (js/drawings.js), the same function that draws the SVG
  fallback, so the still and the live model show the same city.

  opts
    blocks   blocks per side (6 for the hero, 3 on project pages)
    seed     city layout seed
    form     "tower" | "courtyard" | "slab" | "terrace" | "pavilion" | "cluster" | "empty"
    shiftX   fraction of the width to push the model right on wide frames (hero copy sits left)
*/
import { sceneBase, THREE, clamp01, ease } from "../../engine/three/kit.js";

const AZ = Math.PI / 4;
const EL = Math.atan2(0.62, 0.7);

export default function create(canvas, opts = {}) {
  const D = window.AtriumDraw;
  if (!D) throw new Error("drawings.js must load before the massing scene");

  let layout, mesh, groundMat, plotMat;
  const tmp = new THREE.Object3D();
  const ctxItems = [];
  const site = []; // slots: { x, z, w, d, target, h, start }
  let phase = "rise", pending = null, sinkFrom = -1;
  let snapNext = false;
  // The rise runs on the wall clock, not on summed frame times: on a slow GPU (or software
  // rendering) frames arrive late, and the building must still be up about a second after
  // the model appears.
  let t0 = -1;
  const clock = () => {
    const now = performance.now() / 1000;
    if (t0 < 0) t0 = now;
    return now - t0;
  };

  function assignSite(items, startAt) {
    for (let i = 0; i < site.length; i++) {
      const it = items[i];
      const s = site[i];
      if (it) Object.assign(s, { x: it.x, z: it.z, w: it.w, d: it.d, target: it.h, h: 0, start: startAt + i * 0.03 });
      else Object.assign(s, { target: 0, h: 0, start: startAt });
    }
  }

  const base = sceneBase(canvas, opts, {
    camera: { fov: 15, position: [20, 18, 20], target: [0, 0.5, 0], far: 500 },
    renderer: { shadows: true },
    setup(ctx) {
      const low = ctx.quality === "low";
      layout = D.layoutCity({ blocks: opts.blocks || 6, seed: opts.seed ?? 7, form: opts.form || "tower" });
      layout.context.forEach((c) => ctxItems.push(c));
      for (let i = 0; i < layout.siteSlots; i++) site.push({ x: 0, z: 0, w: 0.5, d: 0.5, target: 0, h: 0, start: 0 });
      assignSite(layout.siteItems, 0.1); // the project rises first

      const geo = new THREE.BoxGeometry(1, 1, 1);
      geo.translate(0, 0.5, 0);
      const mat = new THREE.MeshStandardMaterial({ roughness: 0.9, metalness: 0 });
      mesh = new THREE.InstancedMesh(geo, mat, ctxItems.length + site.length);
      mesh.castShadow = !low;
      mesh.receiveShadow = !low;
      mesh.frustumCulled = false;
      ctx.scene.add(mesh);

      const half = layout.span / 2 + 0.6;
      groundMat = new THREE.MeshStandardMaterial({ roughness: 1 });
      const ground = new THREE.Mesh(new THREE.BoxGeometry(half * 2, 0.12, half * 2), groundMat);
      ground.position.y = -0.06;
      ground.receiveShadow = !low;
      ctx.scene.add(ground);

      // The project's plot, a shade darker than the street plate.
      plotMat = new THREE.MeshStandardMaterial({ roughness: 1 });
      const plot = new THREE.Mesh(new THREE.BoxGeometry(layout.block + 0.1, 0.02, layout.block + 0.1), plotMat);
      plot.position.set(layout.site.x + layout.block / 2, 0.01, layout.site.z + layout.block / 2);
      plot.receiveShadow = !low;
      ctx.scene.add(plot);

      ctx.scene.add(new THREE.HemisphereLight(0xffffff, 0x8f8a80, 1.15));
      const sun = new THREE.DirectionalLight(0xffffff, 1.9);
      sun.position.set(-8, 13, 6);
      if (!low) {
        sun.castShadow = true;
        sun.shadow.mapSize.set(2048, 2048);
        const s = half + 1.5;
        Object.assign(sun.shadow.camera, { left: -s, right: s, top: s, bottom: -s, near: 1, far: 60 });
        sun.shadow.bias = -0.0006;
        sun.shadow.normalBias = 0.02;
      }
      ctx.scene.add(sun);
      ctx.radius = Math.hypot(half, half) * 1.04; // the whole plate stays in frame
      ctx.target.set(0, 0.55, 0);
    },
    theme(ctx, c) {
      const block = c.surface.clone().lerp(c.bg, 0.45);
      for (let i = 0; i < ctxItems.length; i++) mesh.setColorAt(i, block);
      for (let i = 0; i < site.length; i++) mesh.setColorAt(ctxItems.length + i, c.accent);
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      groundMat.color.copy(c.surface2);
      plotMat.color.copy(c.surface2.clone().lerp(c.ink, 0.06));
    },
    resize(ctx, w, h) {
      const aspect = w / h;
      const shift = aspect > 1.15 ? (opts.shiftX || 0) : 0;
      const vHalf = (ctx.camera.fov * Math.PI) / 360;
      const hHalf = Math.atan(Math.tan(vHalf) * aspect * (1 - shift * 2));
      ctx.dist = ctx.radius / Math.sin(Math.min(vHalf, hHalf));
      if (shift) ctx.camera.setViewOffset(w, h, -w * shift, 0, w, h);
      else ctx.camera.clearViewOffset();
    },
    frame(ctx, dt, time) {
      // The clock starts with the first running frame, so a model loaded below the fold
      // still rises when the visitor reaches it.
      const now = base.running || t0 >= 0 ? clock() : 0;
      const snap = ctx.reduced || snapNext;
      // Context blocks: one rise on load, outward from the middle.
      for (let i = 0; i < ctxItems.length; i++) {
        const it = ctxItems[i];
        // Starts at a third of the height (the first frame already reads as a city), up within 1.2s.
        const t = snap ? 1 : 0.32 + 0.68 * ease.outExpo(clamp01((now - Math.min(it.delay * 0.35, 0.4)) / 0.8));
        tmp.position.set(it.x, 0, it.z);
        tmp.scale.set(it.w, Math.max(0.0001, it.h * t), it.d);
        tmp.updateMatrix();
        mesh.setMatrixAt(i, tmp.matrix);
      }
      // The project: sink the old form, then raise the new one.
      if (pending && sinkFrom < 0) sinkFrom = now;
      if (pending && (snap || phase === "sink")) {
        let tallest = 0;
        if (!snap) {
          const k = 1 - Math.exp(-dt * 11);
          for (const s of site) { s.h += (0 - s.h) * k; tallest = Math.max(tallest, s.h); }
        }
        if (snap || tallest < 0.012 || now - sinkFrom > 0.6) {
          assignSite(pending, now + 0.05);
          pending = null;
          phase = "rise";
        }
      }
      for (let i = 0; i < site.length; i++) {
        const s = site[i];
        if (phase === "rise") s.h = snap ? s.target : s.target * ease.outExpo(clamp01((now - s.start) / 0.8));
        tmp.position.set(s.x, 0, s.z);
        tmp.scale.set(s.w, Math.max(0.0001, s.h), s.d);
        tmp.updateMatrix();
        mesh.setMatrixAt(ctxItems.length + i, tmp.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
      snapNext = false;

      // Camera: a near-axonometric view, a slow drift, a small lean toward the pointer.
      const a = AZ + (ctx.reduced ? 0 : Math.sin(time * 0.07) * 0.14) + ctx.pointer.x * 0.08 + ctx.progress * 0.6; // scroll walks round
      const e = EL - ctx.pointer.y * 0.03;
      const d = ctx.dist || 60;
      ctx.camera.position.set(
        ctx.target.x + Math.sin(a) * Math.cos(e) * d,
        ctx.target.y + Math.sin(e) * d,
        ctx.target.z + Math.cos(a) * Math.cos(e) * d
      );
      ctx.camera.lookAt(ctx.target);
    },
  });

  /** Swap the project's building. Sinks the current one, then raises the new form. */
  base.setForm = function setForm(form) {
    const next = D.siteForm(form).map((it) => ({ x: layout.site.x + it.x, z: layout.site.z + it.z, w: it.w, d: it.d, h: it.h }));
    pending = next;
    phase = "sink";
    sinkFrom = -1;
    if (!base.running) { snapNext = true; base.render(0.016); }
  };
  return base;
}
