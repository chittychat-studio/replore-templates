/*
  extruded-type: a word (or SVG shapes) made as a solid object and lit like a studio product
  shot: smooth outlines, a modest depth, a fine rounded bevel, a satin material in one brand
  colour, a soft baked contact shadow and a slow camera drift. Purpose: the name as an object
  (a studio, an event title, a product launch). Set in the page's own display face.

  opts
    text      word to extrude (default "Form"); "\n" for two lines
    font      { family, weight, stretch } (default: the page's --font-display tokens)
    path      SVG path data (string or array) instead of text, with viewBox [x, y, w, h]
    depth     extrusion depth relative to the letter height (default 0.2)
    face      "accent" (default): the whole object in the accent; "ink" (or "solid"): in the ink
    finish    "satin" (default) or "matte"
    brandMatch  true (default in the Studio template copy): the front face renders at the flat
                accent colour; false: the original tone-mapped look
  How the outline is made: the text (or path) is drawn large into an offscreen canvas, the
  anti-aliased edge is traced with marching squares (sub-pixel, so curves stay smooth), lightly
  simplified, extruded with a rounded bevel, and given creased normals: smooth along curves,
  crisp at corners. Any web font works, with no font JSON to generate or ship.
  Original work for the Cardzo template engine. MIT licence.
*/
import {
  sceneBase, THREE, rasterize, traceContours, cssFont, viewSize, clamp01, ease, lightness,
  roomEnvironment, bakedContactShadow,
} from "../kit.js";
import { toCreasedNormals } from "../vendor/three/addons/BufferGeometryUtils.js";

// Studio template change: match the flat brand colour. ACES tone mapping shifts a saturated
// green (red goes to zero, green brightens), so the object's material skips tone mapping and
// takes half its colour from emissive (unshaded) and half from the lit albedo (shaded): the
// front face, which faces the key light and the room environment, lands within a few percent
// of the page's accent, and the sides still darken enough to read as depth. Tune the two
// numbers together (their lit sum on the front face should stay near 1).
const FACE_DIFFUSE = 0.5;
const FACE_EMISSIVE = 0.5;

/*
  Studio template change: flat caps. toCreasedNormals averages each cap vertex with the first
  bevel ring (within the crease angle), and because a cap is triangulated only between outline
  points, those tilted edge normals are interpolated across long thin triangles: the face shows
  its triangulation as shading seams. Every cap vertex (ExtrudeGeometry group 0) gets the exact
  plane normal instead, (0, 0, 1) at the front and (0, 0, -1) at the back. Sides and bevel keep
  their creased normals. Call after toCreasedNormals (groups survive it on non-indexed geometry).
*/
function flatCaps(geo) {
  const pos = geo.getAttribute("position");
  const nor = geo.getAttribute("normal");
  geo.computeBoundingBox();
  const zMid = (geo.boundingBox.min.z + geo.boundingBox.max.z) / 2;
  for (const g of geo.groups) {
    if (g.materialIndex !== 0) continue;
    const end = Math.min(pos.count, g.start + g.count);
    for (let i = g.start; i < end; i++) nor.setXYZ(i, 0, 0, pos.getZ(i) > zMid ? 1 : -1);
  }
  nor.needsUpdate = true;
  return geo;
}

