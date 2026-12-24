/*
  scene-car.js: the Halden Arc on its turntable, the template's 3D moment.
  The coupe is built from code, no model file: an extruded, bevelled side profile for the body, a narrower
  tinted greenhouse on top, aero disc wheels, a full-width rear light bar and a slim front light line.
  It sits on a baked contact shadow inside a thin accent ring and turns slowly; it leans toward a fine pointer and turns further as the page scrolls.
  Intro (wall clock, about 1.2 s): the car rises a few centimetres into place while both light bars sweep on.
  setPaint(hex) repaints over 0.6 s; setWheels("aero" | "spoke") swaps the rim face.
  Pixel ratio capped by the runner (2), paused off screen, one still frame under reduced motion.
  Original work for Cardzo. MIT licence.
*/
import { sceneBase, THREE, clamp01, ease, roomEnvironment, bakedContactShadow } from "../engine/three/kit.js";

function bodyShape() {
  const s = new THREE.Shape();
  const arch = (cx, from, to) => s.absarc(cx, 0.36, 0.42, from, to, true);
  const a = Math.asin(0.13 / 0.42);
  s.moveTo(2.12, 0.23);
  s.quadraticCurveTo(2.33, 0.24, 2.34, 0.44);
  s.quadraticCurveTo(2.36, 0.56, 2.24, 0.62);
  s.bezierCurveTo(1.9, 0.72, 1.4, 0.79, 0.95, 0.82);
  s.lineTo(-1.55, 0.86);
  s.quadraticCurveTo(-2.12, 0.86, -2.27, 0.74);
  s.quadraticCurveTo(-2.36, 0.62, -2.33, 0.46);
  s.quadraticCurveTo(-2.31, 0.25, -2.12, 0.23);
  s.lineTo(-1.45 - 0.42 * Math.cos(a), 0.23);
  arch(-1.45, Math.PI + a, -a);
  s.lineTo(1.45 - 0.42 * Math.cos(a), 0.23);
  arch(1.45, Math.PI + a, -a);
  s.lineTo(2.12, 0.23);
  return s;
}

function cabinShape() {
  const s = new THREE.Shape();
  s.moveTo(1.02, 0.8);
  s.bezierCurveTo(0.72, 0.98, 0.42, 1.2, 0.05, 1.24);
  s.bezierCurveTo(-0.55, 1.28, -1.05, 1.18, -1.38, 1.0);
  s.quadraticCurveTo(-1.62, 0.9, -1.78, 0.84);
  s.lineTo(1.02, 0.8);
  return s;
}

function extrude(shape, depth, bevel, seg = 28) {
  const g = new THREE.ExtrudeGeometry(shape, {
    depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel * 0.9, bevelSegments: 6, curveSegments: seg,
  });
  g.translate(0, 0, -depth / 2);
  g.computeVertexNormals();
  return g;
}

