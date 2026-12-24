/*
  shield-grid: the hero's signature scene. The engine's wave-grid, made into a picture of the
  job: the dot field is the network being watched, two slow swells are ordinary traffic, and
  every few seconds a probe ring travels out across the open field. Inside the shield-shaped
  zone (the protected estate) the dots sit level on a raised plateau and do not move; the rim
  is drawn in the accent and swells where a ring breaks on it. About one dot in twenty inside
  the zone is an accent mark: a watched endpoint.

  On load the plateau rises and the rim closes from the point to the top edge (1.8 s, wall
  clock, so a slow renderer shows the same timing). A fine pointer drops a ripple on the open
  field; the zone holds still under it too. Under reduced motion the runner draws one still
  frame: the same picture as the SVG fallback, one ring about to break on the left edge.

  opts (besides the engine's quality, maxDpr, colors, reducedMotion)
    speed     time multiplier for the swells (default 1)
    interval  seconds between probe rings (default 2.6)

  Points only, one draw call, no lights, no glow. Geometry is shared with the fallback picture
  through ./shield-plan.js.
  Original work for Cardzo, adapted from the engine's three/scenes/wave-grid.js.
  MIT licence.
*/
import { sceneBase, THREE, clamp01, ease } from "../engine/three/kit.js";
import { FIELD, SHIELD, CAMERA, LOOK, RING, PROBES, STILL_PROBE, isMark } from "./shield-plan.js";

const SLOTS = 4;

const VERT = /* glsl */ `
  attribute float aMark;
  uniform float uTime;
  uniform float uAmp;
  uniform float uPlateau;
  uniform float uSize;
  uniform float uScale;
  uniform float uReveal;
  uniform float uHalfW;
  uniform vec4 uShield;      // cx, zTop, zTip, half width
  uniform vec2 uShape;       // shoulder, rim width
  uniform vec4 uRing;        // speed, width, fade, lift
  uniform vec3 uProbe[${SLOTS}];   // x, z, age (age > 50 means the slot is empty)
  uniform vec3 uRipple;      // pointer ripple: x, z, age
  varying float vRole;       // 0 open field, 1 rim, 2 inside
  varying float vTone;
  varying float vMark;
  varying float vDepth;
  varying float vEdge;
  varying vec2 vNdc;

  float halfWidth(float t) {
    if (t <= uShape.x) return uShield.w;
    float u = (t - uShape.x) / (1.0 - uShape.x);
    return uShield.w * (1.0 - u * u);
  }
  float shieldD(vec2 q) {
    float t = (q.y - uShield.y) / (uShield.z - uShield.y);
    float dx = abs(q.x - uShield.x) - halfWidth(clamp(t, 0.0, 1.0));
    float dz = max(uShield.y - q.y, q.y - uShield.z);
    return max(dx, dz);
  }
  float ring(vec2 q, vec3 pr) {
    if (pr.z > 50.0) return 0.0;
    float k = (length(q - pr.xy) - pr.z * uRing.x) / uRing.y;
    return exp(-k * k) * exp(-pr.z * uRing.z);
  }

  void main() {
    vec3 p = position;
    vec2 q = p.xz;
    float d = shieldD(q);
    float calm = 1.0 - smoothstep(-0.55, 0.15, d);  // edges in order: GLSL needs edge0 < edge1

    float h = sin(length(q - vec2(-7.0, -5.0)) * 0.9 - uTime * 0.9) * 0.55
            + sin(length(q - vec2(8.0, -11.0)) * 0.7 - uTime * 0.7) * 0.45;
    float hit = 0.0;
    for (int i = 0; i < ${SLOTS}; i++) hit += ring(q, uProbe[i]);
    float rd = length(q - uRipple.xy);
    float rip = sin(rd * 3.2 - uRipple.z * 5.0) * exp(-rd * 0.55) * exp(-uRipple.z * 0.9) * 0.9;
    float open = h + hit * uRing.w + rip;

    p.y = (open * uAmp * (1.0 - calm) + uPlateau * calm) * uReveal;

    float isRim = step(abs(d), uShape.y);
    float inside = step(d, 0.0) * (1.0 - isRim);
    vRole = isRim + inside * 2.0;
    vTone = clamp(open * 0.5 + 0.5, 0.0, 1.0);
    vMark = aMark * inside;
    vEdge = abs(p.x) / uHalfW;

    // The rim closes from the point to the top edge as the scene arrives.
    float t = clamp((q.y - uShield.y) / (uShield.z - uShield.y), 0.0, 1.0);
    float rimShow = clamp(uReveal * 1.7 - (1.0 - t) * 0.7, 0.0, 1.0);

    float size = mix(0.62, 1.0, vTone);                       // open field: troughs smaller
    size = mix(size, 0.95 + vMark * 0.75, inside);             // inside: level, marks larger
    size = mix(size, (1.45 + min(hit, 1.0) * 1.1) * rimShow, isRim); // rim: swells on a hit

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
    vNdc = gl_Position.xy / gl_Position.w;
    gl_PointSize = uSize * uScale * size / -mv.z;
  }
`;

