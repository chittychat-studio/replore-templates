/*
  product-turntable: one product on a stone plinth with soft contact shadows, turning slowly.
  Drag sideways to turn it yourself; let go and it eases back to its own pace.
  Purpose: the product as the hero (a shop, a skincare or hardware launch, packaging).

  opts
    model     URL of a .glb or .gltf file. Without it, a procedural serum bottle is drawn:
              frosted glass, the serum in the accent, a brushed metal collar, a dropper bulb
              in the ink and a paper label set in the page's own fonts.
    label     the word on the label (default: opts.text, else "Serum")
    sublabel  the small line under it (default "Daily serum")
    volume    the smallest line (default "30 ml")
    speed     turns per minute (default 3.5)
    plinth    true (default) to stand it on a stone plinth in the surface tone
  The GLB loader (three.js GLTFLoader, MIT) is only imported when a model is given.
  A model is centred, scaled to fit and keeps its own materials; a neutral studio environment
  gives every material clean reflections. Drag uses pointer events with touch-action pan-y, so
  the page still scrolls vertically on a phone.
  Original work for the Cardzo template engine. MIT licence.
*/
import {
  sceneBase, THREE, clamp01, ease, lightness, cssFont, roomEnvironment, bakedContactShadow,
} from "../kit.js";

const PLINTH = { r: 1.3, h: 0.34 };

/** Points of a profile drawn as a path (x = radius, y = height), for LatheGeometry. */
function profile(draw, divisions = 10) {
  const p = new THREE.Path();
  draw(p);
  return p.getPoints(divisions);
}

function bottle(mats, low) {
  const g = new THREE.Group();
  const seg = low ? 48 : 96;
  // Frosted glass body: thick rounded base, straight wall, soft shoulder, short neck.
  const body = profile((p) => {
    p.moveTo(0, 0); p.lineTo(0.5, 0);
    p.quadraticCurveTo(0.6, 0, 0.6, 0.1);
    p.lineTo(0.6, 1.3);
    p.quadraticCurveTo(0.6, 1.58, 0.36, 1.6);
    p.quadraticCurveTo(0.215, 1.61, 0.215, 1.68);
    p.lineTo(0.215, 1.74); p.lineTo(0, 1.74);
  });
  g.add(new THREE.Mesh(new THREE.LatheGeometry(body, seg), mats.glass));
  // The serum inside, seen softly through the frosting.
  const liquid = profile((p) => {
    p.moveTo(0, 0.1); p.lineTo(0.5, 0.1);
    p.quadraticCurveTo(0.55, 0.1, 0.55, 0.16);
    p.lineTo(0.55, 1.14); p.lineTo(0, 1.14);
  });
  g.add(new THREE.Mesh(new THREE.LatheGeometry(liquid, seg), mats.liquid));
  // Brushed metal collar with two fine grooves.
  const collar = profile((p) => {
    p.moveTo(0, 1.69); p.lineTo(0.252, 1.69);
    p.quadraticCurveTo(0.268, 1.69, 0.268, 1.705);
    p.lineTo(0.268, 1.77); p.lineTo(0.262, 1.776); p.lineTo(0.268, 1.782);
    p.lineTo(0.268, 1.83); p.lineTo(0.262, 1.836); p.lineTo(0.268, 1.842);
    p.lineTo(0.268, 1.91);
    p.quadraticCurveTo(0.268, 1.925, 0.252, 1.925);
    p.lineTo(0, 1.925);
  }, 4);
  g.add(new THREE.Mesh(new THREE.LatheGeometry(collar, seg), mats.metal));
  // Dropper bulb: a soft rubber dome.
  const bulb = profile((p) => {
    p.moveTo(0, 1.92); p.lineTo(0.205, 1.92);
    p.quadraticCurveTo(0.215, 1.92, 0.215, 1.94);
    p.lineTo(0.215, 1.97);
    p.quadraticCurveTo(0.215, 1.995, 0.175, 2.01);
    p.lineTo(0.17, 2.24);
    p.quadraticCurveTo(0.17, 2.42, 0, 2.42);
  }, 12);
  g.add(new THREE.Mesh(new THREE.LatheGeometry(bulb, seg), mats.bulb));
  // Paper label wrapped around the front of the body.
  const arc = 2.3;
  const label = new THREE.Mesh(new THREE.CylinderGeometry(0.604, 0.604, 0.64, seg, 1, true, -arc / 2, arc), mats.label);
  label.position.y = 0.72;
  g.add(label);
  g.userData.labelSize = { w: arc * 0.604, h: 0.64 };
  return g;
}

