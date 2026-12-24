/*
  ribbon-flow: a few wide ribbons travel and turn slowly across the frame, each side a flat
  colour from the palette. Purpose: flow and continuity (a payments rail, a logistics route,
  a music or fashion brand, "things moving through"). Calm: one slow cycle, no glow.

  opts
    count     ribbons (default 5, 3 on low quality)
    speed     time multiplier (default 1)
    width     ribbon width in world units (default 0.42)
  The ribbon shape is computed in the vertex shader, so a frame costs one draw per ribbon.
  Original work for the Cardzo template engine. MIT licence.
*/
import { sceneBase, THREE, viewSize } from "../kit.js";

const VERT = /* glsl */ `
  uniform float uTime;
  uniform float uPhase;
  uniform float uAmp;
  uniform float uWidth;
  uniform float uY;
  uniform float uLength;
  varying vec3 vNormal;
  varying float vU;

  vec3 curve(float u) {
    float t = uTime;
    float x = u * uLength;
    float y = uY + sin(u * 3.1 + t * 0.32 + uPhase) * uAmp + sin(u * 1.4 - t * 0.21 + uPhase * 2.0) * uAmp * 0.55;
    float z = cos(u * 2.2 + t * 0.27 + uPhase) * 0.9;
    return vec3(x, y, z);
  }

  void main() {
    float u = position.x;          // -0.5 .. 0.5 along the ribbon
    float v = position.y;          // -0.5 .. 0.5 across it
    vec3 c = curve(u);
    vec3 tangent = normalize(curve(u + 0.002) - c);
    vec3 n1 = normalize(cross(tangent, vec3(0.0, 0.0, 1.0)));
    vec3 n2 = cross(tangent, n1);
    float a = u * 2.6 + uTime * 0.22 + uPhase;
    vec3 side = n1 * cos(a) + n2 * sin(a);
    vec3 p = c + side * v * uWidth;
    vNormal = normalize(normalMatrix * cross(tangent, side));
    vU = u;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const FRAG = /* glsl */ `
  uniform vec3 uFront;
  uniform vec3 uBack;
  varying vec3 vNormal;
  varying float vU;
  void main() {
    vec3 n = normalize(vNormal) * (gl_FrontFacing ? 1.0 : -1.0);
    vec3 l = normalize(vec3(0.35, 0.7, 0.6));
    float shade = 0.78 + 0.22 * max(dot(n, l), 0.0);
    vec3 col = (gl_FrontFacing ? uFront : uBack) * shade;
    // ends fade into the ground so ribbons never stop on a hard cut
    float endFade = smoothstep(0.5, 0.42, abs(vU));
    gl_FragColor = vec4(col, endFade);
    #include <colorspace_fragment>
  }
`;

export default function create(canvas, opts = {}) {
  const ribbons = [];
  return sceneBase(canvas, opts, {
    camera: { fov: 32, position: [0, 0, 7] },
    setup(ctx) {
      const count = opts.count || (ctx.quality === "low" ? 3 : 5);
      const segments = ctx.quality === "low" ? 140 : 260;
      const geo = new THREE.PlaneGeometry(1, 1, segments, 1);
      const group = new THREE.Group();
      ctx.scene.add(group);
      ctx.group = group;
      for (let i = 0; i < count; i++) {
        const k = count === 1 ? 0.5 : i / (count - 1);
        const mat = new THREE.ShaderMaterial({
          vertexShader: VERT,
          fragmentShader: FRAG,
          side: THREE.DoubleSide,
          transparent: true,
          uniforms: {
            uTime: { value: 0 },
            uPhase: { value: i * 1.37 },
            uAmp: { value: 0.35 + 0.25 * Math.sin(i * 2.1) ** 2 },
            uWidth: { value: (opts.width ?? 0.42) * (0.8 + 0.4 * ((i * 7) % 3) / 2) },
            uY: { value: (k - 0.5) * 1.9 },
            uLength: { value: 9 },
            uFront: { value: new THREE.Color() },
            uBack: { value: new THREE.Color() },
          },
        });
        const mesh = new THREE.Mesh(i === 0 ? geo : geo.clone(), mat);
        mesh.frustumCulled = false;
        mesh.renderOrder = i;
        group.add(mesh);
        ribbons.push(mesh);
      }
    },
    theme(ctx, c) {
      // Pairs of front/back colours, cycling through the palette; the accent appears once.
      const pairs = [
        [c.accent, c.ink],
        [c.ink, c.surface2],
        [c.surface2, c.muted],
        [c.field, c.surface],
        [c.muted, c.ink],
        [c.surface, c.field],
      ];
      ribbons.forEach((m, i) => {
        const [f, b] = pairs[i % pairs.length];
        m.material.uniforms.uFront.value.copy(f);
        m.material.uniforms.uBack.value.copy(b);
      });
    },
    resize(ctx) {
      const v = viewSize(ctx.camera, ctx.camera.position.z);
      const len = Math.max(9, v.width * 1.25);
      for (const m of ribbons) m.material.uniforms.uLength.value = len;
      ctx.group.scale.setScalar(Math.min(1, v.height / 3.2));
    },
    frame(ctx, dt, time) {
      const t = (opts.speed ?? 1) * time;
      for (const m of ribbons) m.material.uniforms.uTime.value = t;
      ctx.group.rotation.x = -0.18 + ctx.pointer.y * 0.08;
      ctx.group.rotation.y = ctx.pointer.x * 0.12;
    },
  });
}