const FRAG = /* glsl */ `
  uniform vec3 uInk;
  uniform vec3 uAccent;
  uniform vec3 uBg;
  uniform vec2 uFade;
  uniform float uZoneFade;
  varying float vRole;
  varying float vTone;
  varying float vMark;
  varying float vDepth;
  varying float vEdge;
  varying vec2 vNdc;
  void main() {
    float r = length(gl_PointCoord - 0.5);
    if (r > 0.5) discard;
    // open field: troughs sink toward the ground, crests reach the ink at 70%
    vec3 col = mix(uBg, uInk, 0.22 + 0.48 * vTone);
    if (vRole > 1.5) col = mix(mix(uBg, uInk, 0.86), uAccent, vMark);
    else if (vRole > 0.5) col = uAccent;
    // far rows settle into the ground (the zone only a little, so it stays crisp);
    // so do the field's two side edges
    col = mix(col, uBg, smoothstep(uFade.x, uFade.y, vDepth) * (vRole > 0.5 ? uZoneFade : 1.0));
    col = mix(col, uBg, smoothstep(0.74, 1.0, vEdge));
    // and the frame's own edges, so the field never ends in a hard line
    col = mix(col, uBg, max(smoothstep(0.84, 1.0, abs(vNdc.x)), 1.0 - smoothstep(-1.0, -0.8, vNdc.y)));
    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }
`;

