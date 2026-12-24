/*
  wave-grid: a field of dots on a plane, lifted by two slow interfering swells; the crests
  take the accent, and the pointer drops a ripple where it passes. Purpose: signal and data
  (audio, telecoms, analytics, sensors, finance), or a calm surface under a hero line.

  opts
    cols, rows  grid size (default 140 x 90; 90 x 56 on low quality)
    amplitude   wave height (default 0.32)
    speed       time multiplier (default 1)
  All motion is in the vertex shader; the CPU only updates a few uniforms per frame.
  Original work for the Cardzo template engine. MIT licence.
*/
import { sceneBase, THREE, clamp01, ease } from "../kit.js";

const VERT = /* glsl */ `
  uniform float uTime;
  uniform float uAmp;
  uniform float uSize;
  uniform float uScale;
  uniform float uReveal;
  uniform vec3 uRipple;      // x, z of the last pointer point, and its age in seconds
  varying float vH;
  varying float vDepth;
  void main() {
    vec3 p = position;
    float d1 = length(p.xz - vec2(-6.0, -4.0));
    float d2 = length(p.xz - vec2(7.0, -9.0));
    float h = sin(d1 * 0.9 - uTime * 0.9) * 0.55 + sin(d2 * 0.7 - uTime * 0.7) * 0.45;
    float rd = length(p.xz - uRipple.xy);
    float age = uRipple.z;
    h += sin(rd * 3.2 - age * 5.0) * exp(-rd * 0.55) * exp(-age * 0.9) * 0.9;
    p.y += h * uAmp * uReveal;
    vH = h;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * uScale / -mv.z;
  }
`;
const FRAG = /* glsl */ `
  uniform vec3 uInk;
  uniform vec3 uAccent;
  uniform vec3 uBg;
  varying float vH;
  varying float vDepth;
  void main() {
    float r = length(gl_PointCoord - 0.5);
    if (r > 0.5) discard;
    vec3 col = mix(uInk, uAccent, smoothstep(0.55, 0.95, vH));
    // far rows settle into the ground colour instead of a hard horizon
    col = mix(col, uBg, smoothstep(9.0, 22.0, vDepth));
    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }
`;

export default function create(canvas, opts = {}) {
  let uniforms, points;
  const ray = new THREE.Raycaster();
  const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const hit = new THREE.Vector3();
  let rippleAge = 99, lastPX = 0, lastPY = 0;

  return sceneBase(canvas, opts, {
    camera: { fov: 34, position: [0, 3.2, 9.5], target: [0, -0.4, -2] },
    setup(ctx) {
      const low = ctx.quality === "low";
      const cols = opts.cols || (low ? 90 : 140);
      const rows = opts.rows || (low ? 56 : 90);
      const W = 26, D = 18;
      const pos = new Float32Array(cols * rows * 3);
      let k = 0;
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
        pos[k++] = (i / (cols - 1) - 0.5) * W;
        pos[k++] = 0;
        pos[k++] = (j / (rows - 1)) * -D + 4;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      uniforms = {
        uTime: { value: 0 },
        uAmp: { value: opts.amplitude ?? 0.32 },
        uSize: { value: opts.dotSize ?? 0.05 },
        uScale: { value: 1 },
        uReveal: { value: 1 },
        uRipple: { value: new THREE.Vector3(0, 0, 99) },
        uInk: { value: new THREE.Color() },
        uAccent: { value: new THREE.Color() },
        uBg: { value: new THREE.Color() },
      };
      points = new THREE.Points(geo, new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms }));
      points.frustumCulled = false;
      ctx.scene.add(points);
    },
    theme(ctx, c) {
      uniforms.uInk.value.copy(c.ink);
      uniforms.uAccent.value.copy(c.accent);
      uniforms.uBg.value.copy(c.bg);
    },
    resize(ctx, w, h) {
      uniforms.uScale.value = (h * ctx.renderer.getPixelRatio() * 0.5) / Math.tan((ctx.camera.fov * Math.PI) / 360);
    },
    frame(ctx, dt, time) {
      uniforms.uTime.value = time * (opts.speed ?? 1);
      uniforms.uReveal.value = ctx.reduced ? 1 : 0.3 + 0.7 * ease.outCubic(clamp01(time / 0.9));
      // A new ripple where the pointer crosses the plane, at most a few times a second.
      const p = ctx.pointer;
      rippleAge += dt;
      if (p.active && Math.hypot(p.x - lastPX, p.y - lastPY) > 0.08 && rippleAge > 0.35) {
        const rect = canvas.getBoundingClientRect();
        const nx = ((p.x + 1) / 2 * innerWidth - rect.left) / rect.width * 2 - 1;
        const ny = -(((p.y + 1) / 2 * innerHeight - rect.top) / rect.height * 2 - 1);
        if (Math.abs(nx) <= 1 && Math.abs(ny) <= 1) {
          ray.setFromCamera({ x: nx, y: ny }, ctx.camera);
          if (ray.ray.intersectPlane(plane, hit)) { uniforms.uRipple.value.set(hit.x, hit.z, 0); rippleAge = 0; }
        }
        lastPX = p.x; lastPY = p.y;
      }
      uniforms.uRipple.value.z = rippleAge;
      ctx.camera.position.x = p.x * 0.6;
      ctx.camera.lookAt(ctx.target);
    },
  });
}
