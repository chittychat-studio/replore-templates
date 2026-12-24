/*
  scene-wave-mark.js: the hero's signature moment. The engine's wave-grid field (a dot plane on
  two interfering swells, rippling under the pointer), with the developer's initials carried
  in it: the dots inside the letters sit a little higher, a little larger and in the accent, so
  the mark floats in the swell like a buoy and the ripples pass through it.

  On load the field rises from flat, then the initials surface (about 2.4 s in all). After
  that the only motion is the swell itself and the pointer's ripples. Under reduced motion
  the runner draws one finished frame and nothing moves.

  opts (all optional)
    initials     the letters to carry (default "NR")
    fontFamily   CSS font-family for the letters (default: the page's --font-display)
    markX, markZ centre of the mark on the plane (default 2.9, 0)
    markWidth    width of the mark in plane units (default 5.6)
    markStretch  depth stretch that undoes the camera's foreshortening (default 2.4)
    amplitude, speed, dotSize   as in engine/three/scenes/wave-grid.js

  Built on the engine kit (engine/three/kit.js); loaded by js/enhance.js through the engine
  runner, which handles lazy loading, pausing off screen, the DPR cap and the fallback image.
  Original work for the Cardzo folio-dev template. MIT licence.
*/
import { sceneBase, THREE, clamp01, ease, rasterize } from "../engine/three/kit.js";

const VERT = /* glsl */ `
  attribute float aMark;
  uniform float uTime;
  uniform float uAmp;
  uniform float uSize;
  uniform float uScale;
  uniform float uReveal;
  uniform float uMarkReveal;
  uniform float uMarkLift;
  uniform vec3 uRipple;      // x, z of the last pointer point, and its age in seconds
  varying float vH;
  varying float vDepth;
  varying float vMark;
  void main() {
    vec3 p = position;
    float d1 = length(p.xz - vec2(-6.0, -4.0));
    float d2 = length(p.xz - vec2(7.0, -9.0));
    float h = sin(d1 * 0.9 - uTime * 0.9) * 0.55 + sin(d2 * 0.7 - uTime * 0.7) * 0.45;
    float rd = length(p.xz - uRipple.xy);
    float age = uRipple.z;
    h += sin(rd * 3.2 - age * 5.0) * exp(-rd * 0.55) * exp(-age * 0.9) * 0.9;
    float m = aMark * uMarkReveal;
    p.y += h * uAmp * uReveal + m * uMarkLift;
    vH = h;
    vMark = m;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * uScale / -mv.z * (1.0 + 0.5 * m);
  }
`;

const FRAG = /* glsl */ `
  uniform vec3 uInk;
  uniform vec3 uAccent;
  uniform vec3 uBg;
  varying float vH;
  varying float vDepth;
  varying float vMark;
  void main() {
    float r = length(gl_PointCoord - 0.5);
    if (r > 0.5) discard;
    float crest = smoothstep(0.3, 0.95, vH);
    vec3 col = mix(uBg, uInk, 0.38 + 0.42 * crest);
    col = mix(col, uAccent, vMark);
    // far rows settle into the ground colour instead of a hard horizon
    col = mix(col, uBg, smoothstep(9.0, 22.0, vDepth));
    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }
`;

/** Alpha of the rasterised initials, sampled softly (3 x 3), at u, v in 0..1. */
function makeSampler(img) {
  const { width: w, height: h, data } = img;
  let minX = w, maxX = 0, minY = h, maxY = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (data[(y * w + x) * 4 + 3] > 96) {
      if (x < minX) minX = x; if (x > maxX) maxX = x;
      if (y < minY) minY = y; if (y > maxY) maxY = y;
    }
  }
  if (maxX <= minX || maxY <= minY) return { aspect: 1, at: () => 0 };
  const bw = maxX - minX + 1, bh = maxY - minY + 1;
  const a = (x, y) => (x < 0 || y < 0 || x >= w || y >= h ? 0 : data[(y * w + x) * 4 + 3] / 255);
  const step = Math.max(1, Math.round(bh / 60));
  return {
    aspect: bw / bh,
    at(u, v) {
      if (u < 0 || u > 1 || v < 0 || v > 1) return 0;
      const px = Math.round(minX + u * (bw - 1)), py = Math.round(minY + v * (bh - 1));
      let s = 0;
      for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) s += a(px + i * step, py + j * step);
      return s / 9;
    },
  };
}

export default async function create(canvas, opts = {}) {
  const initials = String(opts.initials || "NR").slice(0, 3);
  const family = opts.fontFamily
    || (typeof getComputedStyle !== "undefined" && getComputedStyle(document.documentElement).getPropertyValue("--font-display").trim())
    || "system-ui, sans-serif";
  let sampler = { aspect: 1, at: () => 0 };
  try {
    const img = await rasterize({ text: initials, font: { family, weight: 700 } }, { height: 240, padding: 12 });
    sampler = makeSampler(img);
  } catch {
    /* no canvas text: the field still runs, without the mark */
  }

  let uniforms;
  const ray = new THREE.Raycaster();
  const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const hit = new THREE.Vector3();
  let rippleAge = 99, lastPX = 0, lastPY = 0;

  return sceneBase(canvas, opts, {
    camera: { fov: 34, position: [0, 3.2, 9.5], target: [0, -1.0, -2] },
    setup(ctx) {
      const low = ctx.quality === "low";
      const cols = opts.cols || (low ? 110 : 180);
      const rows = opts.rows || (low ? 68 : 110);
      const W = 26, D = 20;
      const mx = opts.markX ?? 2.9, mz = opts.markZ ?? 0;
      const mw = opts.markWidth ?? 5.6;
      const md = (mw / sampler.aspect) * (opts.markStretch ?? 2.4);
      const pos = new Float32Array(cols * rows * 3);
      const mark = new Float32Array(cols * rows);
      let k = 0, n = 0;
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
        const x = (i / (cols - 1) - 0.5) * W;
        const z = (j / (rows - 1)) * -D + 6;
        pos[k++] = x; pos[k++] = 0; pos[k++] = z;
        // u runs left to right; v runs from the far edge (top of the letters) to the near edge
        mark[n++] = sampler.at((x - (mx - mw / 2)) / mw, (z - (mz - md / 2)) / md);
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      geo.setAttribute("aMark", new THREE.BufferAttribute(mark, 1));
      uniforms = {
        uTime: { value: 0 },
        uAmp: { value: opts.amplitude ?? 0.32 },
        uSize: { value: opts.dotSize ?? 0.05 },
        uScale: { value: 1 },
        uReveal: { value: 1 },
        uMarkReveal: { value: 1 },
        uMarkLift: { value: opts.markLift ?? 0.2 },
        uRipple: { value: new THREE.Vector3(0, 0, 99) },
        uInk: { value: new THREE.Color() },
        uAccent: { value: new THREE.Color() },
        uBg: { value: new THREE.Color() },
      };
      const points = new THREE.Points(geo, new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms }));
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
      // Wall-clock intro, done within 1.2s: the field starts with some relief, the mark follows.
      uniforms.uReveal.value = ctx.reduced ? 1 : 0.3 + 0.7 * ease.outCubic(clamp01(time / 0.9));
      uniforms.uMarkReveal.value = ctx.reduced ? 1 : ease.outCubic(clamp01((time - 0.25) / 0.9));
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
      ctx.camera.position.x = p.x * 0.6 - ctx.progress * 1.6; // setProgress: Motion scroll glides the camera along the field
      ctx.camera.lookAt(ctx.target);
    },
  });
}