/** A pale stone tone map: fine speckle over soft mottling, near white so it only tints. */
function stoneTexture(size = 512, seed = 3) {
  const cv = document.createElement("canvas");
  cv.width = cv.height = size;
  const g = cv.getContext("2d");
  const img = g.createImageData(size, size);
  let s = seed * 7919;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  // soft mottling from a few large blurred blobs, done as low-res noise upsampled
  const n = 16, grid = Array.from({ length: (n + 1) * (n + 1) }, rnd);
  const at = (x, y) => grid[y * (n + 1) + x];
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const fx = (x / size) * n, fy = (y / size) * n, ix = Math.floor(fx), iy = Math.floor(fy);
    const u = fx - ix, v = fy - iy, su = u * u * (3 - 2 * u), sv = v * v * (3 - 2 * v);
    const m = (at(ix, iy) * (1 - su) + at(ix + 1, iy) * su) * (1 - sv) + (at(ix, iy + 1) * (1 - su) + at(ix + 1, iy + 1) * su) * sv;
    const speck = rnd();
    let v8 = 226 + m * 22 + (speck - 0.5) * 18;
    if (speck > 0.994) v8 -= 40; // the odd pore
    const i = (y * size + x) * 4;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = Math.max(0, Math.min(255, v8));
    img.data[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  return tex;
}

function plinthMesh(mat, low) {
  const { r, h } = PLINTH, e = 0.035;
  const pts = profile((p) => {
    p.moveTo(0, 0); p.lineTo(r - 0.01, 0); p.lineTo(r, 0.01);
    p.lineTo(r, h - e);
    p.quadraticCurveTo(r, h, r - e, h);
    p.lineTo(0, h);
  }, 6);
  const geo = new THREE.LatheGeometry(pts, low ? 64 : 128);
  geo.computeVertexNormals();
  // Planar uvs on the top, wrapped uvs on the side, so the stone grain is not stretched.
  const pos = geo.attributes.position, nor = geo.attributes.normal, uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    if (Math.abs(nor.getY(i)) > 0.7) uv.setXY(i, x / (2 * r) + 0.5, z / (2 * r) + 0.5);
    else uv.setXY(i, (Math.atan2(x, z) / (Math.PI * 2) + 0.5) * 3, y / (2 * r) * 1.5);
  }
  return new THREE.Mesh(geo, mat);
}

