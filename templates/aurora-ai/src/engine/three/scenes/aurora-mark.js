/*
  aurora-mark: a scattered field of points assembles into a mark set as a printed halftone.
  Written for the Aurora template on top of the engine kit (a sibling of particle-field-morph).

  What makes it read as a mark rather than noise:
    - the shape is sampled on a hexagonal lattice (the most even packing there is), so at rest
      the points sit in clean rows like a halftone screen, with no clumps and no gaps;
    - one colour family: the body in a base tone, the inner point one tonal step away. On a
      light ground the base is a deep green (the light accent is too pale to hold a silhouette);
      on a dark ground it is the accent itself;
    - round points with an anti-aliased edge, sized to about 80% of the lattice pitch;
    - motion only while assembling (a sweep from left to right, each point easing in from the
      cloud) and a slow, very small drift after. No pointer effects.

  opts
    paths       SVG path data for the body (array), filled
    dotPath     SVG path data drawn in the step tone (optional)
    viewBox     [x, y, w, h] of the paths
    count       about how many points to place (default 4200, 2600 on low quality)
    fill        share of the figure width the mark spans (default 0.94)
    top         share of the figure height left above the mark (default 0.04)
    mode        "auto" (assemble once on start) or "scroll" (follows setProgress 0..1)
    duration    seconds for the auto assembly (default 1.2, wall clock)
  Original work for the Cardzo template engine. MIT licence.
*/
import { sceneBase, THREE, viewSize, clamp01, ease, lightness } from "../kit.js";

const VERT = /* glsl */ `
  attribute vec3 aTarget;
  attribute float aSeed;
  attribute float aTone;
  uniform float uProgress;
  uniform float uTime;
  uniform float uSize;
  uniform float uScale;
  uniform vec3 uBase;
  uniform vec3 uStep;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vPx;
  void main() {
    // A sweep: points on the left arrive first, with a little randomness inside the sweep.
    float d = clamp(uProgress * 1.6 - aSeed * 0.6, 0.0, 1.0);
    d = 1.0 - pow(1.0 - d, 3.0);
    vec3 wander = vec3(
      sin(uTime * 0.21 + aSeed * 37.0),
      cos(uTime * 0.17 + aSeed * 53.0),
      0.0
    );
    vec3 p = mix(position + wander * 0.06, aTarget, d);
    p += wander * 0.0011 * d; // the gentle drift at rest
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float px = uSize * uScale / -mv.z * mix(0.55, 1.0, d);
    gl_PointSize = px;
    vPx = px;
    vColor = mix(uBase, uStep, aTone);
    vAlpha = mix(0.35, 1.0, d);
  }
`;

const FRAG = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  varying float vPx;
  void main() {
    float r = length(gl_PointCoord - 0.5);
    float aa = 1.0 / max(vPx, 1.0);
    float edge = 1.0 - smoothstep(0.5 - aa * 1.2, 0.5, r);
    if (edge <= 0.0) discard;
    gl_FragColor = vec4(vColor, vAlpha * edge);
    #include <colorspace_fragment>
  }
