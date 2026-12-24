/*
  relay-grid: the hero's signature scene. Adapted from the engine's wave-grid scene.

  A field of dots on two slow swells (the traffic), with sample events crossing it as accent
  packets from the providers on the left to your endpoint on the right. The relay stands on the
  centre line: a packet whose delivery failed stops there and pulses until it is retried, then
  carries on, and the field ripples where it is released.

  The hero terminal drives it: each line it prints dispatches a "tern:event" window event, and
  the scene sends a packet for it (held when the sample status is not 200). A few ambient packets
  keep the field alive between lines, and the scene still runs without the terminal.

  Timing uses the wall clock (performance.now), not frame counts, so slow renderers keep pace.
  Reduced motion: one still frame with packets placed along the lanes, one of them held.

  opts: quality, maxDpr, colors, reducedMotion (from runner.js)
  Original work for Cardzo. MIT licence.
*/
import { sceneBase, THREE, clamp01, ease, toColor } from "../engine/three/kit.js";
import { FIELD, CAMERA, LANES, swell } from "./relay-field.js";

const FIELD_VERT = /* glsl */ `
  uniform float uTime;
  uniform float uAmp;
  uniform float uSize;
  uniform float uScale;
  uniform float uReveal;
  uniform vec3 uRipple;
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
const FIELD_FRAG = /* glsl */ `
  uniform vec3 uInk;
  uniform vec3 uCrest;
  uniform vec3 uBg;
  varying float vH;
  varying float vDepth;
  void main() {
    float r = length(gl_PointCoord - 0.5);
    if (r > 0.5) discard;
    vec3 col = mix(uInk, uCrest, smoothstep(0.62, 0.98, vH));
    col = mix(col, uBg, smoothstep(9.0, 22.0, vDepth));
    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }
`;
const PACKET_VERT = /* glsl */ `
  attribute float aSize;
  uniform float uSize;
  uniform float uScale;
  varying float vDepth;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
    gl_PointSize = aSize * uSize * uScale / -mv.z;
  }
`;
const PACKET_FRAG = /* glsl */ `
  uniform vec3 uFill;
  uniform vec3 uRim;
  uniform vec3 uBg;
  varying float vDepth;
  void main() {
    float r = length(gl_PointCoord - 0.5);
    if (r > 0.5) discard;
    vec3 col = r > 0.36 ? uRim : uFill;
    col = mix(col, uBg, smoothstep(12.0, 24.0, vDepth));
    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }
