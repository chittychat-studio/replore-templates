/*
  scene-core.js: the Kepler Nine core, the template's 3D moment.
  A faceted core (an icosahedron in wireframe over a dark solid with an ice cyan rim) sits inside two thin orbit
  rings. Points stream in from the edges and fall into the core: sources being read. The core leans toward the
  pointer and turns away as the hero scrolls off (ctx.progress, fed by Motion's scroll()). Colours come from the theme roles (--ink for the wire, --accent for the rim and the stream).
  Wall-clock timing via sceneBase; one still frame under reduced motion; paused off screen by the runner.
  Original work for Cardzo. MIT licence.
*/
import { sceneBase, THREE, clamp01, ease } from "../engine/three/kit.js";

const RIM_VERT = /* glsl */ `
  varying vec3 vN; varying vec3 vV;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }`;
const RIM_FRAG = /* glsl */ `
  uniform vec3 uBase; uniform vec3 uRim; uniform float uPulse;
  varying vec3 vN; varying vec3 vV;
  void main() {
    float f = pow(1.0 - max(dot(vN, vV), 0.0), 2.4);
    vec3 col = mix(uBase, uRim, clamp(f * (0.9 + 0.3 * uPulse), 0.0, 1.0));
    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }`;
const PT_VERT = /* glsl */ `
  attribute float aSeed; uniform float uTime; uniform float uScale; uniform float uReveal;
  varying float vA;
  void main() {
    float t = fract(aSeed * 7.13 + uTime * (0.08 + aSeed * 0.07));
    // start far out on the given direction, spiral into the centre
    vec3 dir = normalize(position);
    float r = mix(4.6, 0.95, ease(t));
    float a = t * 2.4 * (aSeed > 0.5 ? 1.0 : -1.0);
    mat2 m = mat2(cos(a), -sin(a), sin(a), cos(a));
    vec3 p = dir * r; p.xz = m * p.xz;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (0.03 + 0.03 * aSeed) * uScale / -mv.z;
    vA = smoothstep(0.0, 0.15, t) * (1.0 - smoothstep(0.85, 1.0, t)) * uReveal;
  }`;
const PT_FRAG = /* glsl */ `
  uniform vec3 uCol; varying float vA;
  void main() {
    float d = length(gl_PointCoord - 0.5); if (d > 0.5) discard;
    gl_FragColor = vec4(uCol, vA * (1.0 - d * 1.6));
    #include <colorspace_fragment>
  }`;

export default function create(canvas, opts = {}) {
  let core, wire, wireMat, rimU, ptsU, rings = [], group;
  return sceneBase(canvas, opts, {
    camera: { fov: 32, position: [0, 0.2, 9], target: [0, 0, 0] },
    setup(ctx) {
      group = new THREE.Group(); ctx.scene.add(group);
      const geo = new THREE.IcosahedronGeometry(1.25, 1);
      rimU = { uBase: { value: new THREE.Color() }, uRim: { value: new THREE.Color() }, uPulse: { value: 0 } };
      core = new THREE.Mesh(geo, new THREE.ShaderMaterial({ vertexShader: RIM_VERT, fragmentShader: RIM_FRAG, uniforms: rimU, flatShading: true }));
      group.add(core);
      wireMat = new THREE.LineBasicMaterial({ transparent: true, opacity: 0.85 });
      wire = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.32, 1)), wireMat);
      group.add(wire);
      const inner = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.OctahedronGeometry(0.62, 0)), wireMat);
      group.add(inner); ctx.inner = inner;
      // orbit rings: thin circles of short dashes
      [[2.05, 1.1, 0.2], [2.6, 1.42, -0.35]].forEach(([r, tilt, z]) => {
        const pts = [];
        for (let i = 0; i <= 256; i++) { const a = (i / 256) * Math.PI * 2; pts.push(new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r)); }
        const g = new THREE.BufferGeometry().setFromPoints(pts);
        const m = new THREE.LineDashedMaterial({ dashSize: 0.08, gapSize: 0.06, transparent: true, opacity: 0.55 });
        const l = new THREE.Line(g, m); l.computeLineDistances();
        const pivot = new THREE.Group(); pivot.rotation.x = tilt; pivot.rotation.z = z; pivot.add(l); group.add(pivot);
        // one bright marker riding each ring
        const dot = new THREE.Mesh(new THREE.SphereGeometry(0.055, 16, 8), new THREE.MeshBasicMaterial());
        pivot.add(dot);
        rings.push({ l, m, pivot, dot, r, speed: r < 2.3 ? 0.35 : -0.22 });
      });
      // the stream of sources
      const n = ctx.quality === "low" ? 220 : 520;
      const pos = new Float32Array(n * 3), seed = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        const u = Math.random() * 2 - 1, th = Math.random() * Math.PI * 2, s = Math.sqrt(1 - u * u);
        pos.set([s * Math.cos(th), u * 0.55, s * Math.sin(th)], i * 3); seed[i] = Math.random();
      }
      const pg = new THREE.BufferGeometry();
      pg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      pg.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
      ptsU = { uTime: { value: 0 }, uScale: { value: 1 }, uReveal: { value: 0 }, uCol: { value: new THREE.Color() } };
      const vs = PT_VERT.replace("void main() {", "float ease(float x){ return 1.0 - pow(1.0 - x, 2.2); }\nvoid main() {");
      const pts = new THREE.Points(pg, new THREE.ShaderMaterial({ vertexShader: vs, fragmentShader: PT_FRAG, uniforms: ptsU, transparent: true, depthWrite: false }));
      group.add(pts);
    },
    theme(ctx, c) {
      rimU.uBase.value.copy(c.bg).lerp(c.surface, 0.6);
      rimU.uRim.value.copy(c.accent);
      wireMat.color.copy(c.ink);
      ptsU.uCol.value.copy(c.accent);
      rings.forEach((r) => { r.m.color.copy(c.ink); r.dot.material.color.copy(c.accent); });
    },
    resize(ctx, w, h) {
      ptsU.uScale.value = (h * ctx.renderer.getPixelRatio() * 0.5) / Math.tan((ctx.camera.fov * Math.PI) / 360);
      group.scale.setScalar(Math.min(1, (w / h) / 0.9));
    },
    frame(ctx, dt, time) {
      const intro = ctx.reduced ? 1 : ease.outExpo(clamp01(time / 1.1));
      const t = ctx.reduced ? 2.4 : time;
      group.scale.setScalar(Math.min(1, (ctx.width / ctx.height) / 0.9) * (0.86 + 0.14 * intro));
      core.rotation.y = t * 0.16; core.rotation.x = 0.35 + Math.sin(t * 0.3) * 0.08;
      wire.rotation.copy(core.rotation);
      ctx.inner.rotation.y = -t * 0.4; ctx.inner.rotation.z = t * 0.2;
      rimU.uPulse.value = 0.5 + 0.5 * Math.sin(t * 1.6);
      ptsU.uTime.value = t; ptsU.uReveal.value = intro;
      wireMat.opacity = 0.85 * intro;
      rings.forEach((r) => {
        const a = t * r.speed;
        r.dot.position.set(Math.cos(a) * r.r, 0, Math.sin(a) * r.r);
        r.m.opacity = 0.55 * intro;
      });
      // scroll: as the hero leaves, the core turns away and sinks (ctx.progress 0..1 from Motion's scroll())
      const sp = ctx.progress || 0;
      group.rotation.y = ctx.pointer.x * 0.35 + sp * 0.9;
      group.rotation.x = -ctx.pointer.y * 0.2 + sp * 0.35;
      group.position.y = -sp * 0.6;
    },
  });
}
