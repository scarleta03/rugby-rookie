/* Saved settings, and every sound in the game. The sounds are made in the browser, so there are no audio files. */
const store = {
  get(k) {
    try {
      return JSON.parse(localStorage.getItem('rookie-' + k));
    } catch {
      return null;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem('rookie-' + k, JSON.stringify(v));
    } catch {}
  },
};

let sound = store.get('sound') !== false,
  ac = null,
  noiseBuf = null;
function audio() {
  if (!sound) return null;
  const A = window.AudioContext || window.webkitAudioContext;
  if (!A) return null;
  if (!ac) {
    ac = new A();
    noiseBuf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  if (ac.state !== 'running') ac.resume().catch(() => {});
  return ac;
}
function env(g, pts) {
  const t = ac.currentTime;
  g.gain.setValueAtTime(0.0001, t);
  pts.forEach(([d, v]) => g.gain.linearRampToValueAtTime(Math.max(v, 0.0001), t + d));
}
function hiss(type, f1, f2, q, pts, len) {
  const s = ac.createBufferSource(),
    f = ac.createBiquadFilter(),
    g = ac.createGain(),
    t = ac.currentTime;
  s.buffer = noiseBuf;
  s.loop = true;
  f.type = type;
  f.Q.value = q;
  f.frequency.setValueAtTime(f1, t);
  f.frequency.exponentialRampToValueAtTime(f2, t + len);
  env(g, pts);
  s.connect(f).connect(g).connect(ac.destination);
  s.start(t, Math.random());
  s.stop(t + len);
}
function tone(f1, f2, v, len, type = 'sine') {
  const o = ac.createOscillator(),
    g = ac.createGain(),
    t = ac.currentTime;
  o.type = type;
  o.frequency.setValueAtTime(f1, t);
  o.frequency.exponentialRampToValueAtTime(f2, t + len);
  env(g, [
    [0.005, v],
    [len, 0],
  ]);
  o.connect(g).connect(ac.destination);
  o.start(t);
  o.stop(t + len);
}
const SFX = {
  kick() {
    tone(190, 55, 0.6, 0.16);
    hiss(
      'lowpass',
      1800,
      300,
      1,
      [
        [0.003, 0.35],
        [0.06, 0],
      ],
      0.07,
    );
  },
  pass() {
    hiss(
      'bandpass',
      700,
      1900,
      1.2,
      [
        [0.05, 0.13],
        [0.2, 0],
      ],
      0.21,
    );
  },
  thud() {
    tone(95, 38, 0.65, 0.24);
    hiss(
      'lowpass',
      600,
      140,
      1,
      [
        [0.005, 0.45],
        [0.16, 0],
      ],
      0.17,
    );
  },
  whistle(long) {
    const t = ac.currentTime,
      len = long ? 0.85 : 0.4,
      g = ac.createGain(),
      l = ac.createOscillator(),
      lg = ac.createGain();
    env(g, [
      [0.02, 0.09],
      [len - 0.06, 0.09],
      [len, 0],
    ]);
    l.frequency.value = 38;
    lg.gain.value = 130;
    l.connect(lg);
    for (const f of [2350, 2820]) {
      const o = ac.createOscillator();
      o.type = 'triangle';
      o.frequency.value = f;
      lg.connect(o.frequency);
      o.connect(g);
      o.start(t);
      o.stop(t + len);
    }
    g.connect(ac.destination);
    l.start(t);
    l.stop(t + len);
  },
  cheer() {
    hiss(
      'bandpass',
      650,
      1150,
      0.7,
      [
        [0.25, 0.3],
        [0.9, 0.22],
        [2.2, 0],
      ],
      2.3,
    );
    hiss(
      'bandpass',
      1500,
      2100,
      1.5,
      [
        [0.35, 0.1],
        [1.6, 0],
      ],
      1.8,
    );
  },
  groan() {
    hiss(
      'bandpass',
      620,
      260,
      1.6,
      [
        [0.15, 0.24],
        [0.9, 0],
      ],
      1,
    );
  },
};
const play = (n, a) => {
  if (audio())
    try {
      SFX[n](a);
    } catch {}
};
