/*
  low-poly-terrain: a faceted landscape on a triangular lattice, coloured in a tonal ramp from
  the theme, fading into the page ground at its edges like distance haze, with a few accent
  marker pins on the peaks. Purpose: place and journey (travel, outdoor gear, a retreat, a
  mapping or climate product). The land rises out of the ground once, then the camera drifts
  slowly; the pointer tilts it.

  opts
    seed      terrain seed (default 7)
    markers   number of accent pins on peaks (default 3; 0 for none)
    relief    height multiplier (default 1)
    mode      "auto" or "scroll" (setProgress drives the camera along the valley)
  The lattice is offset by half a cell every other row, so every face is a near-equilateral
  triangle: clean facets with no grid stepping. Each face takes one colour from a continuous
  ramp (surface to muted to ink), so there are no hard bands. The haze is computed per pixel
  and mixed after tone mapping, so the far edge lands exactly on the page colour.
  Original work for the Cardzo template engine. MIT licence.
*/
import { sceneBase, THREE, noise2, fbm, clamp01, ease } from "../kit.js";

export default function create(canvas, opts = {}) {
  let land, landMat, pins = [], pinMat, stemMat, hemi, faceT = [];
  const W = 15, D = 11;
  const haze = { uBg: { value: new THREE.Vector3(1, 1, 1) }, uHalf: { value: new THREE.Vector2(W / 2, D / 2) } };
  const CAM = { r: 17, y: 6.9 };

  return sceneBase(canvas, opts, {
    camera: { fov: 28, position: [0, CAM.y, CAM.r], target: [0, 0.35, -0.4] },
    renderer: { toneMapping: "aces", exposure: 1 },
    setup(ctx) {
      const low = ctx.quality === "low";
      const step = low ? 0.62 : 0.46;
      const rowStep = step * Math.sqrt(3) / 2;
      const nx = Math.ceil(W / step) + 1, nz = Math.ceil(D / rowStep) + 1;
      const n = noise2(opts.seed ?? 7);
      const relief = opts.relief ?? 1;
      const height = (x, z) => {
        // ridges toward the back, a valley running through the middle, low at the rim
        const ridge = fbm(n, x * 0.17 + 3, z * 0.17 + 5, 4);
        const valley = 1 - Math.exp(-((x * 0.24) ** 2));
        const back = clamp01((-z + D / 2) / D);
        const rim = Math.hypot(x / (W / 2), z / (D / 2));
        const keep = 1 - clamp01((rim - 0.55) / 0.45) ** 2;
        return Math.pow(ridge, 1.7) * 4.4 * (0.4 + back * 0.95) * (0.3 + valley * 0.7) * keep * relief;
      };
      const vx = [], vy = [], vz = [];
      const id = (i, j) => j * nx + i;
      // a small seeded jitter keeps the facets hand-cut rather than a visible grid
      let sj = (opts.seed ?? 7) * 7919 + 13;
      const jit = () => ((sj = (sj * 16807) % 2147483647) / 2147483647 - 0.5) * step * 0.34;
      for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
        const x = -W / 2 + i * step + (j % 2 ? step / 2 : 0) + jit();
        const z = -D / 2 + j * rowStep + jit();
        vx.push(x); vz.push(z); vy.push(height(x, z));
      }
      const pos = [];
      const tri = (a, b, c) => {
        // keep every face pointing up
        const ux = vx[b] - vx[a], uz = vz[b] - vz[a], wx = vx[c] - vx[a], wz = vz[c] - vz[a];
        if (uz * wx - ux * wz < 0) [b, c] = [c, b];
        for (const k of [a, b, c]) pos.push(vx[k], vy[k], vz[k]);
        faceT.push((vy[a] + vy[b] + vy[c]) / 3);
      };
      for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) {
        if (j % 2 === 0) {
          tri(id(i, j), id(i, j + 1), id(i + 1, j));
          tri(id(i + 1, j), id(i, j + 1), id(i + 1, j + 1));
        } else {
          tri(id(i, j), id(i, j + 1), id(i + 1, j + 1));
          tri(id(i, j), id(i + 1, j + 1), id(i + 1, j));
        }
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      geo.setAttribute("color", new THREE.Float32BufferAttribute(new Float32Array(pos.length), 3));
      geo.computeVertexNormals();
      const max = Math.max(...faceT, 0.001);
      faceT = faceT.map((h) => h / max);

      landMat = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.95, metalness: 0 });
      landMat.onBeforeCompile = (s) => {
        s.uniforms.uBg = haze.uBg;
        s.uniforms.uHalf = haze.uHalf;
        s.vertexShader = s.vertexShader
          .replace("#include <common>", "#include <common>\nvarying vec3 vHazeWorld;")
          .replace("#include <worldpos_vertex>", "#include <worldpos_vertex>\nvHazeWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;");
        s.fragmentShader = s.fragmentShader
          .replace("#include <common>", "#include <common>\nuniform vec3 uBg;\nuniform vec2 uHalf;\nvarying vec3 vHazeWorld;")
          .replace("#include <dithering_fragment>", `#include <dithering_fragment>
            {
              // edge haze: the land dissolves into the page ground toward its rim
              float rim = length(vHazeWorld.xz / uHalf);
              float edge = smoothstep(0.62, 0.97, rim);
              // distance haze: the far ridges sit a step back
              float far = smoothstep(14.0, 26.0, distance(cameraPosition, vHazeWorld)) * 0.45;
              float h = 1.0 - (1.0 - edge) * (1.0 - far);
              gl_FragColor.rgb = mix(gl_FragColor.rgb, uBg, h);
            }`);
      };
      land = new THREE.Mesh(geo, landMat);
      ctx.scene.add(land);

      // Marker pins on the highest vertices well inside the haze, spread apart.
      pinMat = new THREE.MeshStandardMaterial({ roughness: 0.35, metalness: 0 });
      stemMat = new THREE.MeshStandardMaterial({ roughness: 0.6, metalness: 0 });
      const count = opts.markers ?? 3;
      const order = vy.map((h, i) => [h, i])
        .filter(([, i]) => Math.hypot(vx[i] / (W / 2), vz[i] / (D / 2)) < 0.6)
        .sort((a, b) => b[0] - a[0]);
      const chosen = [];
      for (const [, i] of order) {
        if (chosen.length >= count) break;
        if (chosen.every((c) => Math.hypot(c.x - vx[i], c.z - vz[i]) > 3)) chosen.push({ x: vx[i], z: vz[i], y: vy[i] });
      }
      const stemGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.62, 8);
      stemGeo.translate(0, 0.31, 0);
      const headGeo = new THREE.SphereGeometry(0.1, 32, 16);
      const footGeo = new THREE.SphereGeometry(0.03, 12, 8);
      for (const c of chosen) {
        const pin = new THREE.Group();
        const head = new THREE.Mesh(headGeo, pinMat);
        head.position.y = 0.7;
        pin.add(new THREE.Mesh(stemGeo, stemMat), head, new THREE.Mesh(footGeo, stemMat));
        pin.position.set(c.x, c.y, c.z);
        pin.userData.y = c.y;
        ctx.scene.add(pin);
        pins.push(pin);
      }

      hemi = new THREE.HemisphereLight(0xffffff, 0xffffff, 1.05);
      ctx.scene.add(hemi);
      const sun = new THREE.DirectionalLight(0xffffff, 2.6);
      sun.position.set(-8, 5, 2);
      ctx.scene.add(sun);
    },
    theme(ctx, c) {
      // A continuous tonal ramp: valley floor in the surface tone, ridges toward the ink.
      const stops = [
        c.surface2.clone(),
        c.surface2.clone().lerp(c.muted, 0.35),
        c.muted.clone().lerp(c.surface2, 0.15),
        c.muted.clone().lerp(c.ink, 0.5),
      ];
      const col = land.geometry.getAttribute("color");
      const tmp = new THREE.Color();
      faceT.forEach((t, f) => {
        const s = Math.pow(t, 0.75) * (stops.length - 1);
        const k = Math.min(stops.length - 2, Math.floor(s));
        tmp.copy(stops[k]).lerp(stops[k + 1], s - k);
        for (let v = 0; v < 3; v++) col.setXYZ(f * 3 + v, tmp.r, tmp.g, tmp.b);
      });
      col.needsUpdate = true;
      pinMat.color.copy(c.accent);
      stemMat.color.copy(c.muted).lerp(c.ink, 0.4);
      hemi.groundColor.copy(c.surface2);
      // the haze is mixed after tone mapping and colour conversion, so it takes sRGB values
      const bg = c.bg.clone().convertLinearToSRGB();
      haze.uBg.value.set(bg.r, bg.g, bg.b);
    },
    frame(ctx, dt, time) {
      // The land starts at a third of its relief (already a landscape) and rises in 0.9s; the
      // pins follow, all down within 1.2s of wall-clock time.
      const rise = ctx.reduced ? 1 : ease.outExpo(clamp01(time / 0.9));
      land.scale.y = 0.35 + 0.65 * rise;
      pins.forEach((pin, i) => {
        const t = ctx.reduced ? 1 : ease.outCubic(clamp01((time - Math.min(0.3 + i * 0.06, 0.7)) / 0.5));
        pin.position.y = pin.userData.y * land.scale.y + (1 - t) * 0.5;
        pin.scale.setScalar(Math.max(0.001, t));
      });
      const drift = opts.mode === "scroll" ? ctx.progress * 2 - 1 : Math.sin(time * 0.06);
      const angle = drift * 0.28 + ctx.pointer.x * 0.08;
      ctx.camera.position.set(Math.sin(angle) * CAM.r, CAM.y - ctx.pointer.y * 0.5, Math.cos(angle) * CAM.r - 0.4);
      ctx.camera.lookAt(ctx.target);
    },
  });
}
