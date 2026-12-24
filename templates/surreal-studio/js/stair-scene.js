/*
  stair-scene.js: the hero's impossible staircase (three.js 0.186, vendored).

  How the trick works (numbers in stair-geom.js). The camera is orthographic, so sliding a block along the
  line of sight does not move it on screen. The stair is a real, open spiral of plaster columns: four flights
  (7, 10, 4 and 2 steps) that climb all the way round. Its open end is exactly one line of sight long, so from
  this one angle the top of the last flight lands on the first step and the stair climbs forever. Turn the
  camera a few degrees (the hero does this as you scroll away) and the gap opens.

  A small clay ball climbs the stair on the wall clock (one step every 0.62 s) and, at the seam, hops onto the
  first step without ever coming down.

  init(canvas, { theme }) -> { start, stop, setTurn(0..1), setTheme("light"|"dark"), dispose }
  Pixel ratio capped at 2; the caller pauses it off screen and under reduced motion.
  Original work for the Cardzo template gallery. MIT licence.
*/
import * as THREE from "../vendor/three/three.module.js";

import { N, RISE, GAP_X, GAP_Z, AZ, EL, steps as stepList } from "./stair-geom.js";
const COLUMN = 1.9;                                 // visible column below each tread

const THEMES = {
  light: { bg: 0xBFC5B5, top: 0xF4EEE4, sideZ: 0xDDBF95, sideX: 0xB4865A, side: 0x9A7650, light: 0xFFF1DC, hemiSky: 0xFFFFFF, hemiGround: 0xF2EADF, ball: 0xB5523B, intensity: 1.25, hemi: 2.05 },
  dark: { bg: 0x16302B, top: 0xDCE2D6, sideZ: 0x9AABA2, sideX: 0x5F716A, side: 0x3B4A45, light: 0xD6E2EC, hemiSky: 0xEAF0F2, hemiGround: 0xC9D2D4, ball: 0xD86B4E, intensity: 0.9, hemi: 1.55 },
};

function stepPositions() {
  return stepList().map((p) => new THREE.Vector3(p.x, p.y, p.z));
}

