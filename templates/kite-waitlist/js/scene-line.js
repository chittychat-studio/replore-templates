/*
  scene-line.js: the waitlist, drawn as points. Built on the engine's particle-field-morph
  (same kit, same flat discs, normal blending, no glow), changed for this template:

    - Every point is one place in line. The product's name is made of them.
    - The name fills from left to right, in step with how many first-wave places are taken
      (setProgress(0..1) or opts.fill). It reads like a progress bar you can read as a word.
    - The places not yet taken hang as a faint, loose ghost of the letters, pushed a little
      downwind, so "mostly but not fully filled" reads at a glance.
    - The word sits at the bottom left of the frame (opts.anchor), so a caption in normal flow
      under the figure lines up with the word's left edge.
    - join(): the next free point turns accent, grows a little and flies into the word.
      That point is the visitor.

  opts
    text         the word (default "Kite"); "\n" for two lines
    fill         share of places taken, 0..1 (default 0.84); setProgress() changes it live
    count        points (default 7000, 3600 on low quality)
    duration     seconds for the first fill (default 2.4); timed by the wall clock, so a slow
                 renderer shows the same moment at the same second
    wind         how far downwind the waiting points hang (default 0.16)
    anchor       { left, bottom, width, height }: the word's box as shares of the frame
                 (default { left: 0.08, bottom: 0.1, width: 0.84, height: 0.62 })
  Returns the engine scene object plus join() and setTilt(p) (scroll tips the word back).
  Original work for Cardzo's Kite template. MIT licence.
*/
import { sceneBase, THREE, rasterize, samplePoints, cssFont, viewSize, clamp01, ease } from "../engine/three/kit.js";

const VERT = /* glsl */ `
  attribute vec3 aTarget;
  attribute float aSeed;
  attribute float aRand;
  attribute float aAccent;
  attribute float aYou;
  uniform float uFill;
  uniform float uYou;
  uniform float uTime;
  uniform float uWind;
  uniform float uSize;
  uniform float uScale;
  uniform float uReady;
  uniform vec2 uPointer;
  uniform vec3 uInk;
  uniform vec3 uMuted;
  uniform vec3 uAccent;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    // Waiting: a faint, loose ghost of the seat, pushed a little downwind (to the right) and
    // drifting slowly. Placed points are dense ink, so the open share reads at a glance.
    vec3 ghost = aTarget + vec3(
      0.04 + aRand * uWind + sin(uTime * 0.4 + aRand * 41.0) * 0.035,
      (fract(aRand * 7.31) - 0.5) * 0.16 + cos(uTime * 0.33 + aRand * 23.0) * 0.03,
      (fract(aRand * 3.17) - 0.5) * 0.3
    );
    // Before the word is known, points wait in the loose start cloud.
    ghost = mix(position, ghost, uReady);

    // Placed: once the fill passes this point's seat. The visitor's point waits for uYou.
    float d = clamp((uFill - aSeed) / 0.02, 0.0, 1.0);
    d = mix(d, uYou, aYou);
    d = 1.0 - pow(1.0 - d, 3.0);
    vec3 settled = aTarget + vec3(
      sin(uTime * 0.31 + aRand * 41.0),
      cos(uTime * 0.27 + aRand * 23.0),
      0.0
    ) * 0.003;
    vec3 p = mix(ghost, settled, d);

    // The pointer parts the word a little.
    vec2 diff = p.xy - uPointer;
    p.xy += normalize(diff + 1e-5) * smoothstep(0.3, 0.0, length(diff)) * 0.06 * d;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float size = uSize * mix(0.75, 1.0, d) * mix(1.0, 2.6, aYou);
    gl_PointSize = size * uScale / -mv.z;

    vec3 placed = mix(uInk, uAccent, aAccent);
    vColor = mix(mix(uMuted, placed, d), uAccent, aYou);
    vAlpha = mix(0.25, 1.0, max(d, aYou));
  }
`;

