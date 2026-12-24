/*
  scene-orbit.js: the template's 3D moment. A dotted Earth (land points from js/land.js, evenly spread
  on the sphere) under a thin atmosphere line, with one foil-gold orbit and the satellite riding it.
  Time is real, only faster: one second on screen is TIME_SCALE seconds in orbit, so a 400 km orbit
  really does lap faster than a 1,200 km one, and the Earth turns once per sidereal day at the same scale.
  setOrbit({ alt, inc }) eases the ring to a new height and tilt over 0.7 s (wall clock).
  Intro (about 1.6 s, wall clock): the land points rise in from the poles to the equator, then the
  orbit draws itself round and the satellite starts.
  Scroll: the page hands it 0..1 progress through its section (setProgress), and the view tilts with it.
  Pixel ratio capped by the runner (2), paused off screen, one still frame under reduced motion.
  Original work for Cardzo. MIT licence.
*/
import { sceneBase, THREE, clamp01, ease, lightness } from "../engine/three/kit.js";
import { LAND_N, LAND_BITS } from "./land.js";

export const EARTH_R_KM = 6371;
export const MU = 398600.4418;            // km^3/s^2
export const SIDEREAL_DAY = 86164.1;      // s
export const TIME_SCALE = 150;            // orbit seconds per screen second

export function periodSeconds(altKm) {
  const a = EARTH_R_KM + altKm;
  return 2 * Math.PI * Math.sqrt((a * a * a) / MU);
}

function landPoints() {
  const raw = atob(LAND_BITS);
  const pts = [];
  const ga = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < LAND_N; i++) {
    if (!(raw.charCodeAt(i >> 3) & (1 << (i & 7)))) continue;
    const y = 1 - (2 * (i + 0.5)) / LAND_N;
    const r = Math.sqrt(1 - y * y);
    const th = ga * i;
    // same longitude convention as the mask: lon = atan2(sin th, cos th); x toward lon 0, z toward lon -90
    pts.push(r * Math.cos(th), y, -r * Math.sin(th));
  }
  return new Float32Array(pts);
}

const ATMOS_VERT = /* glsl */ `
  varying vec3 vN; varying vec3 vV;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vN = normalize(normalMatrix * normal);
    vV = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }`;
const ATMOS_FRAG = /* glsl */ `
  uniform vec3 uColor; uniform float uStrength;
  varying vec3 vN; varying vec3 vV;
  void main() {
    float rim = 1.0 - max(dot(vN, vV), 0.0);
    float a = pow(rim, 5.0) * uStrength;
    gl_FragColor = vec4(uColor, a);
  }`;

