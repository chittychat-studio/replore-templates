/*
  particle-field-morph: a loose field of points assembles into a word or a mark.
  Purpose: the product's name or logo forming out of scattered parts (an AI tool, a studio
  wordmark, a launch). The word is drawn in the page's own display face.

  opts
    text        word to form (default "Studio"); "\n" for two lines
    font        { family, weight, stretch } (default: the page's --font-display tokens)
    path        SVG path data (string or array) instead of text; viewBox [x, y, w, h] with it
    count       number of points (default 9000, 4500 on low quality)
    mode        "auto" (assemble once when first started, then breathe) or "scroll"
                (assembly follows setProgress(0..1), for a pinned story)
    duration    seconds for the auto assembly (default 1.2, wall clock)
    accentShare share of points in the accent colour (default 0.14)
  Points are flat discs with normal blending: no additive glow.
  Original work for the Cardzo template engine. MIT licence.
*/
import { sceneBase, THREE, rasterize, samplePoints, cssFont, viewSize, clamp01, ease } from "../kit.js";

const VERT = /* glsl */ `
  attribute vec3 aTarget;
  attribute float aSeed;
  attribute float aAccent;
  uniform float uProgress;
  uniform float uTime;
  uniform float uSize;
  uniform float uScale;
  uniform vec2 uPointer;
  uniform vec3 uInk;
  uniform vec3 uAccent;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = clamp(uProgress * 1.4 - aSeed * 0.4, 0.0, 1.0);
    d = 1.0 - pow(1.0 - d, 3.0);
    vec3 drift = vec3(
      sin(uTime * 0.31 + aSeed * 41.0),
      cos(uTime * 0.27 + aSeed * 23.0),
      sin(uTime * 0.23 + aSeed * 17.0)
    );
    vec3 p = mix(position + drift * 0.08, aTarget, d);
    p += drift * 0.0045 * d;
    // the pointer parts the formed word a little
    vec2 diff = p.xy - uPointer;
    float dist = length(diff);
    p.xy += normalize(diff + 1e-5) * smoothstep(0.32, 0.0, dist) * 0.07 * d;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * uScale / -mv.z * mix(1.5, 1.0, d);
    vColor = mix(uInk, uAccent, aAccent);
    vAlpha = mix(0.45, 1.0, d);
  }
`;

const FRAG = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float r = length(c);
    if (r > 0.5) discard;
    float edge = 1.0 - smoothstep(0.42, 0.5, r);
    gl_FragColor = vec4(vColor, vAlpha * edge);
    #include <colorspace_fragment>
  }
`;

export default function create(canvas, opts = {}) {
  let points, material, geometry, shape = { w: 1, h: 1 };
  let started = false, assembleStart = 0, ready = false;

  const base = sceneBase(canvas, opts, {
    camera: { fov: 35, position: [0, 0, 4.4] },
    deferReady: true, // the word is sampled from the web font; the still stays up until then
    setup(ctx) {
      const n = opts.count || (ctx.quality === "low" ? 4500 : 9000);
      geometry = new THREE.BufferGeometry();
      const start = new Float32Array(n * 3);
      const seed = new Float32Array(n);
      const accent = new Float32Array(n);
      const share = opts.accentShare ?? 0.14;
      for (let i = 0; i < n; i++) {
        // A wide, shallow cloud, denser toward the middle.
        const r = Math.pow(Math.random(), 0.6);
        const a = Math.random() * Math.PI * 2;
        start[i * 3] = Math.cos(a) * r * 2.6;
        start[i * 3 + 1] = Math.sin(a) * r * 1.5;
        start[i * 3 + 2] = (Math.random() - 0.5) * 2.2;
        seed[i] = Math.random();
        accent[i] = Math.random() < share ? 1 : 0;
      }
      geometry.setAttribute("position", new THREE.BufferAttribute(start, 3));
      geometry.setAttribute("aTarget", new THREE.BufferAttribute(start.slice(), 3));
      geometry.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
      geometry.setAttribute("aAccent", new THREE.BufferAttribute(accent, 1));
      material = new THREE.ShaderMaterial({
        vertexShader: VERT,
        fragmentShader: FRAG,
        transparent: true,
        depthWrite: false,
        uniforms: {
          uProgress: { value: 0 },
          uTime: { value: 0 },
          uSize: { value: opts.size ?? 0.013 }, // world units
          uScale: { value: 1 },
          uPointer: { value: new THREE.Vector2(9, 9) },
          uInk: { value: new THREE.Color() },
          uAccent: { value: new THREE.Color() },
        },
      });
      points = new THREE.Points(geometry, material);
      points.frustumCulled = false;
      ctx.scene.add(points);

      // Build the target shape (async: waits for the web font).
      const source = opts.path
        ? { path: opts.path, viewBox: opts.viewBox }
        : { text: opts.text || "Studio", font: opts.font || cssFont(canvas) };
      rasterize(source, { height: ctx.quality === "low" ? 140 : 200 }).then((img) => {
        if (!geometry) return;
        const target = samplePoints(img, n, { depth: 0.06 });
        let minX = 0, maxX = 0;
        for (let i = 0; i < n; i++) { minX = Math.min(minX, target[i * 3]); maxX = Math.max(maxX, target[i * 3]); }
        shape = { w: maxX - minX, h: 1 };
        geometry.getAttribute("aTarget").array.set(target);
        geometry.getAttribute("aTarget").needsUpdate = true;
        ready = true;
        fit(ctx);
        if (!base.running) base.render(0.001);
        ctx.ready();
      }, () => ctx.ready());
    },
    theme(ctx, c) {
      material.uniforms.uInk.value.copy(c.ink);
      material.uniforms.uAccent.value.copy(c.accent);
    },
    resize(ctx) {
      material.uniforms.uScale.value = (ctx.height * ctx.renderer.getPixelRatio() * 0.5) / Math.tan((ctx.camera.fov * Math.PI) / 360);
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
      // Pointer in the plane of the word, in the word's local units.
      if (ctx.pointer.active) {
        const v = viewSize(ctx.camera, ctx.camera.position.z);
        const s = points.scale.x || 1;
        u.uPointer.value.set((ctx.pointer.x * v.width) / 2 / s, (-ctx.pointer.y * v.height) / 2 / s);
      }
      points.rotation.y = ctx.pointer.x * 0.12 + Math.sin(time * 0.2) * 0.04 * (1 - p);
      points.rotation.x = ctx.pointer.y * 0.06;
    },
  });

  function fit(ctx) {
    const v = viewSize(ctx.camera, ctx.camera.position.z);
    const s = Math.min((v.width * 0.84) / Math.max(shape.w, 0.01), (v.height * 0.62) / shape.h);
    points.scale.setScalar(s);
  }

  const dispose = base.dispose.bind(base);
  base.dispose = () => { dispose(); geometry = null; };
  return base;
}