`;

const MAX = 28;
const SPEED = 3.6; // world units per second
const START = -FIELD.width * 0.5 - 1;
const END = FIELD.width * 0.5 + 1;
const HOLD = 2.4; // seconds a failed event waits at the relay

const now = () => performance.now() / 1000;

export default function create(canvas, opts = {}) {
  let fieldU, packetU, packetGeo;
  const packets = []; // { lane, born, hold }
  const ray = new THREE.Raycaster();
  const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const hit = new THREE.Vector3();
  const t0 = now();
  let rippleAt = -99, lastPX = 0, lastPY = 0, nextAmbient = 0, lane = 0;

  const send = (held) => {
    if (packets.length >= MAX) packets.shift();
    packets.push({ lane: LANES[lane++ % LANES.length], born: now() - t0, hold: held ? HOLD : 0 });
  };
  const onEvent = (e) => send(e.detail && e.detail.status !== 200);

  /** x of a packet at scene time t, and whether it is waiting at the relay. */
  const placeAt = (p, t) => {
    const reach = (FIELD.relayX - START) / SPEED;
    const age = t - p.born;
    if (age < reach) return [START + age * SPEED, false, 0];
    if (age < reach + p.hold) return [FIELD.relayX, true, age - reach];
    return [FIELD.relayX + (age - reach - p.hold) * SPEED, false, 0];
  };

  return sceneBase(canvas, opts, {
    camera: CAMERA,
    setup(ctx) {
      const low = ctx.quality === "low";
      const cols = low ? 84 : FIELD.cols;
      const rows = low ? 54 : FIELD.rows;
      const pos = new Float32Array(cols * rows * 3);
      let k = 0;
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
        pos[k++] = (i / (cols - 1) - 0.5) * FIELD.width;
        pos[k++] = 0;
        pos[k++] = (j / (rows - 1)) * -FIELD.depth + FIELD.near;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      fieldU = {
        uTime: { value: 0 },
        uAmp: { value: FIELD.amplitude },
        uSize: { value: FIELD.dotSize * (low ? 1.25 : 1) },
        uScale: { value: 1 },
        uReveal: { value: 1 },
        uRipple: { value: new THREE.Vector3(0, 0, 99) },
        uInk: { value: new THREE.Color() },
        uCrest: { value: new THREE.Color() },
        uBg: { value: new THREE.Color() },
      };
      const field = new THREE.Points(geo, new THREE.ShaderMaterial({ vertexShader: FIELD_VERT, fragmentShader: FIELD_FRAG, uniforms: fieldU }));
      field.frustumCulled = false;
      ctx.scene.add(field);

      packetGeo = new THREE.BufferGeometry();
      packetGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(MAX * 3), 3));
      packetGeo.setAttribute("aSize", new THREE.BufferAttribute(new Float32Array(MAX), 1));
      packetU = {
        uSize: { value: FIELD.packetSize },
        uScale: { value: 1 },
        uFill: { value: new THREE.Color() },
        uRim: { value: new THREE.Color() },
        uBg: { value: new THREE.Color() },
      };
      const dots = new THREE.Points(packetGeo, new THREE.ShaderMaterial({ vertexShader: PACKET_VERT, fragmentShader: PACKET_FRAG, uniforms: packetU }));
      dots.frustumCulled = false;
      dots.renderOrder = 1;
      ctx.scene.add(dots);

      if (ctx.reduced) {
        // A still arrangement: packets spread along the lanes, the third one held at the relay.
        const t = 30;
        [0.22, 0.36, 0.62, 0.78, 0.9].forEach((f, i) => {
          const x = START + f * (END - START);
          packets.push({ lane: LANES[i + 1], born: t - (x - START) / SPEED, hold: 0 });
        });
        packets.push({ lane: LANES[3], born: t - (FIELD.relayX - START) / SPEED - 0.6, hold: HOLD * 4 });
      } else {
        window.addEventListener("tern:event", onEvent);
      }
    },
    theme(ctx, c) {
      // Crests and packets use the accent as text colour on the ground (--accent-text): the bright
      // fill on a pale ground would vanish, its deeper shade does not.
      const css = getComputedStyle(canvas);
      const crest = toColor(css.getPropertyValue("--accent-text"), "#4E5A00");
      fieldU.uInk.value.copy(c.ink);
      fieldU.uCrest.value.copy(crest);
      fieldU.uBg.value.copy(c.bg);
      packetU.uFill.value.copy(c.accent);
      packetU.uRim.value.copy(c.accentInk);
      packetU.uBg.value.copy(c.bg);
    },
    resize(ctx, w, h) {
      const s = (h * ctx.renderer.getPixelRatio() * 0.5) / Math.tan((ctx.camera.fov * Math.PI) / 360);
      fieldU.uScale.value = s;
      packetU.uScale.value = s;
    },
    frame(ctx) {
      const t = ctx.reduced ? 30 : now() - t0;
      fieldU.uTime.value = t;
      fieldU.uReveal.value = ctx.reduced ? 1 : ease.outCubic(clamp01(t / 1.8));

      // Ambient packets between terminal lines, so the field never goes quiet.
      if (!ctx.reduced && t > nextAmbient) {
        send(false);
        nextAmbient = t + 1.6 + Math.random() * 1.4;
      }

      const pos = packetGeo.attributes.position.array;
      const size = packetGeo.attributes.aSize.array;
      for (let i = packets.length - 1; i >= 0; i--) {
        const [x] = placeAt(packets[i], t);
        if (x > END) packets.splice(i, 1);
      }
      for (let i = 0; i < MAX; i++) {
        const p = packets[i];
        if (!p) { size[i] = 0; continue; }
        const [x, held, waited] = placeAt(p, t);
        if (p.hold && !held && !p.rippled && x > FIELD.relayX) {
          p.rippled = true;
          fieldU.uRipple.value.set(FIELD.relayX, p.lane, 0);
          rippleAt = t;
        }
        const y = swell(x, p.lane, t) * FIELD.amplitude * fieldU.uReveal.value + 0.08;
        pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = p.lane;
        size[i] = held ? 1 + 0.35 * Math.sin(waited * Math.PI * 2.2) : 1;
      }
      packetGeo.attributes.position.needsUpdate = true;
      packetGeo.attributes.aSize.needsUpdate = true;

      // The pointer drops a ripple where it crosses the field, at most a few times a second.
      const p = ctx.pointer;
      if (!ctx.reduced && p.active && Math.hypot(p.x - lastPX, p.y - lastPY) > 0.08 && t - rippleAt > 0.35) {
        const rect = canvas.getBoundingClientRect();
        const nx = ((((p.x + 1) / 2) * innerWidth - rect.left) / rect.width) * 2 - 1;
        const ny = -(((((p.y + 1) / 2) * innerHeight - rect.top) / rect.height) * 2 - 1);
        if (Math.abs(nx) <= 1 && Math.abs(ny) <= 1) {
          ray.setFromCamera({ x: nx, y: ny }, ctx.camera);
          if (ray.ray.intersectPlane(plane, hit)) { fieldU.uRipple.value.set(hit.x, hit.z, 0); rippleAt = t; }
        }
        lastPX = p.x; lastPY = p.y;
      }
      fieldU.uRipple.value.z = t - rippleAt;
      ctx.camera.position.x = p.x * 0.6;
      ctx.camera.lookAt(ctx.target);
    },
    dispose() {
      window.removeEventListener("tern:event", onEvent);
    },
  });
}
