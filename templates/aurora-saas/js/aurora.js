/*
  aurora.js: the hero sky, drawn with one WebGL fragment shader (no library).
  A green oxygen curtain with fine vertical rays, a crimson crown above it and a blue hem below,
  a second fainter curtain behind, stars, and the reflection of all of it in still water.
  Two knobs drive it from the page:
    spread (0..1)  how much of the sky the light covers, from the left: the rollout percentage
    power  (0..1)  1 = alive; the kill switch drops it to 0 and the rays fall away
  Night (dark theme) and blue hour (light theme) are two colour sets of the same scene.
  Renders at reduced resolution (soft light does not need more), pauses off screen and in hidden tabs,
  and draws a single still frame under reduced motion.
  Original work for Cardzo. MIT licence.
*/

const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime, uSpread, uPower, uDay, uHorizon;

float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p){ float v = 0.0, a = 0.5; for (int i = 0; i < 5; i++){ v += a * noise(p); p *= 2.03; a *= 0.5; } return v; }

/* one curtain: returns colour * intensity. x in 0..1 across, sy in 0..1 above the horizon */
vec3 curtain(float x, float sy, float t, float seed, float base, float slope, float amp, float rayF, float bright){
  float hem = base + slope * x + amp * (fbm(vec2(x * 1.3 + seed, t * 0.035)) - 0.5) + 0.05 * sin(x * 5.0 + t * 0.11 + seed) + 0.025 * sin(x * 13.0 - t * 0.17);
  float d = sy - hem;
  float warp = 2.4 * fbm(vec2(x * 2.2 + seed, t * 0.05));
  float r = noise(vec2((x + warp * 0.08) * rayF, t * 0.32 + seed));
  float r2 = noise(vec2((x - warp * 0.05) * rayF * 2.7, t * 0.5 - seed));
  float rays = 0.28 + 1.05 * pow(r, 2.2) + 0.35 * pow(r2, 3.0);
  float lower = exp(min(d, 0.0) * 70.0);
  float upper = exp(-max(d, 0.0) * 4.2) * (0.75 + 0.25 * (1.0 - smoothstep(0.0, 0.6, d)));
  float I = (d < 0.0 ? lower : upper) * rays * bright;
  vec3 green = vec3(0.16, 0.98, 0.60);
  vec3 blue = vec3(0.26, 0.58, 1.0);
  vec3 crimson = vec3(0.95, 0.22, 0.34);
  vec3 col = mix(blue, green, smoothstep(-0.006, 0.035, d));
  col = mix(col, crimson, smoothstep(0.13, 0.42, d) * 0.92);
  /* the light rises from the hem: brightest just above it */
  float hemBoost = 1.0 + 1.4 * exp(-abs(d) * 22.0);
  /* the crimson crown: oxygen's red line, high above the green */
  float crown = exp(-abs(d - 0.34) * 7.0) * (0.35 + 0.65 * r) * bright * 0.42 * step(0.0, d);
  return col * I * hemBoost + crimson * crown;
}

vec3 sky(float x, float sy, float t){
  float aspect = uRes.x / uRes.y;
  /* rollout mask with a ragged, drifting edge */
  float edge = uSpread * 1.08 - 0.04 + 0.07 * (fbm(vec2(sy * 3.0, t * 0.07)) - 0.5);
  float m = smoothstep(edge + 0.07, edge - 0.09, x);
  float collapse = uPower;
  vec3 a = curtain(x, sy / max(collapse, 0.001) * 1.0, t, 3.1, 0.20, 0.30, 0.22, 26.0 * aspect / 1.6, 1.0);
  vec3 b = curtain(x, sy, t * 0.8, 9.7, 0.50, -0.12, 0.30, 18.0 * aspect / 1.6, 0.42);
  return (a * m * collapse + b * smoothstep(edge + 0.2, edge - 0.25, x) * collapse * (0.6 + 0.4 * collapse));
}

