/*
  glass-blob: a slowly changing glass form in front of three flat colour slabs, which it bends
  and refracts. Purpose: a material or formula moment (skincare, a drink, a lab, an AI model
  "taking shape"). The slabs are what give the glass something true to refract.

  opts
    glass      true to force real transmission, false for the cheap version (default: on for
               high quality, off for low quality)
    amplitude  surface movement (default 0.1)
    speed      time multiplier (default 1)
  The glass is clear (ior 1.4), lit by a neutral studio environment, so the slabs
  show through it as crisp, lensed bands and the highlights are clean softbox shapes. The
  surface moves with one low-frequency swell (simplex noise on the GPU); normals follow it.
  The slabs and the ground keep their exact palette colours; the glass uses a neutral tone
  mapping so the colours it refracts stay true too.
  Cheap version: a clear-coated solid in the accent, same silhouette and movement, no second
  render pass.
  Original work for the Cardzo template engine. MIT licence.
*/
import { sceneBase, THREE, GLSL_NOISE, roomEnvironment, clamp01, ease, lightness } from "../kit.js";

/** A tall slab with softly rounded corners, as flat as a card. */
function slabGeometry(w, h, r, depth) {
  const s = new THREE.Shape();
  const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  return new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: 8 });
}

export default function create(canvas, opts = {}) {
  let blob, mat, env, slabs = [], shader = null;

  return sceneBase(canvas, opts, {
    camera: { fov: 30, position: [0, 0, 7.4] },
    renderer: { alpha: false, toneMapping: "neutral", exposure: 1 },
    setup(ctx) {
      const glass = opts.glass ?? ctx.quality !== "low";
      ctx.glass = glass;
      const detail = ctx.quality === "low" ? 24 : 64;
      const geo = new THREE.IcosahedronGeometry(1.22, detail);
      mat = glass
        ? new THREE.MeshPhysicalMaterial({
            color: 0xffffff, transmission: 1, thickness: 0.4, roughness: 0.0, ior: 1.4, metalness: 0,
            clearcoat: 1, clearcoatRoughness: 0.03, specularIntensity: 1, envMapIntensity: 1,
          })
        : new THREE.MeshPhysicalMaterial({ roughness: 0.2, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.06, envMapIntensity: 0.9 });

      mat.onBeforeCompile = (s) => {
        shader = s;
        s.uniforms.uTime = { value: 0 };
        s.uniforms.uAmp = { value: opts.amplitude ?? 0.1 };
        s.vertexShader = s.vertexShader
          .replace("#include <common>", `#include <common>
            uniform float uTime;
            uniform float uAmp;
            ${GLSL_NOISE}
            vec3 displaced(vec3 p) {
              vec3 q = normalize(p);
              // one broad swell, with a much quieter second voice for life
              float n = snoise(q * 0.75 + vec3(uTime * 0.08, uTime * 0.06, -uTime * 0.05));
              n += 0.08 * snoise(q * 1.5 - vec3(uTime * 0.04));
              return p + q * n * uAmp;
            }`)
          .replace("#include <beginnormal_vertex>", `
            vec3 objectNormal = normal;
            {
              vec3 t = normalize(cross(normal, abs(normal.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0)));
              vec3 b = cross(normal, t);
              float e = 0.01;
              vec3 p0 = displaced(position);
              vec3 p1 = displaced(position + t * e);
              vec3 p2 = displaced(position + b * e);
              objectNormal = normalize(cross(p1 - p0, p2 - p0));
            }`)
          .replace("#include <begin_vertex>", "vec3 transformed = displaced(position);");
      };

      blob = new THREE.Mesh(geo, mat);
      ctx.scene.add(blob);

      // Three flat slabs behind the glass, in exact palette colours.
      const slabGeo = slabGeometry(0.66, 4.6, 0.06, 0.04);
      [-1.2, 0, 1.2].forEach((x) => {
        const m = new THREE.Mesh(slabGeo, new THREE.MeshBasicMaterial({ toneMapped: false }));
        m.position.set(x, 0, -2);
        m.rotation.z = -0.3;
        ctx.scene.add(m);
        slabs.push(m);
      });
    },
    theme(ctx, c) {
      ctx.scene.background = c.bg.clone();
      const light = lightness(c.bg) > 0.5;
      slabs[0].material.color.copy(c.accent);
      slabs[1].material.color.copy(c.ink);
      // a third, quieter tone: the field if it differs from the other two, else the muted ink
      const third = !c.field.equals(c.accent) && !c.field.equals(c.ink) ? c.field : c.muted;
      slabs[2].material.color.copy(third);
      if (ctx.glass) mat.color.set(0xffffff);
      else mat.color.copy(c.accent);
      if (env) env.dispose();
      // A darker floor on a dark ground keeps the rim of the glass defined.
      env = roomEnvironment(ctx.renderer, { intensity: light ? 1 : 0.8, floor: light ? 0.1 : 0.03, wall: light ? 0.3 : 0.12 });
      ctx.scene.environment = env.texture;
    },
    frame(ctx, dt, time) {
      const t = time * (opts.speed ?? 1);
      if (shader) shader.uniforms.uTime.value = t;
      const intro = ctx.reduced ? 1 : ease.outExpo(clamp01(time / 1.6));
      blob.scale.setScalar(0.9 + 0.1 * intro);
      blob.rotation.y = t * 0.06 + ctx.pointer.x * 0.3;
      blob.rotation.x = ctx.pointer.y * 0.2;
      blob.position.x = ctx.pointer.x * 0.1;
      slabs.forEach((s, i) => { s.position.y = Math.sin(t * 0.18 + i * 1.7) * 0.1; });
    },
    dispose() { if (env) env.dispose(); },
  });
}