export default function create(canvas, opts = {}) {
  let car, lift, paint, rim, rimSpokes, frontLight, rearLight, ringMat, shadow, env;
  const paintFrom = new THREE.Color(), paintTo = new THREE.Color();
  let paintT = 1, wheelsMode = opts.wheels || "spoke";
  const turn = opts.turn ?? 0.11;           // radians per second
  const startAngle = opts.angle ?? -0.62;    // a front three-quarter view
  const base = sceneBase(canvas, opts, {
    camera: { fov: 26, position: [0, 1.25, 5.6], target: [0, 0.55, 0] },
    renderer: { toneMapping: "aces", exposure: 1.0 },
    setup(ctx) {
      env = roomEnvironment(ctx.renderer, { intensity: 1.1, wall: 0.42, floor: 0.2 });
      ctx.scene.environment = env.texture;
      car = new THREE.Group();          // turns
      lift = new THREE.Group();         // rises during the intro; the shadow stays on the floor
      car.add(lift);
      ctx.scene.add(car);

      paint = new THREE.MeshPhysicalMaterial({ color: new THREE.Color(opts.paint || "#ECEEF0"), metalness: 0.35, roughness: 0.34, clearcoat: 0.7, clearcoatRoughness: 0.22 });
      const glass = new THREE.MeshPhysicalMaterial({ color: 0x0d1013, metalness: 0.55, roughness: 0.07, clearcoat: 1, clearcoatRoughness: 0.05 });
      const trim = new THREE.MeshStandardMaterial({ color: 0x15171a, metalness: 0.3, roughness: 0.55 });
      const tyre = new THREE.MeshStandardMaterial({ color: 0x141517, metalness: 0, roughness: 0.92 });
      rim = new THREE.MeshStandardMaterial({ color: 0x9aa0a8, metalness: 0.85, roughness: 0.28 });

      const body = new THREE.Mesh(extrude(bodyShape(), 1.56, 0.13), paint);
      lift.add(body);
      const cabin = new THREE.Mesh(extrude(cabinShape(), 1.18, 0.15, 36), glass);
      cabin.position.y = -0.005;
      lift.add(cabin);
      // a thin roof spine in body colour, so the glass reads as a canopy
      const spine = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.02, 0.5), paint);
      spine.position.set(-0.35, 1.29, 0); spine.rotation.z = 0.02;
      lift.add(spine);
      // sills between the arches
      const sill = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.09, 1.86), trim);
      sill.position.set(0, 0.27, 0);
      lift.add(sill);

      // light bars: a slim white line at the nose, a full-width bar at the tail
      frontLight = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.035, 1.5), new THREE.MeshBasicMaterial({ color: 0xffffff }));
      frontLight.position.set(2.34, 0.57, 0);
      lift.add(frontLight);
      rearLight = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.05, 1.72), new THREE.MeshBasicMaterial({ color: new THREE.Color(opts.accent || "#FF5B1F") }));
      rearLight.position.set(-2.37, 0.66, 0);
      lift.add(rearLight);

      // wheels
      const tyreGeo = new THREE.CylinderGeometry(0.36, 0.36, 0.27, 48, 1, false);
      tyreGeo.rotateX(Math.PI / 2);
      const discGeo = new THREE.CylinderGeometry(0.27, 0.27, 0.02, 48);
      discGeo.rotateX(Math.PI / 2);
      const spokeGeo = new THREE.BoxGeometry(0.07, 0.25, 0.025);
      spokeGeo.translate(0, 0.125, 0);
      rimSpokes = [];
      for (const x of [-1.45, 1.45]) for (const zs of [-1, 1]) {
        const w = new THREE.Group();
        w.position.set(x, 0.36, zs * 0.8);
        w.add(new THREE.Mesh(tyreGeo, tyre));
        const disc = new THREE.Mesh(discGeo, rim);
        disc.position.z = zs * 0.14;
        w.add(disc);
        const spokes = new THREE.Group();
        for (let i = 0; i < 5; i++) { const sp = new THREE.Mesh(spokeGeo, trim); sp.rotation.z = (i / 5) * Math.PI * 2; spokes.add(sp); }
        spokes.position.z = zs * 0.155;
        w.add(spokes);
        rimSpokes.push({ disc, spokes });
        lift.add(w);
      }

      // floor: baked contact shadow and a thin accent turntable ring
      shadow = bakedContactShadow({ width: 6.4, depth: 3.6, height: 1.2, resolution: 256, blur: 4, darkness: 1.6, opacity: 0.55 });
      car.add(shadow.mesh);
      ringMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(opts.accent || "#FF5B1F"), transparent: true, opacity: 0.55 });
      const ring = new THREE.Mesh(new THREE.RingGeometry(2.86, 2.88, 160), ringMat);
      ring.rotation.x = -Math.PI / 2; ring.position.y = 0.002; ring.userData.noContactShadow = true;
      ring.scale.set(1, 0.62, 1);
      ctx.scene.add(ring);
      car.rotation.y = startAngle;
      shadow.bake(ctx.renderer, ctx.scene);
      ctx.applyWheels = () => rimSpokes.forEach(({ spokes }) => { spokes.visible = wheelsMode === "spoke"; });
      ctx.applyWheels();
    },
    theme(ctx, c) {
      ringMat.color.copy(c.accent);
      rearLight.material.color.copy(c.accent);
    },
    resize(ctx, w, h) {
      // keep the whole car in frame on narrow screens
      const aspect = w / h, fill = Math.min(0.85, 0.55 + (3.3 - aspect) * 0.2);
      const d = 4.8 / (fill * 0.4618 * aspect);
      ctx.camera.position.set(0, 0.55 + d * 0.125, d);
      ctx.camera.lookAt(ctx.target);
    },
    frame(ctx, dt, time) {
      const t = ctx.reduced ? 3 : time;
      const intro = ctx.reduced ? 1 : ease.outExpo(clamp01(time / 1.2));
      lift.position.y = (1 - intro) * 0.12;
      const sweep = ctx.reduced ? 1 : clamp01((time - 0.25) / 0.7);
      frontLight.scale.z = Math.max(0.001, ease.outCubic(sweep));
      rearLight.scale.z = Math.max(0.001, ease.outCubic(sweep));
      // scroll: the turntable carries on turning as you scroll (ctx.progress 0..1 from Motion's scroll())
      car.rotation.y = startAngle + (ctx.reduced ? 0 : Math.sin(t * turn * 2.2) * 0.55) + ctx.pointer.x * 0.12 + (ctx.progress || 0) * 0.9;
      car.rotation.x = ctx.pointer.y * 0.02;
      if (paintT < 1) {
        paintT = Math.min(1, paintT + dt / 0.6);
        paint.color.copy(paintFrom).lerp(paintTo, ease.outCubic(paintT));
        ringMat.opacity = 0.55 + 0.4 * Math.sin(paintT * Math.PI);
      }
    },
    dispose() { env && env.dispose(); shadow && shadow.dispose && shadow.dispose(); },
  });
  base.setPaint = (hex) => {
    paintFrom.copy(paint.color); paintTo.set(hex);
    if (opts.reducedMotion) { paint.color.copy(paintTo); paintT = 1; } else paintT = 0;
    if (!base.running) base.render(opts.reducedMotion ? 0 : 0.6);
  };
  base.setWheels = (mode) => { wheelsMode = mode; rimSpokes.forEach(({ spokes }) => { spokes.visible = mode === "spoke"; }); if (!base.running) base.render(); };
  return base;
}
