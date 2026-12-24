/*
  loom-weave: agents as matte pucks, the work between them as wide two-sided ribbons that weave
  over and under each other. A run plays on a loop: a length of the accent thread travels along
  one ribbon at a time, from the agent handing the task over to the one taking it, and the
  receiving puck turns to the accent while it holds the work. Purpose: an AI agent platform,
  where the product is the hand-off. Calm: one thread moving at a time, no glow, no bloom.

  Written for the Loom template on the Cardzo engine kit (after the engine's ribbon-flow).

  opts
    nodes     [{ x, y, z, r, kind: "hub" | "agent" | "human" }], world units (frame is about
              6 wide and 4.8 tall at z = 0)
    edges     [[a, b, lift]], indices into nodes; lift bends the ribbon toward (+) or away from
              (-) the camera, which is what makes ribbons pass over and under each other
    run       [[edgeIndex, direction]], the hand-offs in order; direction 1 goes a to b, -1 b to a
    onStep    function(stepIndex), called when a hand-off starts (-1 when the run rests)
    travelMs  time for the thread to cross one ribbon (default 1500)
    holdMs    time the receiving agent holds the work (default 650)
    restMs    pause after the last hand-off (default 1800)
    stillStep the hand-off shown under reduced motion (default 2)
  Timing reads the wall clock (performance.now), not frame counts, so a slow renderer shows the
  same run at the same pace with fewer frames.
  Original work for Cardzo. MIT licence.
*/
import { sceneBase, THREE, viewSize } from "../kit.js";

const RIBBON_VERT = /* glsl */ `
  attribute float aU;
  attribute float aSway;
  uniform float uTime;
  uniform float uPhase;
  varying vec3 vNormal;
  varying float vU;
  void main() {
    vec3 p = position;
    // Ends stay pinned to the pucks; the middle breathes a little, toward and away from the camera.
    float pin = sin(3.14159265 * aU);
    p.z += sin(uTime * 0.55 + aU * 5.0 + uPhase) * 0.07 * pin;
    p.y += sin(uTime * 0.4 + aU * 3.0 + uPhase * 1.7) * 0.035 * pin * aSway;
    vNormal = normalize(normalMatrix * normal);
    vU = aU;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`;

const RIBBON_FRAG = /* glsl */ `
  uniform vec3 uFront;
  uniform vec3 uBack;
  uniform vec3 uAccent;
  uniform float uHead;
  uniform float uLen;
  uniform float uDir;
  uniform float uOn;
  varying vec3 vNormal;
  varying float vU;
  void main() {
    vec3 n = normalize(vNormal) * (gl_FrontFacing ? 1.0 : -1.0);
    vec3 l = normalize(vec3(0.3, 0.65, 0.7));
    float shade = 0.8 + 0.2 * max(dot(n, l), 0.0);
    vec3 base = gl_FrontFacing ? uFront : uBack;
    float u = uDir > 0.0 ? vU : 1.0 - vU;
    float lit = uOn * smoothstep(uHead - uLen, uHead - uLen + 0.04, u) * (1.0 - smoothstep(uHead - 0.015, uHead + 0.015, u));
    vec3 col = mix(base, uAccent, lit) * mix(shade, 1.0, lit * 0.6);
    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }
`;

const PUCK_VERT = /* glsl */ `
  varying vec3 vNormal;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const PUCK_FRAG = /* glsl */ `
  uniform vec3 uColor;
  uniform vec3 uAccent;
  uniform float uActive;
  varying vec3 vNormal;
  void main() {
    vec3 n = normalize(vNormal);
    vec3 l = normalize(vec3(0.3, 0.65, 0.7));
    // Face toward the camera reads flat; the rim steps darker, like a turned wooden bobbin.
    float face = smoothstep(0.55, 0.8, n.z);
    float shade = mix(0.72 + 0.12 * max(dot(n, l), 0.0), 1.0, face);
    vec3 col = mix(uColor, uAccent, uActive) * shade;
    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }
