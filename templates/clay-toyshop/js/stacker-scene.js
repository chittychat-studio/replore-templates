/*
  stacker-scene.js: the hero's signature moment. The clay ring stacker builds itself: the base lands, then
  five rings drop onto the peg one at a time and squash as they hit, then the knob pops on top. After that
  the stack sways a little and leans toward a fine pointer. "Stack it again" knocks the rings up and
  replays the drop. three.js 0.186.1 (vendored), matte clay, no tone mapping so the palette colours stay true.
  Rules: lazy (imported when the hero is near), pixel ratio capped at 2, paused off screen and in hidden tabs,
  wall-clock timing, final pose only under reduced motion; the still image (assets/toys/hero-stack.webp,
  rendered from this same view by tools/render.html) stays if WebGL is missing. Scroll: setProgress(0..1),
  fed by Motion scroll from home.js, turns the stack as the hero leaves.
  Original work for the Cardzo template gallery. MIT licence.
*/
import * as THREE from "../vendor/three/three.module.js";
import { stacker, contactShadow, lights, PALETTES } from "./toys.js";

export const HERO_VIEW = { w: 1000, h: 1100, fov: 30, pos: [3.9, 4.0, 12.0], look: [0, 2.1, 0], shadow: 6.2 };

export function buildHero(p = PALETTES.bright) {
  const s = stacker(p);
  s.group.rotation.y = 0.35;
  return s;
}

const DROP = 0.42, SQUASH = 0.42, GAP = 0.36, START = 0.45;
const easeIn = (t) => t * t;
const clamp01 = (t) => Math.max(0, Math.min(1, t));

export function mountStacker(figure) {
  const canvas = figure.querySelector("canvas");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch (e) {
    return null;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;

  const scene = new THREE.Scene();
  lights(scene);
  const hero = buildHero();
  const { group, rings, restY, knob, knobY } = hero;
  scene.add(group, contactShadow(HERO_VIEW.shadow));
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.ShadowMaterial({ opacity: 0.16 }));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);
  const base = group.children.slice(0, 2);     // the base and the peg
  const baseZ = rings.map((r) => r.scale.z);

  const camera = new THREE.PerspectiveCamera(HERO_VIEW.fov, HERO_VIEW.w / HERO_VIEW.h, 0.1, 100);
  camera.position.set(...HERO_VIEW.pos);
  camera.lookAt(...HERO_VIEW.look);

  const resize = () => {
    const r = figure.getBoundingClientRect();
    renderer.setSize(Math.max(1, r.width), Math.max(1, r.height), false);
    camera.aspect = r.width / Math.max(1, r.height);
    camera.updateProjectionMatrix();
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(figure);

  // a landing squash: wider and shorter on impact, settling with a damped wobble
  const squash = (t) => {
    if (t <= 0 || t >= 1) return [1, 1];
    const k = Math.sin(t * Math.PI * 2.2) * Math.exp(-t * 4.5) * 0.24;
    return [1 + k * 0.6, 1 - k];
  };

  function pose(t) {
    // base and peg pop up from the floor
    const b = clamp01(t / 0.4);
    const [bx, by] = b < 1 ? [b * (1 + Math.sin(b * Math.PI) * 0.1), b] : [1, 1];
    base.forEach((m) => m.scale.set(bx, by, bx));
    rings.forEach((ring, i) => {
      const t0 = START + i * (DROP + GAP);
      const f = clamp01((t - t0) / DROP);
      ring.visible = t >= t0;
      ring.position.y = restY[i] + (1 - easeIn(f)) * 7.5;
      const [sx, sy] = squash((t - t0 - DROP) / SQUASH);
      ring.scale.set(sx, sx, baseZ[i] * sy);
    });
    const tk = START + rings.length * (DROP + GAP);
    const fk = clamp01((t - tk) / 0.32);
    knob.visible = t >= tk;
    knob.position.y = knobY + (1 - easeIn(fk)) * 6;
    const [kx, ky] = squash((t - tk - 0.32) / 0.4);
    knob.scale.set(kx, ky, kx);
  }
  const END = START + rings.length * (DROP + GAP) + 0.8;

  let px = 0, py = 0, tx = 0, ty = 0;
  const onMove = (e) => {
    const r = figure.getBoundingClientRect();
    tx = ((e.clientX - r.left) / r.width - 0.5) * 0.5;
    ty = ((e.clientY - r.top) / r.height - 0.5) * 0.12;
  };
  if (matchMedia("(hover: hover) and (pointer: fine)").matches && !reduce) addEventListener("pointermove", onMove, { passive: true });

  let clock = 0, last = 0, raf = 0, running = false, scrollP = 0;
  function draw() {
    pose(clock);
    const idle = Math.max(0, clock - END);
    px += (tx - px) * 0.05; py += (ty - py) * 0.05;
    group.rotation.y = 0.35 + Math.sin(idle * 0.5) * 0.18 + px + scrollP * 0.9;
    group.rotation.z = Math.sin(idle * 0.9) * 0.025 + py * 0.3;
    renderer.render(scene, camera);
  }
  function loop(now) {
    if (!running) return;
    clock += Math.min(0.1, (now - last) / 1000);   // wall clock, capped so a stalled tab does not jump
    last = now;
    draw();
    raf = requestAnimationFrame(loop);
  }
  const play = () => { if (running || reduce) return; running = true; last = performance.now(); raf = requestAnimationFrame(loop); };
  const pause = () => { running = false; cancelAnimationFrame(raf); };

  if (reduce) { clock = END + 1; }
  draw();
  figure.dataset.state = "live";

  const io = new IntersectionObserver(([e]) => (e.isIntersecting && !document.hidden ? play() : pause()));
  io.observe(figure);
  const onVis = () => (document.hidden ? pause() : figure.getBoundingClientRect().bottom > 0 && play());
  document.addEventListener("visibilitychange", onVis);

  return {
    replay() { if (reduce) return; clock = 0; play(); },
    // scroll progress (0..1) of the hero, from Motion scroll in home.js: the stacker turns as the hero leaves
    setProgress(p) { scrollP = Math.min(1, Math.max(0, p)); if (!running && !reduce) draw(); },
    dispose() {
      pause(); io.disconnect(); ro.disconnect();
      removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
      scene.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); o.material.map?.dispose(); o.material.dispose(); } });
      renderer.dispose();
    }
  };
}
