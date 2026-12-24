/*
  hearth: the mouth of a wood-fired oven, drawn in flat brand colour. A brick arch stands in
  front of the oven dome; inside, a fire bed of three flat flame layers moves slowly behind
  three logs, and embers rise out of the mouth, cooling from hot to accent to field to ash as
  they climb. Heat shimmer bends the dome's tone bands above the mouth. No glow, no bloom, no
  additive blending: every surface is one flat colour from the palette.
  Purpose: a restaurant or bakery that cooks over wood. Written for the ember-restaurant
  template (Alder), following the engine's scene conventions (see ../kit.js).

  opts
    embers    number of embers (default 120, 60 on low quality)
    speed     time multiplier (default 1)
    framing   "editorial" (default): large, mouth right of centre, cropped by the right and
              bottom edges; "whole": the full oven centred in the frame
  Works on light and dark grounds: the inside of the oven is always deep, the fire always takes
  the accent, so the scene can follow the page theme.
  Cost per frame: five draws (dome, cavity, fire, bricks, embers) plus three logs; all motion
  is in shaders, the CPU updates a time uniform and the camera.
  Original work for the Cardzo template engine. MIT licence.
*/
import { sceneBase, THREE, viewSize, lightness } from "../kit.js";

// Oven geometry, in world units. The mouth is a round arch on two jambs.
const A = 1.05;        // inner half-width of the mouth (and arch radius)
const Y0 = -0.35;      // springing line of the arch
const YB = -1.35;      // mouth floor, top of the hearth slab
const R_IN = A, R_OUT = 1.6;
const DEPTH = 0.5;     // brick depth; bricks span z -0.25..0.25

const BRICK_VERT = /* glsl */ `
  attribute float aTone;
  attribute float aWarm;
  varying vec3 vN;
  varying float vTone;
  varying float vWarm;
  void main() {
    mat4 im = mat4(1.0);
    #ifdef USE_INSTANCING
      im = instanceMatrix;
    #endif
    vN = normal;
    vTone = aTone;
    vWarm = aWarm;
    gl_Position = projectionMatrix * modelViewMatrix * im * vec4(position, 1.0);
  }
`;
const BRICK_FRAG = /* glsl */ `
  uniform vec3 uFront;
  uniform vec3 uFront2;
  uniform vec3 uSide;
  uniform vec3 uTop;
  uniform vec3 uWarm;
  varying vec3 vN;
  varying float vTone;
  varying float vWarm;
  void main() {
    vec3 n = normalize(vN);
    vec3 col = uSide;
    if (n.z > 0.5) col = mix(uFront, uFront2, vTone);        // the face toward the room
    else if (n.x < -0.5) col = mix(uSide, uWarm, vWarm);      // the face toward the fire
    else if (n.y > 0.5) col = uTop;
    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }
`;

const DOME_VERT = /* glsl */ `
  varying vec2 vP;
  void main() {
    vP = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const DOME_FRAG = /* glsl */ `
  uniform float uTime;
  uniform vec3 uB0;
  uniform vec3 uB1;
  uniform vec3 uB2;
  uniform vec3 uB3;
  varying vec2 vP;
  void main() {
    // Heat shimmer: band edges above the mouth waver; the rest of the dome holds still.
    float rise = smoothstep(0.1, 0.9, vP.y) * (1.0 - smoothstep(0.7, 1.9, abs(vP.x)));
    float y = vP.y + rise * 0.045 * sin(vP.x * 9.0 - uTime * 1.3 + vP.y * 6.0);
    vec3 col = uB0;
    if (y > -0.2) col = uB1;
    if (y > 0.55) col = uB2;
    if (y > 1.08) col = uB3;
    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }
`;

const FIRE_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const FIRE_FRAG = /* glsl */ `
  uniform float uTime;
  uniform vec3 uOuter;
  uniform vec3 uInner;
  uniform vec3 uCore;
  varying vec2 vUv;
  float flame(float x, float t, float amp, float base) {
    float taper = 1.0 - pow(abs(x - 0.5) * 2.0, 2.4);
    float h = base + amp * (0.5 * sin(x * 11.0 + t * 1.1)
                          + 0.3 * sin(x * 23.0 - t * 1.7 + 1.3)
                          + 0.2 * sin(x * 41.0 + t * 2.6 + 0.7));
    return max(h, 0.0) * max(taper, 0.0);
  }
  void main() {
    float t = uTime;
    float y = vUv.y;
    float aa = fwidth(y) * 1.5;
    float hO = flame(vUv.x, t, 0.2, 0.62);
    float aO = 1.0 - smoothstep(hO - aa, hO, y);
    if (aO <= 0.001) discard;
    float hI = flame(vUv.x + 0.013, t * 1.15 + 2.0, 0.15, 0.4);
    float hC = flame(vUv.x - 0.02, t * 1.3 + 5.0, 0.07, 0.16);
    float aI = 1.0 - smoothstep(hI - aa, hI, y);
    float aC = 1.0 - smoothstep(hC - aa, hC, y);
    vec3 col = mix(uOuter, uInner, aI);
    col = mix(col, uCore, aC);
    gl_FragColor = vec4(col, aO);
    #include <colorspace_fragment>
  }
