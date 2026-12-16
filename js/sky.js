/* The year sky: one star for each day, in the colour of its mood. Weeks turn around the centre, Monday is the inner ring.
   yearSky({year, today, get, months, label, open, center}) returns the node. get(key) gives {mood, good, special, teen} or null. */
const yearSky = o => {
  'use strict';
  const COL = { calm: '#4FF0B0', hopeful: '#FFCB57', tired: '#B0A2FF', anxious: '#55C8FF', angry: '#FF7C6C', sad: '#86AAFF', none: '#DDEBF0' };
  const dir = document.documentElement.dir === 'rtl' ? -1 : 1, pad = n => String(n).padStart(2, '0'), TAU = Math.PI * 2;
  const first = new Date(o.year, 0, 1), off = (first.getDay() + 6) % 7, n = new Date(o.year, 1, 29).getMonth() === 1 ? 366 : 365, weeks = Math.ceil((n + off) / 7);
  const angle = w => -Math.PI / 2 + dir * TAU * (w + .5) / weeks;
  const stars = Array.from({ length: n }, (_, i) => {
    const d = new Date(o.year, 0, 1 + i), k = `${o.year}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`, a = angle(Math.floor((i + off) / 7)), r = .41 + ((i + off) % 7) * .057, v = k <= o.today ? o.get(k) : null;
    return { k, i, v, x: Math.cos(a) * r, y: Math.sin(a) * r, now: k === o.today, next: k > o.today, p: (i * 2.399) % TAU };
  });
  const cv = document.createElement('canvas'); cv.className = 'ysky'; cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', o.label);
  const wrap = document.createElement('div'); wrap.className = 'yskyw';
  const mid = document.createElement('div'); mid.className = 'yskym'; mid.append(...o.center);
  const tip = document.createElement('button'); tip.className = 'yskyt press'; tip.type = 'button'; tip.hidden = true;
  wrap.append(cv, mid, tip);
  const c = cv.getContext('2d'); let S = 0, raf = 0, t0 = 0, pick = null;
  const dots = {}; // a soft glowing dot for each colour, drawn once
  const glow = col => { if (dots[col]) return dots[col]; const g = document.createElement('canvas'); g.width = g.height = 64; const x = g.getContext('2d'), f = x.createRadialGradient(32, 32, 0, 32, 32, 32); f.addColorStop(0, '#fff'); f.addColorStop(.16, col); f.addColorStop(.3, col + 'AA'); f.addColorStop(.55, col + '30'); f.addColorStop(1, col + '00'); x.fillStyle = f; x.fillRect(0, 0, 64, 64); return dots[col] = g; };
  function draw(time) { // time in seconds since the sky opened; Infinity draws the finished picture
    const R = S / 2; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, S, S); c.translate(R, R);
    for (const s of stars) {
      const grow = time === Infinity ? 1 : Math.max(0, Math.min(1, (time - s.i / n * 1.6) / .5)); if (!grow) continue;
      const x = s.x * R, y = s.y * R;
      if (!s.v) { c.globalAlpha = s.next ? .13 : .3; c.fillStyle = '#BFE3EA'; c.beginPath(); c.arc(x, y, R * .0062, 0, TAU); c.fill(); }
      else { const beat = time === Infinity ? 1 : 1 + .1 * Math.sin(time * 1.5 + s.p), z = R * (.06 + Math.min(3, s.v.good) * .012 + (s.v.special ? .028 : 0)) * beat * (2 - grow);
        c.globalAlpha = grow; c.drawImage(glow(COL[s.v.mood] || COL.none), x - z, y - z, z * 2, z * 2);
        if (s.v.special) { c.globalAlpha = .75 * grow; c.strokeStyle = '#fff'; c.lineWidth = R * .004; c.beginPath(); for (const [a, b] of [[1, 0], [0, 1]]) { c.moveTo(x - a * z, y - b * z); c.lineTo(x + a * z, y + b * z); } c.stroke(); } }
      if (s.now || s === pick) { c.globalAlpha = .95; c.strokeStyle = '#fff'; c.lineWidth = R * .008; c.beginPath(); c.arc(x, y, R * .034, 0, TAU); c.stroke(); }
    }
    c.globalAlpha = .8; c.fillStyle = '#CFE9EE'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `600 ${R * .054}px ${getComputedStyle(cv).fontFamily}`;
    o.months.forEach((m, i) => { const day = (new Date(o.year, i, 15) - first) / 864e5, a = angle((day + off) / 7 - .5); c.fillText(m, Math.cos(a) * R * .865, Math.sin(a) * R * .9); });
    c.globalAlpha = 1;
  }
  function loop(now) { raf = 0; if (!cv.isConnected || document.hidden) return; t0 = t0 || now; const b = cv.getBoundingClientRect(); if (b.bottom > 0 && b.top < innerHeight && !document.body.style.overflow) draw((now - t0) / 1000); raf = requestAnimationFrame(loop); }
  function paint() { if (LIVE.still) { draw(Infinity); return; } if (!raf) raf = requestAnimationFrame(loop); }
  new ResizeObserver(() => { const s = Math.round(cv.clientWidth * Math.min(devicePixelRatio || 1, 2)); if (!s || s === S) return; S = cv.width = cv.height = s; draw(LIVE.still ? Infinity : 0); paint(); }).observe(cv);
  document.addEventListener('visibilitychange', function back() { if (!cv.isConnected) { document.removeEventListener('visibilitychange', back); return; } paint(); });
  cv.addEventListener('click', e => {
    const b = cv.getBoundingClientRect(), x = (e.clientX - b.left) / b.width * 2 - 1, y = (e.clientY - b.top) / b.height * 2 - 1;
    const near = f => stars.filter(f).reduce((m, s) => { const d = Math.hypot(s.x - x, s.y - y); return d < m[1] ? [s, d] : m; }, [null, .11])[0];
    pick = near(s => s.v) || near(s => !s.next); tip.hidden = !pick; if (LIVE.still) draw(Infinity); if (!pick) return; // a logged day wins over an empty one beside it
    const info = o.open(pick.k); tip.replaceChildren(...info.kids); tip.onclick = info.go;
  });
  return wrap;
};
