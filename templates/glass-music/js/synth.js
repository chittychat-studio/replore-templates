/*
  synth.js: the sample music. Each record in content.js has a tempo, a root note, a chord and a timbre; this file
  turns them into a short generative loop with the Web Audio API (pad, bass, arpeggio, soft hats), so the template
  ships no audio files. The signal runs through a real ten-band equaliser and an analyser that drives the visuals.
  Nothing plays until the visitor presses play (browsers require it anyway).
  Original work for Cardzo. MIT licence.
*/
const SHIFT = [0, 2, -2, 5, 3, -5, 7, -3];

export function createPlayer(bands) {
  let ctx = null, master, eq = [], analyser, timer = null, nextTime = 0, step = 0, cfg = null, noise = null;
  let gains = bands.map(() => 0);
  const listeners = new Set();

  function ensure() {
    if (ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0.0;
    eq = bands.map((f, i) => {
      const b = ctx.createBiquadFilter();
      b.type = i === 0 ? "lowshelf" : i === bands.length - 1 ? "highshelf" : "peaking";
      b.frequency.value = f; b.Q.value = 1.1; b.gain.value = gains[i];
      return b;
    });
    analyser = ctx.createAnalyser(); analyser.fftSize = 128; analyser.smoothingTimeConstant = 0.8;
    master.connect(eq[0]);
    for (let i = 0; i < eq.length - 1; i++) eq[i].connect(eq[i + 1]);
    eq[eq.length - 1].connect(analyser);
    analyser.connect(ctx.destination);
    const len = ctx.sampleRate * 0.2, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    noise = buf;
  }

  const hz = (root, semis) => root * Math.pow(2, semis / 12);

  function voice(type, freq, t, dur, vol, cutoff) {
    const o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
    o.type = type; o.frequency.value = freq;
    f.type = "lowpass"; f.frequency.value = cutoff;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + Math.min(0.04, dur / 4));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(f); f.connect(g); g.connect(master);
    o.start(t); o.stop(t + dur + 0.05);
  }
  function hat(t, vol) {
    const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = noise; f.type = "highpass"; f.frequency.value = 7000;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
    s.connect(f); f.connect(g); g.connect(master); s.start(t); s.stop(t + 0.08);
  }

  function schedule() {
    const s = cfg.synth, eighth = 60 / s.bpm / 2, root = hz(s.root, SHIFT[cfg.track % SHIFT.length]);
    while (nextTime < ctx.currentTime + 0.2) {
      const t = nextTime, inBar = step % 8, bar = Math.floor(step / 8);
      if (inBar === 0 && bar % 2 === 0) s.chord.forEach((c) => voice(s.wave === "square" ? "triangle" : s.wave, hz(root, c), t, eighth * 16, 0.05, s.cutoff * 0.7));
      if (inBar === 0 || inBar === 4) voice("sine", hz(root, (bar % 4 === 3 ? 5 : 0) - 12), t, eighth * 3.5, 0.22, 600);
      const arp = s.chord[(step * (cfg.track % 2 ? 3 : 1)) % s.chord.length] + 12 * ((step >> 2) % 2);
      voice(s.wave, hz(root, arp), t, eighth * 0.9, 0.06, s.cutoff);
      if (inBar % 2 === 1) hat(t, 0.025);
      nextTime += eighth; step++;
    }
  }

  return {
    get playing() { return !!timer; },
    get analyser() { return analyser; },
    get context() { return ctx; },
    play(album, track = 0) {
      ensure();
      if (ctx.state === "suspended") ctx.resume();
      cfg = { synth: album.synth, track };
      clearInterval(timer);
      step = 0; nextTime = ctx.currentTime + 0.06;
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0.9, ctx.currentTime, 0.15);
      timer = setInterval(schedule, 50);
      schedule();
      listeners.forEach((fn) => fn(true));
    },
    stop() {
      if (!ctx || !timer) return;
      clearInterval(timer); timer = null;
      master.gain.setTargetAtTime(0, ctx.currentTime, 0.12);
      listeners.forEach((fn) => fn(false));
    },
    setEq(next) {
      gains = next.slice();
      if (ctx) eq.forEach((b, i) => b.gain.setTargetAtTime(gains[i], ctx.currentTime, 0.05));
    },
    onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); },
  };
}
