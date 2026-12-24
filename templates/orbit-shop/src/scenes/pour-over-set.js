/*
  pour-over-set: the store's hero product, built from code. A pleated stoneware dripper with a
  side handle sits on a glass server (coffee inside, an oak collar tied with a cord), on a low
  plinth with a soft contact shadow. No model file, no textures.

  Built on the engine kit (../engine/three/kit.js), mounted through the engine runner, so it
  inherits the runner's rules: lazy load, pixel ratio capped at 2, paused off screen and in
  hidden tabs, one still frame under reduced motion, fallback image on any WebGL failure.

  opts (all optional)
    mode       "hero" (default): turns slowly, drag sideways to turn it yourself.
               "story": no drag; setFocus(i) swings the camera to one feature at a time.
    variant    { glaze, collar, roughness, scale } the starting variant (see setVariant)
    ground     "bg" (default) or "surface": the theme role painted behind the set. The canvas is
               opaque in that colour so the glass refracts the real ground, and matches the page.
    speed      turns per minute in hero mode (default 3)

  Extra methods on the returned scene (besides the kit's start, stop, render, ...)
    setVariant({ glaze: "#hex", collar: "#hex", roughness: 0..1, scale: number })
               recolours the glaze and collar and resizes the set, easing over about 300ms,
               with a short turn so the change reads. Snaps when the loop is not running.
    setFocus(index)   story mode: 0 pleats, 1 handle, 2 server, 3 collar, 4 the whole set
    nudge(direction)  turn by hand from a button: +1 or -1

  Original work for the Orbit template (Cardzo). MIT licence.
*/
import { sceneBase, THREE, contactShadow, studioEnvironment, toColor, clamp01, ease } from "../engine/three/kit.js";
import { mergeVertices } from "../engine/three/vendor/three/addons/BufferGeometryUtils.js";

const PLEATS = 20;

// Camera framing per story step: product turn (radians), look-at height, distance factor, elevation.
const FOCUS = [
  { angle: 0.35, y: 1.62, zoom: 0.6, el: 0.2 }, // the pleats
  { angle: -0.55, y: 1.6, zoom: 0.64, el: 0.1 }, // the handle
  { angle: 2.6, y: 0.5, zoom: 0.6, el: 0.05 }, // the glass server and the coffee in it
  { angle: 1.35, y: 0.78, zoom: 0.66, el: 0.08 }, // the oak collar
  { angle: 0.6, y: 1.12, zoom: 1, el: 0.14 }, // the whole set
];
const HERO = { y: 1.12, zoom: 1, el: 0.14 };

const smooth = (a, b, x) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

function lathe(points, segments) {
  return new THREE.LatheGeometry(points.map(([r, y]) => new THREE.Vector2(r, y)), segments);
}

// The dripper: one closed profile (foot, cone, rim, inner wall, outlet) turned on a lathe, then
// pushed in and out by angle to make the pleats. Inner and outer walls move together, so the
// wall keeps its thickness. The foot and the rim stay round.
function dripperGeometry(low) {
  const outline = [
    [0.17, 0.0], [0.76, 0.0], [0.8, 0.018], [0.81, 0.04], [0.79, 0.066], [0.4, 0.074],
    [0.345, 0.12], [0.36, 0.16], [1.0, 1.1], [1.035, 1.145], [1.03, 1.18], [1.0, 1.195],
    [0.965, 1.17], [0.3, 0.185], [0.215, 0.13], [0.17, 0.09], [0.17, 0.0],
  ];
  const geo = lathe(outline, PLEATS * (low ? 6 : 10));
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const fade = smooth(0.16, 0.34, y) * (1 - smooth(1.04, 1.12, y));
    if (fade <= 0) continue;
    const a = Math.atan2(z, x);
    const ridge = Math.pow(Math.abs(Math.sin((a * PLEATS) / 2)), 0.65);
    const k = 1 + 0.075 * fade * (ridge - 0.55);
    p.setXYZ(i, x * k, y, z * k);
  }
  // Weld the lathe seam and recompute normals so the pleats shade as one surface.
  geo.deleteAttribute("normal");
  geo.deleteAttribute("uv");
  const welded = mergeVertices(geo, 1e-4);
  welded.computeVertexNormals();
  geo.dispose();
  return welded;
}

