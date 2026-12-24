/*
  runner.js: puts a scene on the page the careful way. Templates use this, not the scene modules
  directly.

    <figure class="scene" data-scene="glass-blob" style="--scene-ratio: 4 / 3">
      <img class="scene__fallback" src="assets/glass-blob.webp" alt="" width="1600" height="1200">
    </figure>
    <link rel="stylesheet" href="engine/three/scene.css">

    import { mountScene, mountAll, cleanup } from "./engine/three/runner.js";
    const handle = mountScene(document.querySelector("[data-scene]"), {
      scene: "glass-blob",              // a name from SCENES, or () => import("./my-scene.js")
      options: { quality: "auto" },     // passed to the scene's create(canvas, opts)
    });
    handle.destroy();                   // or cleanup() for every scene on the page

  What it guarantees:
    - lazy: the scene module (and three.js) loads only when the figure comes within rootMargin
      of the viewport (default 600px); a figure already on screen starts loading at once;
    - fast first frame: the static fallback shows from the start; the canvas fades in over it
      (400ms, scene.css) as soon as the scene's first meaningful frame is ready (a scene that
      builds from a font or a model says when, via whenReady; capped by readyTimeout, 2500ms),
      never waiting for the page's load event; data-scene-ms records mount-to-live time;
    - device pixel ratio capped at 2 (maxDpr);
    - the frame loop runs only while the figure is on screen and the tab is visible;
    - reduced motion: one still frame is drawn and nothing moves (or the fallback image stays,
      with reducedMotion: "fallback"); the setting is followed live;
    - WebGL missing, the module failing to load, create() throwing or the context being lost:
      the static fallback image stays (same size, so nothing shifts);
    - the scene takes its colours from the theme roles on the figure (or the page) and follows
      data-theme, data-palette and the OS colour scheme;
    - group: scenes sharing a group name have one live at a time; the others release their WebGL
      context until they are needed again.
  Original work for the Cardzo template engine. MIT licence.
*/

export const SCENES = {
  "particle-field-morph": () => import("./scenes/particle-field-morph.js"),
  "ribbon-flow": () => import("./scenes/ribbon-flow.js"),
  "low-poly-terrain": () => import("./scenes/low-poly-terrain.js"),
  "glass-blob": () => import("./scenes/glass-blob.js"),
  "extruded-type": () => import("./scenes/extruded-type.js"),
  "product-turntable": () => import("./scenes/product-turntable.js"),
  "city-massing": () => import("./scenes/city-massing.js"),
  "orbit-rings": () => import("./scenes/orbit-rings.js"),
  "wave-grid": () => import("./scenes/wave-grid.js"),
};

const ROLES = ["bg", "surface", "surface-2", "ink", "muted", "accent", "accent-ink", "field", "field-ink"];
const camel = (s) => s.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase());

/** Read the theme roles as computed on an element (CSS strings, any colour syntax). */
export function readTheme(el) {
  const s = getComputedStyle(el || document.documentElement);
  const out = {};
  for (const r of ROLES) out[camel(r)] = s.getPropertyValue(`--${r}`).trim();
  return out;
}

let webglChecked = null;
/** True when this browser can create a WebGL2 or WebGL context. Checked once. */
export function webglAvailable() {
  if (webglChecked !== null) return webglChecked;
  try {
    const c = document.createElement("canvas");
    const gl = c.getContext("webgl2") || c.getContext("webgl");
    webglChecked = !!gl;
    if (gl) { const ext = gl.getExtension("WEBGL_lose_context"); if (ext) ext.loseContext(); }
  } catch {
    webglChecked = false;
  }
  return webglChecked;
}

const reducedQuery = () => window.matchMedia("(prefers-reduced-motion: reduce)");
const darkQuery = () => window.matchMedia("(prefers-color-scheme: dark)");
const groups = new Map();
const live = new Set();

