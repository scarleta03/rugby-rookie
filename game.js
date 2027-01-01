const $ = (i) => document.getElementById(i),
  svg = $('pitch');
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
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

/* ---------- READ plays.js ---------- */
const RED = 'YABCGHT',
  num = (s) => s.split(',').map(Number);
const HAIR = ['#3a2117', '#d9a441', '#1d1512', '#7a4a24', '#c07a3a', '#2a1a14'],
  SKIN = ['#8a5a3a', '#f0c39e', '#c98f66', '#5e3a26'];
const spotOf = (s) => (/^[A-Z]$/.test(s) ? s : num(s));
const times = (s) =>
  Object.fromEntries(
    (s || '')
      .split(' ')
      .filter(Boolean)
      .map((x) => [x[0], +x.slice(1)]),
  );
for (const p of PLAYS) {
  p.people = {};
  p.lying = [];
  p.cast.split(' ').forEach((c, n) => {
    const id = c[0];
    if (c.endsWith('*')) p.lying.push(id);
    const [x, y] = num(c.slice(1).replace('*', ''));
    p.people[id] = {
      x,
      y,
      team: id === 'R' ? 'ref' : RED.includes(id) ? 'r' : 'w',
      hair: HAIR[n % 6],
      skin: SKIN[(n * 3 + id.charCodeAt(0)) % 4],
    };
  });
  p.start = [[0, spotOf(p.ball)]];
  p.options = p.opts.map(([v, t, stamp, say, moves, ball, down, up, score]) => {
    const move = {};
    (moves || '')
      .split('|')
      .filter(Boolean)
      .forEach((m) => {
        move[m[0]] = m
          .slice(1)
          .trim()
          .split(' ')
          .map((k) => {
            const [a, b] = k.split(':');
            return [+a, ...num(b)];
          });
      });
    const ks = (ball || p.ball).split(' ').map((k, n) => {
      if (!n && !k.includes(':')) return [0, spotOf(k)];
      const [a, b] = k.split(':'),
        [w, h] = b.split('/');
      return [
        +a,
        spotOf(w),
        h ? parseFloat(h.replace('k', '')) : 0,
        h ? (h[0] === 'k' ? 'kick' : 'pass') : '',
      ];
    });
    const d = times(down),
      end =
        Math.max(
          1,
          ...Object.values(move)
            .flat()
            .map((k) => k[0]),
          ...ks.map((k) => k[0]),
          ...Object.values(d),
        ) + 0.55;
    const cues = [
      ...ks.flatMap((k, n) => (k[3] && n ? [[ks[n - 1][0], k[3]]] : [])),
      ...[...new Set(Object.values(d))].map((x) => [x, 'thud']),
    ];
    return { v, t, stamp, say, move, ball: ks, down: d, up: times(up), score, end, cues };
  });
}
const byId = (id) => PLAYS.find((p) => p.id === id);

/* ---------- SOUND, all made in the browser ---------- */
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
function showMute() {
  $('mute').setAttribute('aria-pressed', sound);
  $('mute').setAttribute('aria-label', sound ? 'Sound is on' : 'Sound is off');
}

/* ---------- DRAWING ---------- */
const KIT = {
  r: ['#d3122f', '#fff', '#f6f6f2'],
  w: ['#fbfbf7', '#23352a', '#23352a'],
  ref: ['#ffd23f', '#ffd23f', '#222'],
};
/* The referee's arm on one side (-1 left, 1 right): resting, and stretched out to signal */
const arm = (x1, y1, x2, y2, mx, my, s) =>
  `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${s}" stroke-width="1.8" stroke-linecap="round"/><path d="M${x1} ${y1}L${mx} ${my}" stroke="#e5b800" stroke-width="2.5" stroke-linecap="round"/><circle cx="${x2}" cy="${y2}" r="1.35" fill="${s}"/>`;
const refArm = (d, s) =>
  `<g class="rest${d < 0 ? 'L' : 'R'}">${arm(d * 4.7, 0, d * 5, -3.9, d * 5, -1.4, s)}</g><g class="sig${d < 0 ? 'L' : 'R'}" visibility="hidden">${arm(d * 4.7, 0, d * 12.2, -0.8, d * 7.4, -0.3, s)}</g>`;