function handleGeometry(low) {
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.5, 0.4, 0), new THREE.Vector3(0.8, 0.43, 0), new THREE.Vector3(1.02, 0.6, 0),
    new THREE.Vector3(1.05, 0.82, 0), new THREE.Vector3(0.99, 0.96, 0), new THREE.Vector3(0.9, 0.99, 0),
  ]);
  return new THREE.TubeGeometry(curve, low ? 32 : 64, 0.05, low ? 8 : 14, false);
}

// Glass server: outer wall up, lip, inner wall down, closed base.
const SERVER = [
  [0, 0], [0.62, 0], [0.7, 0.015], [0.745, 0.07], [0.78, 0.36], [0.765, 0.52], [0.68, 0.7],
  [0.61, 0.86], [0.6, 0.98], [0.635, 1.03], [0.655, 1.06], [0.63, 1.068], [0.575, 1.0],
  [0.572, 0.86], [0.645, 0.7], [0.735, 0.52], [0.752, 0.36], [0.72, 0.09], [0.66, 0.045], [0, 0.04],
];
const COFFEE = [[0, 0.045], [0.655, 0.045], [0.7, 0.09], [0.73, 0.3], [0, 0.3]];
const COLLAR = [[0.69, 0.6], [0.765, 0.605], [0.675, 0.87], [0.6, 0.865], [0.69, 0.6]];
const DRIPPER_SEAT = 1.066; // the dripper's foot rests on the server's lip