export function mountScene(container, config = {}) {
  if (typeof window === "undefined" || !container) return { destroy() {}, ready: Promise.resolve(null) };
  const {
    scene = container.getAttribute("data-scene"),
    options = {},
    fallback,
    fallbackAlt = "",
    maxDpr = 2,
    rootMargin = "600px 0px",
    readyTimeout = 2500,
    group = container.getAttribute("data-scene-group") || null,
    reducedMotion = "still",
    onState,
  } = config;

  const loader = typeof scene === "function" ? scene : SCENES[scene];
  container.classList.add("scene");

  let img = container.querySelector(".scene__fallback");
  if (!img && fallback) {
    img = document.createElement("img");
    img.className = "scene__fallback";
    img.src = fallback;
    img.alt = fallbackAlt;
    img.decoding = "async";
    container.prepend(img);
  }

  let canvas = null, instance = null, loading = null, handle = null;
  let near = false, onScreen = false, destroyed = false;
  let nearIO = null, screenIO = null, mo = null;
  const onVisibility = () => update();
  const onReduced = () => {
    if (reduced() && reducedMotion === "fallback") { showFallback("reduced-motion"); return; }
    update();
  };
  const onTheme = () => { if (instance) instance.setTheme(readTheme(container)); };
  const reduced = () => reducedQuery().matches;
  let resolveReady;
  const ready = new Promise((r) => { resolveReady = r; });

  const mountedAt = performance.now();
  const setState = (state) => {
    container.setAttribute("data-scene-state", state);
    if (state === "live") container.setAttribute("data-scene-ms", String(Math.round(performance.now() - mountedAt)));
    if (onState) onState(state, handle);
  };

  const showFallback = (why) => {
    if (instance) { try { instance.dispose(); } catch { /* already gone */ } instance = null; }
    if (canvas) { canvas.remove(); canvas = null; }
    container.setAttribute("data-scene-reason", why);
    setState("fallback");
    resolveReady(null);
  };

  handle = makeHandle();
  // Report "idle" only once the handle exists, so onState never receives null.
  setState("idle");
  if (!loader) { showFallback("unknown-scene"); return handle; }
  if (!webglAvailable()) { showFallback("no-webgl"); return handle; }
  if (reduced() && reducedMotion === "fallback") { showFallback("reduced-motion"); return handle; }

  async function create() {
    if (instance || loading || destroyed) return loading;
    setState("loading");
    loading = (async () => {
      try {
        const mod = await loader();
        if (destroyed) return null;
        const createFn = mod.default || mod.create;
        canvas = document.createElement("canvas");
        canvas.className = "scene__canvas";
        canvas.setAttribute("aria-hidden", "true");
        container.appendChild(canvas);
        canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); showFallback("context-lost"); }, { once: true });
        instance = await createFn(canvas, { ...options, maxDpr, reducedMotion: reduced(), colors: readTheme(container) });
        if (destroyed) { instance.dispose(); instance = null; canvas.remove(); canvas = null; return null; }
        // A scene that builds from a font or a model keeps the still image up until it has
        // something to show, so the canvas never fades in empty.
        if (instance.whenReady) {
          await Promise.race([instance.whenReady, new Promise((r) => setTimeout(r, readyTimeout))]);
          if (destroyed || !instance) return null;
        }
        instance.render();
        // Wait one frame so the first image is on the canvas before it fades in.
        requestAnimationFrame(() => { if (instance) setState("live"); });
        live.add(handle);
        update();
        resolveReady(instance);
        return instance;
      } catch (err) {
        if (typeof console !== "undefined") console.warn("[engine/three] scene failed, showing fallback:", err);
        showFallback("error");
        return null;
      } finally {
        loading = null;
      }
    })();
    return loading;
  }

  function release() {
    if (!instance) return;
    instance.dispose();
    instance = null;
    if (canvas) { canvas.remove(); canvas = null; }
    live.delete(handle);
    setState("idle");
  }

  function update() {
    if (!instance) return;
    const shouldRun = onScreen && !document.hidden && !reduced();
    if (shouldRun) {
      if (group) claim();
      instance.start();
    } else {
      instance.stop();
      if (reduced()) instance.render();
    }
  }

  function claim() {
    const members = groups.get(group);
    if (!members) return;
    for (const other of members) if (other !== handle) other._sleep();
  }

  // Load when near, run when on screen.
  nearIO = new IntersectionObserver((entries) => {
    near = entries.some((e) => e.isIntersecting);
    if (near && !instance) create();
  }, { rootMargin });
  screenIO = new IntersectionObserver((entries) => {
    onScreen = entries.some((e) => e.isIntersecting);
    if (onScreen && !instance && group) create();
    update();
  }, { threshold: 0.01 });
  nearIO.observe(container);
  screenIO.observe(container);

  document.addEventListener("visibilitychange", onVisibility);
  reducedQuery().addEventListener("change", onReduced);
  darkQuery().addEventListener("change", onTheme);
  mo = new MutationObserver(onTheme);
  const watch = { attributes: true, attributeFilter: ["data-theme", "data-palette", "class", "style"] };
  mo.observe(document.documentElement, watch);
  mo.observe(container, { attributes: true, attributeFilter: ["data-theme", "data-palette"] });

  if (group) {
    if (!groups.has(group)) groups.set(group, new Set());
    groups.get(group).add(handle);
  }
  return handle;

  function makeHandle() {
    return {
      ready,
      container,
      get instance() { return instance; },
      get state() { return container.getAttribute("data-scene-state"); },
      setProgress(p) { if (instance && instance.setProgress) instance.setProgress(p); },
      /** A PNG/WebP data URL of the current frame, for capturing fallbacks. */
      snapshot(type = "image/png", q) { return instance && instance.snapshot ? instance.snapshot(type, q) : null; },
      _sleep() { release(); },
      destroy() {
        if (destroyed) return;
        destroyed = true;
        if (nearIO) nearIO.disconnect();
        if (screenIO) screenIO.disconnect();
        if (mo) mo.disconnect();
        document.removeEventListener("visibilitychange", onVisibility);
        try { reducedQuery().removeEventListener("change", onReduced); darkQuery().removeEventListener("change", onTheme); } catch { /* not attached */ }
        release();
        if (group && groups.has(group)) groups.get(group).delete(handle);
        live.delete(handle);
        container.removeAttribute("data-scene-state");
      },
    };
  }
}

/** Mount every [data-scene] element under root. Returns the handles. */
export function mountAll(root = document, config = {}) {
  return Array.from(root.querySelectorAll("[data-scene]")).map((el) => mountScene(el, config));
}

/** Destroy every scene mounted on this page. */
export function cleanup() {
  for (const set of groups.values()) for (const h of Array.from(set)) h.destroy();
  for (const h of Array.from(live)) h.destroy();
}