export function init(canvas, opts = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;

  const scene = new THREE.Scene();
  const steps = stepPositions();
  const centre = new THREE.Vector3();
  steps.forEach((p) => centre.add(p));
  centre.divideScalar(N);
  centre.y -= 0.35;

  // Camera: orthographic, true isometric (looks along -(1,1,1)). setTurn() swings it round the stair.
  const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 200);
  const DIST = 40;
  let turn = 0;
  const placeCamera = () => {
    const az = AZ + turn * 0.62;  // AZ is the one angle where the stair closes
    const el = EL;
    cam.position.set(
      centre.x + DIST * Math.cos(el) * Math.sin(az),
      centre.y + DIST * Math.sin(el),
      centre.z + DIST * Math.cos(el) * Math.cos(az));
    cam.lookAt(centre);
  };

  // Materials: flat plaster. The column fades into the background below each tread (shader patch on Lambert).
  const uBg = { value: new THREE.Vector3() };  // display (sRGB) values: the mix runs after colour-space output
  const plaster = new THREE.MeshLambertMaterial({ color: 0xffffff, vertexColors: true });
  // Painted look: the face colours carry the light; the lights only add shadow and a little falloff.
  plaster.onBeforeCompile = (sh) => {
    sh.uniforms.uBg = uBg;
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\nvarying float vDrop;")
      .replace("#include <begin_vertex>", "#include <begin_vertex>\nvDrop = -position.y;");
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", "#include <common>\nuniform vec3 uBg;\nvarying float vDrop;")
      .replace("#include <dithering_fragment>", `#include <dithering_fragment>
        float f = smoothstep(${(COLUMN * 0.28).toFixed(2)}, ${COLUMN.toFixed(2)}, vDrop);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, uBg, f);`);
  };

  // One column geometry, top face at y = 0. Top faces get the "top" colour, sides the "side" colour.
  const geo = new THREE.BoxGeometry(1, COLUMN + 0.02, 1);
  geo.translate(0, -COLUMN / 2, 0);
  const colAttr = new Float32Array(geo.attributes.position.count * 3);
  geo.setAttribute("color", new THREE.BufferAttribute(colAttr, 3));
  const paintColumns = (t) => {
    const top = new THREE.Color(t.top), side = new THREE.Color(t.side);
    const sx = new THREE.Color(t.sideX), sz = new THREE.Color(t.sideZ);
    const n = geo.attributes.normal;
    for (let i = 0; i < n.count; i++) {
      const c = n.getY(i) > 0.5 ? top : n.getX(i) > 0.5 ? sx : n.getZ(i) > 0.5 ? sz : side;
      colAttr[i * 3] = c.r; colAttr[i * 3 + 1] = c.g; colAttr[i * 3 + 2] = c.b;
    }
    geo.attributes.color.needsUpdate = true;
  };

  const group = new THREE.Group();
  steps.forEach((p) => {
    const m = new THREE.Mesh(geo, plaster);
    m.position.copy(p);
    m.castShadow = true;
    m.receiveShadow = true;
    group.add(m);
  });
  scene.add(group);

  // A thin plaster slab on the riser line of every tread reads as a nosing at hero size.
  // The ball: clay, matte, with a soft contact shadow that sits on the tread.
  const ballMat = new THREE.MeshLambertMaterial({ color: 0xB5523B });
  const R = 0.2;
  const ball = new THREE.Mesh(new THREE.SphereGeometry(R, 40, 24), ballMat);
  scene.add(ball);
  const blobTex = (() => {
    const c = document.createElement("canvas"); c.width = c.height = 64;
    const g = c.getContext("2d");
    const grd = g.createRadialGradient(32, 32, 2, 32, 32, 30);
    grd.addColorStop(0, "rgba(40,28,18,0.45)"); grd.addColorStop(1, "rgba(40,28,18,0)");
    g.fillStyle = grd; g.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  })();
  const blob = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.62), new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false }));
  blob.rotation.x = -Math.PI / 2;
  scene.add(blob);

  // Light from the low left, long soft shadows across the treads.
  const hemi = new THREE.HemisphereLight(0xffffff, 0x000000, 1);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffffff, 2);
  sun.position.set(centre.x - 9, centre.y + 12, centre.z + 5);
  sun.target.position.copy(centre);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.radius = 5;
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.02;
  const sc = sun.shadow.camera;
  sc.left = -14; sc.right = 14; sc.top = 14; sc.bottom = -14; sc.near = 1; sc.far = 60;
  scene.add(sun, sun.target);

  let themeName = "";
  const setTheme = (name) => {
    const t = THEMES[name] || THEMES.light;
    themeName = name;
    scene.background = new THREE.Color(t.bg);
    uBg.value.set(((t.bg >> 16) & 255) / 255, ((t.bg >> 8) & 255) / 255, (t.bg & 255) / 255);
    paintColumns(t);
    hemi.color.set(t.hemiSky); hemi.groundColor.set(t.hemiGround); hemi.intensity = t.hemi;
    sun.color.set(t.light); sun.intensity = t.intensity;
    ballMat.color.set(t.ball);
    render();
  };

  // Ball path: tread centre to tread centre; the hop after the last tread lands on the first one pushed along
  // the view diagonal, which is the first tread on screen. Then the position swaps back with no visible jump.
  const diag = new THREE.Vector3(GAP_X, N * RISE, GAP_Z);
  const STEP_MS = 620;
  const pos = new THREE.Vector3();
  let lastStep = -1;
  const placeBall = (now) => {
    const tt = now / STEP_MS;
    const i = Math.floor(tt) % N;
    const f = tt - Math.floor(tt);
    const seam = i === N - 1;
    const a = steps[i];
    const b = seam ? steps[0].clone().add(diag) : steps[i + 1];
    const e = f < 0.22 ? 0 : Math.min(1, (f - 0.22) / 0.6);         // rest, then hop
    const s = e * e * (3 - 2 * e);
    pos.lerpVectors(a, b, s);
    const lift = Math.sin(Math.PI * s);
    const ground = pos.y;                                           // tread height under the ball
    pos.y += R + lift * 0.6;
    if (seam && e >= 1) pos.sub(diag);                              // same pixel on screen, real first step
    ball.position.copy(pos);
    const gy = (seam && e >= 1 ? ground - diag.y : (s < 0.5 ? a.y : b.y)) + 0.012;
    blob.position.set(pos.x, (seam && e >= 1) ? steps[0].y + 0.012 : gy, pos.z);
    blob.scale.setScalar(1 - lift * 0.45);
    blob.material.opacity = 1 - lift * 0.6;
    const at = e >= 1 ? (i + 1) % N : i;
    if (at !== lastStep) { lastStep = at; opts.onStep?.(at); }
  };

  // Size: frame the whole stair with a little air, the stair sitting slightly low (cropped by the plate edge).
  let w = 1, h = 1;
  const resize = () => {
    const r = canvas.getBoundingClientRect();
    w = Math.max(1, r.width); h = Math.max(1, r.height);
    renderer.setSize(w, h, false);
    const aspect = w / h;
    const half = (aspect > 1 ? 4.7 : 5.8) * (opts.zoom || 1);
    cam.left = -half * aspect; cam.right = half * aspect; cam.top = half; cam.bottom = -half;
    cam.updateProjectionMatrix();
    render();
  };

  function render() {
    placeCamera();
    renderer.render(scene, cam);
  }

  let raf = 0, running = false;
  const t0 = performance.now() - 0.4 * STEP_MS;
  const loop = (now) => {
    if (!running) return;
    placeBall(now - t0);
    render();
    raf = requestAnimationFrame(loop);
  };

  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  setTheme(opts.theme || "light");
  placeBall(0.4 * STEP_MS);
  resize();

  return {
    start() { if (running) return; running = true; raf = requestAnimationFrame(loop); },
    stop() { running = false; cancelAnimationFrame(raf); },
    setTurn(p) { turn = Math.max(0, Math.min(1, p)); if (!running) render(); },
    setTheme(name) { if (name !== themeName) setTheme(name); },
    renderOnce(ms = 0) { placeBall(ms); render(); },
    dispose() {
      this.stop(); ro.disconnect();
      geo.dispose(); plaster.dispose(); ballMat.dispose(); blobTex.dispose(); renderer.dispose();
    },
  };
}
