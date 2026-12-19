/* The monthly story: moving pictures for the month recap, built only from what was logged.
   Loaded before app.js. Each function gives a fresh node, so its motion starts again each time a slide is shown.
   With reduced motion or the calm choice the pictures appear finished (css/living.css, "monthly story"). */
const MV = (() => {
  'use strict';
  const COL = { calm: '#4FF0B0', hopeful: '#FFCB57', tired: '#B0A2FF', anxious: '#55C8FF', angry: '#FF7C6C', sad: '#86AAFF', none: '#DDEBF0' };
  const el = (tag, cls, style) => { const e = document.createElement(tag); if (cls) e.className = cls; if (style) e.setAttribute('style', style); return e; };
  const col = k => COL[k] || COL.none;

  /** The month as a small sky of days: one dot per day in calendar order, logged days glow in their mood colour.
      days: [{mood:'calm'|'', good:n}|null] for day 1..n, off: empty cells before day 1. */
  function grid(days, off) {
    const g = el('div', 'mvgrid'); g.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < off; i++) g.append(el('i', 'e'));
    days.forEach((d, i) => g.append(el('i', d ? 'on' : '', `--d:${(i * 0.045).toFixed(2)}s;--c:${d ? col(d.mood) : 'transparent'};--z:${d ? 1 + Math.min(3, d.good) * .12 : 1}`)));
    return g;
  }

  /** A big number that counts up to n. */
  function count(n) {
    const b = el('b', 'mvnum'); b.textContent = n;
    if (!LIVE.still && n > 1) { const t0 = performance.now(), dur = Math.min(1400, 300 + n * 40); b.textContent = '0';
      const step = now => { if (!b.isConnected && now - t0 > 100) return; const p = Math.min(1, (now - t0) / dur); b.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step); }
    return b;
  }

  /** A ribbon of lines, one per day; the colour is the mood, the height grows with the good moments.
      Under it, the share of each mood as one bar. shares: [[moodKey, n]] */
  function ribbon(days, shares) {
    const w = el('div', 'mvrib'), r = el('div', 'mvlines'); w.setAttribute('aria-hidden', 'true');
    days.forEach((d, i) => r.append(el('i', d ? 'on' : '', `--d:${(i * 0.035).toFixed(2)}s;--c:${d ? col(d.mood) : 'rgba(255,255,255,.18)'};--h:${d ? 34 + Math.min(3, d.good) * 22 : 10}%`)));
    const tot = shares.reduce((s, x) => s + x[1], 0) || 1, bar = el('div', 'mvshare');
    shares.forEach(([k, n], i) => bar.append(el('i', '', `--c:${col(k)};flex:${n / tot};--d:${(1.2 + i * .12).toFixed(2)}s`)));
    w.append(r, bar); return w;
  }

  /** A glowing orb in the colour of a mood. */
  function orb(k) { const o = el('div', 'mvorb', `--c:${col(k)}`); o.setAttribute('aria-hidden', 'true'); o.append(el('i'), el('i'), el('i')); return o; }

  /** Up to three short texts floating as glass bubbles. items: [[text, small, why]]; why (G2) is an optional line under the text */
  function bubbles(items) {
    const w = el('div', 'mvbub');
    items.slice(0, 3).forEach(([txt, sm, why], i) => { const b = el('div', 'b', `--d:${(.2 + i * .35).toFixed(2)}s;--f:${(5 + i * 1.3).toFixed(1)}s`); const p = el('p'); p.textContent = txt; b.append(p); if (why) { const e = el('em'); e.textContent = why; b.append(e); } if (sm) { const s = el('small'); s.textContent = sm; b.append(s); } w.append(b); });
    return w;
  }

  /** Two rising columns, last month and this month, for a step forward. */
  function rise(a, b, la, lb) {
    const w = el('div', 'mvrise'), m = Math.max(a, b, 1);
    [[a, la, .45], [b, lb, 1]].forEach(([n, l, o], i) => { const c = el('div', 'c', `--h:${Math.max(8, n / m * 100)}%;--o:${o};--d:${(.2 + i * .4).toFixed(1)}s`); const v = el('b'); v.textContent = n; const s = el('small'); s.textContent = l; c.append(v, el('i'), s); w.append(c); });
    w.setAttribute('aria-hidden', 'true'); return w;
  }

  return { grid, count, ribbon, orb, bubbles, rise, col };
})();
