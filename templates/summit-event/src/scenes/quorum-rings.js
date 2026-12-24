/*
  quorum-rings: the hero's signature scene. The engine's orbit-rings, made into a seat plan:
  perforated rings like a ticket's tear line orbit a solid centre (the stage), every dot is a
  seat, and seats light in the accent as the countdown to the doors runs down.

  On load the hall fills, once, from 40% of today's level to all of it (1.2 s of wall-clock
  time; the first frame already shows seats lit), which is the one moment the page spends on
  motion. After that the rings turn slowly and new seats light as
  setProgress() is called (the hero calls it every minute). Under reduced motion the runner
  draws one still frame with today's seats already lit.

  opts (besides the engine's quality, maxDpr, colors, reducedMotion)
    progress  0..1, share of the wait passed (seats.js hallProgress); default 0
    speed     time multiplier for the ring spin; default 1
    seed      seat order seed; must match the fallback's; default 2027

  Points only: one draw call per ring, no lines, no glow. The stage is a flat unlit disc with
  an accent rim, facing the camera; no lights in the scene.
  Original work for Cardzo, adapted from the engine's three/scenes/orbit-rings.js.
  MIT licence.
*/
import { sceneBase, THREE, clamp01, ease } from "../engine/three/kit.js";
import { seatPlan, litShare } from "./seats.js";

const VERT = /* glsl */ `
  attribute float aLit;
  uniform float uSize;
  uniform float uScale;
  uniform float uReveal;
  varying float vLit;
  varying float vFade;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * uScale / -mv.z * mix(1.0, 1.7, aLit);
    vLit = aLit;
    // seats at the back of a ring sit back in tone
    vFade = smoothstep(-12.5, -7.0, mv.z) * uReveal;
  }
`;
const FRAG = /* glsl */ `
  uniform vec3 uInk;
  uniform vec3 uAccent;
  uniform vec3 uBack;
  varying float vLit;
  varying float vFade;
  void main() {
    float r = length(gl_PointCoord - 0.5);
    if (r > 0.5) discard;
    vec3 base = mix(uBack, uInk, 0.35 + 0.65 * vFade);
    gl_FragColor = vec4(mix(base, uAccent, vLit), 1.0);
    #include <colorspace_fragment>
  }
`;

export default function create(canvas, opts = {}) {
  const plan = seatPlan(opts.seed ?? 2027);
  const rings = [];
  let uniforms, centre, discMat, rimMat;
  const camQ = new THREE.Quaternion();
  // The lit share on screen: eases from 0 to the target on load, then follows setProgress.
  let shown = 0;

  return sceneBase(canvas, opts, {
    camera: { fov: 30, position: [0, 0.6, 9.5], target: [0, 0, 0] },
    setup(ctx) {
      uniforms = {
        uSize: { value: 0.045 },
        uScale: { value: 1 },
        uReveal: { value: 1 },
        uInk: { value: new THREE.Color() },
        uAccent: { value: new THREE.Color() },
        uBack: { value: new THREE.Color() },
      };
      const mat = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms });
      const group = new THREE.Group();
      ctx.scene.add(group);
      ctx.group = group;

      plan.rings.forEach((r, i) => {
        const pos = new Float32Array(r.dots * 3);
        const lit = new Float32Array(r.dots);
        for (let k = 0; k < r.dots; k++) {
          const a = (k / r.dots) * Math.PI * 2;
          pos[k * 3] = Math.cos(a) * r.radius;
          pos[k * 3 + 2] = Math.sin(a) * r.radius;
        }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
        const litAttr = new THREE.BufferAttribute(lit, 1);
        litAttr.setUsage(THREE.DynamicDrawUsage);
        geo.setAttribute("aLit", litAttr);
        const ring = new THREE.Points(geo, mat);
        const pivot = new THREE.Group();
        pivot.rotation.x = r.tiltX;
        pivot.rotation.z = r.tiltZ;
        pivot.add(ring);
        group.add(pivot);
        rings.push({ ring, lit, litAttr, rank: plan.rank[i], speed: r.speed, spin: r.spin });
      });

      // The stage: a flat disc in the ink with a crisp accent rim, unlit like the poster
      // around it (no gloss, no highlight). It always faces the camera, so it reads as a
      // printed mark at the centre of the rings.
      discMat = new THREE.MeshBasicMaterial();
      rimMat = new THREE.MeshBasicMaterial();
      centre = new THREE.Group();
      centre.add(new THREE.Mesh(new THREE.CircleGeometry(0.7, 96), discMat));
      const rim = new THREE.Mesh(new THREE.RingGeometry(0.74, 0.8, 96), rimMat);
      centre.add(rim);
      ctx.scene.add(centre);

      if (ctx.reduced) shown = litShare(ctx.progress);
    },
    theme(ctx, c) {
      uniforms.uInk.value.copy(c.ink);
      uniforms.uAccent.value.copy(c.accent);
      uniforms.uBack.value.copy(c.bg);
      discMat.color.copy(c.ink);
      rimMat.color.copy(c.accent);
    },
    resize(ctx, w, h) {
      uniforms.uScale.value = (h * ctx.renderer.getPixelRatio() * 0.5) / Math.tan((ctx.camera.fov * Math.PI) / 360);
      ctx.fit = Math.min(1, w / h / 1.15);
      ctx.group.scale.setScalar(ctx.fit);
    },
    frame(ctx, dt, time) {
      const target = litShare(ctx.progress);
      if (ctx.reduced || dt === 0) {
        // still frame (reduced motion, or a draw while paused): today's seats, no travel
        // the first frame already shows part of the hall, so the canvas never fades in empty
        if (ctx.reduced) shown = target;
        else if (time === 0) shown = target * 0.4;
      } else if (time < 1.2) {
        // the one authored moment: the hall fills to today's level
        shown = target * (0.4 + 0.6 * ease.outExpo(clamp01(time / 1.2)));
      } else {
        shown += (target - shown) * (1 - Math.exp(-dt * 3));
      }
      const litCount = shown * plan.total;
      const k = ctx.reduced || dt === 0 ? 1 : 1 - Math.exp(-dt * 9);
      const intro = ctx.reduced ? 1 : ease.outExpo(clamp01(time / 0.9));
      uniforms.uReveal.value = intro;

      for (const r of rings) {
        r.ring.rotation.y = (ctx.reduced ? 0 : time * (opts.speed ?? 1) * r.speed) + r.spin;
        let changed = false;
        for (let i = 0; i < r.lit.length; i++) {
          const want = r.rank[i] < litCount ? 1 : 0;
          const v = r.lit[i];
          if (v === want) continue;
          const next = Math.abs(want - v) < 0.01 ? want : v + (want - v) * k;
          r.lit[i] = next;
          changed = true;
        }
        if (changed) r.litAttr.needsUpdate = true;
      }
      if (centre) {
        centre.scale.setScalar((ctx.fit ?? 1) * (0.9 + 0.1 * intro));
        centre.quaternion.copy(ctx.camera.getWorldQuaternion(camQ));
      }
      ctx.group.rotation.y = ctx.pointer.x * 0.18;
      ctx.group.rotation.x = ctx.pointer.y * 0.1;
    },
  });
}