/* to: 'red' points to Red's end, 'white' to White's end, 'try' straight up, null puts both arms down */
function signal(p, to) {
  const down = p.people.R.x < 50 ? 1 : -1,
    side = to === 'red' ? down : to ? -down : 0;
  for (const d of [-1, 1]) {
    svg
      .querySelector('.rest' + (d < 0 ? 'L' : 'R'))
      .setAttribute('visibility', d === side ? 'hidden' : 'inherit');
    svg
      .querySelector('.sig' + (d < 0 ? 'L' : 'R'))
      .setAttribute('visibility', d === side ? 'inherit' : 'hidden');
  }
}
const calls = (o) =>
  /try/i.test(o.stamp)
    ? 'try'
    : /to Red/.test(o.stamp)
      ? 'red'
      : /to White|Forward pass|Knock-on|Offside|High tackle|Dangerous|Not straight/.test(o.stamp)
        ? 'white'
        : null;
function sprite(id, { team, hair, skin: s }) {
  const [a, b, c] = KIT[team];
  return `<g id="p-${id}">
  ${id === 'Y' ? '<circle r="7.4" fill="none" stroke="#ffd23f" stroke-width="1"/>' : ''}
  <ellipse cx="1.3" cy="1.6" rx="5.6" ry="4.2" fill="#1c4a1f" opacity=".55"/>
  <g class="up"><ellipse class="f1" cx="-2" cy="1" rx="1.2" ry="2" fill="#17201a"/><ellipse class="f2" cx="2" cy="1" rx="1.2" ry="2" fill="#17201a"/>
   ${team === 'ref' ? refArm(-1, s) + refArm(1, s) : `<path d="M-4.6 0L-3.6-4M4.6 0L3.6-4" stroke="${s}" stroke-width="1.8" stroke-linecap="round"/>`}
   <rect x="-5.4" y="-2.4" width="10.8" height="5" rx="2.5" fill="${a}"/><rect x="-3.4" y="-2.4" width="1.6" height="5" fill="${b}"/><rect x="1.8" y="-2.4" width="1.6" height="5" fill="${b}"/>
   <ellipse cy="2.4" rx="1" ry="2.1" fill="${hair}"/><circle cy="-.6" r="2.5" fill="${s}"/><path d="M-2.5-.4a2.5 2.5 0 0 0 5 0a2.6 2 0 0 0-5 0z" fill="${hair}"/></g>
  <g class="lie" visibility="hidden"><path d="M-1.4 4L-2.4 9M1.4 4L2.8 8.6" stroke="${s}" stroke-width="1.9" stroke-linecap="round"/>
   <rect x="-2.7" y="2" width="5.4" height="3.4" rx="1" fill="${c}"/><rect x="-3" y="-4" width="6" height="7" rx="2" fill="${a}"/><rect x="-3" y="-2" width="6" height="1.6" fill="${b}"/>
   <path d="M-2.6-3L-4.6-6.4M2.6-3L4.4-6.4" stroke="${s}" stroke-width="1.7" stroke-linecap="round"/><circle cy="-6" r="2.4" fill="${s}"/><path d="M-2.4-6a2.4 2.4 0 0 0 4.8 0z" fill="${hair}"/></g>
  ${id === 'Y' ? '<text y="13" text-anchor="middle" style="font-size:4.2px;paint-order:stroke;stroke:#2c6b2c;stroke-width:1.2px">You</text>' : ''}</g>`;
}
/* Goal posts: padded bases, crossbar, tall uprights and a ground shadow, seen slightly from the front */
function posts(y) {
  const up = (
    x,
  ) => `<rect x="${x - 0.75}" y="${y - 13.5}" width="1.5" height="13.5" rx=".7" fill="#fff"/><rect x="${x + 0.2}" y="${y - 13}" width=".55" height="13" fill="#b9c2c9"/>
   <rect x="${x - 1.7}" y="${y - 5}" width="3.4" height="6" rx="1" fill="#c8102e"/><rect x="${x + 0.6}" y="${y - 5}" width="1.1" height="6" rx=".6" fill="#8f0a20"/><rect x="${x - 1.7}" y="${y - 2.6}" width="3.4" height="1.2" fill="#fff"/>`;
  return `<path d="M44 ${y + 0.6}l11 5M56 ${y + 0.6}l11 5M48.6 ${y + 2.7}h12" stroke="#1c4a1f" stroke-width="1.5" stroke-linecap="round" opacity=".5" fill="none"/>
  <rect x="44" y="${y - 7}" width="12" height="1.3" fill="#fff"/><rect x="44" y="${y - 6.1}" width="12" height=".45" fill="#b9c2c9"/>${up(44)}${up(56)}`;
}
function draw(p) {
  let h = '';
  for (let i = -12; i < 22; i++)
    h += `<rect x="-300" y="${i * 10}" width="700" height="10.1" fill="var(--grass${i % 2 ? '2' : ''})"/>`;
  if (p.touchL)
    h += `<rect x="-300" y="-120" width="${300 + p.touchL}" height="340" fill="#2f7331"/><path d="M${p.touchL}-120V220" stroke="#fff" stroke-width=".9"/>`;
  if (p.touchR)
    h += `<rect x="${p.touchR}" y="-120" width="300" height="340" fill="#2f7331"/><path d="M${p.touchR}-120V220" stroke="#fff" stroke-width=".9"/>`;
  for (const [y, label, dash] of p.lines) {
    h += `<path d="M${p.touchL || -300} ${y}H${p.touchR || 400}" stroke="#fff" stroke-width=".9" ${dash ? 'stroke-dasharray="5 4" opacity=".75"' : ''}/>`;
    if (label)
      h += `<text x="${(p.touchR || 98) - 2}" y="${y - 1.8}" text-anchor="end">${label}</text>`;
  }
  if (p.mark)
    h += `<g id="mark" visibility="hidden"><path d="M20 ${p.mark[0]}H80" stroke="#ffd23f" stroke-width="1.1" stroke-dasharray="3 2"/><text x="19" y="${p.mark[0] + 1.3}" text-anchor="end" style="fill:#ffd23f">${p.mark[1]}</text></g>`;
  h +=
    '<path id="trail" fill="none" stroke="#ffd23f" stroke-width=".9" stroke-dasharray="1.6 1.8" stroke-linecap="round"/>';
  if (p.posts > 50) h += posts(p.posts);
  for (const id of Object.keys(p.people).sort((a, b) => (a === 'Y') - (b === 'Y')))
    h += sprite(id, p.people[id]);
  if (p.posts < 50) h += posts(p.posts);
  h +=
    '<ellipse id="bshadow" rx="2" ry="1.4" fill="#1c4a1f" opacity=".6"/><g id="ball"><ellipse rx="1.9" ry="2.8" fill="#f7efe0" stroke="#5b3418" stroke-width=".6"/><path d="M0-1.5V1.5" stroke="#c8102e" stroke-width=".6"/></g>';
  svg.innerHTML = h;
  $('score').hidden = !p.score;
  if (p.score) board(p.score);
  if (p.adv) signal(p, 'red');
}
const board = ([r, w, c]) => {
  $('score').innerHTML =
    `<span class="r">Red<b>${r}</b></span><span>White<b>${w}</b></span><span>${c}</span>`;
};

