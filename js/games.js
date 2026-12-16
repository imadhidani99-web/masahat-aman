/* New games, one function each: PLAYS[id](K, game). K is the kit that app.js passes in (see KIT there).
   The ideas come from the open-source projects listed in docs/GAMES.md; the code is written for this app. */
const PLAYS = (() => {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  const s = (tag, a, ...kids) => { const n = document.createElementNS(NS, tag); for (const k in a) n.setAttribute(k, a[k]); n.append(...kids); return n; };
  const rtl = () => document.documentElement.dir === 'rtl';
  const PCOL = { parent: 'var(--pp)', teen: 'var(--pt)' }; // one colour for each player, set in games.css
  /** Follow one finger or the mouse from el until it lifts, even when it leaves el. */
  function drag(el, down, move, up) {
    el.addEventListener('pointerdown', e => {
      if (e.button || down(e) === false) return; const id = e.pointerId;
      const mv = x => { if (x.pointerId === id && (x.pointerType !== 'mouse' || x.buttons)) move(x); };
      const end = x => { if (x.pointerId !== id) return; removeEventListener('pointermove', mv); removeEventListener('pointerup', end); removeEventListener('pointercancel', end); up && up(x); };
      addEventListener('pointermove', mv); addEventListener('pointerup', end); addEventListener('pointercancel', end);
    });
  }
  const other = r => r === 'parent' ? 'teen' : 'parent';

  /* ============ behind the words: a constellation of sentences and needs ============ */
  function under(K, g) {
    const { h, t, tx } = K, sh = K.shell(g), ROWS = 4, SKIES = 3;
    let deck, sky, sel, links, picks;
    const start = () => { deck = K.shuffle(UNDER); sky = 0; picks = []; round(); };
    function round() {
      const set = deck.slice(sky * ROWS, sky * ROWS + ROWS), needs = K.shuffle(set); sel = null; links = [];
      const svg = s('svg', { class: 'cons', 'aria-hidden': 'true' }), live = s('line', { class: 'live' }); svg.append(live);
      const msg = h('p', { class: 'unmsg', role: 'status' }, t('unHow'));
      const next = h('button', { class: 'btn pri full', disabled: true, onclick: () => { sky++; sky < SKIES ? round() : finish(); } }, sky === SKIES - 1 ? t('done') : t('next'));
      const star = (it, side) => { const b = h('button', { class: 'star press ' + side, 'aria-pressed': 'false' }, h('i', { class: 'dot', 'aria-hidden': 'true' }), h('span', {}, tx(it[side]))); b._it = it; b._side = side; wire(b); return b; };
      const at = b => { const c = box.getBoundingClientRect(), d = b.querySelector('.dot').getBoundingClientRect(); return [d.left + d.width / 2 - c.left, d.top + d.height / 2 - c.top]; };
      const put = (l, p, q) => { l.setAttribute('x1', p[0]); l.setAttribute('y1', p[1]); l.setAttribute('x2', q[0]); l.setAttribute('y2', q[1]); };
      const choose = b => { if (sel) sel.setAttribute('aria-pressed', 'false'); sel = b; if (b) b.setAttribute('aria-pressed', 'true'); };
      function join(a, b) {
        choose(null); const good = a._it === b._it, l = s('line', { class: good ? 'ok' : 'no', pathLength: 1 }); put(l, at(a), at(b)); svg.append(l);
        if (!good) { msg.textContent = t('unNot'); setTimeout(() => l.remove(), 900); return; }
        K.vib(); links.push([l, a, b]); picks.push(a._it);
        for (const x of [a, b]) { x.classList.add('lit'); x.disabled = true; }
        const full = links.length === ROWS; msg.textContent = t(full ? 'unFull' : 'unYes');
        if (full) { box.classList.add('full'); next.disabled = false; next.focus({ preventScroll: true }); }
      }
      function wire(b) { // drag a line with a finger, or tap one star and then the other
        let from = null, moved = false;
        b.addEventListener('click', () => { if (moved) { moved = false; return; } if (sel && sel !== b && sel._side !== b._side) join(sel, b); else choose(sel === b ? null : b); });
        drag(b, e => { moved = false; from = [e.clientX, e.clientY]; }, e => {
          if (!moved && Math.hypot(e.clientX - from[0], e.clientY - from[1]) < 10) return;
          if (!moved) { moved = true; choose(b); live.classList.add('on'); }
          const c = box.getBoundingClientRect(); put(live, at(b), [e.clientX - c.left, e.clientY - c.top]);
        }, e => {
          live.classList.remove('on'); if (!moved) return;
          const el = e.type === 'pointerup' && document.elementFromPoint(e.clientX, e.clientY), to = el && el.closest('.star');
          if (to && to !== b && to._side !== b._side && !to.disabled && box.contains(to)) join(b, to); else choose(null);
          setTimeout(() => { moved = false; }, 0);
        });
      }
      const box = h('div', { class: 'skybox' }, svg, h('div', { class: 'col' }, h('small', {}, t('unSaid')), ...set.map(x => star(x, 's'))), h('div', { class: 'col' }, h('small', {}, t('unNeed')), ...needs.map(x => star(x, 'n'))));
      const keep = links; new ResizeObserver(() => keep.forEach(([l, a, b]) => put(l, at(a), at(b)))).observe(box);
      sh.body.replaceChildren(h('div', { class: 'ghd' }, h('b', {}, t('unSky', sky + 1, SKIES)), msg), box); sh.foot.replaceChildren(next); sh.body.scrollTop = 0;
    }
    function finish() {
      const said = h('p', { class: 'sec', role: 'status' });
      const list = h('div', { class: 'ans saylist' }, ...K.shuffle(picks).slice(0, 5).map(it => h('button', { class: 'press', onclick: e => { [...list.children].forEach(b => b.classList.toggle('ok', b === e.currentTarget)); K.vib(); said.textContent = t('unPicked'); } }, tx(it.n))));
      K.endScreen(sh, g, 30, start, h('div', { class: 'endx' }, h('p', { class: 'bigq' }, t('unPick')), list, said));
    }
    start();
  }

  /* ============ same wavelength: place yourself, the other one guesses ============ */
  /** A half-circle dial. Value 0 is the first end in reading direction. reveal() opens the hidden answer. */
  function dialer(K, o) {
    const R = 82, CX = 100, CY = 100, pt = (v, r) => { const a = Math.PI * (rtl() ? v / 100 : 1 - v / 100); return [CX + Math.cos(a) * r, CY - Math.sin(a) * r]; };
    const svg = s('svg', { viewBox: '0 0 200 112', class: 'wdial', role: 'slider', tabindex: 0, 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-label': K.t('wvDial') });
    for (let i = 0; i <= 48; i++) { const v = i / 48 * 100, a = pt(v, R), b = pt(v, R + (i % 12 ? 7 : 12)); svg.append(s('line', { class: 'tk', x1: a[0], y1: a[1], x2: b[0], y2: b[1], style: `--k:${v}%` })); }
    const bands = s('g', { class: 'bands' }); svg.append(bands);
    const hand = (cls, col) => s('g', { class: 'hand ' + cls, style: 'color:' + col }, s('line', { x1: CX, y1: CY, x2: CX, y2: CY - R + 8 }), s('circle', { cx: CX, cy: CY - R + 8, r: 5 }));
    const aim = (n, v) => { n.style.transform = `rotate(${(rtl() ? -1 : 1) * (v * 1.8 - 90)}deg)`; };
    const me = hand('me', o.color); svg.append(me, s('circle', { class: 'hub', cx: CX, cy: CY, r: 9 }));
    let v = 50, off = false;
    const set = x => { v = Math.max(0, Math.min(100, Math.round(x))); aim(me, v); svg.setAttribute('aria-valuenow', v); svg.setAttribute('aria-valuetext', `${v}% ${o.ends[1]}`); };
    const follow = e => { const b = svg.getBoundingClientRect(), x = (e.clientX - b.left) / b.width * 200 - CX, y = CY - (e.clientY - b.top) / b.height * 112, a = Math.atan2(Math.max(y, 0), x) / Math.PI * 100; set(rtl() ? a : 100 - a); };
    drag(svg, e => { if (off) return false; follow(e); }, e => { if (!off) follow(e); });
    svg.addEventListener('keydown', e => { if (off) return; const k = rtl() ? -4 : 4, d = { ArrowUp: 4, ArrowDown: -4, ArrowRight: k, ArrowLeft: -k }[e.key]; if (d) { e.preventDefault(); set(v + d); } });
    set(v);
    function reveal(target, col) {
      off = true; svg.removeAttribute('tabindex'); svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', `${v} / ${target}`);
      for (const w of [22, 13, 6]) { const a = pt(Math.max(0, target - w), R - 3), b = pt(Math.min(100, target + w), R - 3); bands.append(s('path', { d: `M${CX} ${CY}L${a}A${R - 3} ${R - 3} 0 0 ${rtl() ? 0 : 1} ${b}Z`, style: 'fill:' + col })); }
      const n = hand('it', col); aim(n, 50); svg.insertBefore(n, me); requestAnimationFrame(() => requestAnimationFrame(() => { svg.classList.add('open'); aim(n, target); }));
    }
    const node = K.h('div', { class: 'wbox' }, svg, K.h('div', { class: 'wends' }, K.h('span', {}, o.ends[0]), K.h('span', {}, o.ends[1])));
    return { node, reveal, get value() { return v; } };
  }
  const near = d => d <= 6 ? 0 : d <= 13 ? 1 : d <= 22 ? 2 : 3;
  function wave(K, g) {
    const { h, t, tx } = K, sh = K.shell(g), N = 6; let deck, i, log;
    const start = () => { deck = K.shuffle(WAVE).slice(0, N); i = 0; log = []; place(); };
    const who = () => i % 2 ? 'teen' : 'parent';
    const pic = r => h('img', { src: K.avatar(r), alt: '', style: '--pc:' + PCOL[r] });
    const head = (r, line) => h('div', { class: 'ghd' }, h('b', {}, t('wvTurn', i + 1, N)), h('div', { class: 'whos' }, pic(r), h('p', {}, line)));
    const ask = it => h('p', { class: 'wq' }, tx(it.q));
    const show = (body, foot) => { sh.body.replaceChildren(h('div', { class: 'wstage' }, ...body)); sh.foot.replaceChildren(foot); sh.body.scrollTop = 0; };
    const btn = (l, on) => h('button', { class: 'btn pri full', onclick: on }, l);
    const dial = r => dialer(K, { color: PCOL[r], ends: [tx(deck[i].a), tx(deck[i].b)] });
    function place() { const w = who(), d = dial(w); show([head(w, t('wvSet', K.name(w))), ask(deck[i]), d.node], btn(t('wvHide'), () => pass(d.value))); }
    function pass(v) { const r = other(who()); K.vib(); show([h('div', { class: 'wpass' }, pic(r), h('h2', {}, t('wvPass', K.name(r))), h('p', { class: 'sec' }, t('wvPassS')))], btn(t('wvHave'), () => guess(v))); }
    function guess(v) {
      const it = deck[i], w = who(), r = other(w), d = dial(r), out = h('div', { class: 'wout', role: 'status' });
      show([head(r, t('wvGuess', K.name(w), K.name(r))), ask(it), d.node, out], btn(t('wvLock'), () => {
        const res = near(Math.abs(d.value - v)); log.push({ it, w, v, g: d.value }); d.reveal(v, PCOL[w]); K.vib(); if (!res) setTimeout(K.celebrate, 700);
        out.replaceChildren(h('h2', {}, t('wvR' + res)), h('div', { class: 'wkey' }, h('span', { style: '--pc:' + PCOL[w] }, t('wvMe', K.name(w))), h('span', { style: '--pc:' + PCOL[r] }, t('wvIt', K.name(r)))), h('p', {}, t('wvAsk', K.name(w)))); out.classList.add('on');
        const nx = btn(i === N - 1 ? t('done') : t('next'), () => { i++; i < N ? place() : finish(); }); sh.foot.replaceChildren(nx); nx.focus({ preventScroll: true });
      }));
    }
    function finish() {
      const gap = r => Math.abs(r.v - r.g), far = log.slice().sort((a, b) => gap(b) - gap(a))[0];
      const row = r => h('li', { class: r === far ? 'far' : '' }, h('b', {}, tx(r.it.q)), h('span', { class: 'wl' }, h('i', { style: `inset-inline-start:${r.v}%;background:${PCOL[r.w]}` }), h('i', { class: 'gs', style: `inset-inline-start:${r.g}%;color:${PCOL[other(r.w)]}` })), r === far ? h('small', {}, t('wvTalk')) : null);
      K.endScreen(sh, g, 40, start, h('ul', { class: 'wlog' }, ...log.map(row)));
    }
    start();
  }

  return { under, wave };
})();