const FRAG = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float r = length(c);
    if (r > 0.5) discard;
    float a = vAlpha * (1.0 - smoothstep(0.42, 0.5, r));
    if (a < 0.01) discard;
    gl_FragColor = vec4(vColor, a);
    #include <colorspace_fragment>
  }
`;

const now = () => (typeof performance !== "undefined" ? performance.now() : Date.now()) / 1000;

export default function create(canvas, opts = {}) {
  let points, material, geometry, n = 0;
  let shape = { w: 1, h: 1 };
  let ready = false;
  let tilt = 0;
  // Fill animation, on the wall clock: from -> to, starting at t0.
  const anim = { from: 0, to: clamp01(opts.fill ?? 0.84), t0: 0, dur: opts.duration ?? 2.4, started: false };
  const you = { on: false, t0: 0, dur: 1.6, index: -1 };
  // The word's box: bottom left of the frame, so the caption under the figure lines up.
  const anchor = { left: 0.08, bottom: 0.1, width: 0.84, height: 0.62, ...(opts.anchor || {}) };

  const base = sceneBase(canvas, opts, {
    camera: { fov: 32, position: [0, 0, 4.6] },
    setup(ctx) {
      n = opts.count || (ctx.quality === "low" ? 3600 : 7000);
      geometry = new THREE.BufferGeometry();
      const start = new Float32Array(n * 3);
      const rand = new Float32Array(n);
      const seed = new Float32Array(n);
      const accent = new Float32Array(n);
      const isYou = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        // Waiting points sit in a wide, shallow band, thicker toward the middle.
        const v = (Math.random() + Math.random() + Math.random()) / 3 - 0.5;
        start[i * 3] = (Math.random() * 2 - 1) * 3;
        start[i * 3 + 1] = v * 2.4;
        start[i * 3 + 2] = (Math.random() - 0.5) * 1.6;
        rand[i] = Math.random();
        seed[i] = 2; // nobody is seated until the word is known
        accent[i] = Math.random() < (opts.accentShare ?? 0.1) ? 1 : 0;
      }
      geometry.setAttribute("position", new THREE.BufferAttribute(start, 3));
      geometry.setAttribute("aTarget", new THREE.BufferAttribute(start.slice(), 3));
      geometry.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
      geometry.setAttribute("aRand", new THREE.BufferAttribute(rand, 1));
      geometry.setAttribute("aAccent", new THREE.BufferAttribute(accent, 1));
      geometry.setAttribute("aYou", new THREE.BufferAttribute(isYou, 1));
      material = new THREE.ShaderMaterial({
        vertexShader: VERT,
        fragmentShader: FRAG,
        transparent: true,
        depthWrite: false,
        uniforms: {
          uFill: { value: 0 },
          uYou: { value: 0 },
          uTime: { value: 0 },
          uWind: { value: opts.wind ?? 0.16 },
          uSize: { value: opts.size ?? 0.014 },
          uScale: { value: 1 },
          uReady: { value: 0 },
          uPointer: { value: new THREE.Vector2(9, 9) },
          uInk: { value: new THREE.Color() },
          uMuted: { value: new THREE.Color() },
          uAccent: { value: new THREE.Color() },
        },
      });
      points = new THREE.Points(geometry, material);
      points.frustumCulled = false;
      ctx.scene.add(points);

      rasterize(
        { text: opts.text || "Kite", font: opts.font || cssFont(canvas) },
        { height: ctx.quality === "low" ? 150 : 210 }
      ).then((img) => {
        if (!geometry) return;
        const target = samplePoints(img, n, { depth: 0.05 });
        let minX = Infinity, maxX = -Infinity;
        for (let i = 0; i < n; i++) { minX = Math.min(minX, target[i * 3]); maxX = Math.max(maxX, target[i * 3]); }
        const w = Math.max(maxX - minX, 0.01);
        // Seats fill from left to right, a little ragged so the edge reads as people, not a wipe.
        const s = geometry.getAttribute("aSeed").array;
        for (let i = 0; i < n; i++) {
          s[i] = clamp01(((target[i * 3] - minX) / w) * 0.96 + Math.random() * 0.04);
        }
        geometry.getAttribute("aSeed").needsUpdate = true;
        geometry.getAttribute("aTarget").array.set(target);
        geometry.getAttribute("aTarget").needsUpdate = true;
        shape = { w, h: 1 };
        ready = true;
        material.uniforms.uReady.value = 1;
        fit(ctx);
        if (!base.running) base.render(0.001);
      });
    },
    theme(ctx, c) {
      material.uniforms.uInk.value.copy(c.ink);
      material.uniforms.uMuted.value.copy(c.muted);
      material.uniforms.uAccent.value.copy(c.accent);
    },
    resize(ctx) {
      material.uniforms.uScale.value = (ctx.height * ctx.renderer.getPixelRatio() * 0.5) / Math.tan((ctx.camera.fov * Math.PI) / 360);
      fit(ctx);
    },
    frame(ctx, dt, time) {
      const u = material.uniforms;
      u.uTime.value = time;
      const t = now();

      // A progress set from outside (setProgress) becomes the new fill target.
      if (ctx.progress > 0 && Math.abs(ctx.progress - anim.to) > 1e-4) {
        anim.from = currentFill(t);
        anim.to = ctx.progress;
        if (anim.started) anim.dur = 1.2;
        anim.t0 = t;
        anim.started = ready;
      }

      if (ctx.reduced) {
        u.uFill.value = ready ? anim.to : 0;
        u.uYou.value = you.on ? 1 : 0;
      } else {
        if (!anim.started && ready && dt > 0) { anim.started = true; anim.t0 = t + 0.25; anim.from = 0; }
        u.uFill.value = ready ? currentFill(t) : 0;
        u.uYou.value = you.on ? ease.outCubic(clamp01((t - you.t0) / you.dur)) : 0;
      }

      if (ctx.pointer.active) {
        const v = viewSize(ctx.camera, ctx.camera.position.z);
        const sc = points.scale.x || 1;
        u.uPointer.value.set(
          ((ctx.pointer.x * v.width) / 2 - points.position.x) / sc,
          ((-ctx.pointer.y * v.height) / 2 - points.position.y) / sc
        );
      }
      points.rotation.y = ctx.pointer.x * 0.1;
      points.rotation.x = ctx.pointer.y * 0.05 - tilt * 0.45; // setTilt: the word tips back as its section scrolls away
    },
  });

  function currentFill(t) {
    if (!anim.started) return 0;
    const k = ease.inOutCubic(clamp01((t - anim.t0) / anim.dur));
    return anim.from + (anim.to - anim.from) * k;
  }

  function fit(ctx) {
    const v = viewSize(ctx.camera, ctx.camera.position.z);
    const s = Math.min((v.width * anchor.width) / shape.w, (v.height * anchor.height) / shape.h);
    points.scale.setScalar(s);
    points.position.set(
      -v.width / 2 + anchor.left * v.width + (shape.w * s) / 2,
      -v.height / 2 + anchor.bottom * v.height + (shape.h * s) / 2,
      0
    );
  }

  /** Scroll progress (0..1) of the hero leaving, from Motion's scroll() in enhance.js. Kept apart from
      setProgress, which is the waitlist fill. */
  base.setTilt = (p) => {
    tilt = clamp01(p);
    if (!base.running) base.render(0.001);
  };

  /** The visitor joined: the next free seat turns accent and flies into the word. */
  base.join = () => {
    if (!geometry || you.on) return;
    const seeds = geometry.getAttribute("aSeed").array;
    const fill = anim.to;
    let best = -1, bestSeed = 2;
    for (let i = 0; i < n; i++) if (seeds[i] >= fill && seeds[i] < bestSeed) { bestSeed = seeds[i]; best = i; }
    if (best < 0) best = 0;
    const flag = geometry.getAttribute("aYou");
    flag.array[best] = 1;
    flag.needsUpdate = true;
    you.on = true;
    you.index = best;
    you.t0 = now() + 0.15;
    if (!base.running) base.render(0.001);
  };

  const dispose = base.dispose.bind(base);
  base.dispose = () => { dispose(); geometry = null; };
  return base;
}