/* ---------- MOVEMENT ---------- */
function place(p, o, id, t) {
  let a = [0, p.people[id].x, p.people[id].y];
  for (const k of o?.move[id] || []) {
    if (t < k[0]) {
      const u = (t - a[0]) / (k[0] - a[0]);
      return [a[1] + (k[1] - a[1]) * u, a[2] + (k[2] - a[2]) * u, k[1] - a[1], k[2] - a[2]];
    }
    a = k;
  }
  return [a[1], a[2], 0, 0];
}
const face = {};
function spot(p, o, w, t) {
  if (Array.isArray(w)) return w;
  const q = place(p, o, w, t),
    r = ((face[w] || 0) * Math.PI) / 180,
    x = 2.6,
    y = -4.2;
  return [q[0] + x * Math.cos(r) - y * Math.sin(r), q[1] + x * Math.sin(r) + y * Math.cos(r)];
}
function ballAt(p, o, t) {
  const ks = o?.ball || p.start;
  let i = 0;
  while (i < ks.length - 1 && t >= ks[i + 1][0]) i++;
  const k = ks[i],
    n = ks[i + 1];
  if (!n || String(k[1]) === String(n[1])) {
    const a = spot(p, o, k[1], t);
    return [a[0], a[1], 0];
  }
  const u = (t - k[0]) / (n[0] - k[0]),
    s = spot(p, o, k[1], k[0]),
    b = spot(p, o, n[1], n[0]);
  return [s[0] + (b[0] - s[0]) * u, s[1] + (b[1] - s[1]) * u, (n[2] || 0) * 4 * u * (1 - u)];
}
function frame(p, o, t) {
  for (const id in p.people) {
    const g = $('p-' + id),
      [x, y, dx, dy] = place(p, o, id, t),
      run = Math.hypot(dx, dy) > 1.5,
      team = p.people[id].team;
    if (!t) face[id] = team === 'w' ? 180 : team === 'ref' ? (x < 50 ? 90 : -90) : 0;
    const low = (p.lying.includes(id) && !(o?.up[id] <= t)) || o?.down[id] <= t;
    if (run && !low && team !== 'ref') face[id] = (Math.atan2(dx, -dy) * 180) / Math.PI;
    g.setAttribute('transform', `translate(${x} ${y})`);
    const up = g.querySelector('.up'),
      lie = g.querySelector('.lie');
    up.setAttribute('visibility', low ? 'hidden' : 'visible');
    lie.setAttribute('visibility', low ? 'visible' : 'hidden');
    up.setAttribute('transform', `rotate(${face[id]})`);
    lie.setAttribute('transform', `rotate(${face[id] + (p.lying.includes(id) ? 62 : 0)})`);
    const s = run ? Math.sin(t * 16) * 3 : 0;
    g.querySelector('.f1').setAttribute('cy', 0.5 + s);
    g.querySelector('.f2').setAttribute('cy', 0.5 - s);
  }
  const [x, y, h] = ballAt(p, o, t),
    big = Math.min(h, 16);
  $('ball').setAttribute(
    'transform',
    `translate(${x} ${y - big}) rotate(${h ? t * 500 : 20}) scale(${1 + big * 0.07})`,
  );
  $('bshadow').setAttribute('transform', `translate(${x + 0.8} ${y + 1})`);
  return [x, y - big];
}