export default function create(canvas, opts = {}) {
  const mode = opts.mode === "story" ? "story" : "hero";
  const ground = opts.ground === "surface" ? "surface" : "bg";
  const auto = ((opts.speed ?? 3) * Math.PI * 2) / 60;

  let C = null; // the kit context, kept for the methods below
  let mats = null, set = null, shadow = null, env = null;
  let angle = mode === "hero" ? 0.6 : FOCUS[0].angle;
  let velocity = 0, dragging = false, lastX = 0, appear = -1, pointerId = null;
  let variantSeen = false;
  let lastKey = "";
  const cur = { rough: 0.38, scale: 1, y: HERO.y, zoom: HERO.zoom, el: HERO.el };
  const tgt = { rough: 0.38, scale: 1, angle, y: HERO.y, zoom: HERO.zoom, el: HERO.el };
  let glazeTarget = null, collarTarget = null;

  if (mode === "story") {
    const f = FOCUS[0];
    cur.y = tgt.y = f.y;
    cur.zoom = tgt.zoom = f.zoom;
    cur.el = tgt.el = f.el;
  }

  const onDown = (e) => {
    if (dragging) return; // a second finger never takes over a drag
    dragging = true;
    pointerId = e.pointerId;
    lastX = e.clientX;
    canvas.setPointerCapture?.(e.pointerId);
    canvas.style.cursor = "grabbing";
  };
  const onMove = (e) => {
    if (!dragging || e.pointerId !== pointerId) return;
    const dx = e.clientX - lastX;
    lastX = e.clientX;
    angle += dx * 0.012;
    velocity = dx * 0.012 * 60;
    if (!base.running) { apply(0, 1); base.render(); }
  };
  const onUp = (e) => {
    if (e.pointerId !== pointerId) return;
    dragging = false;
    pointerId = null;
    canvas.style.cursor = "grab";
  };

  function fitDistance() {
    const t = Math.tan((C.camera.fov * Math.PI) / 360);
    return Math.max(2.95 / (2 * t), 3.5 / (2 * t * C.camera.aspect));
  }

  // Push the current state onto the scene graph and the camera.
  function apply(time, t) {
    mats.glaze.roughness = cur.rough;
    set.scale.setScalar(cur.scale);
    const sway = mode === "story" && !C.reduced ? Math.sin(time * 0.5) * 0.05 : 0;
    set.rotation.y = angle + (1 - t) * -0.5 + sway;
    set.position.y = (1 - t) * 0.15;
    shadow.material.opacity = 0.4 * (0.4 + 0.6 * t);
    shadow.scale.setScalar(0.85 + 0.15 * cur.scale);
    const d = fitDistance() * cur.zoom;
    const px = mode === "hero" && !C.reduced ? C.pointer.x * 0.25 : 0;
    C.target.set(0, cur.y * cur.scale, 0);
    C.camera.position.set(px, C.target.y + d * Math.sin(cur.el), d * Math.cos(cur.el));
    C.camera.lookAt(C.target);
  }

  // Jump straight to the targets (reduced motion, or a change while the loop is paused).
  function snap() {
    if (glazeTarget) mats.glaze.color.copy(glazeTarget);
    if (collarTarget) mats.collar.color.copy(collarTarget);
    cur.rough = tgt.rough;
    cur.scale = tgt.scale;
    if (mode === "story") {
      angle = tgt.angle;
      cur.y = tgt.y; cur.zoom = tgt.zoom; cur.el = tgt.el;
    }
    apply(0, 1);
  }

  const base = sceneBase(canvas, opts, {
    camera: { fov: 26, position: [0, 1.9, 7.6], target: [0, HERO.y, 0] },
    renderer: { toneMapping: "neutral" },
    setup(ctx) {
      C = ctx;
      const low = ctx.quality === "low";
      mats = {
        glaze: new THREE.MeshPhysicalMaterial({ roughness: 0.38, clearcoat: 0.55, clearcoatRoughness: 0.28 }),
        glass: low
          ? new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.05, transparent: true, opacity: 0.24, depthWrite: false })
          : new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.04, transmission: 1, thickness: 0.06, ior: 1.5 }),
        coffee: new THREE.MeshStandardMaterial({ color: 0x2b1a10, roughness: 0.12 }),
        collar: new THREE.MeshStandardMaterial({ roughness: 0.72 }),
        cord: new THREE.MeshStandardMaterial({ roughness: 0.6 }),
        plinth: new THREE.MeshStandardMaterial({ roughness: 0.92 }),
      };

      const plinth = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.48, 0.22, low ? 64 : 112), mats.plinth);
      plinth.position.y = -0.11;
      ctx.scene.add(plinth);
      shadow = contactShadow({ radius: 1.05, opacity: 0.4 });
      shadow.position.y = 0.002;
      ctx.scene.add(shadow);

      set = new THREE.Group();
      const server = new THREE.Mesh(lathe(SERVER, low ? 64 : 112), mats.glass);
      const coffee = new THREE.Mesh(lathe(COFFEE, low ? 48 : 80), mats.coffee);
      const collar = new THREE.Mesh(lathe(COLLAR, low ? 64 : 112), mats.collar);
      const cord = new THREE.Mesh(new THREE.TorusGeometry(0.725, 0.014, 8, low ? 64 : 112), mats.cord);
      cord.rotation.x = Math.PI / 2;
      cord.position.y = 0.735;
      server.renderOrder = 2; // glass after the coffee and collar it shows
      const dripper = new THREE.Group();
      dripper.add(new THREE.Mesh(dripperGeometry(low), mats.glaze), new THREE.Mesh(handleGeometry(low), mats.glaze));
      dripper.position.y = DRIPPER_SEAT;
      set.add(coffee, collar, cord, server, dripper);
      ctx.scene.add(set);

      ctx.scene.add(new THREE.HemisphereLight(0xffffff, 0x8a8478, 0.7));
      const key = new THREE.DirectionalLight(0xffffff, 2.0);
      key.position.set(3.5, 5, 4);
      const rim = new THREE.DirectionalLight(0xffffff, 0.8);
      rim.position.set(-4, 3, -3);
      ctx.scene.add(key, rim);

      const v = opts.variant || {};
      lastKey = [v.glaze, v.collar, v.roughness, v.scale].join("|");
      if (mode === "story" && typeof opts.focus === "number") {
        const f = FOCUS[Math.max(0, Math.min(FOCUS.length - 1, opts.focus | 0))];
        angle = tgt.angle = f.angle;
        cur.y = tgt.y = f.y;
        cur.zoom = tgt.zoom = f.zoom;
        cur.el = tgt.el = f.el;
      }
      glazeTarget = toColor(v.glaze || "#e9e4da");
      collarTarget = toColor(v.collar || "#a87e52");
      tgt.rough = typeof v.roughness === "number" ? v.roughness : 0.38;
      tgt.scale = typeof v.scale === "number" ? v.scale : 1;
      snap();

      if (mode === "hero") {
        canvas.addEventListener("pointerdown", onDown);
        canvas.addEventListener("pointermove", onMove);
        canvas.addEventListener("pointerup", onUp);
        canvas.addEventListener("pointercancel", onUp);
        canvas.style.cursor = "grab";
      }
    },
    theme(ctx, c) {
      mats.plinth.color.copy(ground === "surface" ? c.surface2 : c.surface);
      mats.cord.color.copy(c.ink);
      shadow.material.color.copy(c.ink);
      ctx.scene.background = (ground === "surface" ? c.surface : c.bg).clone();
      if (env) env.dispose();
      env = studioEnvironment(ctx.renderer, c, { accentStrength: 0.35 });
      ctx.scene.environment = env.texture;
    },
    resize() {
      if (set) apply(0, 1);
    },
    frame(ctx, dt, time) {
      if (appear < 0) appear = time;
      const t = ctx.reduced || mode === "story" ? 1 : ease.outExpo(clamp01((time - appear) / 0.9)); // wall clock, from a near-final pose
      const k = 1 - Math.exp(-dt * 10); // variant change settles in about 300ms
      if (glazeTarget) mats.glaze.color.lerp(glazeTarget, k);
      if (collarTarget) mats.collar.color.lerp(collarTarget, k);
      cur.rough += (tgt.rough - cur.rough) * k;
      cur.scale += (tgt.scale - cur.scale) * k;

      if (mode === "hero") {
        if (!dragging) {
          // Ease a hand-given speed back to the turntable's own pace.
          velocity += (auto - velocity) * (1 - Math.exp(-dt * 1.6));
          angle += velocity * dt;
        }
      } else {
        const kf = 1 - Math.exp(-dt * 3.2);
        let da = (tgt.angle - angle) % (Math.PI * 2);
        if (da > Math.PI) da -= Math.PI * 2;
        if (da < -Math.PI) da += Math.PI * 2;
        angle += da * kf;
        cur.y += (tgt.y - cur.y) * kf;
        cur.zoom += (tgt.zoom - cur.zoom) * kf;
        cur.el += (tgt.el - cur.el) * kf;
      }
      apply(time, t);
    },
    dispose() {
      if (env) env.dispose();
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      mats = null;
    },
  });

  base.setVariant = (v = {}) => {
    if (!mats) return;
    const key = [v.glaze, v.collar, v.roughness, v.scale].join("|");
    const changed = key !== lastKey;
    lastKey = key;
    if (v.glaze) glazeTarget = toColor(v.glaze);
    if (v.collar) collarTarget = toColor(v.collar);
    if (typeof v.roughness === "number") tgt.rough = v.roughness;
    if (typeof v.scale === "number") tgt.scale = v.scale;
    // A real change gets a short turn that says "this one is new". Not under reduced motion.
    if (changed && variantSeen && mode === "hero" && !C.reduced) velocity += 2.4;
    variantSeen = true;
    if (!base.running) { snap(); base.render(); }
  };

  base.setFocus = (index) => {
    if (!mats || mode !== "story") return;
    const f = FOCUS[Math.max(0, Math.min(FOCUS.length - 1, index | 0))];
    tgt.angle = f.angle; tgt.y = f.y; tgt.zoom = f.zoom; tgt.el = f.el;
    if (!base.running) { snap(); base.render(); }
  };

  base.nudge = (direction = 1) => {
    if (!mats || mode !== "hero") return;
    const dir = direction < 0 ? -1 : 1;
    if (C.reduced || !base.running) {
      angle += dir * (Math.PI / 4);
      apply(0, 1);
      base.render();
    } else {
      velocity += dir * 3.2;
    }
  };

  return base;
}