export default function create(canvas, opts = {}) {
  let globe, land, landMat, ocean, oceanMat, atmos, ringGroup, ring, ringMat, sat, satMat, trail, trailMat, trailGeo;
  const R = 1;
  const state = { alt: opts.alt ?? 550, inc: opts.inc ?? 97.6 };
  const from = { alt: state.alt, inc: state.inc }, to = { alt: state.alt, inc: state.inc };
  let tween = 1, tweenStart = 0;
  let orbitAngle = 0.6, earthAngle = 0;
  const TRAIL = 48;
  const reduced = !!opts.reducedMotion;

  const ringRadius = (alt) => R * (1 + (alt / EARTH_R_KM) * 2.2); // altitude drawn 2.2x so 400 and 1,200 km read apart

  const base = sceneBase(canvas, opts, {
    camera: { fov: 30, position: [0, 1.0, 6.5], target: [0, -0.02, 0] },
    renderer: { toneMapping: "none" },
    setup(ctx) {
      const { scene } = ctx;
      globe = new THREE.Group();
      globe.rotation.z = THREE.MathUtils.degToRad(-23.4);
      scene.add(globe);

      oceanMat = new THREE.MeshBasicMaterial({ color: 0x0d1118 });
      ocean = new THREE.Mesh(new THREE.SphereGeometry(R * 0.995, 96, 64), oceanMat);
      globe.add(ocean);

      const geo = new THREE.BufferGeometry();
      const pos = landPoints();
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      const lat = new Float32Array(pos.length / 3);
      for (let i = 0; i < lat.length; i++) lat[i] = Math.abs(pos[i * 3 + 1]);
      geo.setAttribute("aLat", new THREE.BufferAttribute(lat, 1));
      landMat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: { uColor: { value: new THREE.Color() }, uSize: { value: 2.4 }, uReveal: { value: reduced ? 1 : 0 }, uDpr: { value: 1 } },
        vertexShader: /* glsl */ `
          attribute float aLat; uniform float uSize; uniform float uReveal; uniform float uDpr;
          varying float vA; varying float vFace;
          void main() {
            float t = clamp((uReveal * 1.4 - (1.0 - aLat)) * 2.5, 0.0, 1.0);
            vec3 p = position * (1.0 + (1.0 - t) * 0.08);
            vec4 mv = modelViewMatrix * vec4(p, 1.0);
            vec3 n = normalize(normalMatrix * position);
            vFace = dot(n, normalize(-mv.xyz));
            vA = t;
            gl_PointSize = uSize * uDpr;
            gl_Position = projectionMatrix * mv;
          }`,
        fragmentShader: /* glsl */ `
          uniform vec3 uColor; varying float vA; varying float vFace;
          void main() {
            if (vFace < 0.0) discard;
            vec2 c = gl_PointCoord - 0.5;
            if (dot(c, c) > 0.25) discard;
            gl_FragColor = vec4(uColor, vA * (0.35 + 0.65 * smoothstep(0.0, 0.5, vFace)));
          }`,
      });
      land = new THREE.Points(geo, landMat);
      globe.add(land);

      atmos = new THREE.Mesh(
        new THREE.SphereGeometry(R * 1.035, 96, 64),
        new THREE.ShaderMaterial({
          transparent: true, depthWrite: false, 
          blending: THREE.NormalBlending,
          uniforms: { uColor: { value: new THREE.Color("#7fb2ff") }, uStrength: { value: 0.9 } },
          vertexShader: ATMOS_VERT, fragmentShader: ATMOS_FRAG,
        }),
      );
      scene.add(atmos);

      ringGroup = new THREE.Group();
      scene.add(ringGroup);
      ringMat = new THREE.MeshBasicMaterial({ color: 0xe8b44c, transparent: true, opacity: 0.95 });
      ring = new THREE.Mesh(new THREE.TorusGeometry(1, 0.0045, 6, 256), ringMat);
      ring.rotation.x = Math.PI / 2;
      ringGroup.add(ring);

      satMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
      sat = new THREE.Mesh(new THREE.OctahedronGeometry(0.028, 0), satMat);
      ringGroup.add(sat);

      trailGeo = new THREE.BufferGeometry();
      trailGeo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(TRAIL * 3), 3));
      const alpha = new Float32Array(TRAIL);
      for (let i = 0; i < TRAIL; i++) alpha[i] = 1 - i / TRAIL;
      trailGeo.setAttribute("aA", new THREE.BufferAttribute(alpha, 1));
      trailMat = new THREE.ShaderMaterial({
        transparent: true, depthWrite: false,
        uniforms: { uColor: { value: new THREE.Color(0xe8b44c) }, uDpr: { value: 1 } },
        vertexShader: /* glsl */ `attribute float aA; varying float vA; uniform float uDpr;
          void main(){ vA = aA; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = (1.0 + 3.0 * aA) * uDpr; gl_Position = projectionMatrix * mv; }`,
        fragmentShader: /* glsl */ `uniform vec3 uColor; varying float vA;
          void main(){ vec2 c = gl_PointCoord - 0.5; if (dot(c,c) > 0.25) discard; gl_FragColor = vec4(uColor, vA * 0.9); }`,
      });
      trail = new THREE.Points(trailGeo, trailMat);
      ringGroup.add(trail);
      ctx.introStart = null;
    },
    theme(ctx, p) {
      const light = lightness(p.bg) > 0.5;
      oceanMat.color.copy(light ? p.surface2 : p.surface);
      landMat.uniforms.uColor.value.copy(p.ink).lerp(light ? p.ink : p.bg, light ? 0 : 0.18);
      ringMat.color.copy(p.accent);
      trailMat.uniforms.uColor.value.copy(p.accent);
      satMat.color.copy(light ? p.ink : new THREE.Color(0xffffff));
      atmos.material.uniforms.uColor.value.set(light ? "#3d6fd6" : "#7fb2ff");
      atmos.material.uniforms.uStrength.value = light ? 0.55 : 0.95;
    },
    resize(ctx, w) {
      const dpr = ctx.renderer.getPixelRatio();
      landMat.uniforms.uDpr.value = dpr;
      trailMat.uniforms.uDpr.value = dpr;
      landMat.uniforms.uSize.value = w < 520 ? 1.9 : 2.5;
      // keep the whole orbit in frame on narrow canvases
      ctx.camera.position.z = w / ctx.height < 0.9 ? 7.6 : 6.5;
    },
    frame(ctx, dt, time) {
      if (ctx.introStart === null) ctx.introStart = time;
      const t = time - ctx.introStart;
      const reveal = reduced ? 1 : clamp01(t / 1.1);
      landMat.uniforms.uReveal.value = ease.outCubic(reveal);
      const draw = reduced ? 1 : clamp01((t - 0.8) / 0.8);
      ringMat.opacity = 0.95 * draw;

      if (tween < 1) {
        tween = clamp01((performance.now() - tweenStart) / 700);
        const k = 1 - Math.pow(1 - tween, 3);
        state.alt = from.alt + (to.alt - from.alt) * k;
        state.inc = from.inc + (to.inc - from.inc) * k;
      }
      const rr = ringRadius(state.alt);
      ring.scale.setScalar(rr);
      ringGroup.rotation.set(0, 0, 0);
      ringGroup.rotation.z = THREE.MathUtils.degToRad(-23.4);
      ringGroup.rotateY(0.55);
      ringGroup.rotateX(THREE.MathUtils.degToRad(state.inc > 90 ? 180 - state.inc : state.inc) * (state.inc > 90 ? -1 : 1));

      const T = periodSeconds(state.alt);
      if (!reduced && draw >= 1) orbitAngle += dt * TIME_SCALE * (2 * Math.PI / T);
      earthAngle += reduced ? 0 : dt * TIME_SCALE * (2 * Math.PI / SIDEREAL_DAY);
      land.rotation.y = earthAngle;
      ocean.rotation.y = earthAngle;

      sat.position.set(Math.cos(orbitAngle) * rr, 0, -Math.sin(orbitAngle) * rr);
      sat.rotation.y += dt * 1.5;
      sat.visible = draw >= 1;
      const arr = trailGeo.attributes.position.array;
      const step = (2 * Math.PI / T) * 6; // trail spans about 6 orbit-seconds per point
      for (let i = 0; i < TRAIL; i++) {
        const a = orbitAngle - i * step * 0.9;
        arr[i * 3] = Math.cos(a) * rr; arr[i * 3 + 1] = 0; arr[i * 3 + 2] = -Math.sin(a) * rr;
      }
      trailGeo.attributes.position.needsUpdate = true;
      trail.visible = draw >= 1;

      const px = ctx.pointer.x, py = ctx.pointer.y;
      // scroll: the view tilts from above the orbit to below it as the section passes (ctx.progress 0..1)
      const sp = ctx.progress ?? 0.5;
      ctx.scene.rotation.y = px * 0.12 + (sp - 0.5) * 0.3;
      ctx.scene.rotation.x = -py * 0.06 + (sp - 0.5) * 0.5;
    },
  });

  base.setOrbit = ({ alt, inc }) => {
    from.alt = state.alt; from.inc = state.inc;
    if (alt != null) to.alt = alt;
    if (inc != null) to.inc = inc;
    if (reduced) { state.alt = to.alt; state.inc = to.inc; tween = 1; base.render(0); return; }
    tween = 0; tweenStart = performance.now();
    if (!base.running) { tween = 1; state.alt = to.alt; state.inc = to.inc; base.render(0); }
  };
  return base;
}