/* ---------- GAME ---------- */
/* On your own site clips play inside the page. claude.ai blocks embeds, so there they open YouTube. */
const EMBED = /(^|\.)(vercel\.app|buwrfc\.com)$|^localhost$/.test(location.hostname);
let cur = PLAYS[0],
  done = store.get('done') || {},
  view = 'ask',
  pick = null,
  raf = 0,
  filter = store.get('filter') || 'all';
const pool = () => PLAYS.filter((p) => filter === 'all' || p.f === '' || p.f === filter);
const head = (a, b, w = '') =>
  `<div>${w ? `<p class="where">${w}</p>` : ''}<h2>${a}</h2><p class="lead">${b}</p></div>`;
const where = (p) => `${TOPICS.find((t) => t[0] === p.top)[1]}${p.f ? ` · ${p.f}s only` : ''}`;
const opts = (p) =>
  `<div class="opts">${p.options.map((o, n) => `<button id="opt-${n}" data-pick="${n}" ${view === 'run' ? 'disabled' : ''} class="${n === pick && view === 'run' ? 'on' : ''}">${esc(o.t)}</button>`).join('')}</div>`;
function clip(key, big) {
  const [id, title] = CLIPS[key],
    body = `<i></i><div>${big ? 'Watch this, then try again' : 'Watch it on YouTube'}<span>${esc(title)}</span></div>`;
  return EMBED
    ? `<button class="btn clip ${big ? 'big' : ''}" data-clip="${id}">${body}</button>`
    : `<a class="btn clip ${big ? 'big' : ''}" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">${body}</a>`;
}
/* ---------- MATCH: 10 random plays, first answer counts ---------- */
let match = null;
function kickoff() {
  const l = [...pool()];
  for (let i = l.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [l[i], l[j]] = [l[j], l[i]];
  }
  match = { ids: l.slice(0, 10).map((p) => p.id), log: [] };
  ask(match.ids[0]);
}
function fullTime() {
  const { ids, log } = match,
    right = log.filter(Boolean).length,
    best = store.get('best') || 0,
    missed = ids.filter((_, i) => !log[i]).map(byId);
  match = null;
  view = 'full';
  cancelAnimationFrame(raf);
  if (right > best) store.set('best', right);
  play(right >= ids.length / 2 ? 'cheer' : 'whistle');
  panel(
    head(
      `${right} out of ${ids.length}`,
      right > best && best
        ? `New best. Your old one was ${best}.`
        : right === ids.length
          ? 'Perfect match. Try it with sevens or 15s only.'
          : best > right
            ? `Your best is ${best}.`
            : 'That’s your score to beat.',
      'Full time',
    ) +
      `<div class="acts"><button id="again-match" class="go" data-match>Play another match</button><button id="back" data-list>All plays</button></div>` +
      (missed.length
        ? `<section><h3>Practise these</h3><div class="list">${missed.map((p) => `<button id="go-${p.id}" data-go="${p.id}" class="miss"><i></i>${esc(p.name)}</button>`).join('')}</div></section>`
        : ''),
    true,
  );
}
function panel(h, browse) {
  $('app').classList.toggle('browse', !!browse);
  $('panel').innerHTML = h;
}
function stage() {
  cancelAnimationFrame(raf);
  $('stamp').hidden = true;
  draw(cur);
  frame(cur, null, 0);
}
const place10 = () =>
  match ? `Play ${match.ids.indexOf(cur.id) + 1} of ${match.ids.length} · ` : '';