export default function create(canvas, opts = {}) {
  let group, mesh, mat, env, shadow = null, size = { w: 2, h: 1, d: 0.2 }, shownAt = -1;
  const U = 100; // build in large units so the vertex welding in toCreasedNormals stays exact
  const CAM = { y: 2.1, r: 9 };

  const base = sceneBase(canvas, opts, {
    camera: { fov: 24, position: [0, CAM.y, CAM.r], target: [0, 0, 0] },
    renderer: { toneMapping: "aces", exposure: 1.05 },
    deferReady: true, // the word is traced from the web font; the still stays up until it is built
    setup(ctx) {
      group = new THREE.Group();
      ctx.scene.add(group);
      const matte = opts.finish === "matte";
      mat = new THREE.MeshPhysicalMaterial({
        roughness: matte ? 0.78 : 0.42, metalness: 0,
        clearcoat: matte ? 0 : 0.35, clearcoatRoughness: 0.32,
        specularIntensity: matte ? 0.35 : 0.7, envMapIntensity: 0.9,
      });
      // See FACE_DIFFUSE: brand-matched colour is set before tone mapping would change it.
      mat.toneMapped = opts.brandMatch === false;
      env = roomEnvironment(ctx.renderer);
      ctx.scene.environment = env.texture;

      const key = new THREE.DirectionalLight(0xffffff, 1.6);
      key.position.set(-3, 5, 4);
      ctx.scene.add(key);

      const source = opts.path
        ? { path: opts.path, viewBox: opts.viewBox }
        : { text: opts.text || "Form", font: opts.font || cssFont(canvas) };
      const low = ctx.quality === "low";
      rasterize(source, { height: low ? 260 : 520, padding: 6 }).then((img) => {
        if (!group) return;
        const shapes = traceContours(img, { epsilon: low ? 0.5 : 0.35, unitHeight: U });
        if (!shapes.length) { ctx.ready(); return; }
        const depth = (opts.depth ?? 0.2) * U;
        let geo = new THREE.ExtrudeGeometry(shapes, {
          depth, steps: 1, curveSegments: 1,
          bevelEnabled: true, bevelThickness: 1.6, bevelSize: 1.1, bevelSegments: low ? 2 : 4,
        });
        geo = toCreasedNormals(geo, (34 * Math.PI) / 180);
        geo.scale(1 / U, 1 / U, 1 / U);
        flatCaps(geo);
        geo.computeBoundingBox();
        const bb = geo.boundingBox;
        geo.translate(-(bb.min.x + bb.max.x) / 2, -bb.min.y, -(bb.min.z + bb.max.z) / 2);
        size = { w: bb.max.x - bb.min.x, h: bb.max.y - bb.min.y, d: bb.max.z - bb.min.z };
        mesh = new THREE.Mesh(geo, mat);
        group.add(mesh);

        shadow = bakedContactShadow({
          width: size.w + 1.2, depth: size.d + 1.4, height: 0.5, resolution: low ? 256 : 512,
          blur: low ? 4 : 7, darkness: 2, opacity: 0.6,
        });
        shadow.mesh.position.y = 0.001;
        group.add(shadow.mesh);
        applyTheme(ctx.palette);
        fit(ctx);
        if (!base.running) base.render(0.001);
        ctx.ready();
      }, () => ctx.ready());
    },
    theme(ctx, c) { applyTheme(c); },
    resize(ctx) { fit(ctx); },
    frame(ctx, dt, time) {
      if (!mesh) return;
      if (shownAt < 0) shownAt = time;
      // Settles in 0.9s of wall-clock time from a pose close to the final one.
      const t = ctx.reduced ? 1 : ease.outExpo(clamp01((time - shownAt) / 0.9));
      mesh.position.y = (1 - t) * 0.12;
      group.rotation.y = -0.14 + (1 - t) * -0.22 + ctx.pointer.x * 0.16;
      if (shadow) shadow.mesh.material.opacity = 0.6 * (0.4 + 0.6 * t);
      // A slow orbit of the camera, never more than a few degrees.
      const still = ctx.reduced ? 0 : 1;
      const a = Math.sin(time * 0.16) * 0.1 * still + ctx.pointer.x * 0.06;
      const y = CAM.y - ctx.pointer.y * 0.25 + Math.sin(time * 0.11) * 0.08 * still;
      ctx.camera.position.set(Math.sin(a) * CAM.r, y, Math.cos(a) * CAM.r);
      ctx.camera.lookAt(ctx.target);
    },
    dispose() {
      if (env) env.dispose();
      if (shadow) shadow.dispose();
    },
  });

  function applyTheme(c) {
    if (!mat) return;
    const ink = opts.face === "ink" || opts.face === "solid";
    const colour = ink ? c.ink : c.accent;
    if (opts.brandMatch === false) {
      mat.color.copy(colour);
      mat.emissive.setRGB(0, 0, 0);
    } else {
      mat.color.copy(colour).multiplyScalar(FACE_DIFFUSE);
      mat.emissive.copy(colour).multiplyScalar(FACE_EMISSIVE);
    }
    if (shadow) {
      const lightGround = lightness(c.bg) > 0.5;
      shadow.mesh.material.color.copy(lightGround ? c.ink : new THREE.Color(0, 0, 0));
    }
  }

  function fit(ctx) {
    if (!group || !mesh) return;
    const v = viewSize(ctx.camera, ctx.camera.position.length());
    const s = Math.min((v.width * 0.72) / size.w, (v.height * 0.44) / size.h);
    group.scale.setScalar(s);
    group.position.y = (-size.h / 2) * s;
    if (shadow) {
      const y = mesh.position.y;
      mesh.position.y = 0;
      shadow.bake(ctx.renderer, ctx.scene);
      mesh.position.y = y;
    }
  }

  const dispose = base.dispose.bind(base);
  base.dispose = () => { dispose(); group = null; };
  return base;
}
