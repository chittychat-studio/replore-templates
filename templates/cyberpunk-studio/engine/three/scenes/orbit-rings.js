/*
  orbit-rings: perforated rings, like the tear line on a ticket, orbit a solid centre at
  different tilts and speeds; a few seats on each ring are filled in the accent.
  Purpose: events and tickets (a conference, a festival, a booking product, a community).

  opts
    rings     number of rings (default 5, 4 on low quality)
    filled    share of dots filled in the accent (default 0.06)
    speed     time multiplier (default 1)
    centre    true (default) to draw the solid centre sphere
  Every dot is a round point drawn in one call per ring; no lines, no glow.
  Original work for the Cardzo template engine. MIT licence.
*/
import { sceneBase, THREE, clamp01, ease } from "../kit.js";

const VERT = /* glsl */ `
  attribute float aFilled;
  uniform float uSize;
  uniform float uScale;
  uniform float uReveal;
  varying float vFilled;
  varying float vFade;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * uScale / -mv.z * mix(1.0, 1.7, aFilled);
    vFilled = aFilled;
    // dots nearer the back of the ring sit back in tone
    vFade = smoothstep(-12.5, -7.0, mv.z) * uReveal;
  }
`;
const FRAG = /* glsl */ `
  uniform vec3 uInk;
  uniform vec3 uAccent;
  uniform vec3 uBack;
  varying float vFilled;
  varying float vFade;
  void main() {
    float r = length(gl_PointCoord - 0.5);
    if (r > 0.5) discard;
    vec3 base = mix(uBack, uInk, 0.35 + 0.65 * vFade);
    vec3 col = mix(base, uAccent, vFilled);
    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }
`;

export default function create(canvas, opts = {}) {
  const rings = [];
  let centre, centreMat, uniforms;

  return sceneBase(canvas, opts, {
    camera: { fov: 30, position: [0, 0.6, 9.5], target: [0, 0, 0] },
    setup(ctx) {
      const count = opts.rings || (ctx.quality === "low" ? 4 : 5);
      uniforms = {
        uSize: { value: opts.dotSize ?? 0.045 }, // world units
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
      for (let i = 0; i < count; i++) {
        const radius = 1.45 + i * 0.42;
        const dots = Math.round(radius * 34);
        const pos = new Float32Array(dots * 3);
        const filled = new Float32Array(dots);
        for (let k = 0; k < dots; k++) {
          const a = (k / dots) * Math.PI * 2;
          pos[k * 3] = Math.cos(a) * radius;
          pos[k * 3 + 2] = Math.sin(a) * radius;
          filled[k] = Math.random() < (opts.filled ?? 0.06) ? 1 : 0;
        }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
        geo.setAttribute("aFilled", new THREE.BufferAttribute(filled, 1));
        const ring = new THREE.Points(geo, mat);
        const pivot = new THREE.Group();
        pivot.rotation.x = 1.12 + (i % 2 ? 0.16 : -0.1) * (i / count);
        pivot.rotation.z = (i - (count - 1) / 2) * 0.17;
        pivot.add(ring);
        group.add(pivot);
        rings.push({ ring, pivot, speed: (0.06 + 0.035 * ((i * 3) % count)) * (i % 2 ? -1 : 1) });
      }
      if (opts.centre !== false) {
        centreMat = new THREE.MeshStandardMaterial({ roughness: 0.55 });
        centre = new THREE.Mesh(new THREE.SphereGeometry(0.78, 64, 32), centreMat);
        group.add(centre);
        ctx.scene.add(new THREE.HemisphereLight(0xffffff, 0x777777, 1.5));
        const key = new THREE.DirectionalLight(0xffffff, 2.2);
        key.position.set(-3, 4, 5);
        ctx.scene.add(key);
      }
    },
    theme(ctx, c) {
      uniforms.uInk.value.copy(c.ink);
      uniforms.uAccent.value.copy(c.accent);
      uniforms.uBack.value.copy(c.bg);
      if (centreMat) centreMat.color.copy(c.ink);
    },
    resize(ctx, w, h) {
      uniforms.uScale.value = (h * ctx.renderer.getPixelRatio() * 0.5) / Math.tan((ctx.camera.fov * Math.PI) / 360);
      ctx.group.scale.setScalar(Math.min(1, (w / h) / 1.15));
    },
    frame(ctx, dt, time) {
      const t = time * (opts.speed ?? 1);
      const intro = ctx.reduced ? 1 : ease.outExpo(clamp01(time / 0.9));
      uniforms.uReveal.value = intro;
      rings.forEach((r, i) => {
        r.ring.rotation.y = t * r.speed + i * 0.6;
        r.ring.scale.setScalar(0.82 + 0.18 * ease.outCubic(clamp01((time * (ctx.reduced ? 99 : 1) - Math.min(i * 0.06, 0.4)) / 0.8)));
      });
      if (centre) centre.scale.setScalar(0.9 + 0.1 * intro);
      ctx.group.rotation.y = ctx.pointer.x * 0.18;
      ctx.group.rotation.x = ctx.pointer.y * 0.1;
    },
  });
}