export default function create(canvas, opts = {}) {
  let uniforms;
  const ray = new THREE.Raycaster();
  const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const hitPoint = new THREE.Vector3();
  const interval = opts.interval ?? 2.6;
  const spawned = new Array(SLOTS).fill(null); // { x, z, at } per slot, at = wall seconds
  let rippleAge = 99, lastPX = 0, lastPY = 0;
  let wall0 = null, nextProbe = 0.9, probeCount = 0;

  return sceneBase(canvas, opts, {
    camera: { fov: CAMERA.fov, position: CAMERA.position, target: CAMERA.target },
    setup(ctx) {
      const low = ctx.quality === "low";
      const cols = low ? Math.round(FIELD.cols * 0.72) : FIELD.cols;
      const rows = low ? Math.round(FIELD.rows * 0.72) : FIELD.rows;
      const pos = new Float32Array(cols * rows * 3);
      const mark = new Float32Array(cols * rows);
      let k = 0, m = 0;
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
        const x = (i / (cols - 1) - 0.5) * FIELD.W;
        const z = FIELD.zNear - (j / (rows - 1)) * FIELD.D;
        pos[k++] = x; pos[k++] = 0; pos[k++] = z;
        mark[m++] = isMark(x, z) ? 1 : 0;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      geo.setAttribute("aMark", new THREE.BufferAttribute(mark, 1));
      uniforms = {
        uTime: { value: LOOK.stillTime },
        uAmp: { value: LOOK.amplitude },
        uPlateau: { value: LOOK.plateau },
        // fewer, larger dots on low quality so the picture keeps its weight
        uSize: { value: LOOK.dotSize * (low ? 1.3 : 1) },
        uScale: { value: 1 },
        uReveal: { value: 1 },
        uHalfW: { value: FIELD.W / 2 },
        uShield: { value: new THREE.Vector4(SHIELD.cx, SHIELD.zTop, SHIELD.zTip, SHIELD.half) },
        uShape: { value: new THREE.Vector2(SHIELD.shoulder, SHIELD.rim) },
        uRing: { value: new THREE.Vector4(RING.speed, RING.width, RING.fade, RING.lift) },
        uProbe: { value: Array.from({ length: SLOTS }, () => new THREE.Vector3(0, 0, 99)) },
        uRipple: { value: new THREE.Vector3(0, 0, 99) },
        uInk: { value: new THREE.Color() },
        uAccent: { value: new THREE.Color() },
        uBg: { value: new THREE.Color() },
        uFade: { value: new THREE.Vector2(LOOK.fadeNear, LOOK.fadeFar) },
        uZoneFade: { value: LOOK.zoneFade },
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
      const probes = uniforms.uProbe.value;

      // Reduced motion: the still picture, matching the SVG fallback.
      if (ctx.reduced) {
        uniforms.uTime.value = LOOK.stillTime;
        uniforms.uReveal.value = 1;
        probes.forEach((v, i) => (i === 0 ? v.set(STILL_PROBE.x, STILL_PROBE.z, STILL_PROBE.age) : v.set(0, 0, 99)));
        return;
      }

      // Timed parts run on the wall clock, so a slow renderer keeps the same timing.
      const now = performance.now();
      if (wall0 === null) wall0 = now;
      const wall = (now - wall0) / 1000;

      uniforms.uTime.value = LOOK.stillTime + time * (opts.speed ?? 1);
      uniforms.uReveal.value = ease.outCubic(clamp01(wall / 1.8));

      // A new probe ring every few seconds, from the next start point, in the next slot.
      while (wall >= nextProbe) {
        const [x, z] = PROBES[probeCount % PROBES.length];
        spawned[probeCount % SLOTS] = { x, z, at: nextProbe };
        probeCount += 1;
        nextProbe += interval;
      }
      for (let i = 0; i < SLOTS; i++) {
        const s = spawned[i];
        const age = s ? wall - s.at : 99;
        probes[i].set(s ? s.x : 0, s ? s.z : 0, age > 9 ? 99 : age);
      }

      // A pointer ripple where a fine pointer crosses the field, at most a few times a second.
      const p = ctx.pointer;
      rippleAge += dt;
      if (p.active && Math.hypot(p.x - lastPX, p.y - lastPY) > 0.08 && rippleAge > 0.35) {
        const rect = canvas.getBoundingClientRect();
        const nx = (((p.x + 1) / 2) * innerWidth - rect.left) / rect.width * 2 - 1;
        const ny = -((((p.y + 1) / 2) * innerHeight - rect.top) / rect.height * 2 - 1);
        if (Math.abs(nx) <= 1 && Math.abs(ny) <= 1) {
          ray.setFromCamera({ x: nx, y: ny }, ctx.camera);
          if (ray.ray.intersectPlane(plane, hitPoint)) { uniforms.uRipple.value.set(hitPoint.x, hitPoint.z, 0); rippleAge = 0; }
        }
        lastPX = p.x; lastPY = p.y;
      }
      uniforms.uRipple.value.z = rippleAge;

      // A slight parallax with the pointer; the shield stays framed.
      ctx.camera.position.x = CAMERA.position[0] + p.x * 0.5;
      ctx.camera.lookAt(ctx.target);
    },
  });
}