`;

const EMBER_VERT = /* glsl */ `
  uniform float uTime;
  uniform float uScale;
  uniform float uSize;
  attribute vec4 aSeed;   // x: start across the fire, y: phase, z: rate, w: size and drift
  varying float vLife;
  void main() {
    float life = fract(aSeed.y + uTime * (0.055 + aSeed.z * 0.06));
    float x0 = (aSeed.x - 0.5) * 1.5;
    float inMouth = smoothstep(0.0, 0.3, life);
    float outside = smoothstep(0.3, 1.0, life);
    float sway = sin(uTime * 0.7 + aSeed.y * 31.0 + life * 7.0) * 0.16 * outside;
    vec3 p;
    p.x = x0 * (1.0 - 0.6 * inMouth) + ((aSeed.w - 0.5) * 2.0) * outside + sway;
    p.y = -1.15 + 4.1 * (1.0 - pow(1.0 - life, 1.6));
    p.z = -0.95 + 1.55 * smoothstep(0.12, 0.34, life) + (aSeed.w - 0.5) * 0.3 * outside;
    vLife = life;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float size = uSize * (0.55 + aSeed.w * 0.9) * pow(1.0 - life, 0.7);
    gl_PointSize = size * uScale / -mv.z;
  }
`;
const EMBER_FRAG = /* glsl */ `
  uniform vec3 uHot;
  uniform vec3 uMid;
  uniform vec3 uCool;
  uniform vec3 uAsh;
  varying float vLife;
  void main() {
    float r = length(gl_PointCoord - 0.5);
    float a = 1.0 - smoothstep(0.42, 0.5, r);
    if (a <= 0.001) discard;
    vec3 col = mix(uHot, uMid, smoothstep(0.0, 0.16, vLife));
    col = mix(col, uCool, smoothstep(0.24, 0.58, vLife));
    col = mix(col, uAsh, smoothstep(0.66, 0.95, vLife));
    gl_FragColor = vec4(col, a);
    #include <colorspace_fragment>
  }