function ask(id = cur.id) {
  cur = byId(id) || PLAYS[0];
  view = 'ask';
  pick = null;
  stage();
  panel(
    head(
      cur.ask,
      (cur === PLAYS[0] ? 'You’re in red, attacking up the screen. ' : '') + cur.lead,
      place10() + where(cur),
    ) + opts(cur),
  );
}
function run(n) {
  const o = cur.options[n];
  pick = n;
  view = 'run';
  if (match && match.log.length === match.ids.indexOf(cur.id)) match.log.push(o.v === 'good');
  if (done[cur.id] == null) {
    done[cur.id] = o.v === 'good' ? 1 : 0;
    store.set('done', done);
  }
  stage();
  panel(head(cur.ask, cur.lead, where(cur)) + opts(cur));
  $('stage').scrollIntoView({ block: 'nearest' });
  audio();
  let d = '',
    t = 0,
    last = null,
    cues = [...o.cues].sort((a, b) => a[0] - b[0]);
  const track = (b) => {
    d += (d ? 'L' : 'M') + b[0].toFixed(1) + ' ' + b[1].toFixed(1);
  };
  if (still) {
    for (let s = 0; s <= o.end; s += 0.05) track(frame(cur, o, s));
    $('trail').setAttribute('d', d);
    return result();
  }
  const step = (now) => {
    if (last != null) t += Math.min(0.05, (now - last) / 1000) * 0.72;
    last = now;
    t = Math.min(t, o.end);
    while (cues.length && cues[0][0] <= t) play(cues.shift()[1]);
    track(frame(cur, o, t));
    $('trail').setAttribute('d', d);
    if (t < o.end) raf = requestAnimationFrame(step);
    else result();
  };
  raf = requestAnimationFrame(step);
}
function result() {
  const p = cur,
    o = p.options[pick],
    good = o.v === 'good';
  view = 'result';
  const s = $('stamp');
  s.textContent = o.stamp;
  s.className = 'stamp ' + (good ? 'good ' : '') + (p.high ? 'high' : '');
  s.hidden = false;
  $('mark')?.setAttribute('visibility', 'visible');
  const call = calls(o);
  signal(p, call);
  if (o.score) board(o.score);
  if (call || /Full time|Not allowed/.test(o.stamp))
    play('whistle', /try|Full time/i.test(o.stamp));
  play(good ? 'cheer' : 'groan');
  panel(
    head(
      good ? 'Good call' : o.v === 'ok' ? 'Legal, but there’s better' : 'That one costs you',
      esc(o.say),
      where(p),
    ) +
      (good || match ? '' : clip(p.clip, true)) +
      `<div class="acts">${match ? `<button id="next" class="go" data-next>${match.log.length === match.ids.length ? 'See your score' : 'Next play'}</button>` : good ? `<button id="next" class="go" data-next>Next play</button><button id="again" data-again>Other options</button>` : `<button id="again" class="go" data-again>Try again</button>`}<button id="replay" data-replay>Replay</button></div>
  <div class="rule"><b>${esc(p.rule[0])}</b>${esc(p.rule[1])}</div>` +
      (good ? clip(p.clip) : ''),
  );
}
function next() {
  if (match)
    return match.log.length === match.ids.length ? fullTime() : ask(match.ids[match.log.length]);
  const l = pool(),
    i = l.indexOf(cur),
    n =
      [...l.slice(i + 1), ...l.slice(0, i + 1)].find((p) => done[p.id] == null) ||
      l[(i + 1) % l.length];
  if (l.every((p) => done[p.id] != null) && i === l.length - 1) list();
  else ask(n.id);
}
function list() {
  view = 'list';
  cancelAnimationFrame(raf);
  const l = pool(),
    seen = l.filter((p) => done[p.id] != null).length,
    right = l.filter((p) => done[p.id]).length;
  panel(
    head(
      'All plays',
      seen
        ? `You’ve played ${seen} of ${l.length} and got ${right} right on the first try.`
        : `${l.length} match moments. Start anywhere.`,
    ) +
      `<div class="acts"><button id="match" class="go" data-match>Play a match: 10 plays, one try each</button></div><div class="seg" role="group" aria-label="Which game">${[
        ['all', 'Both'],
        ['15', '15s'],
        ['7', 'Sevens'],
      ]
        .map(
          ([k, t]) =>
            `<button id="f-${k}" data-filter="${k}" aria-pressed="${filter === k}">${t}</button>`,
        )
        .join('')}</div>
  <div class="guides"><button id="g-kick" data-guide="kick">Guide: when to kick</button><button id="g-seven" data-guide="seven">Guide: sevens and 15s</button></div>` +
      TOPICS.map(([k, t]) => {
        const r = l.filter((p) => p.top === k);
        return r.length
          ? `<section><h3>${t}</h3><div class="list">${r.map((p) => `<button id="go-${p.id}" data-go="${p.id}" class="${done[p.id] == null ? '' : done[p.id] ? 'hit' : 'miss'}" aria-label="${esc(p.name)}${done[p.id] == null ? '' : done[p.id] ? ', right first time' : ', missed first time'}"><i></i>${esc(p.name)}${p.f ? `<em>${p.f}s</em>` : ''}</button>`).join('')}</div></section>`
          : '';
      }).join('') +
      (seen
        ? `<div class="acts"><button id="reset" data-reset>Clear my progress</button></div>`
        : ''),
    true,
  );
}
function guide(k) {
  view = k;
  cancelAnimationFrame(raf);
  panel(
    k === 'kick'
      ? head('When to kick', 'Look at where you are on the pitch first. Tap a zone to play it.') +
          `<div class="zones">${ZONES.map(([a, b, id], n) => `<button id="z-${n}" data-go="${id}"><h3>${a}</h3>${b}</button>`).join('')}</div>
  <div class="rule"><b>Three questions before you kick</b>Do we outnumber them? If yes, keep it. Is anybody covering the space? If yes, pick another option. Can a teammate behind me get there? If not, kick it out or keep it.</div>
  <div class="rule"><b>In sevens</b>Keep the ball unless nobody’s behind them and you’ll win the race.</div>${clip('why')}`
      : head(
          'Sevens and 15s',
          'It’s the same size pitch with less than half the players, so space matters more than power.',
        ) +
          `<table><thead><tr><th></th><th>15s</th><th>Sevens</th></tr></thead><tbody>${VERSUS.map((r) => `<tr><th scope="row">${r[0]}</th><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table>
  ${clip('s7v15')}<div class="acts"><button id="play7" class="go" data-seven>Play the sevens moments</button></div>`,
    true,
  );
  $('panel').insertAdjacentHTML(
    'beforeend',
    '<div class="acts"><button id="back" data-list>Back to all plays</button></div>',
  );
}

/* ---------- TUTORIAL ---------- */
const STEPS = [
  [
    '#stage',
    'You’re the one in the ring',
    'Your team is in red and always attacks up the screen. White is the other team, and yellow is the referee.',
  ],
  [
    '.opts',
    'Pick what you’d do',
    'There’s no timer, so take a second to look at the pitch. Your choice plays out for real, right or wrong.',
  ],
  [
    '#stage',
    'Watch what happens',
    'The yellow dashes show where the ball went. Then you’ll see why it worked, and the rule behind it.',
  ],
  [
    '.opts',
    'Get it wrong? Good',
    'You’ll get a YouTube video on that exact skill. Watch it, come back, and try again.',
  ],
  [
    '#menu',
    'Jump to anything',
    'Choose by topic, or switch between 15s and sevens. The guides on when to kick and how sevens is different are here too.',
  ],
  [
    '#mute',
    'Sound on or off',
    'You’ll hear kicks, tackles, the whistle and the crowd. On an iPhone, turn off silent mode if it’s quiet.',
  ],
];
let ti = 0,
  from = null;
function tour(n = 0) {
  ti = n;
  const [sel, h, b] = STEPS[n],
    last = n === STEPS.length - 1;
  if (!n) {
    from = document.activeElement;
    if (view !== 'ask') ask();
  }
  scrollTo(0, 0);
  $('tour').hidden = false;
  $('app').inert = true;
  $('tip').innerHTML =
    `<h2 id="tip-h">${h}</h2><p>${b}</p><div class="row"><span>${n + 1} of ${STEPS.length}</span>${last ? '' : '<button id="t-skip" data-skip>Skip</button>'}<button id="t-next" class="go" data-tnext>${last ? 'Start playing' : 'Next'}</button></div>`;
  aim();
  $('t-next').focus({ preventScroll: true });
}
function aim() {
  if ($('tour').hidden) return;
  const r = document.querySelector(STEPS[ti][0])?.getBoundingClientRect();
  if (!r) return;
  const H = innerHeight,
    s = $('spot').style,
    t = $('tip'),
    top = Math.max(4, r.top),
    bot = Math.min(H - 4, r.bottom);
  s.left = Math.max(4, r.left) + 'px';
  s.top = top + 'px';
  s.width = Math.min(innerWidth - 4, r.right) - Math.max(4, r.left) + 'px';
  s.height = bot - top + 'px';
  const h = t.offsetHeight;
  t.style.top =
    Math.max(8, bot + 12 + h < H ? bot + 12 : top - 12 - h > 0 ? top - 12 - h : H - h - 8) + 'px';
}
function endTour() {
  $('tour').hidden = true;
  $('app').inert = false;
  store.set('toured', 1);
  (from?.isConnected ? from : $('menu')).focus?.({ preventScroll: true });
}
addEventListener('resize', aim);
addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !$('tour').hidden) endTour();
});
$('tour').addEventListener('click', (e) => {
  const d = e.target.closest('button')?.dataset;
  if (!d) return;
  if ('skip' in d || ti === STEPS.length - 1) endTour();
  else tour(ti + 1);
});

/* ---------- BUTTONS ---------- */
$('app').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b || b.disabled) return;
  const d = b.dataset;
  if (b.id === 'mute') {
    sound = !sound;
    store.set('sound', sound);
    showMute();
    if (sound) play('whistle');
    else ac?.suspend();
    return;
  }
  if (b.id === 'help') return tour();
  if (b.id === 'menu' || 'list' in d || 'go' in d || 'guide' in d) match = null;
  if (b.id === 'menu') list();
  else if ('match' in d) kickoff();
  else if ('clip' in d) {
    b.outerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${d.clip}?autoplay=1" title="YouTube video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
    return;
  } else if ('pick' in d) run(+d.pick);
  else if ('go' in d) ask(d.go);
  else if ('again' in d) ask();
  else if ('replay' in d) run(pick);
  else if ('next' in d) next();
  else if ('guide' in d) guide(d.guide);
  else if ('list' in d) list();
  else if ('filter' in d) {
    filter = d.filter;
    store.set('filter', filter);
    list();
    $('f-' + filter).focus();
    return;
  } else if ('seven' in d) {
    filter = '7';
    store.set('filter', filter);
    ask('s-kickoff');
  } else if ('reset' in d) {
    done = {};
    store.set('done', done);
    list();
  }
  if (!('pick' in d) && !('replay' in d)) {
    scrollTo(0, 0);
    $('panel').scrollTop = 0;
  }
  if (!b.isConnected) $('panel').querySelector('button:enabled')?.focus({ preventScroll: true });
});
function start(s) {
  if (s?.done) done = { ...done, ...s.done };
  if (byId(s?.id)) cur = byId(s.id);
  match = s?.match || null;
  showMute();
  stage();
  if (s?.view === 'list') list();
  else if (s?.view === 'kick' || s?.view === 'seven') guide(s.view);
  else ask();
  if (!s?.id && !store.get('toured')) tour();
}
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ id: cur.id, done, view, match }));
hot?.ready ? hot.ready(start) : start(hot?.data ?? {});