`;

/** Draw body and dot into one canvas: body in red, dot in green. */
function raster(paths, dotPath, viewBox, height) {
  const [vx, vy, vw, vh] = viewBox;
  const s = height / vh;
  const cv = document.createElement("canvas");
  cv.width = Math.ceil(vw * s);
  cv.height = Math.ceil(vh * s);
  const g = cv.getContext("2d", { willReadFrequently: true });
  g.scale(s, s);
  g.translate(-vx, -vy);
  g.fillStyle = "#ff0000";
  for (const d of paths) g.fill(new Path2D(d));
  if (dotPath) {
    g.fillStyle = "#00ff00";
    g.fill(new Path2D(dotPath));
  }
  return g.getImageData(0, 0, cv.width, cv.height);
}

/** Hexagonal lattice inside the shape. Returns { points: [x, y, tone][], pitch } in shape units (height 1). */
function lattice(img, target) {
  const { width: w, height: h, data } = img;
  let filled = 0;
  for (let i = 3; i < data.length; i += 4) if (data[i] > 127) filled++;
  const pitch = Math.max(1.5, Math.sqrt(filled / (Math.max(target, 50) * 0.866)));
  const rowH = pitch * 0.866;
  const out = [];
  let row = 0;
  for (let y = rowH / 2; y < h; y += rowH, row++) {
    const off = row % 2 ? pitch / 2 : 0;
    for (let x = pitch / 2 + off; x < w; x += pitch) {
      const k = (Math.floor(y) * w + Math.floor(x)) * 4;
      if (data[k + 3] <= 127) continue;
      const tone = data[k + 1] > 127 && data[k] < 128 ? 1 : 0;
      out.push([x, y, tone]);
    }
  }
  const scale = 1 / h;
  return {
    points: out.map(([x, y, t]) => [(x - w / 2) * scale, -(y - h / 2) * scale, t]),
    pitch: pitch * scale,
    aspect: w / h,
  };
}

const srgb = (c) => c.clone().convertLinearToSRGB();
const toLinear = (c) => c.convertSRGBToLinear();
function mixSRGB(a, b, t) {
  return toLinear(srgb(a).lerp(srgb(b), t));
}

export default function create(canvas, opts = {}) {
  let points, material, geometry;
  let shape = { aspect: 1.875 };
  let ready = false, started = false, assembleStart = 0;

  const base = sceneBase(canvas, opts, {
    camera: { fov: 30, position: [0, 0, 5] },
    setup(ctx) {
      const target = opts.count || (ctx.quality === "low" ? 2600 : 4200);
      const max = Math.ceil(target * 1.35);
      geometry = new THREE.BufferGeometry();
      const start = new Float32Array(max * 3);
      const seed = new Float32Array(max);
      for (let i = 0; i < max; i++) {
        // A wide, shallow cloud, denser toward the middle.
        const r = Math.pow(Math.random(), 0.6);
        const a = Math.random() * Math.PI * 2;
        start[i * 3] = Math.cos(a) * r * 1.2;
        start[i * 3 + 1] = Math.sin(a) * r * 0.7;
        start[i * 3 + 2] = (Math.random() - 0.5) * 1.2;
        seed[i] = Math.random();
      }
      geometry.setAttribute("position", new THREE.BufferAttribute(start, 3));
      geometry.setAttribute("aTarget", new THREE.BufferAttribute(new Float32Array(max * 3), 3));
      geometry.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
      geometry.setAttribute("aTone", new THREE.BufferAttribute(new Float32Array(max), 1));
      geometry.setDrawRange(0, 0);
      material = new THREE.ShaderMaterial({
        vertexShader: VERT,
        fragmentShader: FRAG,
        transparent: true,
        depthWrite: false,
        depthTest: false,
        uniforms: {
          uProgress: { value: 0 },
          uTime: { value: 0 },
          uSize: { value: 0.01 },
          uScale: { value: 1 },
          uBase: { value: new THREE.Color() },
          uStep: { value: new THREE.Color() },
        },
      });
      points = new THREE.Points(geometry, material);
      points.frustumCulled = false;
      ctx.scene.add(points);

      const img = raster(opts.paths || [], opts.dotPath, opts.viewBox || [0, 0, 100, 100], ctx.quality === "low" ? 220 : 320);
      const lat = lattice(img, target);
      const n = Math.min(lat.points.length, max);
      const tgt = geometry.getAttribute("aTarget").array;
      const tone = geometry.getAttribute("aTone").array;
      const sd = geometry.getAttribute("aSeed").array;
      // Each lattice point takes a target, a tone (body or inner point) and a sweep order.
      for (let i = 0; i < n; i++) {
        const [x, y, t] = lat.points[i];
        tgt[i * 3] = x;
        tgt[i * 3 + 1] = y;
        tgt[i * 3 + 2] = 0;
        tone[i] = t;
        // Sweep order: mostly left to right, a little random.
        const xn = (x / lat.aspect) + 0.5;
        sd[i] = clamp01(xn * 0.75 + sd[i] * 0.25);
      }
      geometry.getAttribute("aTarget").needsUpdate = true;
      geometry.getAttribute("aTone").needsUpdate = true;
      geometry.getAttribute("aSeed").needsUpdate = true;
      geometry.setDrawRange(0, n);
      shape = { aspect: lat.aspect };
      material.uniforms.uSize.value = lat.pitch * 0.82;
      ready = true;
    },
    theme(ctx, c) {
      const light = lightness(c.bg) > 0.5;
      const u = material.uniforms;
      if (light) {
        // The light accent is too pale to carry a silhouette on a light ground: deepen it.
        u.uBase.value.copy(mixSRGB(c.accent, c.ink, 0.5));
        u.uStep.value.copy(c.accent);
      } else {
        u.uBase.value.copy(c.accent);
        u.uStep.value.copy(mixSRGB(c.accent, c.ink, 0.55));
      }
    },
    resize(ctx) {
      fit(ctx);
    },
    frame(ctx, dt, time) {
      const u = material.uniforms;
      u.uTime.value = time;
      let p;
      if (opts.mode === "scroll") p = ctx.progress;
      else if (ctx.reduced) p = ready ? 1 : 0;
      else {
        if (!started && ready && dt > 0) { started = true; assembleStart = time; }
        p = started ? ease.inOutCubic(clamp01((time - assembleStart) / (opts.duration ?? 1.2))) : 0;
      }
      u.uProgress.value = p;
      // A slow sway while loose, nothing once formed.
      points.rotation.y = Math.sin(time * 0.25) * 0.05 * (1 - p);
    },
  });

  function fit(ctx) {
    const v = viewSize(ctx.camera, ctx.camera.position.z);
    const fill = opts.fill ?? 0.94;
    const top = opts.top ?? 0.04;
    const s = Math.min((v.width * fill) / shape.aspect, v.height * (1 - top * 2));
    points.scale.setScalar(s);
    // Sit the mark at the top of the figure, leaving `top` above it.
    points.position.y = v.height / 2 - v.height * top - s / 2;
    // Pixels per shape unit at the camera distance; uSize (the point diameter) is in shape units.
    material.uniforms.uScale.value = (ctx.height * ctx.renderer.getPixelRatio() * 0.5) / Math.tan((ctx.camera.fov * Math.PI) / 360) * s;
  }

  const dispose = base.dispose.bind(base);
  base.dispose = () => { dispose(); geometry = null; };
  return base;
}
