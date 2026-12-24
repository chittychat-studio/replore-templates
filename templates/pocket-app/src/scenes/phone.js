/*
  phone.js: a procedural phone for the pocket-app template, built on engine/three/kit.js.

  The phone is modelled in three.js (rounded aluminium band, glass front, side buttons). Its
  screen is NOT a texture: the live HTML app screen sits in a layer above the canvas, and every
  frame this scene reports where the four screen corners land on the canvas (onQuad). The page
  maps the HTML screen onto those corners with a CSS matrix3d, so the screen stays real,
  crisp, themeable text that matches the 3D phone's perspective exactly.

  opts (besides the kit's quality, maxDpr, colors, reducedMotion)
    onQuad(points)   called with [x0,y0, x1,y1, x2,y2, x3,y3] in CSS pixels relative to the
                     canvas: top-left, top-right, bottom-right, bottom-left of the screen
    fill             share of the canvas height the phone body fills at rest (default 0.84)
    pose             { yaw, pitch } in degrees to start turning toward (default 0, 0)

  Extra method on the returned scene
    setTarget({ yaw, pitch })   degrees; the phone eases toward it (instantly under reduced motion)

  Geometry matches public/images/phone-fallback.svg: at rest (yaw 0) the body fills `fill` of
  the height, centred, so the static fallback and the first 3D frame line up.
  Original work for the Cardzo pocket-app template. MIT licence.
*/
import { sceneBase, THREE, studioEnvironment, clamp01, ease } from "../engine/three/kit.js";

/* Proportions in scene units. The screen keeps the 390 x 844 point ratio of the HTML screens. */
export const PHONE = (() => {
  const H = 3;
  const bezel = 0.055;
  const screenH = H - bezel * 2;
  const screenW = (screenH * 390) / 844;
  const W = screenW + bezel * 2;
  return { H, W, D: 0.16, R: 0.205, bezel, screenW, screenH };
})();

const DEG = Math.PI / 180;