`;

const DEFAULT_NODES = [
  { x: 0, y: 0.1, z: 0, r: 0.5, kind: "hub" },
  { x: -2.15, y: 1.15, z: -0.3, r: 0.32, kind: "agent" },
  { x: -1.95, y: -1.2, z: 0.25, r: 0.32, kind: "agent" },
  { x: 1.95, y: 1.25, z: 0.2, r: 0.32, kind: "agent" },
  { x: 2.2, y: -0.95, z: -0.25, r: 0.32, kind: "agent" },
  { x: 0.55, y: -1.75, z: 0.45, r: 0.26, kind: "human" },
];
const DEFAULT_EDGES = [[1, 0, 0.6], [0, 2, -0.5], [0, 3, 0.55], [3, 4, -0.6], [4, 5, 0.5], [1, 2, -0.45], [0, 4, 0.35]];
const DEFAULT_RUN = [[0, 1], [1, 1], [1, -1], [2, 1], [3, 1], [4, 1]];

/** Points along a ribbon: a quadratic arc from a to b, bowed sideways and lifted in z. */
function arc(a, b, lift, steps) {
  const A = new THREE.Vector3(a.x, a.y, a.z);
  const B = new THREE.Vector3(b.x, b.y, b.z);
  const mid = A.clone().add(B).multiplyScalar(0.5);
  const d = B.clone().sub(A);
  const side = new THREE.Vector3(-d.y, d.x, 0).normalize();
  const ctrl = mid.add(side.multiplyScalar(d.length() * 0.18 * Math.sign(lift || 1))).add(new THREE.Vector3(0, 0, lift * 1.4));
  const curve = new THREE.QuadraticBezierCurve3(A, ctrl, B);
  return curve.getSpacedPoints(steps);
}

/** A flat band along the points that turns half a revolution, so both faces show. */
function ribbonGeometry(points, width, twist, phase) {
  const n = points.length;
  const pos = new Float32Array(n * 2 * 3);
  const us = new Float32Array(n * 2);
  const sway = new Float32Array(n * 2);
  const idx = [];
  const t = new THREE.Vector3(), n1 = new THREE.Vector3(), n2 = new THREE.Vector3(), s = new THREE.Vector3();
  const view = new THREE.Vector3(0, 0, 1);
  for (let i = 0; i < n; i++) {
    const p = points[i];
    const q = points[Math.min(n - 1, i + 1)];
    const o = points[Math.max(0, i - 1)];
    t.copy(q).sub(o).normalize();
    n1.crossVectors(t, view).normalize();
    n2.crossVectors(t, n1);
    const u = i / (n - 1);
    // Taper at the ends so a ribbon tucks under its puck instead of stopping on a square cut.
    const w = width * (0.55 + 0.45 * Math.sin(Math.PI * u) ** 0.35);
    const a = phase + u * Math.PI * twist;
    s.copy(n1).multiplyScalar(Math.cos(a)).addScaledVector(n2, Math.sin(a)).multiplyScalar(w / 2);
    pos.set([p.x + s.x, p.y + s.y, p.z + s.z], i * 6);
    pos.set([p.x - s.x, p.y - s.y, p.z - s.z], i * 6 + 3);
    us[i * 2] = us[i * 2 + 1] = u;
    sway[i * 2] = sway[i * 2 + 1] = 1;
    if (i < n - 1) {
      const k = i * 2;
      idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setAttribute("aU", new THREE.BufferAttribute(us, 1));
  g.setAttribute("aSway", new THREE.BufferAttribute(sway, 1));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

const smooth = (t) => t * t * (3 - 2 * t);

export default function create(canvas, opts = {}) {
  const nodes = opts.nodes || DEFAULT_NODES;
  const edges = opts.edges || DEFAULT_EDGES;
  const run = opts.run || DEFAULT_RUN;
  const travelMs = opts.travelMs ?? 1500;
  const holdMs = opts.holdMs ?? 650;
  const restMs = opts.restMs ?? 1800;
  const stepMs = travelMs + holdMs;
  const cycleMs = run.length * stepMs + restMs;
  const ribbons = [];
  const pucks = [];
  const rings = [];
  let startClock = 0;
  let lastStep = -2;

  return sceneBase(canvas, opts, {
    camera: { fov: 30, position: [0, 0, 9.2] },
    setup(ctx) {
      const group = new THREE.Group();
      ctx.scene.add(group);
      ctx.group = group;
      const steps = ctx.quality === "low" ? 70 : 140;

      edges.forEach(([a, b, lift = 0.4], i) => {
        const pts = arc(nodes[a], nodes[b], lift, steps);
        const geo = ribbonGeometry(pts, opts.width ?? 0.2, 1, i * 0.9);
        const mat = new THREE.ShaderMaterial({
          vertexShader: RIBBON_VERT,
          fragmentShader: RIBBON_FRAG,
          side: THREE.DoubleSide,
          uniforms: {
            uTime: { value: 0 },
            uPhase: { value: i * 1.31 },
            uFront: { value: new THREE.Color() },
            uBack: { value: new THREE.Color() },
            uAccent: { value: new THREE.Color() },
            uHead: { value: 0 },
            uLen: { value: 0.42 },
            uDir: { value: 1 },
            uOn: { value: 0 },
          },
        });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.frustumCulled = false;
        group.add(mesh);
        ribbons.push(mesh);
      });

      const seg = ctx.quality === "low" ? 32 : 64;
      nodes.forEach((nd) => {
        const geo = new THREE.CylinderGeometry(nd.r, nd.r, nd.r * 0.42, seg, 1);
        geo.rotateX(Math.PI / 2);
        const mat = new THREE.ShaderMaterial({
          vertexShader: PUCK_VERT,
          fragmentShader: PUCK_FRAG,
          uniforms: { uColor: { value: new THREE.Color() }, uAccent: { value: new THREE.Color() }, uActive: { value: 0 } },
        });
        const m = new THREE.Mesh(geo, mat);
        m.position.set(nd.x, nd.y, nd.z + 0.02);
        m.renderOrder = 10;
        group.add(m);
        pucks.push(m);

        // A flat ring that settles around a puck when work arrives (opacity and scale only).
        const ringGeo = new THREE.RingGeometry(nd.r * 1.16, nd.r * 1.3, seg);
        const ringMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthWrite: false });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.position.set(nd.x, nd.y, nd.z + nd.r * 0.22 + 0.03);
        ring.renderOrder = 11;
        group.add(ring);
        rings.push(ring);
      });
    },
    theme(ctx, c) {
      ctx.colors = c;
      ribbons.forEach((m, i) => {
        const u = m.material.uniforms;
        // The cloth: field colour on one face, a lighter step on the other; one ribbon in ink.
        const front = i % 3 === 2 ? c.ink : c.field;
        u.uFront.value.copy(front);
        u.uBack.value.copy(c.surface2);
        u.uAccent.value.copy(c.accent);
      });
      pucks.forEach((m, i) => {
        const kind = nodes[i].kind;
        const col = kind === "hub" ? c.ink : kind === "human" ? c.bg : c.muted;
        m.material.uniforms.uColor.value.copy(col);
        m.material.uniforms.uAccent.value.copy(c.accent);
      });
      rings.forEach((r, i) => {
        r.material.color.copy(nodes[i].kind === "human" ? c.ink : c.accent);
      });
    },
    resize(ctx) {
      const v = viewSize(ctx.camera, ctx.camera.position.z);
      // Fit the composition (about 5.6 x 4.2 units) inside the frame with a small margin.
      ctx.group.scale.setScalar(Math.min(v.width / 6.1, v.height / 4.7, 1.15));
    },
    frame(ctx, dt, time) {
      for (const m of ribbons) m.material.uniforms.uTime.value = time;
      ctx.group.rotation.x = -0.06 + ctx.pointer.y * 0.05;
      ctx.group.rotation.y = ctx.pointer.x * 0.08;

      // Where are we in the run? Wall clock, so a slow renderer keeps the pace.
      let ms;
      if (ctx.reduced) {
        ms = (opts.stillStep ?? 2) * stepMs + travelMs * 0.62;
      } else {
        const now = typeof performance !== "undefined" ? performance.now() : time * 1000;
        if (!startClock) startClock = now;
        ms = (now - startClock) % cycleMs;
      }
      const step = Math.floor(ms / stepMs);
      const inRun = step < run.length;
      const into = ms - step * stepMs;

      if (opts.onStep && (inRun ? step : -1) !== lastStep) {
        lastStep = inRun ? step : -1;
        try { opts.onStep(lastStep); } catch { /* caller's problem, never the loop's */ }
      }

      ribbons.forEach((m) => { m.material.uniforms.uOn.value = 0; });
      const active = new Array(nodes.length).fill(0);
      const ring = new Array(nodes.length).fill(0);
      const ringScale = new Array(nodes.length).fill(1);

      // The human node always carries its ink ring: a person signs off there.
      nodes.forEach((nd, i) => { if (nd.kind === "human") ring[i] = 1; });

      if (inRun) {
        const [ei, dir] = run[step];
        const [a, b] = edges[ei];
        const from = dir > 0 ? a : b;
        const to = dir > 0 ? b : a;
        const u = ribbons[ei].material.uniforms;
        const travel = Math.min(1, into / travelMs);
        const len = u.uLen.value;
        u.uOn.value = 1;
        u.uDir.value = dir;
        u.uHead.value = travel < 1 ? smooth(travel) * (1 + len) : 1 + len + 1;
        // The sender keeps the accent until the thread has left it; the receiver takes it on arrival.
        active[from] = Math.max(0, 1 - travel * 3);
        if (into > travelMs * 0.9) {
          const k = Math.min(1, (into - travelMs * 0.9) / 220);
          active[to] = k;
          if (nodes[to].kind !== "human") {
            const r = Math.min(1, (into - travelMs * 0.9) / 600);
            ring[to] = Math.max(ring[to], 1 - r);
            ringScale[to] = 1 + 0.22 * smooth(r);
          }
        }
      } else {
        // At rest, the last agent eases back to its own colour.
        const [ei, dir] = run[run.length - 1];
        const [a, b] = edges[ei];
        const to = dir > 0 ? b : a;
        active[to] = Math.max(0, 1 - (ms - run.length * stepMs) / 500);
      }

      pucks.forEach((m, i) => { m.material.uniforms.uActive.value = active[i]; });
      rings.forEach((r, i) => {
        r.material.opacity = ring[i];
        r.scale.setScalar(ringScale[i]);
      });
    },
  });
}
