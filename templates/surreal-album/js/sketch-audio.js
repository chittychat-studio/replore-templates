/*
  sketch-audio.js: the track previews. There is no real recording in a template, so each track plays a short,
  quiet sketch made by the browser (Web Audio): a slow pad on the track's chord from content.js, a low drone
  and a soft hiss like wind over salt, fading in and out over 20 seconds. Replace with real audio files when
  you have them (see README). Nothing plays until a visitor presses a play button.
  Original work for the Cardzo template gallery. MIT licence.
*/
export const PREVIEW_SECONDS = 20;

let ctx = null, current = null;

function audio() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

export function stop() {
  if (!current) return;
  const { nodes, master, timer } = current;
  const t = ctx.currentTime;
  master.gain.cancelScheduledValues(t);
  master.gain.setTargetAtTime(0, t, 0.15);
  clearInterval(timer);
  setTimeout(() => nodes.forEach((n) => { try { n.stop(); } catch (e) { /* already stopped */ } }), 600);
  current.onEnd?.(false);
  current = null;
}

/* play(chord, { onProgress(f), onEnd(finished) }) */
export function play(chord, { onProgress, onEnd } = {}) {
  stop();
  const c = audio();
  if (!c) return false;
  const t0 = c.currentTime;
  const master = c.createGain();
  master.gain.setValueAtTime(0, t0);
  master.gain.linearRampToValueAtTime(0.16, t0 + 2.5);
  master.gain.setValueAtTime(0.16, t0 + PREVIEW_SECONDS - 3);
  master.gain.linearRampToValueAtTime(0, t0 + PREVIEW_SECONDS);
  const lp = c.createBiquadFilter();
  lp.type = "lowpass"; lp.frequency.value = 1400; lp.Q.value = 0.4;
  master.connect(lp).connect(c.destination);
  const nodes = [];
  chord.forEach((f, i) => {
    [-4, 4].forEach((det) => {
      const o = c.createOscillator();
      o.type = i === 0 ? "sine" : "triangle";
      o.frequency.value = f; o.detune.value = det + i * 1.5;
      const g = c.createGain(); g.gain.value = i === 0 ? 0.22 : 0.09;
      o.connect(g).connect(master);
      o.start(t0); o.stop(t0 + PREVIEW_SECONDS + 0.5);
      nodes.push(o);
    });
  });
  // a slow swell on the top note, like a breath
  const lfo = c.createOscillator(); lfo.frequency.value = 0.12;
  const lfoGain = c.createGain(); lfoGain.gain.value = 300;
  lfo.connect(lfoGain).connect(lp.frequency); lfo.start(t0); lfo.stop(t0 + PREVIEW_SECONDS + 0.5); nodes.push(lfo);
  // wind over salt: filtered noise
  const len = c.sampleRate * 2, buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * 0.35;
  const noise = c.createBufferSource(); noise.buffer = buf; noise.loop = true;
  const bp = c.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 900; bp.Q.value = 0.7;
  const ng = c.createGain(); ng.gain.value = 0.05;
  noise.connect(bp).connect(ng).connect(master); noise.start(t0); noise.stop(t0 + PREVIEW_SECONDS + 0.5); nodes.push(noise);

  const timer = setInterval(() => {
    const f = Math.min(1, (c.currentTime - t0) / PREVIEW_SECONDS);
    onProgress?.(f);
    if (f >= 1) { clearInterval(timer); const done = current; current = null; done?.onEnd?.(true); }
  }, 100);
  current = { nodes, master, timer, onEnd };
  return true;
}
