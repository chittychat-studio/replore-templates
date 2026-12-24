/*
  house.js: the hero scene (three.js). A two-storey house in exploded axonometric: thin matte walls with hairline
  edges, the upper floor lifted clear of the ground floor, the front and right walls cut away. A sun light travels
  east to west with the time of day and casts real shadows across the floors; rooms light warm amber at the levels
  the schedule sets; blinds roll on the side windows; at night the windows glow. Drawn only when something changes
  (time, theme, size), easing toward the new state, so it costs nothing while you read.
  Rules: pixel ratio capped at 2, nothing renders off screen, reduced motion jumps straight to the state.
  Original work for Cardzo. MIT licence.
*/
import * as THREE from "../engine/three/vendor/three/three.module.js";

const AMBER = new THREE.Color("#FFB25B");

export function createHouse(canvas, { rooms, instant = false }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.NeutralToneMapping;

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-10, 10, 6, -6, 0.1, 200);
  camera.position.set(26, 22, 30);
  camera.lookAt(6, 3.2, 3);

  const col = { wall: new THREE.Color("#E8ECEE"), floor: new THREE.Color("#D6DBDE"), line: new THREE.Color("#15191C"), glass: new THREE.Color("#BFE9F5"), plate: new THREE.Color("#DDE3E6") };
  const wallMat = new THREE.MeshStandardMaterial({ color: col.wall, roughness: 0.95, metalness: 0 });
  const floorMat = new THREE.MeshStandardMaterial({ color: col.floor, roughness: 1, metalness: 0 });
  const plateMat = new THREE.MeshStandardMaterial({ color: col.plate, roughness: 1 });
  const lineMat = new THREE.LineBasicMaterial({ color: col.line, transparent: true, opacity: 0.55 });
  const house = new THREE.Group(); scene.add(house);
  const LIFT = 1.4, H = 2.8, T = 0.16;

  const addBox = (w, h, d, x, y, z, mat = wallMat, cast = true) => {
    const g = new THREE.BoxGeometry(w, h, d);
    const m = new THREE.Mesh(g, mat); m.position.set(x + w / 2, y + h / 2, z + d / 2);
    m.castShadow = cast; m.receiveShadow = true; house.add(m);
    const e = new THREE.LineSegments(new THREE.EdgesGeometry(g), lineMat); e.position.copy(m.position); house.add(e);
    return m;
  };
  // ground plate under the house
  const plate = new THREE.Mesh(new THREE.BoxGeometry(17, 0.3, 11), plateMat);
  plate.position.set(6, -0.16, 3); plate.receiveShadow = true; scene.add(plate);
  const plateLine = new THREE.LineSegments(new THREE.EdgesGeometry(plate.geometry), lineMat); plateLine.position.copy(plate.position); scene.add(plateLine);

  [0, 1].forEach((f) => {
    const y0 = f * (H + LIFT);
    addBox(12, 0.2, 6, 0, y0 - 0.2, 0, floorMat, f === 1); // slab
    addBox(12, H, T, 0, y0, 0); // back wall
    addBox(T, H, 6, 0, y0, 0); // left wall
  });
  // partitions
  addBox(T, H, 6, 7, 0, 0); addBox(5, H, T, 7, 0, 3);
  addBox(T, H, 6, 6, H + LIFT, 0); addBox(6, H, T, 6, H + LIFT, 3);

  // windows on the back and left walls: glass panes that glow at night; blinds on the left windows
  const windows = [], blinds = [];
  const glassMat = () => new THREE.MeshStandardMaterial({ color: col.glass, emissive: new THREE.Color("#000000"), roughness: 0.2, transparent: true, opacity: 0.9 });
  const addWindow = (room, axis, at, y0, w = 1.6, h = 1.3) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), glassMat());
    if (axis === "z") { m.position.set(at, y0 + 1.5, T + 0.012); }
    else { m.rotation.y = Math.PI / 2; m.position.set(T + 0.012, y0 + 1.5, at); }
    house.add(m); windows.push({ room, m });
    if (axis === "x") {
      const b = new THREE.Mesh(new THREE.PlaneGeometry(w + 0.1, h + 0.1), new THREE.MeshStandardMaterial({ color: "#9AA4A9", roughness: 1 }));
      b.geometry.translate(0, -(h + 0.1) / 2, 0);
      b.rotation.y = Math.PI / 2; b.position.set(T + 0.03, y0 + 1.5 + (h + 0.1) / 2, at); house.add(b); blinds.push(b);
    }
  };
  addWindow("living", "z", 2.2, 0); addWindow("living", "z", 4.8, 0); addWindow("living", "x", 3, 0, 2.4);
  addWindow("kitchen", "z", 9.5, 0); addWindow("bedroom", "z", 3, H + LIFT, 2.4); addWindow("bedroom", "x", 3, H + LIFT, 2.4);
  addWindow("kids", "z", 9, H + LIFT);

  // room lights: a warm point light under each ceiling and a soft pool on the floor
  const lamps = {};
  rooms.forEach((r) => {
    const [x, z, w, d] = r.box, y0 = r.floor * (H + LIFT);
    const light = new THREE.PointLight(AMBER, 0, 7, 1.4); light.position.set(x + w / 2, y0 + H - 0.4, z + d / 2); house.add(light);
    const pool = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.4, d - 0.4), new THREE.MeshBasicMaterial({ color: AMBER, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
    pool.rotation.x = -Math.PI / 2; pool.position.set(x + w / 2, y0 + 0.01, z + d / 2); house.add(pool);
    lamps[r.id] = { light, pool, cur: 0, target: 0 };
  });

  const hemi = new THREE.HemisphereLight("#ffffff", "#c9d0d3", 1.2); scene.add(hemi);
  const amb = new THREE.AmbientLight("#ffffff", 0.6); scene.add(amb);
  const sun = new THREE.DirectionalLight("#fff4e0", 2.2);
  sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 80 });
  sun.shadow.bias = -0.0006; sun.target.position.set(6, 2, 3); scene.add(sun, sun.target);

  const state = { hour: 6, curHour: 6, blinds: 1, curBlinds: 1, dark: false };
  let W = 0, Hh = 0, raf = 0, visible = true;

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h || (w === W && h === Hh)) return false;
    W = w; Hh = h; renderer.setSize(w, h, false);
    const view = 10.2, aspect = w / h;
    camera.left = -view * aspect; camera.right = view * aspect; camera.top = view; camera.bottom = -view;
    camera.updateProjectionMatrix(); return true;
  }
  function apply() {
    const hr = state.curHour;
    // sun: rises in the east (right) at about 06:48, sets in the west (left) at about 19:52
    const a = (hr - 6.8) / (19.9 - 6.8), up = Math.sin(Math.PI * Math.min(1, Math.max(0, a)));
    const day = Math.max(0, Math.min(1, up * 1.6));
    sun.position.set(6 + Math.cos(Math.PI * a) * 24, 2 + up * 22, 3 + 18);
    sun.intensity = 3.2 * day;
    sun.color.setHSL(0.09, 0.9, 0.62 + 0.3 * up);
    hemi.intensity = (state.dark ? 0.9 : 1.1) + 1.0 * day;
    amb.intensity = state.dark ? 0.7 : 0.55;
    // windows: sky by day, amber when their room is lit at night
    windows.forEach(({ room, m }) => { const lv = lamps[room].cur; m.material.emissive.copy(AMBER).multiplyScalar(lv * (1 - day) * 1.2); m.material.color.copy(col.glass).multiplyScalar(0.35 + 0.65 * day); });
    for (const id in lamps) { const L = lamps[id]; const lampK = state.dark ? 60 : 22; L.light.intensity = L.cur * lampK * (1 - 0.6 * day); L.pool.material.opacity = L.cur * (state.dark ? 0.7 : 0.4) * (1 - 0.5 * day); }
    blinds.forEach((b) => { b.scale.y = Math.max(0.02, 1 - state.curBlinds); });
  }
  function frame() {
    raf = 0;
    let moving = false;
    const k = instant ? 1 : 0.16;
    const step = (cur, target, eps) => { const d = target - cur; if (Math.abs(d) < eps) return target; moving = true; return cur + d * k; };
    state.curHour = step(state.curHour, state.hour, 0.002);
    state.curBlinds = step(state.curBlinds, state.blinds, 0.002);
    for (const id in lamps) lamps[id].cur = step(lamps[id].cur, lamps[id].target, 0.002);
    resize(); apply();
    renderer.render(scene, camera);
    if (moving && visible) raf = requestAnimationFrame(frame);
  }
  const kick = () => { if (!raf && visible) raf = requestAnimationFrame(frame); };
  new ResizeObserver(() => { W = 0; kick(); }).observe(canvas);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick(); }).observe(canvas);

  return {
    set(hour, levels, blindsOpen) {
      state.hour = hour; state.blinds = blindsOpen;
      for (const id in lamps) lamps[id].target = levels[id] || 0;
      kick();
    },
    theme(dark) {
      state.dark = dark;
      col.wall.set(dark ? "#3A444A" : "#E8ECEE"); col.floor.set(dark ? "#2C3439" : "#D6DBDE");
      col.plate.set(dark ? "#1B2125" : "#DDE3E6"); col.line.set(dark ? "#9FB0B8" : "#15191C");
      wallMat.color.copy(col.wall); floorMat.color.copy(col.floor); plateMat.color.copy(col.plate); lineMat.color.copy(col.line);
      lineMat.opacity = dark ? 0.45 : 0.55;
      W = 0; kick();
    },
    dispose() { cancelAnimationFrame(raf); renderer.dispose(); },
  };
}