`;

function mouthPath(target, bottom) {
  target.moveTo(-A, bottom);
  target.lineTo(-A, Y0);
  target.absarc(0, Y0, A, Math.PI, 0, true);
  target.lineTo(A, bottom);
  target.lineTo(-A, bottom);
  return target;
}

export default function create(canvas, opts = {}) {
  const mats = {};
  const tmp = new THREE.Object3D();

  function brickMesh(geo, transforms) {
    const n = transforms.length;
    const tone = new Float32Array(n), warm = new Float32Array(n);
    const mesh = new THREE.InstancedMesh(geo, mats.brick, n);
    transforms.forEach((t, i) => {
      tmp.position.set(t.x, t.y, t.z || 0);
      tmp.rotation.set(0, 0, t.rot || 0);
      tmp.scale.set(t.sx || 1, 1, 1);
      tmp.updateMatrix();
      mesh.setMatrixAt(i, tmp.matrix);
      tone[i] = t.tone ?? 0;
      warm[i] = t.warm ?? 0;
    });
    geo.setAttribute("aTone", new THREE.InstancedBufferAttribute(tone, 1));
    geo.setAttribute("aWarm", new THREE.InstancedBufferAttribute(warm, 1));
    mesh.instanceMatrix.needsUpdate = true;
    mesh.frustumCulled = false;
    return mesh;
  }

  return sceneBase(canvas, opts, {
    camera: { fov: 30, position: [0, 0.15, 10], target: [0, 0.05, 0] },
    setup(ctx) {
      const low = ctx.quality === "low";
      const group = new THREE.Group();
      ctx.scene.add(group);
      ctx.group = group;
      const color = () => ({ value: new THREE.Color() });

      mats.brick = new THREE.ShaderMaterial({
        vertexShader: BRICK_VERT, fragmentShader: BRICK_FRAG,
        uniforms: { uFront: color(), uFront2: color(), uSide: color(), uTop: color(), uWarm: color() },
      });
      mats.dome = new THREE.ShaderMaterial({
        vertexShader: DOME_VERT, fragmentShader: DOME_FRAG,
        uniforms: { uTime: { value: 0 }, uB0: color(), uB1: color(), uB2: color(), uB3: color() },
      });
      mats.fire = new THREE.ShaderMaterial({
        vertexShader: FIRE_VERT, fragmentShader: FIRE_FRAG, transparent: true, depthWrite: false,
        uniforms: { uTime: { value: 0 }, uOuter: color(), uInner: color(), uCore: color() },
      });
      mats.embers = new THREE.ShaderMaterial({
        vertexShader: EMBER_VERT, fragmentShader: EMBER_FRAG, transparent: true, depthWrite: false,
        uniforms: {
          uTime: { value: 0 }, uScale: { value: 1 }, uSize: { value: 0.05 },
          uHot: color(), uMid: color(), uCool: color(), uAsh: color(),
        },
      });
      mats.cavity = new THREE.MeshBasicMaterial({ color: 0x000000 });
      mats.floor = new THREE.MeshBasicMaterial({ color: 0x000000 });
      mats.bark = new THREE.MeshBasicMaterial({ color: 0x000000 });
      mats.cut = new THREE.MeshBasicMaterial({ color: 0x000000 });

      // The dome: a half-ellipse silhouette behind the face, with the mouth cut out of it.
      const dome = new THREE.Shape();
      dome.moveTo(-2.35, -1.65);
      dome.absellipse(0, -1.65, 2.35, 3.2, Math.PI, 0, true);
      dome.lineTo(-2.35, -1.65);
      dome.holes.push(mouthPath(new THREE.Path(), -1.45));
      const domeMesh = new THREE.Mesh(new THREE.ShapeGeometry(dome, low ? 24 : 48), mats.dome);
      domeMesh.position.z = -0.3;
      group.add(domeMesh);

      // The dark inside of the oven, and its ash floor.
      const cavity = new THREE.Mesh(new THREE.ShapeGeometry(mouthPath(new THREE.Shape(), YB - 0.1), 32), mats.cavity);
      cavity.position.z = -1.3;
      group.add(cavity);
      // The ash floor stops at the back of the bricks, where the hearth slab's top takes over.
      const floor = new THREE.Mesh(new THREE.PlaneGeometry(2 * A, 1.02), mats.floor);
      floor.rotation.x = -Math.PI / 2;
      floor.position.set(0, YB, -0.79);
      group.add(floor);

      // The fire bed, recessed in the mouth.
      const fire = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 1.25), mats.fire);
      fire.position.set(0, YB + 0.625, -1.0);
      fire.renderOrder = 1;
      group.add(fire);

      // Three logs across the front of the fire; the cut ends face the room.
      const logGeo = new THREE.CylinderGeometry(0.085, 0.095, 0.95, low ? 10 : 16);
      const logs = [
        { x: -0.32, y: YB + 0.09, z: -0.72, rz: 1.46, ry: 0.55 },
        { x: 0.3, y: YB + 0.09, z: -0.64, rz: 1.66, ry: -0.6 },
        { x: -0.02, y: YB + 0.25, z: -0.78, rz: 1.57, ry: 0.15 },
      ];
      for (const l of logs) {
        const m = new THREE.Mesh(logGeo, [mats.bark, mats.cut, mats.cut]);
        m.position.set(l.x, l.y, l.z);
        m.rotation.set(0, l.ry, l.rz);
        m.renderOrder = 2;
        group.add(m);
      }

      // The arch: one continuous flat ring (24 segments, no joints drawn) on two solid jambs.
      const N = 24;
      const rMid = (R_IN + R_OUT) / 2;
      const ring = [];
      for (let i = 0; i < N; i++) {
        const th = (Math.PI * (i + 0.5)) / N;
        ring.push({ x: Math.cos(th) * rMid, y: Y0 + Math.sin(th) * rMid, rot: th, warm: 0.4 });
      }
      group.add(brickMesh(new THREE.BoxGeometry(R_OUT - R_IN, (Math.PI * rMid) / N + 0.012, DEPTH), ring));
      const jambH = Y0 - YB;
      group.add(brickMesh(new THREE.BoxGeometry(R_OUT - R_IN, jambH, DEPTH), [
        { x: rMid, y: YB + jambH / 2, rot: 0, warm: 0.6 },
        { x: -rMid, y: YB + jambH / 2, rot: Math.PI, warm: 0.6 },
      ]));

      // The hearth slab the oven stands on.
      group.add(brickMesh(new THREE.BoxGeometry(4.3, 0.3, 1.1), [{ x: 0, y: YB - 0.15, z: 0.25, tone: 0.5 }]));

      // Embers.
      const count = opts.embers || (low ? 60 : 120);
      const seeds = new Float32Array(count * 4);
      let s = 7;
      const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
      for (let i = 0; i < count * 4; i++) seeds[i] = rnd();
      const eg = new THREE.BufferGeometry();
      eg.setAttribute("position", new THREE.BufferAttribute(new Float32Array(count * 3), 3));
      eg.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 4));
      const embers = new THREE.Points(eg, mats.embers);
      embers.frustumCulled = false;
      embers.renderOrder = 3;
      group.add(embers);
    },
    theme(ctx, c) {
      const mix = (a, b, t) => a.clone().lerp(b, t);
      const light = lightness(c.bg) > 0.5;
      // Theme-safe roles: `ember` is the accent taken down a step (the field role is near-black in
      // light palettes), `deep` is the inside of the oven, dark on any ground.
      const ember = c.accent.clone().multiplyScalar(0.62);
      const deep = light ? mix(c.ink, c.muted, 0.18) : c.bg.clone();
      const pale = light ? c.accentInk : c.ink;   // the hottest tone, light on any ground
      const b = mats.brick.uniforms;
      b.uFront.value.copy(mix(c.surface2, c.muted, 0.24));
      b.uFront2.value.copy(mix(c.surface2, c.muted, 0.14));
      b.uSide.value.copy(mix(c.surface, c.surface2, 0.55));
      b.uTop.value.copy(mix(c.surface2, c.muted, 0.08));
      b.uWarm.value.copy(ember);
      const d = mats.dome.uniforms;
      d.uB0.value.copy(mix(c.surface2, ember, 0.05));
      d.uB1.value.copy(c.surface2);
      d.uB2.value.copy(mix(c.surface, c.surface2, 0.5));
      d.uB3.value.copy(c.surface);
      const f = mats.fire.uniforms;
      f.uOuter.value.copy(ember);
      f.uInner.value.copy(c.accent);
      f.uCore.value.copy(mix(c.accent, pale, 0.55));
      const e = mats.embers.uniforms;
      e.uHot.value.copy(mix(c.accent, pale, 0.5));
      e.uMid.value.copy(c.accent);
      e.uCool.value.copy(ember);
      e.uAsh.value.copy(mix(c.surface2, c.muted, 0.3));
      mats.cavity.color.copy(deep);
      mats.floor.color.copy(mix(deep, ember, 0.22));
      mats.bark.color.copy(mix(deep, c.muted, 0.22));
      mats.cut.color.copy(mix(c.muted, ember, 0.3));
    },
    resize(ctx, w, h) {
      const v = viewSize(ctx.camera, ctx.camera.position.z);
      if (opts.framing === "whole") {
        const k = Math.min(v.width / 5.4, v.height / 5.0);
        ctx.group.scale.setScalar(k);
        ctx.group.position.set(0, -0.35 * k, 0);
      } else {
        // Editorial crop: the oven fills the frame, the mouth sits right of centre, and the
        // dome's right side and the hearth slab run off the edges.
        const k = Math.min(v.width / 3.9, v.height / 3.6);
        ctx.group.scale.setScalar(k);
        ctx.group.position.set(0.55 * k, -0.75 * k, 0);
      }
      mats.embers.uniforms.uScale.value = (h * ctx.renderer.getPixelRatio() * 0.5) / Math.tan((ctx.camera.fov * Math.PI) / 360);
    },
    frame(ctx, dt, time) {
      // Offset so the still frame (reduced motion) already has embers spread up the frame.
      const t = (time + 6) * (opts.speed ?? 1);
      mats.fire.uniforms.uTime.value = t * 0.7;
      mats.dome.uniforms.uTime.value = t;
      mats.embers.uniforms.uTime.value = t;
      const p = ctx.pointer;
      ctx.camera.position.x = p.x * 0.55;
      ctx.camera.position.y = 0.15 - p.y * 0.3;
      ctx.camera.lookAt(ctx.target);
    },
  });
}