function roundedRect(w, h, r) {
  const s = new THREE.Shape();
  const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

export default function create(canvas, opts = {}) {
  const { H, W, D, R, bezel, screenW, screenH } = PHONE;
  const fill = opts.fill ?? 0.84;
  const fov = 24;
  const tanHalf = Math.tan((fov / 2) * DEG);

  let phone, mats, env;
  let yaw = 0, pitch = 0, appear = -1;
  let target = { yaw: (opts.pose?.yaw ?? 0) * DEG, pitch: (opts.pose?.pitch ?? 0) * DEG };
  const corners = [
    new THREE.Vector3(-screenW / 2, screenH / 2, 0),
    new THREE.Vector3(screenW / 2, screenH / 2, 0),
    new THREE.Vector3(screenW / 2, -screenH / 2, 0),
    new THREE.Vector3(-screenW / 2, -screenH / 2, 0),
  ];
  const tmp = new THREE.Vector3();
  const quad = new Array(8).fill(0);

  /* Distance so the front face fills `fill` of the view height (and never clips the width). */
  function fit(ctx) {
    const aspect = ctx.width / Math.max(1, ctx.height);
    const byHeight = H / (fill * 2 * tanHalf);
    const byWidth = (W * 1.5) / (2 * tanHalf * aspect);
    const d = Math.max(byHeight, byWidth);
    ctx.camera.position.set(0, 0, d + D / 2);
    ctx.camera.lookAt(0, 0, 0);
    ctx.camera.updateProjectionMatrix();
  }

  function emit(ctx) {
    if (!phone || typeof opts.onQuad !== "function") return;
    phone.updateMatrixWorld(true);
    ctx.camera.updateMatrixWorld(true);
    for (let i = 0; i < 4; i++) {
      tmp.copy(corners[i]).applyMatrix4(phone.matrixWorld).project(ctx.camera);
      quad[i * 2] = ((tmp.x + 1) / 2) * ctx.width;
      quad[i * 2 + 1] = ((1 - tmp.y) / 2) * ctx.height;
    }
    opts.onQuad(quad);
  }

  const base = sceneBase(canvas, opts, {
    camera: { fov, position: [0, 0, 10], target: [0, 0, 0] },
    setup(ctx) {
      mats = {
        band: new THREE.MeshPhysicalMaterial({ metalness: 0.65, roughness: 0.32, clearcoat: 0.6, clearcoatRoughness: 0.2 }),
        glass: new THREE.MeshPhysicalMaterial({ color: 0x050607, metalness: 0, roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.04 }),
        screen: new THREE.MeshBasicMaterial({ color: 0x0b0d0c }),
        button: new THREE.MeshPhysicalMaterial({ metalness: 0.7, roughness: 0.3 }),
      };

      phone = new THREE.Group();

      // Body: a rounded slab with a small rounded edge, front face at z = D / 2.
      const bev = 0.032;
      const bodyGeo = new THREE.ExtrudeGeometry(roundedRect(W - bev * 2, H - bev * 2, R - bev), {
        depth: D - bev * 2,
        bevelEnabled: true,
        bevelThickness: bev,
        bevelSize: bev,
        bevelSegments: 5,
        curveSegments: 28,
      });
      bodyGeo.translate(0, 0, -D / 2 + bev);
      phone.add(new THREE.Mesh(bodyGeo, mats.band));

      // Glass front, almost to the edge.
      const glassGeo = new THREE.ShapeGeometry(roundedRect(W - 0.03, H - 0.03, R - 0.015), 28);
      const glass = new THREE.Mesh(glassGeo, mats.glass);
      glass.position.z = D / 2 + 0.0015;
      phone.add(glass);

      // The screen area under the HTML layer, in case a pixel of it shows at an edge.
      const screenGeo = new THREE.ShapeGeometry(roundedRect(screenW, screenH, R - bezel), 28);
      const screen = new THREE.Mesh(screenGeo, mats.screen);
      screen.position.z = D / 2 + 0.003;
      phone.add(screen);

      // Corner reference for the HTML layer: the screen plane.
      for (const c of corners) c.z = D / 2 + 0.003;

      // Side buttons: action and volume on the left, power on the right.
      const btn = (h, y, side) => {
        const g = new THREE.CapsuleGeometry(0.018, h, 4, 10);
        const m = new THREE.Mesh(g, mats.button);
        m.position.set(side * (W / 2 + 0.006), y, 0);
        m.scale.set(1, 1, 1.6);
        phone.add(m);
      };
      btn(0.1, 0.98, -1);
      btn(0.22, 0.66, -1);
      btn(0.22, 0.34, -1);
      btn(0.34, 0.6, 1);

      ctx.scene.add(phone);
      ctx.scene.add(new THREE.HemisphereLight(0xffffff, 0x707070, 0.9));
      const key = new THREE.DirectionalLight(0xffffff, 2.1);
      key.position.set(-3, 4, 5);
      ctx.scene.add(key);
      const rim = new THREE.DirectionalLight(0xffffff, 1.1);
      rim.position.set(4, -1, -2);
      ctx.scene.add(rim);

      fit(ctx);
    },
    theme(ctx, c) {
      // The band takes the page's ink: graphite on a light page, silver on a dark one.
      mats.band.color.copy(c.ink).lerp(c.muted, 0.15);
      mats.button.color.copy(c.ink).lerp(c.muted, 0.25);
      mats.screen.color.copy(c.bg);
      if (env) env.dispose();
      env = studioEnvironment(ctx.renderer, c, { accentStrength: 0.9 });
      ctx.scene.environment = env.texture;
    },
    resize(ctx) {
      fit(ctx);
      emit(ctx);
    },
    frame(ctx, dt, time) {
      if (!phone) return;
      if (ctx.reduced) {
        yaw = target.yaw;
        pitch = target.pitch;
        phone.rotation.set(pitch, yaw, 0);
        phone.position.y = 0;
        emit(ctx);
        return;
      }
      if (appear < 0) appear = time;
      // Start square to the camera (matching the static fallback), then turn into the pose.
      const intro = ease.outCubic(clamp01((time - appear) / 0.9)); // wall clock, under the 1.2s intro rule
      const k = 1 - Math.exp(-dt * 4.5);
      yaw += (target.yaw - yaw) * k;
      pitch += (target.pitch - pitch) * k;
      const sway = Math.sin(time * 0.42) * 2.2 * DEG;
      const nod = Math.sin(time * 0.31 + 1.2) * 1.1 * DEG;
      const scroll = (ctx.progress - 0.5) * 6 * DEG;
      const lean = ctx.pointer.x * 4 * DEG;
      phone.rotation.set((pitch + nod) * intro, (yaw + sway + scroll + lean) * intro, 0);
      phone.position.y = Math.sin(time * 0.6) * 0.025 * intro;
      emit(ctx);
    },
    dispose() {
      if (env) env.dispose();
      mats = null;
      phone = null;
    },
  });

  base.setTarget = (pose) => {
    if (!pose) return;
    target = { yaw: (Number(pose.yaw) || 0) * DEG, pitch: (Number(pose.pitch) || 0) * DEG };
    // Paused (reduced motion, off screen): draw one frame at the new pose.
    if (!base.running) base.render(0.0001);
  };

  return base;
}