export default function create(canvas, opts = {}) {
  let product, plinth, env, mats, labelCanvas, labelTex, floorShadow, topShadow, loaded = false, ctxRef;
  let angle = -0.5, velocity = 0, dragging = false, lastX = 0, appear = -1;
  const auto = ((opts.speed ?? 3.5) * Math.PI * 2) / 60;
  const top = opts.plinth === false ? 0 : PLINTH.h;

  const onDown = (e) => { dragging = true; lastX = e.clientX; canvas.setPointerCapture?.(e.pointerId); };
  const onMove = (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    lastX = e.clientX;
    angle += dx * 0.012;
    velocity = dx * 0.012 * 60;
  };
  const onUp = () => { dragging = false; };

  let base = null;
  base = sceneBase(canvas, opts, {
    camera: { fov: 24, position: [0, 3.7, 9.1], target: [0, 1.12, 0] },
    renderer: { toneMapping: "aces", exposure: 1 },
    deferReady: true, // a GLB model loads async; the stand-in bottle is ready at once
    setup(ctx) {
      ctxRef = ctx;
      const low = ctx.quality === "low";
      const frost = !low;
      mats = {
        glass: frost
          ? new THREE.MeshPhysicalMaterial({
              color: 0xffffff, transmission: 0.9, roughness: 0.34, thickness: 0.45, ior: 1.5,
              metalness: 0, specularIntensity: 1, envMapIntensity: 1,
            })
          : new THREE.MeshPhysicalMaterial({ roughness: 0.42, transparent: true, opacity: 0.72, depthWrite: false, envMapIntensity: 1 }),
        liquid: new THREE.MeshStandardMaterial({ roughness: 0.25, metalness: 0 }),
        metal: new THREE.MeshStandardMaterial({ color: 0xd4d4d2, metalness: 1, roughness: 0.32 }),
        bulb: new THREE.MeshPhysicalMaterial({ roughness: 0.55, metalness: 0, sheen: 0.4, sheenRoughness: 0.6 }),
        // transparent keeps the label out of the glass's transmission pass: it sits in front of
        // the glass, so it must not show up blurred inside it
        label: new THREE.MeshPhysicalMaterial({ roughness: 0.62, metalness: 0, transparent: true }),
        plinth: new THREE.MeshStandardMaterial({ roughness: 0.9, metalness: 0, envMapIntensity: 0.55 }),
      };
      env = roomEnvironment(ctx.renderer);
      ctx.scene.environment = env.texture;
      const key = new THREE.DirectionalLight(0xffffff, 1.2);
      key.position.set(-3, 6, 4);
      ctx.scene.add(key);

      // Label artwork, drawn in the page's fonts.
      labelCanvas = document.createElement("canvas");
      labelCanvas.width = low ? 768 : 1280;
      labelCanvas.height = Math.round(labelCanvas.width * (0.64 / (2.3 * 0.604)));
      labelTex = new THREE.CanvasTexture(labelCanvas);
      labelTex.colorSpace = THREE.SRGBColorSpace;
      labelTex.anisotropy = 4;
      mats.label.map = labelTex;

      if (opts.plinth !== false) {
        const stone = stoneTexture(low ? 256 : 512);
        mats.plinth.map = stone;
        mats.plinth.bumpMap = stone;
        mats.plinth.bumpScale = 0.6;
        plinth = plinthMesh(mats.plinth, low);
        ctx.scene.add(plinth);
        floorShadow = bakedContactShadow({ width: 4.4, depth: 4.4, height: 0.6, resolution: 256, blur: 6, darkness: 1.2, opacity: 0.32 });
        ctx.scene.add(floorShadow.mesh);
      }
      topShadow = bakedContactShadow({ width: 2.4, depth: 2.4, height: 1.2, resolution: low ? 256 : 512, blur: low ? 8 : 16, darkness: 2.4, opacity: 0.7 });
      topShadow.mesh.position.y = top + 0.002;

      const place = (obj) => {
        product = new THREE.Group();
        product.add(obj);
        product.position.y = top;
        product.add(topShadow.mesh);
        topShadow.mesh.position.y = 0.002;
        ctx.scene.add(product);
        loaded = true;
        applyTheme(ctx.palette);
        bake(ctx);
        if (base && !base.running) base.render(0.001);
        ctx.ready();
      };

      if (opts.model) {
        import("../vendor/three/addons/GLTFLoader.js").then(({ GLTFLoader }) => {
          new GLTFLoader().load(opts.model, (gltf) => {
            if (!mats) return;
            const root = gltf.scene;
            const box = new THREE.Box3().setFromObject(root);
            const sz = box.getSize(new THREE.Vector3());
            const s = 2.3 / Math.max(sz.y, sz.x * 0.9, sz.z * 0.9, 0.001);
            root.scale.setScalar(s);
            box.setFromObject(root);
            const c = box.getCenter(new THREE.Vector3());
            root.position.set(-c.x, -box.min.y, -c.z);
            place(root);
          }, undefined, (err) => {
            console.warn("[engine/three] model failed to load, showing the stand-in:", err);
            if (mats) place(bottle(mats, low));
          });
        });
      } else {
        place(bottle(mats, low));
      }

      // Redraw the label once the fonts are in (the first draw may use a fallback face).
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (mats) { drawLabel(ctx.palette); if (base && !base.running) base.render(); } });

      canvas.addEventListener("pointerdown", onDown);
      canvas.addEventListener("pointermove", onMove);
      canvas.addEventListener("pointerup", onUp);
      canvas.addEventListener("pointercancel", onUp);
      canvas.style.cursor = "grab";
    },
    theme(ctx, c) { applyTheme(c); },
    frame(ctx, dt, time) {
      if (!product || !loaded) return;
      if (appear < 0) appear = time;
      const t = ctx.reduced ? 1 : ease.outExpo(clamp01((time - appear) / 0.9));
      if (!dragging) {
        // Ease the hand-given speed back to the turntable's own pace.
        velocity += (auto - velocity) * (1 - Math.exp(-dt * 1.6));
        angle += velocity * dt;
      }
      product.rotation.y = ctx.reduced ? -0.35 : angle + (1 - t) * -0.5;
      const c = ctx.camera;
      c.position.x = ctx.pointer.x * 0.35;
      c.position.y = 3.7 - ctx.pointer.y * 0.2;
      c.lookAt(ctx.target);
    },
    dispose() {
      if (env) env.dispose();
      if (floorShadow) floorShadow.dispose();
      if (topShadow) topShadow.dispose();
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      mats = null;
    },
  });

  function bake(ctx) {
    if (!product) return;
    const r = product.rotation.y;
    product.rotation.y = 0;
    if (floorShadow) floorShadow.bake(ctx.renderer, ctx.scene);
    topShadow.bake(ctx.renderer, ctx.scene);
    product.rotation.y = r;
  }

  function applyTheme(c) {
    if (!mats) return;
    const lightGround = lightness(c.bg) > 0.5;
    ctxRef.scene.background = c.bg.clone();
    mats.liquid.color.copy(c.accent);
    mats.bulb.color.copy(c.ink);
    mats.bulb.sheenColor.copy(c.ink).lerp(new THREE.Color(1, 1, 1), 0.3);
    mats.plinth.color.copy(c.surface2).lerp(c.muted, lightGround ? 0.08 : 0.15);
    if (!mats.glass.transmission) mats.glass.color.copy(c.bg).lerp(c.accent, 0.12);
    const shade = lightGround ? c.ink : new THREE.Color(0, 0, 0);
    if (floorShadow) floorShadow.mesh.material.color.copy(shade);
    if (topShadow) topShadow.mesh.material.color.copy(shade);
    drawLabel(c);
  }

  function drawLabel(c) {
    if (!labelCanvas) return;
    const g = labelCanvas.getContext("2d");
    const W = labelCanvas.width, H = labelCanvas.height;
    const hex = (col) => "#" + col.getHexString(THREE.SRGBColorSpace);
    const lightGround = lightness(c.bg) > 0.5;
    const paper = lightGround ? c.bg : c.ink;
    const ink = lightGround ? c.ink : c.bg;
    g.fillStyle = hex(paper);
    g.fillRect(0, 0, W, H);
    const disp = cssFont(canvas);
    const textFam = (typeof getComputedStyle !== "undefined"
      ? getComputedStyle(canvas.parentElement || canvas).getPropertyValue("--font-text").trim() : "") || "system-ui, sans-serif";
    const word = String(opts.label ?? opts.text ?? "Serum").split("\n")[0];
    g.fillStyle = hex(ink);
    g.textAlign = "center";
    g.textBaseline = "alphabetic";
    // The word as large as fits in the middle third of the wrap (the part facing out).
    // A display face set light for headlines is too thin at label size: give it some weight.
    const weight = Math.max(parseInt(disp.weight, 10) || 400, 480);
    let size = H * 0.5;
    g.font = `${weight} ${size}px ${disp.family}`;
    const maxW = W * 0.42;
    const wd = g.measureText(word).width;
    if (wd > maxW) { size *= maxW / wd; g.font = `${weight} ${size}px ${disp.family}`; }
    g.fillText(word, W / 2, H * 0.54);
    g.font = `600 ${H * 0.08}px ${textFam}`;
    if ("letterSpacing" in g) g.letterSpacing = `${H * 0.012}px`;
    g.fillText(String(opts.sublabel ?? "Daily serum").toUpperCase(), W / 2, H * 0.7);
    g.globalAlpha = 0.72;
    g.font = `400 ${H * 0.06}px ${textFam}`;
    g.fillText(String(opts.volume ?? "30 ml"), W / 2, H * 0.84);
    g.globalAlpha = 1;
    if ("letterSpacing" in g) g.letterSpacing = "0px";
    // A small accent seal above the word.
    g.fillStyle = hex(c.accent);
    g.beginPath();
    g.arc(W / 2, H * 0.17, H * 0.035, 0, Math.PI * 2);
    g.fill();
    labelTex.needsUpdate = true;
  }

  return base;
}