void main(){
  vec2 uv = gl_FragCoord.xy / uRes;            /* y up */
  float t = uTime;
  float h = uHorizon;                           /* horizon height, 0..1 from the bottom */
  vec3 col;
  /* night and blue-hour grounds */
  vec3 nTop = vec3(0.010, 0.030, 0.050), nHor = vec3(0.035, 0.105, 0.125);
  vec3 dTop = vec3(0.040, 0.125, 0.190), dMid = vec3(0.160, 0.330, 0.430), dHor = vec3(0.930, 0.820, 0.700);
  if (uv.y >= h){
    float sy = (uv.y - h) / (1.0 - h);
    vec3 night = mix(nHor, nTop, pow(sy, 0.6));
    vec3 day = sy < 0.35 ? mix(dHor, dMid, smoothstep(0.0, 0.35, sy)) : mix(dMid, dTop, smoothstep(0.35, 1.0, sy));
    col = mix(night, day, uDay);
    /* stars: many at night, a few high up at blue hour */
    vec2 g = floor(gl_FragCoord.xy);
    float s = hash(g);
    float starAmt = mix(1.0, smoothstep(0.55, 0.9, sy) * 0.6, uDay);
    float tw = 0.6 + 0.4 * sin(t * 1.3 + s * 40.0);
    col += vec3(0.85, 0.92, 1.0) * step(0.9982, s) * tw * starAmt * 0.9;
    vec3 light = sky(uv.x, sy, t);
    /* at blue hour the light is laid onto a brighter sky; keep it saturated, never washed out */
    col = mix(col + light, col * (1.0 - min(light, 0.9) * 0.55) + light * 1.05, uDay * smoothstep(0.45, 0.0, sy) * 0.6);
  } else {
    /* still water: the sky mirrored, compressed and rippled */
    float depth = (h - uv.y) / h;
    float rip = 0.006 * sin(uv.y * uRes.y * 0.22 + t * 1.6) + 0.004 * sin(uv.y * uRes.y * 0.07 - t * 0.9);
    float sy = clamp(depth * 1.7 + rip * 3.0, 0.0, 1.0);
    vec3 night = mix(vec3(0.020, 0.060, 0.072), vec3(0.008, 0.018, 0.026), smoothstep(0.0, 1.0, depth));
    vec3 day = mix(vec3(0.905, 0.850, 0.790), vec3(0.925, 0.950, 0.945), smoothstep(0.0, 0.55, depth));
    vec3 water = mix(night, day, uDay);
    vec3 light = sky(uv.x + rip, sy, t);
    float fade = (1.0 - smoothstep(0.0, 0.85, depth)) * 0.42;
    /* by day the reflection is a deeper wash of the same hue, never its complement */
    float L = dot(light, vec3(0.3, 0.5, 0.2));
    vec3 hue = clamp(light / max(L, 0.001) * 0.32, 0.0, 1.0);
    vec3 dayRefl = mix(water, hue, clamp(L * fade * 1.6, 0.0, 0.5));
    col = mix(water + light * fade, dayRefl, uDay);
    /* a thin bright line where water meets land */
    col += mix(vec3(0.05, 0.16, 0.14), vec3(-0.05), uDay) * exp(-depth * 90.0);
  }
  /* gentle tone map so the brightest rays stay coloured instead of clipping to white */
  col = mix(col / (1.0 + col * 0.35), clamp(col, 0.0, 1.0), uDay * 0.9);
  gl_FragColor = vec4(col, 1.0);
}`;

export function mountAurora(canvas, opts = {}) {
  const gl = canvas.getContext("webgl", { antialias: false, alpha: false, preserveDrawingBuffer: false, powerPreference: "low-power" });
  if (!gl) return null;
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return null; } return s; };
  const vs = sh(gl.VERTEX_SHADER, VERT), fs = sh(gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) return null;
  const prog = gl.createProgram(); gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const u = {}; ["uRes", "uTime", "uSpread", "uPower", "uDay", "uHorizon"].forEach((n) => { u[n] = gl.getUniformLocation(prog, n); });

  const state = { spread: opts.spread ?? 0.6, power: 1, day: opts.day ?? 0, horizon: opts.horizon ?? 0.4 };
  const scale = opts.scale ?? 0.6;
  let raf = 0, running = false, visible = true, t0 = performance.now(), still = !!opts.still, timeOffset = 40;

  function size() {
    const r = canvas.getBoundingClientRect();
    const w = Math.max(2, Math.round(r.width * scale)), h = Math.max(2, Math.round(r.height * scale));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
  }
  function draw(now) {
    size();
    gl.uniform2f(u.uRes, canvas.width, canvas.height);
    gl.uniform1f(u.uTime, still ? timeOffset : timeOffset + (now - t0) / 1000);
    gl.uniform1f(u.uSpread, state.spread);
    gl.uniform1f(u.uPower, Math.max(0.0001, state.power));
    gl.uniform1f(u.uDay, state.day);
    gl.uniform1f(u.uHorizon, state.horizon);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function loop(now) { draw(now); raf = running ? requestAnimationFrame(loop) : 0; }
  function start() { if (running || still) return; running = true; raf = requestAnimationFrame(loop); }
  function stop() { running = false; cancelAnimationFrame(raf); raf = 0; }
  const io = new IntersectionObserver((e) => { visible = e[0].isIntersecting; visible && !document.hidden ? start() : stop(); });
  io.observe(canvas);
  const onVis = () => (visible && !document.hidden ? start() : stop());
  document.addEventListener("visibilitychange", onVis);
  const ro = new ResizeObserver(() => { if (!running) draw(performance.now()); });
  ro.observe(canvas);
  draw(performance.now());
  if (!still) start();

  return {
    state,
    /** redraw once (for still mode after a knob changes) */
    render() { if (!running) draw(performance.now()); },
    setStill(v) { still = v; if (v) { stop(); draw(performance.now()); } else start(); },
    destroy() { stop(); io.disconnect(); ro.disconnect(); document.removeEventListener("visibilitychange", onVis); }
  };
}
