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
  /** Who starts? A glowing frame hops between the two avatars, slows down and stops on one; done(role) runs on "Let's go". */
  function whoStarts(K, sh, done) {
    const { h, t } = K, pick = Math.random() < .5 ? 'parent' : 'teen', end = pick === 'parent' ? 0 : 1;
    const tile = who => { const im = h('img', { alt: '' }); im.src = K.avatar(who); return h('div', { class: 'wsav', style: '--pc:' + PCOL[who] }, im, h('b', {}, K.name(who))); };
    const tiles = [tile('parent'), tile('teen')], frame = h('i', { class: 'wsframe', 'aria-hidden': 'true' });
    const duo = h('div', { class: 'wsduo', 'data-at': '0' }, frame, ...tiles), msg = h('p', { class: 'wsmsg', role: 'status' }, t('wsSpin'));
    const go = h('button', { class: 'btn pri full', disabled: true, onclick: () => done(pick) }, t('wsGo'));
    sh.body.replaceChildren(h('div', { class: 'wstage wsstage' }, h('h2', {}, t('wsTitle')), duo, msg));
    sh.foot.replaceChildren(go); sh.body.scrollTop = 0;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.hasAttribute('data-still');
    const hops = still ? end : 10 + 2 * Math.floor(Math.random() * 3) + end; let k = 0;
    const land = () => { duo.dataset.at = end; duo.classList.add('won'); tiles[end].classList.add('win'); msg.textContent = t('wsWho', K.name(pick)); go.disabled = false; K.vib(); go.focus({ preventScroll: true }); };
    const hop = () => { if (k >= hops || !duo.isConnected) return duo.isConnected && land(); k++; duo.dataset.at = k % 2; setTimeout(hop, 70 * Math.pow(1.2, k)); };
    still ? land() : setTimeout(hop, 250);
  }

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

  /* ============ one drawing, two hands: a mirrored drawing at the pace of a slow breath ============ */
  const INK = { parent: '#45E6D0', teen: '#FF8A6C' }, FOLDS = 10;
  /** Draws the piece of a stroke that ends at point i, repeated and mirrored around the centre. */
  function petal(c, size, st, i) {
    const R = size / 2, P = st.p, b = P[i], a = P[i - 1] || b, z = P[i - 2] || a, m1 = [(z[0] + a[0]) / 2, (z[1] + a[1]) / 2], m2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    const w = R * Math.max(.007, .02 - Math.hypot(b[0] - a[0], b[1] - a[1]) * .12);
    c.strokeStyle = INK[st.who]; c.lineCap = 'round';
    for (let k = 0; k < FOLDS * 2; k++) {
      c.setTransform(1, 0, 0, 1, R, R); c.rotate(Math.floor(k / 2) * 2 * Math.PI / FOLDS); if (k % 2) c.scale(-1, 1);
      c.beginPath(); c.moveTo(m1[0] * R, m1[1] * R); c.quadraticCurveTo(a[0] * R, a[1] * R, m2[0] * R, m2[1] * R);
      c.globalAlpha = .1; c.lineWidth = w * 4.5; c.stroke(); c.globalAlpha = .95; c.lineWidth = w; c.stroke();
    }
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1;
  }
  function mandala(K, g) {
    const { h, t } = K; let timer = 0, raf = 0; const stop = () => { clearInterval(timer); cancelAnimationFrame(raf); };
    const sh = K.shell(g, stop);
    function start() {
      stop(); const strokes = [], active = new Map(); let pen = 'parent', size = 0;
      const cv = h('canvas', { class: 'mcv', role: 'img', 'aria-label': t('mdArea') }), c = cv.getContext('2d'), lab = h('b', { class: 'mlab' }, t('inhale'));
      const ring = h('div', { class: 'mring', 'aria-hidden': 'true' }), pad = h('div', { class: 'mpad' }, ring, cv);
      const redraw = () => { c.clearRect(0, 0, size, size); strokes.forEach(st => st.p.forEach((_, i) => i && petal(c, size, st, i))); };
      const fit = () => { const n = Math.round(cv.clientWidth * Math.min(devicePixelRatio || 1, 2)); if (n && n !== size) { size = cv.width = cv.height = n; redraw(); } };
      new ResizeObserver(fit).observe(cv);
      const at = e => { const b = cv.getBoundingClientRect(); return [(e.clientX - b.left) / b.width * 2 - 1, (e.clientY - b.top) / b.height * 2 - 1]; };
      const sync = () => { undo.disabled = clear.disabled = done.disabled = !strokes.length; };
      drag(cv, e => { e.preventDefault(); const used = [...active.values()].map(s => s.who), st = { who: used.includes(pen) ? other(pen) : pen, p: [at(e)] }; active.set(e.pointerId, st); strokes.push(st); },
        e => { const st = active.get(e.pointerId); for (const x of (e.getCoalescedEvents && e.getCoalescedEvents().length ? e.getCoalescedEvents() : [e])) { const q = at(x), l = st.p[st.p.length - 1]; if (Math.hypot(q[0] - l[0], q[1] - l[1]) < .012) continue; st.p.push(q); petal(c, size, st, st.p.length - 1); } },
        e => { const st = active.get(e.pointerId); active.delete(e.pointerId); if (st.p.length < 2) strokes.splice(strokes.indexOf(st), 1); sync(); });
      const who = r => h('button', { class: 'mwho press', 'aria-pressed': String(r === pen), style: '--pc:' + PCOL[r], onclick: e => { pen = r; [...e.currentTarget.parentNode.children].forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget))); } }, h('img', { src: K.avatar(r), alt: '' }), K.name(r));
      const undo = h('button', { class: 'btn', onclick: () => { strokes.pop(); redraw(); sync(); } }, t('mdUndo')), clear = h('button', { class: 'btn', onclick: () => { strokes.length = 0; redraw(); sync(); } }, t('mdClear'));
      const done = h('button', { class: 'btn pri full', onclick: () => finish(strokes) }, t('mdDone'));
      // one breath lasts 10 seconds: 4 in, 6 out, the same as the ring in games.css
      const t0 = performance.now(); timer = setInterval(() => { const s = ((performance.now() - t0) / 1000) % 10, l = t(s < 4 ? 'inhale' : 'exhale'); if (lab.textContent !== l) lab.textContent = l; }, 200);
      sync(); sh.body.replaceChildren(h('div', { class: 'wstage' }, h('div', { class: 'ghd' }, lab, h('p', {}, t('mdHow'))), pad, h('div', { class: 'mwhos' }, who('parent'), who('teen')), h('div', { class: 'mact' }, undo, clear)));
      sh.foot.replaceChildren(done); fit();
    }
    function finish(strokes) {
      stop(); const size = 720, cv = h('canvas', { class: 'mcv mfin', width: size, height: size, role: 'img', 'aria-label': t('mdArea') }), c = cv.getContext('2d');
      const steps = strokes.flatMap(st => st.p.map((_, i) => [st, i])).filter(x => x[1]); let n = 0;
      const per = LIVE.still ? steps.length : Math.max(2, Math.ceil(steps.length / 150)); // the drawing is made again in about two and a half seconds
      const run = () => { for (let k = 0; k < per && n < steps.length; k++, n++) petal(c, size, ...steps[n]); if (n < steps.length) raf = requestAnimationFrame(run); }; raf = requestAnimationFrame(run);
      const save = h('button', { class: 'btn full', onclick: () => {
        const o = document.createElement('canvas'); o.width = o.height = size; const x = o.getContext('2d'); x.fillStyle = '#071B24'; x.fillRect(0, 0, size, size); steps.forEach(s => petal(x, size, ...s));
        o.toBlob(b => { const a = h('a', { href: URL.createObjectURL(b), download: 'masahat-aman.png' }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); });
      } }, t('mdSave'));
      K.endScreen(sh, g, 20, start, h('div', { class: 'endx' }, h('p', { class: 'bigq' }, t('mdEnd')), h('div', { class: 'mpad fin' }, cv), save));
    }
    start();
  }

  /* ============ light the house: one press flips the window and its neighbours ============ */
  function lights(K, g) {
    const { h, t } = K, sh = K.shell(g), LEVELS = [[3, 2], [3, 4], [4, 4]]; let lv = 0;
    const start = () => { lv = 0; level(); };
    function level(first) {
      const [n, k] = LEVELS[lv], todo = new Set(first || K.shuffle([...Array(n * n).keys()]).slice(0, k)), begin = [...todo]; // todo: presses that still solve the house
      let on = Array(n * n).fill(true), moves = 0, won = false;
      const flip = i => { const x = i % n, y = Math.floor(i / n); for (const [a, b] of [[x, y], [x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) if (a >= 0 && b >= 0 && a < n && b < n) on[b * n + a] = !on[b * n + a]; };
      begin.forEach(flip);
      const line = h('p', { role: 'status' }), pic = h('img', { alt: '' });
      const cells = on.map((_, i) => h('button', { class: 'win press', 'aria-label': t('ltCell', i + 1), onclick: () => { if (won) return; flip(i); todo.has(i) ? todo.delete(i) : todo.add(i); moves++; K.vib(); cells.forEach(c => c.classList.remove('tip')); paint(); } }, h('i', { 'aria-hidden': 'true' })));
      const house = h('div', { class: 'house' }, h('span', { class: 'roof', 'aria-hidden': 'true' }), h('div', { class: 'wins', style: `--n:${n}` }, ...cells));
      const hint = h('button', { class: 'btn', onclick: () => { const i = [...todo][0]; if (i != null) cells[i].classList.add('tip'); } }, t('ltHint'));
      const again = h('button', { class: 'btn', onclick: () => level(begin) }, t('ltNew'));
      function paint() {
        const r = moves % 2 ? 'teen' : 'parent'; pic.src = K.avatar(r); pic.style.setProperty('--pc', PCOL[r]);
        cells.forEach((c, i) => { c.classList.toggle('lit', on[i]); c.setAttribute('aria-pressed', String(on[i])); });
        won = on.every(Boolean); house.classList.toggle('won', won); line.textContent = won ? t('ltWin') : t('ltTurn', K.name(r));
        if (!won) return; pic.hidden = true;
        const nx = h('button', { class: 'btn pri full', onclick: () => { lv++; lv < LEVELS.length ? level() : K.endScreen(sh, g, 30, start); } }, lv === LEVELS.length - 1 ? t('done') : t('next'));
        note.textContent = t('ltS' + lv); sh.foot.replaceChildren(nx); nx.focus({ preventScroll: true });
      }
      const note = h('p', { class: 'ltnote', role: 'status' });
      sh.body.replaceChildren(h('div', { class: 'wstage' }, h('div', { class: 'ghd' }, h('b', {}, t('ltLevel', lv + 1, LEVELS.length)), h('div', { class: 'whos' }, pic, line)), house, note));
      sh.foot.replaceChildren(h('div', { class: 'mact' }, hint, again)); sh.body.scrollTop = 0; paint();
    }
    start();
  }

  /* ============ the echo: repeat the other person's feelings, then add one ============ */
  function echo(K, g) {
    const { h, t } = K, GOAL = 6; let timers = []; const stop = () => { timers.forEach(clearTimeout); timers = []; };
    const sh = K.shell(g, stop), later = (f, ms) => timers.push(setTimeout(f, ms));
    function start() {
      stop(); const seq = []; let pos = 0, busy = false;
      const role = () => seq.length % 2 ? 'teen' : 'parent', pic = h('img', { alt: '' }), line = h('p', { role: 'status' }), dots = h('div', { class: 'edots' }, ...Array.from({ length: GOAL }, () => h('i', {}))), num = h('b', {});
      const orbs = MOODS.map((m, i) => { const a = -Math.PI / 2 + (rtl() ? -1 : 1) * i * Math.PI / 3; return h('button', { class: 'eorb press', style: `left:${50 + 37 * Math.cos(a)}%;top:${50 + 37 * Math.sin(a)}%;--nc:var(--c${i + 1})`, onclick: () => tap(i) }, K.art(MOOD_KEY[m]), h('span', {}, K.tv(MOOD_T, m))); });
      const ring = h('div', { class: 'ering' }, h('span', { class: 'ecirc', 'aria-hidden': 'true' }), h('div', { class: 'ecen' }, pic, num), ...orbs);
      const again = h('button', { class: 'btn full', onclick: () => { if (!busy) showChain('ecWatch'); } }, t('ecAgain'));
      const light = (i, cls) => { const o = orbs[i]; o.classList.remove('on', 'bad'); void o.offsetWidth; o.classList.add(cls || 'on'); later(() => o.classList.remove('on', 'bad'), 520); };
      function paint() {
        const r = role(); pic.src = K.avatar(r); pic.style.setProperty('--pc', PCOL[r]); num.textContent = pos < seq.length ? pos + ' / ' + seq.length : '+';
        num.setAttribute('aria-label', t('ecN', seq.length, GOAL)); line.textContent = t(pos < seq.length ? 'ecRep' : 'ecAdd', K.name(r)); [...dots.children].forEach((d, i) => d.classList.toggle('on', i < seq.length)); again.disabled = !seq.length;
      }
      function showChain(msg) {
        busy = true; pos = 0; line.textContent = t(msg); ring.classList.add('busy');
        seq.forEach((i, k) => later(() => light(i), 700 + k * 750)); later(() => { busy = false; ring.classList.remove('busy'); paint(); }, 800 + seq.length * 750);
      }
      function tap(i) {
        if (busy) return;
        if (pos < seq.length) { if (seq[pos] !== i) { light(i, 'bad'); showChain('ecNo'); return; } light(i); K.vib(); pos++; paint(); return; }
        light(i); K.vib(); seq.push(i); pos = 0; paint();
        if (seq.length === GOAL) { busy = true; line.textContent = t('ecN', GOAL, GOAL); later(() => finish(seq), 900); }
      }
      sh.body.replaceChildren(h('div', { class: 'wstage' }, h('div', { class: 'ghd eline' }, line), ring, dots)); sh.foot.replaceChildren(again); paint();
    }
    function finish(seq) {
      K.endScreen(sh, g, 30, start, h('div', { class: 'endx' }, h('p', { class: 'bigq' }, t('ecEnd')), h('div', { class: 'elist' }, ...seq.map((i, k) => h('div', { style: `--pc:${PCOL[k % 2 ? 'teen' : 'parent']}` }, K.art(MOOD_KEY[MOODS[i]]), h('b', {}, K.tv(MOOD_T, MOODS[i])), h('small', {}, K.name(k % 2 ? 'teen' : 'parent')))))));
    }
    start();
  }

  /* ============ two sides of the story: a scene the parent saw, a guess, then the card turns over ============ */
  function sides(K, g) {
    const { h, t, tx } = K, sh = K.shell(g), N = 4; let deck, k;
    const start = () => { deck = K.shuffle(SIDES).slice(0, N); k = 0; round(); };
    function round() {
      const sc = deck[k], order = K.shuffle(sc.o.map((_, i) => i));
      const front = h('div', { class: 'sdface sdfront' }, h('small', {}, t('sdSaw')), h('p', {}, tx(sc.p)));
      const msg = h('p', { class: 'sdmsg' });
      const back = h('div', { class: 'sdface sdback', 'aria-hidden': 'true' }, h('small', {}, t('sdOther')), msg, h('p', {}, tx(sc.t)), h('p', { class: 'sdnote' }, tx(sc.n)));
      const card = h('div', { class: 'sdcard' }, h('div', { class: 'sdin' }, front, back));
      const live = h('p', { class: 'sr', role: 'status' });
      const next = h('button', { class: 'btn pri full', disabled: true, onclick: () => { k++; k < N ? round() : finish(); } }, k === N - 1 ? t('done') : t('next'));
      const opts = h('div', { class: 'ans sdopts' }, ...order.map(i => h('button', { class: 'press', onclick: e => choose(i, e.currentTarget) }, tx(sc.o[i]))));
      function choose(i, b) {
        if (card.classList.contains('flip')) return; const close = i === sc.a;
        [...opts.children].forEach((x, j) => { x.disabled = true; if (order[j] === sc.a) x.classList.add('ok'); });
        if (!close) b.classList.add('sdpick');
        msg.textContent = t(close ? 'sdClose' : 'sdMaybe');
        card.classList.add('flip'); back.removeAttribute('aria-hidden'); front.setAttribute('aria-hidden', 'true'); K.vib();
        live.textContent = t('sdOther') + K.col() + ' ' + tx(sc.t) + ' ' + tx(sc.n);
        next.disabled = false; next.focus({ preventScroll: true });
      }
      sh.body.replaceChildren(h('p', { class: 'ghd' }, t('sdN', k + 1, N)), card, h('p', { class: 'sdq' }, t('sdQ')), opts, live);
      sh.foot.replaceChildren(next);
    }
    function finish() { K.endScreen(sh, g, 30, start, h('div', { class: 'endx' }, h('p', { class: 'bigq' }, t('sdEnd')), h('p', { class: 'sec' }, t('sdTip')))); }
    start();
  }

  /* ============ the feelings wheel: turn the wheel to a mood, pick a finer name, say it, the other says it back ============ */
  function wheel(K, g) {
    const { h, t, tx } = K, TURNS = 4, N = MOODS.length, STEP = 360 / N; let words, turn;
    const sh = K.shell(g), roleOf = k => k % 2 ? 'teen' : 'parent';
    const P = (a, R) => (R * Math.cos(a * Math.PI / 180)).toFixed(2) + ' ' + (R * Math.sin(a * Math.PI / 180)).toFixed(2);
    const start = () => { words = []; turn = 0; spin(); };
    function spin() {
      const r = roleOf(turn), dir = rtl() ? -1 : 1; let rot = (Math.random() * N | 0) * STEP, shown = -1;
      const sel = () => ((Math.round(-rot * dir / STEP) % N) + N) % N;
      const rotG = s('g', { class: 'wrot' }), secs = MOODS.map((m, i) => {
        const c = -90 + dir * i * STEP, p = s('path', { class: 'wsec', d: `M${P(c - 29.4, 97)} A97 97 0 0 1 ${P(c + 29.4, 97)} L${P(c + 29.4, 37)} A37 37 0 0 0 ${P(c - 29.4, 37)}Z`, style: `--nc:var(--c${i + 1})` });
        const [x, y] = P(c, 70).split(' ').map(Number), im = s('image', { class: 'wimg', href: 'img/3d/' + MOOD_KEY[m] + '.png', x: x - 17, y: y - 17, width: 34, height: 34 });
        p._i = im._i = i; rotG.append(s('g', {}, p, im)); return p;
      });
      const svg = s('svg', { viewBox: '-110 -110 220 220', 'aria-hidden': 'true' }, rotG, s('path', { class: 'wpin', d: 'M-8 -109 L8 -109 L0 -95 Z' }));
      const cart = h('span', {}), cname = h('b', {}), cen = h('div', { class: 'wcen' }, cart, cname);
      const wrap = h('div', { class: 'wlwrap', tabindex: '0', role: 'slider', 'aria-label': t('wlWheel'), 'aria-valuemin': '1', 'aria-valuemax': String(N) }, svg, cen);
      const fine = h('div', { class: 'wfine' }), pic = h('img', { alt: '' });
      const step = d => { rot -= d * dir * STEP; paint(); };
      const arrows = h('div', { class: 'wlarr' }, h('button', { class: 'btn', 'aria-label': t('wlPrev'), onclick: () => step(-1) }, '↺'), h('small', {}, t('wlFine')), h('button', { class: 'btn', 'aria-label': t('wlNext'), onclick: () => step(1) }, '↻'));
      function paint() {
        const i = sel(), m = MOODS[i]; wrap.style.setProperty('--r', rot + 'deg'); wrap.style.setProperty('--nc', `var(--c${i + 1})`); fine.style.setProperty('--nc', `var(--c${i + 1})`);
        secs.forEach((p, j) => p.classList.toggle('on', j === i)); wrap.setAttribute('aria-valuenow', String(i + 1)); wrap.setAttribute('aria-valuetext', K.tv(MOOD_T, m));
        if (i === shown) return; shown = i; K.vib(); cart.replaceChildren(K.art(MOOD_KEY[m])); cname.textContent = K.tv(MOOD_T, m);
        fine.replaceChildren(...FINER[m].map(w => h('button', { class: 'press', onclick: () => say(i, w) }, tx(w))));
      }
      const go = i => { let to = -dir * i * STEP; to += Math.round((rot - to) / 360) * 360; rot = to; paint(); };
      const ang = e => { const b = svg.getBoundingClientRect(); return Math.atan2(e.clientY - b.top - b.height / 2, e.clientX - b.left - b.width / 2) * 180 / Math.PI; };
      let last, moved, vel, tm, hit;
      drag(svg, e => { last = ang(e); moved = 0; vel = 0; tm = e.timeStamp; hit = e.target._i; wrap.classList.add('drag'); },
        e => { let d = ang(e) - last; d -= Math.round(d / 360) * 360; last += d; rot += d; moved += Math.abs(d); const dt = Math.max(e.timeStamp - tm, 1); vel = .6 * vel + .4 * d / dt; tm = e.timeStamp; wrap.style.setProperty('--r', rot + 'deg'); if (sel() !== shown) paint(); },
        e => { wrap.classList.remove('drag'); if (moved < 4) { if (hit != null) go(hit); return; } if (e.timeStamp - tm < 90) rot += Math.max(-300, Math.min(300, vel * 260)); rot = Math.round(rot / STEP) * STEP; paint(); });
      wrap.addEventListener('keydown', e => { const k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (k) { e.preventDefault(); step(rtl() && (e.key === 'ArrowRight' || e.key === 'ArrowLeft') ? -k : k); } });
      pic.src = K.avatar(r); pic.style.setProperty('--pc', PCOL[r]);
      sh.body.replaceChildren(h('div', { class: 'wstage' }, h('div', { class: 'ghd' }, h('b', {}, t('wlN', turn + 1, TURNS)), h('div', { class: 'whos' }, pic, h('p', { role: 'status' }, t('wlTurn', K.name(r))))), wrap, arrows, fine));
      sh.foot.replaceChildren(); sh.body.scrollTop = 0; paint();
    }
    function say(i, w) {
      const r = roleOf(turn), o = other(r), m = MOODS[i], word = tx(w); words.push({ r, m, w });
      const pic = h('img', { alt: '' }); pic.src = K.avatar(o); pic.style.setProperty('--pc', PCOL[o]);
      const heard = h('button', { class: 'btn pri full wheard', onclick: () => { turn++; turn < TURNS ? spin() : finish(); } }, pic, h('span', {}, t('wlHeard', K.name(o))));
      sh.body.replaceChildren(h('div', { class: 'wstage wsayst', style: `--nc:var(--c${i + 1})` }, h('div', { class: 'wsay' }, K.art(MOOD_KEY[m])), h('h3', { class: 'wword' }, word),
        h('p', { class: 'sec' }, t('wlSay', K.name(r))), h('p', { class: 'bigq' }, t('wlLine', word.toLowerCase())), h('p', { class: 'sec' }, t('wlEcho', K.name(o)))));
      sh.foot.replaceChildren(heard); heard.focus({ preventScroll: true });
    }
    function finish() {
      K.endScreen(sh, g, 30, start, h('div', { class: 'endx' }, h('p', { class: 'bigq' }, t('wlEnd')),
        h('div', { class: 'elist' }, ...words.map(x => h('div', { style: `--pc:${PCOL[x.r]}` }, K.art(MOOD_KEY[x.m]), h('b', {}, tx(x.w)), h('small', {}, K.name(x.r))))), h('p', { class: 'sec' }, t('wlTip'))));
    }
    start();
  }

  /* ============ our constellation: in turn, join stars into the shape of a shared memory, then name it ============ */
  /** A small picture of a constellation: stars [[x,y]] in a 100 x 130 sky, lines [[a,b,role]]. */
  function consSvg(st, ln, cls) {
    const svg = s('svg', { class: 'cnsky ' + (cls || ''), viewBox: '0 0 100 130', 'aria-hidden': 'true' });
    ln.forEach(([a, b, r], i) => svg.append(s('line', { class: 'cnl', x1: st[a][0], y1: st[a][1], x2: st[b][0], y2: st[b][1], pathLength: '1', style: `--pc:${PCOL[r]};--i:${i}` })));
    st.forEach(([x, y], i) => { if (ln.some(l => l[0] === i || l[1] === i)) svg.append(s('circle', { class: 'cnst on', cx: x, cy: y, r: 1.9, style: `--i:${i % 7}` })); });
    return svg;
  }
  function stars(K, g) {
    const { h, t, tx } = K, TURNS = 4, MAXL = 3, NS_ = 15; let st, ln, turn, dust;
    const sh = K.shell(g), roleOf = k => k % 2 ? 'teen' : 'parent';
    const sky = () => { // stars spread over the sky, never too close to each other
      const p = []; let n = 0;
      while (p.length < NS_ && n++ < 4000) { const q = [8 + Math.random() * 84, 10 + Math.random() * 110]; if (p.every(o => Math.hypot(o[0] - q[0], o[1] - q[1]) > 17 - n / 400)) p.push(q.map(v => +v.toFixed(1))); }
      return p;
    };
    const start = () => { st = sky(); ln = []; turn = 0; dust = Array.from({ length: 46 }, () => [Math.random() * 100, Math.random() * 130, .2 + Math.random() * .45]); intro(); };
    function intro() {
      sh.body.replaceChildren(h('div', { class: 'wstage cnintro' }, h('div', { class: 'cnmoon' }, K.art('stars')), h('h2', {}, t('cnT')), h('p', { class: 'bigq' }, t('cnThink')),
        h('div', { class: 'cnideas' }, ...CONS_IDEAS.map(x => h('span', {}, tx(x)))), h('p', { class: 'sec' }, t('cnHow', MAXL))));
      sh.foot.replaceChildren(h('button', { class: 'btn pri full', onclick: draw }, t('cnHave')));
    }
    const has = (a, b) => ln.some(l => (l[0] === a && l[1] === b) || (l[0] === b && l[1] === a));
    function draw() {
      const r = roleOf(turn), mine = () => ln.filter(l => l.t === turn).length; let sel = null, fresh = null;
      const svg = s('svg', { class: 'cnsky cnplay', viewBox: '0 0 100 130', role: 'group', 'aria-label': t('cnSky') });
      const dustG = s('g', { 'aria-hidden': 'true' }, ...dust.map(([x, y, rr], i) => s('circle', { class: 'cndust', cx: x, cy: y, r: rr, style: `--i:${i % 9}` })));
      const linesG = s('g', {}), live = s('line', { class: 'cnlive', x1: 0, y1: 0, x2: 0, y2: 0 });
      const dots = st.map(([x, y], i) => {
        const gg = s('g', { class: 'cnstar', tabindex: '0', role: 'button', 'aria-label': t('cnStar', i + 1), style: `--i:${i % 7}` },
          s('circle', { class: 'cnhit', cx: x, cy: y, r: 7.4 }), s('circle', { class: 'cnglow', cx: x, cy: y, r: 4.2 }), s('circle', { class: 'cnst', cx: x, cy: y, r: 1.9 }));
        gg._i = i; gg.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(i); } }); return gg;
      });
      svg.append(dustG, linesG, live, ...dots);
      const pic = h('img', { alt: '' }); pic.src = K.avatar(r); pic.style.setProperty('--pc', PCOL[r]);
      const msg = h('p', { role: 'status' }), left = h('div', { class: 'cnleft', 'aria-hidden': 'true' });
      const undo = h('button', { class: 'btn', onclick: () => { const k = ln.map(l => l.t).lastIndexOf(turn); if (k > -1) { const l = ln.splice(k, 1)[0]; sel = l[0]; } paint(); } }, t('mdUndo'));
      const pass = h('button', { class: 'btn pri full', onclick: () => { turn++; turn < TURNS ? draw() : name(); } });
      function paint() {
        const n = mine(); linesG.replaceChildren(...ln.map(l => s('line', { class: 'cnl' + (l === fresh ? ' now' : ''), x1: st[l[0]][0], y1: st[l[0]][1], x2: st[l[1]][0], y2: st[l[1]][1], pathLength: '1', style: `--pc:${PCOL[l[2]]}` })));
        dots.forEach((d, i) => { d.classList.toggle('sel', i === sel); d.classList.toggle('on', ln.some(l => l[0] === i || l[1] === i)); d.setAttribute('aria-pressed', String(i === sel)); });
        left.replaceChildren(...Array.from({ length: MAXL }, (_, k) => h('i', { class: k < n ? 'used' : '' })));
        msg.textContent = n >= MAXL ? t('cnFull', K.name(other(r))) : sel != null ? t('cnNext') : t('cnTurn', K.name(r), MAXL - n);
        undo.disabled = !n; pass.disabled = !n; live.classList.remove('show'); fresh = null;
        pass.textContent = turn === TURNS - 1 ? t('cnToName') : t('cnPass', K.name(other(r)));
      }
      function tap(i) {
        if (sel === i) { sel = null; return paint(); }
        if (sel == null || mine() >= MAXL) { sel = mine() >= MAXL ? null : i; return paint(); }
        if (!has(sel, i)) { const l = [sel, i, r]; l.t = turn; ln.push(l); fresh = l; K.vib(); }
        sel = mine() >= MAXL ? null : i; paint();
      }
      // a finger can also drag a line from one star to another
      const at = e => { const b = svg.getBoundingClientRect(); return [(e.clientX - b.left) / b.width * 100, (e.clientY - b.top) / b.height * 130]; };
      const near = e => { const [x, y] = at(e); let best = null, bd = 9; st.forEach((p, i) => { const d = Math.hypot(p[0] - x, p[1] - y); if (d < bd) { bd = d; best = i; } }); return best; };
      let from = null, moved = false;
      drag(svg, e => { from = near(e); moved = false; if (from == null || mine() >= MAXL) { from = null; return false; } e.preventDefault(); },
        e => { const [x, y] = at(e); moved = true; live.setAttribute('x1', st[from][0]); live.setAttribute('y1', st[from][1]); live.setAttribute('x2', x); live.setAttribute('y2', y); live.style.setProperty('--pc', PCOL[r]); live.classList.add('show'); },
        e => { live.classList.remove('show'); const to = near(e); if (!moved || to === from || to == null) { if (from != null) tap(from); return; } sel = from; tap(to); });
      sh.body.replaceChildren(h('div', { class: 'wstage' }, h('div', { class: 'ghd' }, h('b', {}, t('wlN', turn + 1, TURNS)), h('div', { class: 'whos' }, pic, msg)), h('div', { class: 'cnwrap' }, svg), left));
      sh.foot.replaceChildren(h('div', { style: 'display:grid;grid-template-columns:auto 1fr;gap:8px' }, undo, pass)); sh.body.scrollTop = 0; paint();
    }
    function name() {
      const inp = h('input', { class: 'cnname', maxlength: '40', placeholder: t('cnPh'), 'aria-label': t('cnNameQ') });
      const go = h('button', { class: 'btn pri full', disabled: true, onclick: () => finish(inp.value.trim()) }, t('cnLight'));
      inp.addEventListener('input', () => { go.disabled = !inp.value.trim(); });
      inp.addEventListener('keydown', e => { if (e.key === 'Enter' && inp.value.trim()) finish(inp.value.trim()); });
      const sug = h('div', { class: 'cnideas cnsug' }, ...CONS_NAMES.map(x => h('button', { class: 'press', onclick: () => { inp.value = tx(x); go.disabled = false; inp.focus(); } }, tx(x))));
      sh.body.replaceChildren(h('div', { class: 'wstage' }, h('div', { class: 'cnwrap small' }, consSvg(st, ln)), h('h3', { class: 'cnq' }, t('cnNameQ')), inp, sug));
      sh.foot.replaceChildren(go); sh.body.scrollTop = 0;
    }
    function finish(nm) {
      const used = [...new Set(ln.flatMap(l => [l[0], l[1]]))], map = new Map(used.map((v, i) => [v, i]));
      const rec = { d: K.todayKey(), n: nm.slice(0, 40), s: used.map(i => st[i]), l: ln.map(l => [map.get(l[0]), map.get(l[1]), l[2]]) };
      const P = K.play(), past = (P.cons || []).slice(-5).reverse(); P.cons = [...(P.cons || []), rec]; K.savePlay();
      K.endScreen(sh, g, 25, start, h('div', { class: 'endx' }, h('div', { class: 'cnwrap cnfin' }, consSvg(rec.s, rec.l, 'lit'), h('b', { class: 'cnttl' }, rec.n)),
        h('p', { class: 'bigq' }, t('cnEnd')), h('p', { class: 'sec' }, t('cnTip')),
        past.length ? h('div', {}, h('p', { class: 'sec' }, t('cnPast')), h('div', { class: 'cnpast' }, ...past.map(c => h('div', {}, consSvg(c.s, c.l), h('small', {}, c.n))))) : null));
    }
    start();
  }

  /* ============ five senses: 5 things you see, 4 you touch, 3 you hear, 2 you smell, 1 you taste, said out loud in turn ============ */
  const SN_IC = ['M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 1 0 0-6z',
    'M18 11V6a2 2 0 0 0-4 0v5M14 10V4a2 2 0 0 0-4 0v6M10 10.5V6a2 2 0 0 0-4 0v8a8 8 0 0 0 16 0v-2a2 2 0 0 0-4 0',
    'M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 1 0 4',
    'M12 7a3 3 0 1 1 3 3 3 3 0 1 1-3 3 3 3 0 1 1-3-3 3 3 0 1 1 3-3zM12 13v8M12 18c-2 0-4-1-5-3',
    'M12 2.7s6 6.3 6 11.3a6 6 0 0 1-12 0c0-5 6-11.3 6-11.3z'];
  const SN_HUE = ['#55C8FF', '#4FF0B0', '#B0A2FF', '#FFB37A', '#FF8FD8'];
  function senses(K, g) {
    const { h, t, tx } = K, sh = K.shell(g); let si, k;
    const start = () => { si = 0; k = 0; sense(); };
    function sense() {
      const S = SENSES[si], N = 5 - si, hue = SN_HUE[si]; let lit = 0;
      const dots = Array.from({ length: N }, (_, i) => { const a = (i / N) * 2 * Math.PI + (N % 2 ? 0 : Math.PI / N); return h('i', { class: 'sndot', style: `left:${50 + 46 * Math.sin(a)}%;top:${50 - 46 * Math.cos(a)}%;--d:${i * .07}s` }); });
      const num = h('b', {}, String(N)), icon = s('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' }, s('path', { d: SN_IC[si] }));
      const orb = h('button', { class: 'snorb', 'aria-label': t('snOrb') }, icon, num);
      const ring = h('div', { class: 'snring' }, ...dots, orb);
      const pic = h('img', { alt: '' }), msg = h('p', { role: 'status' });
      const next = h('button', { class: 'btn pri full', disabled: true, onclick: () => { si++; si < SENSES.length ? sense() : finish(); } }, si === SENSES.length - 1 ? t('done') : t('next'));
      const who = () => { const r = k % 2 ? 'teen' : 'parent'; pic.src = K.avatar(r); pic.style.setProperty('--pc', PCOL[r]); return r; };
      const paint = () => { if (lit < N) { msg.textContent = t('snTap', K.name(who())); } else { msg.textContent = t('snGood'); pic.hidden = true; } num.textContent = String(N - lit); };
      orb.addEventListener('click', () => {
        if (lit >= N) return; dots[lit].classList.add('on'); lit++; k++; K.vib();
        const rip = h('span', { class: 'snrip', 'aria-hidden': 'true' }); ring.append(rip); setTimeout(() => rip.remove(), 900);
        if (lit === N) { orb.disabled = true; ring.classList.add('full'); next.disabled = false; next.focus({ preventScroll: true }); }
        paint();
      });
      sh.body.replaceChildren(h('div', { class: 'wstage snstage', style: `--sh:${hue}` },
        h('div', { class: 'ghd' }, h('b', {}, t('snN', si + 1, SENSES.length)), h('h2', { class: 'snt' }, tx(S.t)), h('p', { class: 'sec' }, tx(S.h))),
        ring, h('div', { class: 'whos' }, pic, msg)));
      sh.foot.replaceChildren(next); sh.body.scrollTop = 0; paint();
    }
    function finish() {
      K.endScreen(sh, g, 20, start, h('div', { class: 'endx' }, h('div', { class: 'snend', 'aria-hidden': 'true' }, ...SN_HUE.map((c, i) => h('i', { style: `--sh:${c};--d:${i * .12}s` }))),
        h('p', { class: 'bigq' }, t('snEnd')), h('p', { class: 'sec' }, t('snTip'))));
    }
    start();
  }

  /* ============ the thank-you jar: each drops a short thanks for the other; paper notes fall and pile up ============
     A small own physics (Verlet): each note is a circle; gravity, walls, a rounded floor, and notes pushing each other apart.
     The jar is 100 units wide and 120 high; it stops computing as soon as everything is still. */
  const JW = 100, JL = 7, JR = 93, JF = 113, JC = 16, NR = 8.2, JMAX = 36;
  function jarSim(box, onTap, label) {
    let B = [], raf = 0, calm = 0;
    const step = () => {
      for (const b of B) { const vx = (b.x - b.px) * .985, vy = (b.y - b.py) * .985 + .09; b.px = b.x; b.py = b.y; b.x += vx; b.y += vy; }
      for (let k = 0; k < 4; k++) {
        for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
          const a = B[i], c = B[j], dx = c.x - a.x, dy = c.y - a.y, d = Math.hypot(dx, dy) || .01;
          if (d < NR * 2) { const p = (NR * 2 - d) / d * .5; a.x -= dx * p; a.y -= dy * p; c.x += dx * p; c.y += dy * p; }
        }
        for (const b of B) {
          if (b.x < JL + NR) { b.x = JL + NR; b.px = b.x + (b.x - b.px) * .3; }
          if (b.x > JR - NR) { b.x = JR - NR; b.px = b.x + (b.x - b.px) * .3; }
          if (b.y > JF - NR) { b.y = JF - NR; b.px += (b.x - b.px) * .25; }
          for (const cx of [JL + JC, JR - JC]) { // the rounded bottom corners
            const cy = JF - JC, dx = b.x - cx, dy = b.y - cy, d = Math.hypot(dx, dy);
            if (dy > 0 && (cx < 50 ? dx < 0 : dx > 0) && d > JC - NR) { const p = (JC - NR) / d; b.x = cx + dx * p; b.y = cy + dy * p; }
          }
        }
      }
    };
    const paint = () => {
      const s = box.clientWidth / JW;
      for (const b of B) { const tilt = Math.max(-28, Math.min(28, b.r0 + (b.x - b.px) * 40)); b.el.style.transform = `translate(${(b.x * s).toFixed(1)}px,${(b.y * s).toFixed(1)}px) translate(-50%,-50%) rotate(${tilt.toFixed(1)}deg)`; }
    };
    const loop = () => {
      step(); paint(); const m = B.reduce((m, b) => Math.max(m, Math.abs(b.x - b.px) + Math.abs(b.y - b.py)), 0);
      calm = m < .02 ? calm + 1 : 0; raf = calm > 30 || !box.isConnected ? 0 : requestAnimationFrame(loop);
    };
    const run = () => { if (LIVE.still) { for (let i = 0; i < 700; i++) step(); paint(); return; } calm = 0; if (!raf) raf = requestAnimationFrame(loop); };
    const make = (n, i) => {
      const el = document.createElement('button'); el.className = 'tjn press'; el.style.setProperty('--pc', PCOL[n.r]); el.style.setProperty('--d', (i % 5) * .3 + 's');
      el.innerHTML = '<i aria-hidden="true"></i>'; el.setAttribute('aria-label', label(n)); el.addEventListener('click', () => onTap(n, el)); box.append(el);
      return { el, n, r0: ((i * 37) % 30) - 15, x: 0, y: 0, px: 0, py: 0 };
    };
    return {
      /** the notes already in the jar: placed as a settled pile at once */
      fill(list) {
        B.forEach(b => b.el.remove()); B = list.map((n, i) => { const b = make(n, i), col = i % 5; b.x = b.px = 18 + col * 16 + (i % 2) * 3; b.y = b.py = JF - NR - Math.floor(i / 5) * 15; return b; });
        for (let i = 0; i < 400; i++) step(); requestAnimationFrame(paint); paint(); return B.map(b => b.el);
      },
      /** one new note falls in from the neck of the jar */
      drop(n) {
        if (B.length >= JMAX) { B.shift().el.remove(); }
        const b = make(n, B.length + 3), x = 50 + (Math.random() - .5) * 24; b.x = x; b.px = x - (Math.random() - .5) * 1.6; b.y = 6; b.py = 5; b.el.classList.add('new');
        B.push(b); run(); return b.el;
      },
      shake() { for (const b of B) { b.px = b.x + (Math.random() - .5) * 3.5; b.py = b.y + 2.2 + Math.random() * 2.4; } run(); },
      get count() { return B.length; }
    };
  }
  function jar(K, g) {
    const { h, t, tx } = K, sh = K.shell(g), P = K.play(); let turn, made;
    P.thanks = Array.isArray(P.thanks) ? P.thanks : [];
    const roleOf = k => k % 2 ? 'teen' : 'parent', when = d => K.fmt(d, { day: 'numeric', month: 'short' });
    function stage(extra, top) {
      const box = h('div', { class: 'tjbox', role: 'group', 'aria-label': t('tjJar') }), read = h('div', { class: 'tjread', role: 'status', 'aria-live': 'polite' });
      const jarEl = h('div', { class: 'tjar' }, h('div', { class: 'tjlid', 'aria-hidden': 'true' }), box, h('div', { class: 'tjshine', 'aria-hidden': 'true' }));
      let open = null;
      const sim = jarSim(box, (n, el) => {
        if (open) open.classList.remove('on'); if (open === el) { open = null; read.replaceChildren(); return; } open = el; el.classList.add('on');
        read.replaceChildren(h('article', { class: 'tjcard', style: `--pc:${PCOL[n.r]}` }, h('small', {}, t('tjFrom', K.name(n.r), K.name(other(n.r))) + ' · ' + when(n.d)), h('p', {}, n.x)));
      }, n => t('tjNote', K.name(n.r)));
      const count = h('b', { class: 'tjcount' });
      const paintCount = () => { count.textContent = t('tjN', sim.count); };
      const wrap = h('div', { class: 'wstage tjstage' }, top || null, h('div', { class: 'tjwrap' }, jarEl, count), read, extra || null);
      sh.body.replaceChildren(wrap); sh.body.scrollTop = 0;
      sim.fill(P.thanks.slice(-JMAX)); paintCount();
      return { sim, paintCount, read, shake: h('button', { class: 'btn tjshk', onclick: () => { sim.shake(); jarEl.classList.remove('wob'); void jarEl.offsetWidth; jarEl.classList.add('wob'); K.vib(); } }, t('tjShake')) };
    }
    const start = () => { turn = 0; made = 0; intro(); };
    function intro() {
      const st = stage(h('div', {}, h('p', { class: 'sec tjhow' }, t(P.thanks.length ? 'tjTap' : 'tjHow'))),
        h('div', { class: 'ghd' }, h('h2', {}, t('tjT')), h('p', { class: 'sec' }, t('tjS'))));
      const go = h('button', { class: 'btn pri full', onclick: write }, t('tjGo'));
      sh.foot.replaceChildren(P.thanks.length ? h('div', { style: 'display:grid;grid-template-columns:auto 1fr;gap:8px' }, st.shake, go) : go);
    }
    function write() {
      const r = roleOf(turn), o = other(r);
      const pic = h('img', { alt: '' }); pic.src = K.avatar(r); pic.style.setProperty('--pc', PCOL[r]);
      const ta = h('textarea', { class: 'tjin', maxlength: '120', rows: '2', placeholder: t('tjPh', K.name(o)), 'aria-label': t('tjAsk', K.name(r), K.name(o)) });
      const ideas = h('div', { class: 'cnideas cnsug tjideas' }, ...K.shuffle(THANKS_IDEAS).slice(0, 3).map(x => h('button', { class: 'press', onclick: () => { ta.value = tx(x); go.disabled = false; ta.focus(); } }, tx(x))));
      const go = h('button', { class: 'btn pri full', disabled: true }, K.ic('heart'), t('tjDrop'));
      ta.addEventListener('input', () => { go.disabled = !ta.value.trim(); });
      const st = stage(h('div', { class: 'tjwrite' }, ta, ideas), h('div', { class: 'ghd' }, h('div', { class: 'whos' }, pic, h('p', {}, t('tjAsk', K.name(r), K.name(o))))));
      go.onclick = () => {
        const v = ta.value.trim().slice(0, 120); if (!v) return ta.focus();
        const n = { d: K.todayKey(), r, x: v }; P.thanks = [...P.thanks, n]; K.savePlay(); made++;
        const el = st.sim.drop(n); st.paintCount(); K.vib(); ta.disabled = true; ideas.remove(); turn++;
        ta.closest('.tjwrite').replaceChildren(h('p', { class: 'tjin done' }, t('tjIn', K.name(o))));
        const nx = roleOf(turn);
        sh.foot.replaceChildren(turn % 2
          ? h('button', { class: 'btn pri full', onclick: write }, t('cnPass', K.name(nx)))
          : h('div', { style: 'display:grid;grid-template-columns:1fr 1fr;gap:8px' }, h('button', { class: 'btn', onclick: write }, t('tjMore')), h('button', { class: 'btn pri', onclick: finish }, t('done'))));
        setTimeout(() => el.classList.remove('new'), 1200);
      };
      sh.foot.replaceChildren(go);
    }
    function finish() {
      K.endScreen(sh, g, 20, start, h('div', { class: 'endx' }, h('p', { class: 'bigq' }, t('tjEnd', made)), h('p', { class: 'sec' }, t('tjTip'))));
    }
    start();
  }

  /* ============ kind words: a deck of encouraging lines; the family adds its own, anyone draws one ============
     Lines are kept in PLAY.words (shared, last 50). No end screen and no score: it is a deck to come back to. */
  function words(K, g) {
    const { h, t, tx } = K, sh = K.shell(g), P = K.play(); let last = -1, who = 'parent', drawn = 0;
    P.words = Array.isArray(P.words) ? P.words : [];
    const deck = () => [...KIND_WORDS.map(x => ({ x: tx(x) })), ...P.words];
    function main(open, at) {
      const all = deck(), cardIn = h('div', { class: 'kwface kwback' }), front = h('div', { class: 'kwface kwfront' }, h('i', { class: 'kwsp', 'aria-hidden': 'true' }), h('b', {}, t('kwDraw')));
      const card = h('button', { class: 'kwcard press', 'aria-label': t('kwDraw') }, front, cardIn), live = h('p', { class: 'sr', 'aria-live': 'polite' });
      let busy = false;
      const draw = () => { // a card already turned goes back face down first, then turns again with the new line
        if (busy) return; let i = Math.floor(Math.random() * all.length); if (all.length > 1 && i === last) i = (i + 1) % all.length; last = i; const w = all[i];
        const show = () => { cardIn.replaceChildren(h('p', {}, w.x), h('small', {}, w.r ? t('kwBy', K.name(w.r)) : t('kwOurs'))); card.classList.add('flip'); busy = false; };
        const wasUp = card.classList.contains('flip'); busy = true; card.classList.remove('flip');
        if (wasUp && !LIVE.still) setTimeout(show, 420); else show();
        card.setAttribute('aria-label', t('kwMore')); live.textContent = w.x; K.vib(); if (++drawn === 3) K.softWin('words', 15);
      };
      card.addEventListener('click', draw);
      const mine = P.words.slice().reverse().map(w => h('div', { class: 'kwmine', style: `--pc:${PCOL[w.r]}` }, h('p', {}, w.x), h('small', {}, t('kwBy', K.name(w.r))),
        h('button', { class: 'kwdel press', 'aria-label': t('del') + ' · ' + w.x.slice(0, 40) }, K.ic('trash'))));
      mine.forEach((el, k) => { const b = el.querySelector('.kwdel'); let arm = false; b.onclick = () => { if (!arm) { arm = true; b.classList.add('arm'); b.setAttribute('aria-label', t('tSure')); b.append(h('span', {}, t('tSure'))); return; } const w = P.words[P.words.length - 1 - k]; P.words = P.words.filter(x => x !== w); K.savePlay(); main(false, k); }; });
      const y = sh.body.scrollTop, wide = at != null && at >= 5; // run 23: after a delete, stay in place, on the next delete button
      sh.body.replaceChildren(h('div', { class: 'wstage kwstage' }, h('div', { class: 'ghd' }, h('h2', {}, t('kwT')), h('p', { class: 'sec' }, t('kwS'))),
        h('div', { class: 'kwdeck' }, h('i', { class: 'kwunder', 'aria-hidden': 'true' }), h('i', { class: 'kwunder two', 'aria-hidden': 'true' }), card), live,
        h('h3', { class: 'kwh' }, t('kwMine', P.words.length)), mine.length ? h('div', { class: 'kwlist' }, ...mine.slice(0, wide ? mine.length : 5), mine.length > 5 && !wide ? h('button', { class: 'btn full', onclick: e => { const rest = mine.slice(5); e.currentTarget.replaceWith(...rest); rest[0].querySelector('button').focus({ preventScroll: true }); } }, t('showMore') + ' (' + mine.length + ')') : null) : h('p', { class: 'sec' }, t('kwNone'))));
      sh.foot.replaceChildren(h('button', { class: 'btn pri full', onclick: add }, K.ic('plus'), t('kwAdd')));
      if (at == null) sh.body.scrollTop = 0;
      else { sh.body.scrollTop = y; const next = mine[Math.min(at, mine.length - 1)], hd = sh.body.querySelector('.kwh'); if (next) next.querySelector('button').focus(); else { hd.tabIndex = -1; hd.focus(); } }
      if (open) draw();
    }
    function add() {
      const ta = h('textarea', { class: 'tjin', maxlength: '100', rows: '2', placeholder: t('kwPh'), 'aria-label': t('kwAdd') });
      const seg = h('div', { class: 'segs kwwho', role: 'group', 'aria-label': t('kwWho') });
      const paint = () => seg.replaceChildren(...['parent', 'teen'].map(r => { const im = h('img', { alt: '' }); im.src = K.avatar(r); return h('button', { class: 'press', 'aria-pressed': String(who === r), onclick: () => { who = r; paint(); } }, im, K.name(r)); }));
      paint();
      const save = h('button', { class: 'btn pri full', disabled: true, onclick: () => { const v = ta.value.trim().slice(0, 100); if (!v) return; P.words = [...P.words, { r: who, x: v, d: K.todayKey() }]; K.savePlay(); K.toast(t('saved')); main(); } }, t('kwSave'));
      ta.addEventListener('input', () => { save.disabled = !ta.value.trim(); });
      sh.body.replaceChildren(h('div', { class: 'wstage kwstage' }, h('div', { class: 'ghd' }, h('h2', {}, t('kwAdd')), h('p', { class: 'sec' }, t('kwAddS'))),
        h('p', { class: 'kwh' }, t('kwWho')), seg, ta, h('p', { class: 'note' }, t('kwSeen'))));
      sh.foot.replaceChildren(h('div', { style: 'display:grid;grid-template-columns:auto 1fr;gap:8px' }, h('button', { class: 'btn', onclick: () => main() }, t('cancel')), save)); sh.body.scrollTop = 0; ta.focus({ preventScroll: true });
    }
    main();
  }

  /* ============ did you hear me? one tells for a minute, the other only listens, then says it back; the teller lights a heart ============ */
  function listen(K, g) {
    const { h, t, tx } = K, ROUNDS = 2, SECS = 60; let r, hearts, timer = 0;
    const sh = K.shell(g, () => clearInterval(timer));
    const roleOf = k => k % 2 ? 'teen' : 'parent';
    const face = (who, cls) => { const im = h('img', { alt: '', class: cls || '' }); im.src = K.avatar(who); im.style.setProperty('--pc', PCOL[who]); return im; };
    const start = () => { r = 0; hearts = 0; pick(); };
    function pick() {
      const teller = roleOf(r), ear = other(teller);
      const opts = K.shuffle(LISTEN_TOPICS).slice(0, 3);
      sh.body.replaceChildren(h('div', { class: 'wstage lsstage' }, h('div', { class: 'ghd' }, h('b', {}, t('wlN', r + 1, ROUNDS)), h('div', { class: 'whos' }, face(teller), h('p', {}, t('lsPick', K.name(teller))))),
        h('div', { class: 'lstopics' }, ...opts.map((x, i) => h('button', { class: 'lstopic press', style: `--d:${i * .08}s`, onclick: () => tell(tx(x)) }, h('i', { 'aria-hidden': 'true' }), tx(x)))),
        h('p', { class: 'sec' }, t('lsRule', K.name(ear)))));
      sh.foot.replaceChildren(); sh.body.scrollTop = 0;
    }
    function tell(topic) {
      const teller = roleOf(r), ear = other(teller); let left = SECS;
      const C = 2 * Math.PI * 46, arc = s('circle', { class: 'lsarc', cx: 50, cy: 50, r: 46, 'stroke-dasharray': C.toFixed(1), 'stroke-dashoffset': '0' });
      const num = h('b', { class: 'lsnum', role: 'timer', 'aria-live': 'off' }, String(left));
      const ring = h('div', { class: 'lsring' }, s('svg', { viewBox: '0 0 100 100', 'aria-hidden': 'true' }, s('circle', { class: 'lstrack', cx: 50, cy: 50, r: 46 }), arc), face(teller, 'lsface'), num);
      const go = h('button', { class: 'btn pri full' }, t('lsStart'));
      const stop = () => { clearInterval(timer); timer = 0; back(topic); };
      go.onclick = () => {
        ring.classList.add('on'); go.textContent = t('lsDone'); go.onclick = stop; K.vib();
        timer = setInterval(() => { left--; num.textContent = String(left); arc.setAttribute('stroke-dashoffset', (C * (1 - left / SECS)).toFixed(1)); if (left === 10) ring.classList.add('end'); if (left <= 0) { K.vib(); stop(); } }, 1000);
      };
      sh.body.replaceChildren(h('div', { class: 'wstage lsstage' }, h('div', { class: 'ghd' }, h('b', {}, t('wlN', r + 1, ROUNDS)), h('h2', { class: 'lsq' }, topic)),
        ring, h('p', { class: 'bigq lstell' }, t('lsTell', K.name(teller))), h('p', { class: 'sec' }, t('lsEar', K.name(ear)))));
      sh.foot.replaceChildren(go); sh.body.scrollTop = 0;
    }
    function back(topic) {
      const teller = roleOf(r), ear = other(teller); let q = 0;
      const dots = LISTEN_BACK.map(() => h('i', { class: 'lsheart', 'aria-hidden': 'true' })), msg = h('p', { class: 'bigq', role: 'status' }), hint = h('p', { class: 'sec' });
      const yes = h('button', { class: 'btn pri' }, K.ic('heart'), t('lsYes')), no = h('button', { class: 'btn' }, t('lsAlmost'));
      const paint = () => { msg.textContent = t('lsSay', K.name(ear)) + ' ' + tx(LISTEN_BACK[q]).replace('{0}', K.name(teller)); hint.textContent = t('lsJudge', K.name(teller)); no.textContent = t('lsAlmost'); no.onclick = almost; };
      const almost = () => { hint.textContent = t('lsTry', K.name(teller), K.name(ear)); no.textContent = t('lsOn'); no.onclick = () => nextQ(false); };
      const nextQ = lit => {
        if (lit) { dots[q].classList.add('on'); hearts++; K.vib(); }
        q++; if (q < LISTEN_BACK.length) return paint();
        r++; if (r < ROUNDS) { sh.body.replaceChildren(h('div', { class: 'wstage wpass' }, face(roleOf(r)), h('h2', {}, t('lsSwap', K.name(roleOf(r)))), h('p', { class: 'sec' }, t('lsSwapS')))); sh.foot.replaceChildren(h('button', { class: 'btn pri full', onclick: pick }, t('next'))); return; }
        finish();
      };
      yes.onclick = () => nextQ(true);
      sh.body.replaceChildren(h('div', { class: 'wstage lsstage' }, h('div', { class: 'ghd' }, h('b', {}, t('wlN', r + 1, ROUNDS)), h('p', { class: 'sec' }, topic)),
        h('div', { class: 'lshearts' }, ...dots), h('div', { class: 'whos' }, face(ear), msg), hint));
      sh.foot.replaceChildren(h('div', { style: 'display:grid;grid-template-columns:1fr 1fr;gap:8px' }, no, yes)); sh.body.scrollTop = 0; paint();
    }
    function finish() {
      K.endScreen(sh, g, 25, start, h('div', { class: 'endx' }, h('div', { class: 'lshearts big', 'aria-hidden': 'true' }, ...Array.from({ length: ROUNDS * LISTEN_BACK.length }, (_, i) => h('i', { class: 'lsheart' + (i < hearts ? ' on' : ''), style: `--d:${i * .1}s` }))),
        h('p', { class: 'bigq' }, t('lsEnd')), h('p', { class: 'sec' }, t('lsTip'))));
    }
    start();
  }

  /* ============ take the compliment: one gives a specific compliment, the other only says thank you, then names how it felt ============ */
  function compl(K, g) {
    const { h, t, tx } = K, sh = K.shell(g), TURNS = 4; let k, felt;
    const roleOf = n => n % 2 ? 'teen' : 'parent';
    const face = who => { const im = h('img', { alt: '' }); im.src = K.avatar(who); im.style.setProperty('--pc', PCOL[who]); return im; };
    const start = () => { k = 0; felt = []; give(); };
    function give() {
      const gv = roleOf(k), rc = other(gv), cats = K.shuffle(COMPL_CATS).slice(0, 3);
      const card = h('div', { class: 'cpcard' }), go = h('button', { class: 'btn pri full', disabled: true, onclick: () => take(gv, rc) }, t('cpSaid'));
      const pick = c => { card.replaceChildren(h('small', {}, t('cpLike')), h('p', {}, tx(c.ex).replace('{0}', K.name(rc)))); card.style.setProperty('--cc', c.c); card.classList.remove('in'); void card.offsetWidth; card.classList.add('in'); go.disabled = false; row.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b._c === c))); };
      const row = h('div', { class: 'cpcats' }, ...cats.map(c => { const b = h('button', { class: 'cpcat press', style: `--cc:${c.c}`, 'aria-pressed': 'false', onclick: () => pick(c) }, h('i', { 'aria-hidden': 'true' }), tx(c.t)); b._c = c; return b; }));
      sh.body.replaceChildren(h('div', { class: 'wstage cpstage' }, h('div', { class: 'ghd' }, h('b', {}, t('wlN', k + 1, TURNS)), h('div', { class: 'whos' }, face(gv), h('p', {}, t('cpGive', K.name(gv), K.name(rc))))),
        row, card, h('p', { class: 'sec' }, t('cpReal'))));
      sh.foot.replaceChildren(go); sh.body.scrollTop = 0;
    }
    function take(gv, rc) {
      const go = h('button', { class: 'btn pri full', disabled: true, onclick: () => { k++; k < TURNS ? give() : finish(); } }, k === TURNS - 1 ? t('done') : t('cnPass', K.name(rc)));
      const feels = h('div', { class: 'cnideas cnsug cpfeel' }, ...COMPL_FEEL.map(f => h('button', { class: 'press', 'aria-pressed': 'false', onclick: e => { feels.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget))); felt[k] = tx(f); go.disabled = false; K.vib(); } }, tx(f))));
      sh.body.replaceChildren(h('div', { class: 'wstage cpstage' }, h('div', { class: 'ghd' }, h('b', {}, t('wlN', k + 1, TURNS))),
        h('div', { class: 'cpthanks' }, face(rc), h('b', {}, t('cpThanks'))), h('p', { class: 'bigq' }, t('cpOnly', K.name(rc))), h('p', { class: 'sec' }, t('cpHow')), feels));
      sh.foot.replaceChildren(go); sh.body.scrollTop = 0;
    }
    function finish() {
      K.endScreen(sh, g, 20, start, h('div', { class: 'endx' }, h('div', { class: 'cnideas' }, ...felt.filter(Boolean).map(f => h('span', {}, f))), h('p', { class: 'bigq' }, t('cpEnd')), h('p', { class: 'sec' }, t('cpTip'))));
    }
    start();
  }

  /* ============ show me a feeling: one acts out a secret feeling without words, the other guesses from four ============ */
  function mime(K, g) {
    const { h, t, tx } = K, TURNS = 4, SECS = 40; let k, got, log, timer = 0;
    const sh = K.shell(g, () => clearInterval(timer));
    const roleOf = n => n % 2 ? 'teen' : 'parent';
    const face = who => { const im = h('img', { alt: '' }); im.src = K.avatar(who); im.style.setProperty('--pc', PCOL[who]); return im; };
    const start = () => { k = 0; got = 0; log = []; hide(); };
    /** A feeling not used yet in this game: a mood and one of its finer words. */
    const draw = () => { const used = log.map(x => x.m); const ms = MOODS.filter(m => !used.includes(m)); const m = K.shuffle(ms.length ? ms : MOODS)[0]; return { m, i: MOODS.indexOf(m), w: K.shuffle(FINER[m])[0] }; };
    function hide() {
      const ac = roleOf(k), gs = other(ac), f = draw();
      sh.body.replaceChildren(h('div', { class: 'wstage wpass mistage' }, h('div', { class: 'ghd' }, h('b', {}, t('wlN', k + 1, TURNS))), face(ac), h('h2', {}, t('miHide', K.name(ac), K.name(gs)))));
      sh.foot.replaceChildren(h('button', { class: 'btn pri full', onclick: () => secret(f) }, K.ic('sparkle'), t('miShow'))); sh.body.scrollTop = 0;
    }
    function secret(f) {
      const card = h('div', { class: 'micard', style: `--nc:var(--c${f.i + 1})` }, h('small', {}, t('miSecret')), h('div', { class: 'miart' }, K.art(MOOD_KEY[f.m])), h('b', {}, tx(f.w)), h('span', {}, K.tv(MOOD_T, f.m)));
      sh.body.replaceChildren(h('div', { class: 'wstage mistage' }, h('div', { class: 'ghd' }, h('b', {}, t('wlN', k + 1, TURNS))), card, h('p', { class: 'bigq' }, t('miHow'))));
      sh.foot.replaceChildren(h('button', { class: 'btn pri full', onclick: () => act(f) }, t('miReady'))); sh.body.scrollTop = 0; K.vib();
    }
    function act(f) {
      const ac = roleOf(k), gs = other(ac); let left = SECS;
      const C = 2 * Math.PI * 46, arc = s('circle', { class: 'lsarc', cx: 50, cy: 50, r: 46, 'stroke-dasharray': C.toFixed(1), 'stroke-dashoffset': '0' });
      const ring = h('div', { class: 'lsring miring on' }, s('svg', { viewBox: '0 0 100 100', 'aria-hidden': 'true' }, s('circle', { class: 'lstrack', cx: 50, cy: 50, r: 46 }), arc), h('div', { class: 'mimask', 'aria-hidden': 'true' }, h('img', { alt: '', src: 'img/3d/mime.png' })), h('b', { class: 'lsnum' }, '?'));
      const go = () => { clearInterval(timer); timer = 0; guess(f); };
      timer = setInterval(() => { left--; arc.setAttribute('stroke-dashoffset', (C * (1 - left / SECS)).toFixed(1)); if (left === 10) ring.classList.add('end'); if (left <= 0) { K.vib(); go(); } }, 1000);
      sh.body.replaceChildren(h('div', { class: 'wstage mistage' }, h('div', { class: 'ghd' }, h('b', {}, t('wlN', k + 1, TURNS))), ring,
        h('p', { class: 'bigq' }, t('miAct', K.name(ac))), h('p', { class: 'sec' }, t('miWatch', K.name(gs)))));
      sh.foot.replaceChildren(h('button', { class: 'btn pri full', onclick: go }, t('miGuessB'))); sh.body.scrollTop = 0;
    }
    function guess(f) {
      const ac = roleOf(k), gs = other(ac);
      const others = K.shuffle(MOODS.filter(m => m !== f.m)).slice(0, 3).map(m => ({ m, i: MOODS.indexOf(m), w: K.shuffle(FINER[m])[0] }));
      const opts = K.shuffle([f, ...others]), msg = h('p', { class: 'bigq', role: 'status' });
      const next = h('button', { class: 'btn pri full', disabled: true, onclick: () => { k++; k < TURNS ? hide() : finish(); } }, k === TURNS - 1 ? t('done') : t('next'));
      const row = h('div', { class: 'miopts' }, ...opts.map((o, j) => { const b = h('button', { class: 'miopt press', style: `--nc:var(--c${o.i + 1});--d:${j * .06}s` }, h('span', { class: 'miart' }, K.art(MOOD_KEY[o.m])), tx(o.w)); b._o = o; return b; }));
      row.querySelectorAll('button').forEach(b => b.onclick = () => {
        const ok = b._o === f; row.querySelectorAll('button').forEach(x => { x.disabled = true; if (x._o === f) x.classList.add('right'); });
        if (!ok) b.classList.add('soft'); else { got++; K.vib(); }
        log.push({ m: f.m, i: f.i, w: f.w, r: ac, ok });
        msg.replaceChildren(ok ? t('miYes') : t('miClose', tx(f.w)));
        after.replaceChildren(h('div', { class: 'whos' }, face(ac), h('p', {}, t('miAsk', K.name(ac)))));
        next.disabled = false;
      });
      const after = h('div', { class: 'miafter' });
      sh.body.replaceChildren(h('div', { class: 'wstage mistage' }, h('div', { class: 'ghd' }, h('b', {}, t('wlN', k + 1, TURNS)), h('div', { class: 'whos' }, face(gs), h('p', {}, t('miPick', K.name(gs))))),
        row, msg, after));
      sh.foot.replaceChildren(next); sh.body.scrollTop = 0;
    }
    function finish() {
      K.endScreen(sh, g, 20, start, h('div', { class: 'endx' }, h('p', { class: 'sec' }, t('miRead', got, TURNS)),
        h('div', { class: 'elist' }, ...log.map(x => h('div', { style: `--pc:${PCOL[x.r]}` }, K.art(MOOD_KEY[x.m]), h('b', {}, tx(x.w)), h('small', {}, K.name(x.r))))),
        h('p', { class: 'bigq' }, t('miEnd')), h('p', { class: 'sec' }, t('miTip'))));
    }
    start();
  }

  /* ============ two truths and a wish: the teller hides a wish among three things, the other finds it ============ */
  function wish(K, g) {
    const { h, t } = K, sh = K.shell(g), ROUNDS = 4; let r, found;
    const roleOf = n => n % 2 ? 'teen' : 'parent';
    const face = who => { const im = h('img', { alt: '' }); im.src = K.avatar(who); im.style.setProperty('--pc', PCOL[who]); return im; };
    const start = () => { r = 0; found = 0; secret(); };
    const orbs = (cls, on) => h('div', { class: 'wsorbs ' + (cls || '') }, ...[0, 1, 2].map(i => { const b = h('button', { class: 'wsorb press', style: `--d:${i * .5}s`, 'aria-label': t('wsN', i + 1), onclick: () => on && on(i, b) }, h('b', {}, String(i + 1))); b._i = i; return b; }));
    function secret() {
      const tl = roleOf(r), gs = other(tl); let pick = -1;
      const go = h('button', { class: 'btn pri full', disabled: true, onclick: () => say(pick) }, t('next'));
      const row = orbs('', (i, b) => { pick = i; row.querySelectorAll('.wsorb').forEach(x => { x.setAttribute('aria-pressed', String(x === b)); x.classList.toggle('wished', x === b); }); go.disabled = false; K.vib(); });
      row.querySelectorAll('.wsorb').forEach(x => x.setAttribute('aria-pressed', 'false'));
      sh.body.replaceChildren(h('div', { class: 'wstage wsstage' }, h('div', { class: 'ghd' }, h('b', {}, t('wlN', r + 1, ROUNDS)), h('div', { class: 'whos' }, face(tl), h('p', {}, t('wsSecret', K.name(tl))))),
        h('p', { class: 'wslook' }, t('wsLook', K.name(gs))), row, h('p', { class: 'sec' }, t('wsIdea'))));
      sh.foot.replaceChildren(go); sh.body.scrollTop = 0;
    }
    function say(w) {
      const tl = roleOf(r);
      sh.body.replaceChildren(h('div', { class: 'wstage wsstage' }, h('div', { class: 'ghd' }, h('b', {}, t('wlN', r + 1, ROUNDS))), face(tl), h('p', { class: 'bigq' }, t('wsSay', K.name(tl))), orbs('wssay')));
      sh.body.querySelectorAll('.wsorb').forEach(b => { b.tabIndex = -1; b.setAttribute('aria-hidden', 'true'); });
      sh.foot.replaceChildren(h('button', { class: 'btn pri full', onclick: () => guess(w) }, t('wsSaid'))); sh.body.scrollTop = 0;
    }
    function guess(w) {
      const tl = roleOf(r), gs = other(tl), msg = h('p', { class: 'bigq', role: 'status' }), talk = h('p', { class: 'sec' });
      const next = h('button', { class: 'btn pri full', disabled: true, onclick: () => { r++; r < ROUNDS ? secret() : finish(); } }, r === ROUNDS - 1 ? t('done') : t('wsSwap', K.name(gs)));
      const row = orbs('', (i, b) => {
        row.querySelectorAll('.wsorb').forEach(x => { x.disabled = true; if (x._i === w) { x.classList.add('wish'); x.replaceChildren(h('img', { alt: '', src: 'img/3d/wish.png' }), h('b', {}, String(w + 1))); } else x.classList.add('truth'); });
        if (i === w) { found++; K.vib(); msg.textContent = t('wsYes'); } else { b.classList.add('soft'); msg.textContent = t('wsNo', w + 1); }
        talk.textContent = t('wsTalk'); next.disabled = false;
      });
      sh.body.replaceChildren(h('div', { class: 'wstage wsstage' }, h('div', { class: 'ghd' }, h('b', {}, t('wlN', r + 1, ROUNDS)), h('div', { class: 'whos' }, face(gs), h('p', {}, t('wsPick', K.name(gs))))), row, msg, talk));
      sh.foot.replaceChildren(next); sh.body.scrollTop = 0;
    }
    function finish() {
      K.endScreen(sh, g, 20, start, h('div', { class: 'endx' }, h('div', { class: 'wsorbs wsend', 'aria-hidden': 'true' }, ...Array.from({ length: ROUNDS }, (_, i) => h('i', { class: 'wsorb' + (i < found ? ' wish' : ''), style: `--d:${i * .15}s` }, i < found ? h('img', { alt: '', src: 'img/3d/wish.png' }) : ''))),
        h('p', { class: 'sec' }, t('wsFound', found, ROUNDS)), h('p', { class: 'bigq' }, t('wsEnd')), h('p', { class: 'sec' }, t('wsTip'))));
    }
    start();
  }

  /* ============ what matters to us: each sorts eight values in secret, then both see them side by side ============ */
  function values(K, g) {
    const { h, t, tx } = K, sh = K.shell(g), MAXV = 3, all = VALUES.map((_, i) => i); let L;
    const face = who => { const im = h('img', { alt: '' }); im.src = K.avatar(who); im.style.setProperty('--pc', PCOL[who]); return im; };
    const start = () => { L = {}; pass('parent'); };
    function pass(r) {
      sh.body.replaceChildren(h('div', { class: 'wstage wpass vlstage' }, face(r), h('h2', {}, t('vlLook', K.name(r), K.name(other(r)))), r === 'parent' ? h('p', { class: 'sec' }, t('vlHow')) : null));
      sh.foot.replaceChildren(h('button', { class: 'btn pri full', onclick: () => sort(r) }, t('vlGo'))); sh.body.scrollTop = 0;
    }
    function sort(r) {
      const order = K.shuffle(all), lv = all.map(() => 0); let j = 0;
      const card = h('div', { class: 'vlcard' }), msg = h('p', { class: 'vlmsg', role: 'status' });
      const tops = () => lv.filter(x => x === 3).length;
      const bowls = [3, 2, 1].map(n => { const chips = h('span', { class: 'vlchips' }); const b = h('button', { class: 'vlbowl press b' + n, onclick: () => put(n, b) }, h('b', {}, t('vl' + n)), chips); b._chips = chips; return b; });
      const go = h('button', { class: 'btn pri full', disabled: true, onclick: () => { L[r] = lv; r === 'parent' ? pass('teen') : compare(); } }, r === 'parent' ? t('vlPass', K.name('teen')) : t('vlShow'));
      const paint = () => {
        bowls[0].classList.toggle('full', tops() >= MAXV);
        if (j >= order.length) { card.style.removeProperty('--vc'); card.replaceChildren(h('div', { class: 'vlcardin end' }, K.art('values'))); bowls.forEach(b => { b.disabled = true; }); go.disabled = false; go.focus({ preventScroll: true }); return; }
        const v = VALUES[order[j]]; card.style.setProperty('--vc', v.c);
        card.replaceChildren(h('div', { class: 'vlcardin' }, h('small', {}, (j + 1) + ' / ' + order.length), h('b', {}, tx(v.t)), h('p', {}, tx(v.d))));
      };
      const put = (n, b) => {
        if (j >= order.length) return;
        if (n === 3 && tops() >= MAXV) { msg.textContent = t('vlFull'); b.classList.remove('nope'); void b.offsetWidth; b.classList.add('nope'); return; }
        const i = order[j]; lv[i] = n; msg.textContent = ''; K.vib(); j++;
        b._chips.append(h('i', { class: 'vlchip', style: '--vc:' + VALUES[i].c }, tx(VALUES[i].t)));
        paint();
      };
      sh.body.replaceChildren(h('div', { class: 'wstage vlstage' }, h('div', { class: 'ghd' }, h('div', { class: 'whos' }, face(r), h('p', {}, t('vlQ', K.name(r))))),
        card, msg, h('div', { class: 'vlbowls' }, ...bowls), h('button', { class: 'link vlagain', onclick: () => sort(r) }, t('vlAgain'))));
      sh.foot.replaceChildren(go); paint(); sh.body.scrollTop = 0;
    }
    function compare() {
      const P = L.parent, Tn = L.teen;
      const both = all.filter(i => P[i] === 3 && Tn[i] === 3), gaps = all.filter(i => Math.abs(P[i] - Tn[i]) === 2);
      const rows = all.slice().sort((a, b) => (P[b] + Tn[b]) - (P[a] + Tn[a]));
      const lvl = (n, r) => h('span', { class: 'vllv', style: '--pc:' + PCOL[r], role: 'img', 'aria-label': K.name(r) + K.col() + ' ' + t('vl' + n) }, ...[1, 2, 3].map(k => h('i', { class: k <= n ? 'on' : '' })));
      const mini = r => { const im = face(r); im.className = 'vlface'; return h('span', { class: 'vlwho' }, im, h('small', {}, K.name(r))); };
      let talk;
      if (gaps.length) { const i = gaps[0], ask = P[i] < Tn[i] ? 'parent' : 'teen'; talk = t('vlAsk', K.name(ask), K.name(other(ask)), tx(VALUES[i].t)); }
      else talk = both.length ? t('vlSame') : t('vlNone');
      if (both.length) { const pl = K.play(); pl.vals = [...(pl.vals || []), { d: K.todayKey(), b: both }]; K.savePlay(); }
      sh.body.replaceChildren(h('div', { class: 'wstage vlstage vlcmp' }, h('div', { class: 'ghd' }, h('h2', {}, t('vlCmp'))), h('p', { class: 'vltalk' }, talk),
        h('div', { class: 'vlhead' }, h('span'), mini('parent'), mini('teen')),
        h('ol', { class: 'vlrows' }, ...rows.map((i, k) => h('li', { class: 'vlrow' + (both.includes(i) ? ' both' : '') + (gaps.includes(i) ? ' gap' : ''), style: `--vc:${VALUES[i].c};--d:${k * .07}s` },
          h('span', { class: 'vlname' }, h('i', { 'aria-hidden': 'true' }), tx(VALUES[i].t)), lvl(P[i], 'parent'), lvl(Tn[i], 'teen'),
          both.includes(i) ? h('small', {}, t('vlBoth')) : gaps.includes(i) ? h('small', {}, t('vlDiff')) : null)))));
      sh.foot.replaceChildren(h('button', { class: 'btn pri full', onclick: () => finish(both) }, t('done'))); sh.body.scrollTop = 0; K.vib();
    }
    function finish(both) {
      K.endScreen(sh, g, 25, start, h('div', { class: 'endx' }, both.length ? h('div', { class: 'cnideas' }, ...both.map(i => h('span', {}, tx(VALUES[i].t)))) : null,
        h('p', { class: 'bigq' }, t('vlEnd')), h('p', { class: 'sec' }, t('vlTip'))));
    }
    start();
  }

  /* ============ story dice: three dice with line pictures, one story told together, one sentence each ============ */
  function dice(K, g) {
    let spin = 0; const { h, t, tx } = K, sh = K.shell(g, () => clearInterval(spin)), N = 3, STORIES = 3; let k, sets;
    const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.hasAttribute('data-still');
    const face = who => { const im = h('img', { alt: '' }); im.src = K.avatar(who); im.style.setProperty('--pc', PCOL[who]); return im; };
    const start = () => { k = 0; sets = []; round(); };
    function round() {
      const teller = k % 2 ? 'teen' : 'parent', used = new Set(); let faces = null;
      const dice = [0, 1, 2].map(i => { const b = h('button', { class: 'sddie press', style: '--d:' + (i * .12) + 's', disabled: true, 'aria-pressed': 'false', 'aria-label': t('sdDie', i + 1) }, h('span', { class: 'sdpic' }, K.ic('sparkle')), h('small', {}, '?'));
        b.onclick = () => { if (!faces) return; const on = !used.has(i); on ? used.add(i) : used.delete(i); b.setAttribute('aria-pressed', String(on)); b.classList.toggle('used', on); K.vib(); told.disabled = used.size < N; }; return b; });
      const info = h('p', { class: 'sec sdinfo', role: 'status' }, t('sdHow'));
      const told = h('button', { class: 'btn pri full', disabled: true, onclick: () => { sets.push(faces); k++; k < STORIES ? round() : finish(); } }, t('sdDone'));
      const roll = () => {
        faces = K.shuffle(STORY_DICE.map((_, i) => i)).slice(0, N); used.clear(); told.disabled = true;
        dice.forEach(b => { b.disabled = true; b.classList.remove('used', 'land'); b.setAttribute('aria-pressed', 'false'); b.classList.add('roll'); });
        clearInterval(spin); let n = 0; const total = still() ? 0 : 9;
        const land = () => {
          clearInterval(spin); spin = 0;
          dice.forEach((b, i) => { const f = STORY_DICE[faces[i]]; b.classList.remove('roll'); void b.offsetWidth; b.classList.add('land');
            b.replaceChildren(h('span', { class: 'sdpic' }, K.ic(f.ic)), h('small', {}, tx(f.t))); b.setAttribute('aria-label', tx(f.t)); b.disabled = false; });
          info.replaceChildren(h('b', {}, t('sdStart', K.name(teller))), ' ', t('sdTap'));
          sh.foot.replaceChildren(h('div', { class: 'sdfoot' }, h('button', { class: 'btn', onclick: roll }, K.ic('refresh'), t('sdAgain')), told)); K.vib();
        };
        if (!total) { land(); return; }
        spin = setInterval(() => { dice.forEach(b => b.firstChild.replaceChildren(K.ic(STORY_DICE[Math.floor(Math.random() * STORY_DICE.length)].ic))); if (++n >= total) land(); }, 90);
      };
      sh.body.replaceChildren(h('div', { class: 'wstage sdstage' }, h('div', { class: 'ghd' }, h('b', {}, t('dsN', k + 1, STORIES)), h('div', { class: 'whos' }, face(teller), h('p', {}, t('sdOne')))),
        h('div', { class: 'sddice' }, ...dice), info));
      sh.foot.replaceChildren(h('button', { class: 'btn pri full', onclick: roll }, K.ic('refresh'), t('sdRoll'))); sh.body.scrollTop = 0;
    }
    function finish() {
      K.endScreen(sh, g, 20, start, h('div', { class: 'endx' }, h('div', { class: 'sdsets', 'aria-hidden': 'true' }, ...sets.map((fs, j) => h('div', { class: 'sdset', style: '--d:' + (j * .15) + 's' }, ...fs.map(i => K.ic(STORY_DICE[i].ic))))),
        h('p', { class: 'sec' }, sets.map(fs => fs.map(i => tx(STORY_DICE[i].t)).join(' · ')).join(' — ')),
        h('p', { class: 'bigq' }, t('dsEnd', sets.length)), h('p', { class: 'sec' }, t('dsTip'))));
    }
    start();
  }

  /* ============ how well do you know me: one answers four light questions in secret, the other guesses; then swap ============ */
  function know(K, g) {
    const { h, t, tx } = K, sh = K.shell(g), Q4 = 4; let half, deck, got, total;
    const face = who => { const im = h('img', { alt: '' }); im.src = K.avatar(who); im.style.setProperty('--pc', PCOL[who]); return im; };
    const start = () => { half = 0; got = 0; total = 0; deck = K.shuffle(KNOW_Q.map((_, i) => i)); pass(); };
    const self = () => half ? 'parent' : 'teen';
    const q = (i, who) => tx(KNOW_Q[i].q).replace('{0}', K.name(who));
    function pass() {
      const me = self();
      sh.body.replaceChildren(h('div', { class: 'wstage wpass knstage' }, face(me), h('h2', {}, t('knLook', K.name(me), K.name(other(me)))), h('p', { class: 'sec' }, t('knHow'))));
      sh.foot.replaceChildren(h('button', { class: 'btn pri full', onclick: () => answer([], 0) }, t('knReady'))); sh.body.scrollTop = 0;
    }
    function answer(ans, j) {
      const me = self(), qs = deck.slice(half * Q4, half * Q4 + Q4);
      if (j >= Q4) {
        sh.body.replaceChildren(h('div', { class: 'wstage wpass knstage' }, face(other(me)), h('h2', {}, t('knPass', K.name(other(me))))));
        sh.foot.replaceChildren(h('button', { class: 'btn pri full', onclick: () => guess(qs, ans, 0) }, t('knReady'))); sh.body.scrollTop = 0; return;
      }
      const i = qs[j];
      sh.body.replaceChildren(h('div', { class: 'wstage knstage' }, h('div', { class: 'ghd' }, h('b', {}, t('knQ', j + 1, Q4)), h('div', { class: 'whos' }, face(me), h('p', {}, t('knSelf')))),
        h('h2', { class: 'knq' }, q(i, me)),
        h('div', { class: 'knopts' }, ...KNOW_Q[i].o.map((o, k) => h('button', { class: 'knopt press', style: '--d:' + (k * .06) + 's;--kc:var(--c' + (k + 1) + ')', onclick: () => { K.vib(); answer([...ans, k], j + 1); } }, tx(o))))));
      sh.foot.replaceChildren(); sh.body.scrollTop = 0;
    }
    function guess(qs, ans, j) {
      const me = self(), gs = other(me), i = qs[j], msg = h('p', { class: 'bigq knmsg', role: 'status' });
      const last = j === Q4 - 1, next = h('button', { class: 'btn pri full', disabled: true, onclick: () => { if (!last) return guess(qs, ans, j + 1); if (!half) { half = 1; pass(); } else finish(); } },
        last ? (half ? t('done') : t('cnPass', K.name(gs))) : t('next'));
      const row = h('div', { class: 'knopts' }, ...KNOW_Q[i].o.map((o, k) => { const b = h('button', { class: 'knopt press', style: '--d:' + (k * .06) + 's;--kc:var(--c' + (k + 1) + ')' }, tx(o)); b._k = k; return b; }));
      row.querySelectorAll('button').forEach(b => b.onclick = () => {
        const ok = b._k === ans[j]; total++; if (ok) { got++; K.vib(); }
        row.querySelectorAll('button').forEach(x => { x.disabled = true; if (x._k === ans[j]) x.classList.add('right'); });
        if (!ok) b.classList.add('soft');
        msg.textContent = ok ? t('knYes', K.name(me)) : t('knNo', K.name(me), tx(KNOW_Q[i].o[ans[j]])); next.disabled = false;
      });
      sh.body.replaceChildren(h('div', { class: 'wstage knstage' }, h('div', { class: 'ghd' }, h('b', {}, t('knQ', j + 1, Q4)), h('div', { class: 'whos' }, face(gs), h('p', {}, t('knGuess', K.name(gs), K.name(me))))),
        h('h2', { class: 'knq' }, q(i, me)), row, msg));
      sh.foot.replaceChildren(next); sh.body.scrollTop = 0;
    }
    function finish() {
      K.endScreen(sh, g, 20, start, h('div', { class: 'endx' }, h('div', { class: 'knscore', 'aria-hidden': 'true' }, ...Array.from({ length: total }, (_, k) => h('i', { class: k < got ? 'on' : '', style: '--d:' + (k * .08) + 's' }))),
        h('p', { class: 'bigq' }, got === total ? t('knAll') : t('knEnd', got, total, total - got)), h('p', { class: 'sec' }, t('knTip'))));
    }
    start();
  }

  /* ============ a goodnight word: one word each for today, one small hope for tomorrow; nothing is saved ============ */
  function goodnight(K, g) {
    const { h, t, tx } = K, sh = K.shell(g), WHO = ['parent', 'teen']; let words;
    const face = who => { const im = h('img', { alt: '' }); im.src = K.avatar(who); im.style.setProperty('--pc', PCOL[who]); return im; };
    const dots = n => h('div', { class: 'gnstars', 'aria-hidden': 'true' }, ...Array.from({ length: n }, (_, i) => h('i', { style: `--x:${(i * 37 + 11) % 100}%;--y:${(i * 53 + 7) % 100}%;--d:${(i % 7) * .4}s` })));
    const start = () => { words = { parent: ['', ''], teen: ['', ''] }; intro(); };
    function intro() {
      sh.body.replaceChildren(h('div', { class: 'wstage gnstage gnintro' }, dots(18), h('div', { class: 'gnmoon' }, K.art('goodnight')),
        h('h2', {}, tx(g.t)), h('p', { class: 'bigq' }, t('gnHow'))));
      sh.foot.replaceChildren(h('button', { class: 'btn pri full', onclick: () => step(0) }, t('gnGo'))); sh.body.scrollTop = 0;
    }
    function step(k) {
      let act = 0; const max = k ? 40 : 24;
      const go = h('button', { class: 'btn pri full', disabled: true, onclick: () => k ? finish() : step(1) }, ...(k ? [K.ic('sparkle'), t('gnSleep')] : [t('next')]));
      const say = h('p', { class: 'sec gnsay', role: 'status' });
      const rows = WHO.map((who, i) => {
        const inp = h('input', { class: 'gnin', type: 'text', maxlength: String(max), enterkeyhint: i ? 'done' : 'next', placeholder: t(k ? 'gnPhH' : 'gnPhW'), 'aria-label': t(k ? 'gnAskH' : 'gnAskW', K.name(who)) });
        inp.value = words[who][k];
        const row = h('label', { class: 'gnrow', style: '--pc:' + PCOL[who] }, face(who), h('span', {}, h('small', {}, K.name(who)), inp));
        inp.addEventListener('focus', () => { act = i; paint(); }); row.addEventListener('pointerdown', () => { act = i; paint(); });
        inp.addEventListener('input', () => { words[who][k] = inp.value.trim(); check(); });
        inp.addEventListener('keydown', e => { if (e.key !== 'Enter') return; e.preventDefault(); if (!i) { act = 1; paint(); rows[1].inp.focus(); } else if (!go.disabled) go.click(); });
        return { row, inp, who };
      });
      const paint = () => rows.forEach((r, i) => r.row.classList.toggle('on', i === act));
      const check = () => { const ok = rows.every(r => r.inp.value.trim()); go.disabled = !ok; say.textContent = ok ? t('gnSay') : ''; };
      const ideas = h('div', { class: 'cnsug gnideas' }, ...K.shuffle(k ? GN_HOPES : GN_WORDS).slice(0, 6).map(x => h('button', { class: 'press', onclick: () => {
        const r = rows[act]; r.inp.value = tx(x); words[r.who][k] = tx(x); K.vib(); check();
        const nx = rows.findIndex(q => !q.inp.value.trim()); if (nx >= 0) { act = nx; paint(); } } }, tx(x))));
      sh.body.replaceChildren(h('div', { class: 'wstage gnstage' + (k ? ' gnlate' : '') }, dots(14),
        h('div', { class: 'ghd' }, h('b', {}, t('gnStep', k + 1)), h('h2', {}, t(k ? 'gnHope' : 'gnToday'))),
        h('div', { class: 'gnrows' }, ...rows.map(r => r.row)), h('small', { class: 'sec gnhint' }, t('gnIdeas')), ideas, say));
      sh.foot.replaceChildren(go); paint(); check(); sh.body.scrollTop = 0;
    }
    function finish() {
      const all = [...WHO.map(w => [w, words[w][0]]), ...WHO.map(w => [w, words[w][1]])];
      words = null; // nothing is kept once the night card is shown
      K.endScreen(sh, g, 10, start, h('div', { class: 'endx' }, h('div', { class: 'gnsky', 'aria-hidden': 'true' }, dots(22), h('div', { class: 'gnmoon' }, K.art('goodnight')),
        ...all.map(([w, x], j) => h('span', { class: 'gnword' + (j > 1 ? ' hope' : ''), style: `--pc:${PCOL[w]};--d:${(.3 + j * .35).toFixed(2)}s;--x:${[24, 70, 30, 72][j]}%;--y:${[70, 78, 34, 44][j]}%` }, x))),
        h('ul', { class: 'sr' }, ...all.map(([w, x]) => h('li', {}, K.name(w) + K.col() + ' ' + x))),
        h('p', { class: 'bigq' }, t('gnEnd', K.name('parent'), K.name('teen'))), h('p', { class: 'sec' }, t('gnTip'))));
    }
    start();
  }

  /* ============ hold and let go: tighten one part of the body while a finger holds the orb, then let go together ============ */
  function hold(K, g) {
    const { h, t, tx } = K, sh = K.shell(g), SECS = 5, N = HOLD_PARTS.length; let k, raf = 0;
    const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.hasAttribute('data-still');
    let tmr = 0; const stop = () => { cancelAnimationFrame(raf); raf = 0; clearTimeout(tmr); };
    const start = () => { k = 0; intro(); };
    function intro() {
      stop();
      sh.body.replaceChildren(h('div', { class: 'wstage hdstage' }, h('div', { class: 'hdorb idle', style: '--hc:#45E6D0', 'aria-hidden': 'true' }, h('i', {}), K.art('hold')),
        h('h2', { class: 'hdttl' }, tx(g.t)), h('p', { class: 'bigq' }, t('hdHow'))));
      sh.foot.replaceChildren(h('button', { class: 'btn pri full', onclick: () => part() }, t('hdGo'))); sh.body.scrollTop = 0;
    }
    function part() {
      stop(); const P = HOLD_PARTS[k]; let t0 = 0, state = 'idle';
      const info = h('p', { class: 'bigq hdinfo', role: 'status', 'aria-live': 'polite' }, t('hdPress'));
      const orb = h('button', { class: 'hdorb idle', style: '--hc:' + P.c + ';--p:0', 'aria-label': t('hdOrb') }, h('i', {}), h('b', {}, tx(P.t)));
      const dots = h('div', { class: 'hddots', 'aria-hidden': 'true' }, ...HOLD_PARTS.map((q, j) => h('i', { class: j < k ? 'on' : j === k ? 'cur' : '', style: '--hc:' + q.c })));
      const tick = now => {
        const p = Math.min(1, (now - t0) / (SECS * 1000)); orb.style.setProperty('--p', p.toFixed(3));
        const left = Math.ceil(SECS - p * SECS);
        if (p >= 1) { ready(); raf = 0; return; }
        if (info._n !== left) { info._n = left; info.textContent = t('hdHold', left); }
        raf = requestAnimationFrame(tick);
      };
      const down = e => { if (state === 'done' || state === 'hold') return; if (e && e.pointerId != null) { try { orb.setPointerCapture(e.pointerId); } catch (_) {} }
        state = 'hold'; t0 = performance.now(); info._n = 0; orb.classList.remove('idle', 'soon'); orb.classList.add('tight'); K.vib(); raf = requestAnimationFrame(tick); clearTimeout(tmr); tmr = setTimeout(ready, SECS * 1000); };
      // the timer, not the frames, decides when the hold is long enough (frames can be slow or paused)
      function ready() { if (state !== 'hold') return; state = 'ready'; orb.style.setProperty('--p', 1); orb.classList.add('ready'); info.textContent = t('hdLet'); K.vib(); }
      const up = () => {
        if (state === 'hold' && performance.now() - t0 >= SECS * 1000) ready();
        if (state === 'ready') return letGo();
        if (state !== 'hold') return; stop(); state = 'idle'; orb.classList.remove('tight'); orb.classList.add('idle', 'soon'); orb.style.setProperty('--p', 0); info.textContent = t('hdSoon');
      };
      function letGo() {
        state = 'done'; stop(); orb.classList.remove('tight', 'ready'); orb.classList.add('free'); orb.disabled = true;
        if (!still()) for (let j = 0; j < 3; j++) orb.append(h('span', { class: 'hdrip', style: '--d:' + (j * .25) + 's', 'aria-hidden': 'true' }));
        info.textContent = t('hdFeel'); dots.children[k].className = 'on';
        sh.foot.replaceChildren(h('button', { class: 'btn pri full', onclick: () => { k++; k < N ? part() : finish(); } }, k < N - 1 ? t('next') : t('done')));
      }
      orb.addEventListener('pointerdown', e => { e.preventDefault(); down(e); });
      orb.addEventListener('pointerup', up); orb.addEventListener('pointercancel', up); orb.addEventListener('lostpointercapture', up);
      orb.addEventListener('contextmenu', e => e.preventDefault());
      orb.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); down(); } });
      orb.addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); up(); } });
      sh.body.replaceChildren(h('div', { class: 'wstage hdstage' }, h('div', { class: 'ghd' }, h('b', {}, t('hdN', k + 1, N)), dots),
        h('h2', { class: 'hdttl', style: '--hc:' + P.c }, tx(P.d)), orb, info, h('small', { class: 'sec hdkey' }, t('hdKey'))));
      sh.foot.replaceChildren(); sh.body.scrollTop = 0;
    }
    function finish() {
      stop();
      K.endScreen(sh, g, 20, start, h('div', { class: 'endx' }, h('div', { class: 'hddots big', 'aria-hidden': 'true' }, ...HOLD_PARTS.map((q, j) => h('i', { class: 'on', style: '--hc:' + q.c + ';--d:' + (j * .1) + 's' }))),
        h('p', { class: 'sec' }, HOLD_PARTS.map(q => tx(q.t)).join(' · ')), h('p', { class: 'bigq' }, t('hdEnd')), h('p', { class: 'sec' }, t('hdTip'))));
    }
    start();
  }

  /* ============ inner weather: each picks the weather inside today and a forecast for tomorrow; two little skies side by side ============ */
  const CLOUD = 'M18 44h30a10 10 0 0 0 0-20 14 14 0 0 0-27-3 11 11 0 0 0-3 23z';
  const WX_SVG = { // static drawings, our own; the classes animate them in games.css
    sun: '<g class="wxrays">' + Array.from({ length: 8 }, (_, i) => `<path d="M32 6v7" transform="rotate(${i * 45} 32 32)"/>`).join('') + '</g><circle class="wxsun" cx="32" cy="32" r="12"/>',
    cloud: `<path class="wxcl wxcl2" d="${CLOUD}" transform="translate(10 -8) scale(.7)"/><path class="wxcl" d="${CLOUD}"/>`,
    rain: `<path class="wxcl" d="${CLOUD}" transform="translate(0 -8)"/><g class="wxdrops"><path d="M22 44l-3 8"/><path d="M33 44l-3 8"/><path d="M44 44l-3 8"/></g>`,
    storm: `<path class="wxcl wxdark" d="${CLOUD}" transform="translate(0 -8)"/><path class="wxbolt" d="M34 38l-7 11h7l-4 10 11-14h-7l4-7z"/>`,
    fog: '<g class="wxfog"><path d="M10 24h34"/><path d="M18 33h36"/><path d="M8 42h40"/><path d="M20 51h30"/></g>',
    bow: '<g class="wxbow"><path d="M8 46a24 24 0 0 1 48 0" style="--k:#FF7A7A"/><path d="M14 46a18 18 0 0 1 36 0" style="--k:#FFC94D"/><path d="M20 46a12 12 0 0 1 24 0" style="--k:#7FE08A"/><path d="M26 46a6 6 0 0 1 12 0" style="--k:#6FA8FF"/></g>'
  };
  function weather(K, g) {
    const { h, t, tx } = K, sh = K.shell(g), WHO = ['parent', 'teen']; let pick;
    const face = who => { const im = h('img', { alt: '' }); im.src = K.avatar(who); im.style.setProperty('--pc', PCOL[who]); return im; };
    const pic = id => { const s = h('span', { class: 'wxpic wx-' + id, 'aria-hidden': 'true' }); s.innerHTML = '<svg viewBox="0 0 64 64">' + WX_SVG[id] + '</svg>'; return s; };
    const W = id => WEATHER.find(w => w.id === id);
    const start = () => { pick = { parent: [], teen: [] }; intro(); };
    function intro() {
      sh.body.replaceChildren(h('div', { class: 'wstage wxstage' }, h('div', { class: 'wxhero' }, ...['sun', 'rain', 'bow'].map(pic)), h('h2', {}, tx(g.t)), h('p', { class: 'bigq' }, t('wxHow'))));
      sh.foot.replaceChildren(h('button', { class: 'btn pri full', onclick: () => choose(0, 0) }, t('wxGo'))); sh.body.scrollTop = 0;
    }
    function choose(p, k) { // p: player index, k: 0 today, 1 tomorrow
      const who = WHO[p], go = h('button', { class: 'btn pri full', disabled: true }, k ? (p ? t('next') : t('wxPass', K.name(WHO[1]))) : t('next'));
      const grid = h('div', { class: 'wxgrid', role: 'radiogroup', 'aria-label': t(k ? 'wxNext' : 'wxNow', K.name(who)) }, ...WEATHER.map((w, i) => {
        const b = h('button', { class: 'wxopt press', role: 'radio', 'aria-checked': String(pick[who][k] === w.id), style: '--wc:' + w.c + ';--d:' + (i * .05) + 's' }, pic(w.id), h('b', {}, tx(w.t)), h('small', {}, tx(w.d)));
        b.onclick = () => { pick[who][k] = w.id; grid.querySelectorAll('.wxopt').forEach(x => x.setAttribute('aria-checked', String(x === b))); go.disabled = false; K.vib(); };
        return b; }));
      go.disabled = !pick[who][k];
      go.onclick = () => k ? (p ? show() : choose(1, 0)) : choose(p, 1);
      sh.body.replaceChildren(h('div', { class: 'wstage wxstage' }, h('div', { class: 'ghd' }, h('b', {}, k ? t('wxTmw') : t('wxToday')), h('div', { class: 'whos' }, face(who), h('p', {}, t(k ? 'wxNext' : 'wxNow', K.name(who))))),
        k ? h('p', { class: 'sec wxwas' }, t('wxToday') + K.col() + ' ', h('b', {}, tx(W(pick[who][0]).t))) : null, grid));
      sh.foot.replaceChildren(go); sh.body.scrollTop = 0;
    }
    function show() {
      const sky = (who, j) => { const [a, b] = pick[who], A = W(a), B = W(b);
        return h('article', { class: 'wxsky', style: `--wa:${A.c};--wb:${B.c};--pc:${PCOL[who]};--d:${j * .2}s` },
          h('header', {}, face(who), h('b', {}, K.name(who))),
          h('div', { class: 'wxpair' }, h('div', {}, pic(a), h('small', {}, t('wxToday')), h('b', {}, tx(A.t))), h('i', { class: 'wxarrow', 'aria-hidden': 'true' }), h('div', {}, pic(b), h('small', {}, t('wxTmw')), h('b', {}, tx(B.t)))),
          h('p', {}, a === b ? t('wxSame', K.name(who), tx(A.t)) : t('wxAsk', K.name(who), tx(A.t), tx(B.t)))); };
      const out = h('div', { class: 'endx' }, h('div', { class: 'wxskies' }, sky('parent', 0), sky('teen', 1)), h('p', { class: 'bigq' }, t('wxEnd')), h('p', { class: 'sec' }, t('wxNote')));
      pick = null; // nothing is kept
      K.endScreen(sh, g, 20, start, out);
    }
    start();
  }

  /* ============ build the bridge: the five planks of making up, in order, then cross them together; nothing saved ============ */
  function bridge(K, g) {
    const { h, t, tx } = K, sh = K.shell(g), N = BRIDGE.length; let laid, scene;
    const face = who => { const im = h('img', { alt: '' }); im.src = K.avatar(who); im.style.setProperty('--pc', PCOL[who]); return im; };
    const start = () => { laid = 0; intro(); };
    function makeScene() { // two banks, five slots over moving water, two walkers
      const slots = BRIDGE.map((p, i) => h('i', { class: 'brslot' + (i < laid ? ' on' : ''), style: '--pc:' + p.c + ';--i:' + i }));
      const bank = who => h('div', { class: 'brbank', style: '--pc:' + PCOL[who] }, face(who), h('small', {}, K.name(who)));
      const walk = who => h('span', { class: 'brwalk brw-' + who, 'aria-hidden': 'true' }, face(who));
      scene = h('div', { class: 'brscene', role: 'img', 'aria-label': t('brPick', Math.min(laid + 1, N), N) },
        bank('parent'), h('div', { class: 'brspan' }, h('b', { class: 'brwater', 'aria-hidden': 'true' }), h('div', { class: 'brslots' }, ...slots), walk('parent'), walk('teen')), bank('teen'));
      return scene;
    }
    function intro() {
      sh.body.replaceChildren(h('div', { class: 'wstage brstage' }, h('div', { class: 'brhero' }, K.art('bridge')), h('h2', {}, tx(g.t)), h('p', { class: 'bigq' }, t('brHow'))));
      sh.foot.replaceChildren(h('button', { class: 'btn pri full', onclick: build }, t('brGo'))); sh.body.scrollTop = 0;
    }
    function build() {
      const msg = h('p', { class: 'brmsg', role: 'status' }, t('brPick', laid + 1, N));
      const pool = h('div', { class: 'brpool' }, ...K.shuffle(BRIDGE.map((p, i) => [p, i])).map(([p, i], k) => {
        const b = h('button', { class: 'brplank press', style: '--pc:' + p.c + ';--d:' + (k * .06) + 's' }, h('i', { 'aria-hidden': 'true' }), h('span', {}, tx(p.t)));
        b.onclick = () => {
          if (laid >= N) return;
          if (i !== laid) { b.classList.remove('no'); void b.offsetWidth; b.classList.add('no'); msg.textContent = t('brNot', tx(BRIDGE[laid].h)); return; }
          K.vib(); b.classList.add('gone'); b.disabled = true; setTimeout(() => { b.hidden = true; }, 340);
          const slot = scene.querySelectorAll('.brslot')[laid]; slot.classList.add('on', 'new'); laid++;
          if (laid === N) { msg.textContent = t('brDone'); setTimeout(done, 700); return; }
          msg.textContent = t('brYes') + ' ' + t('brPick', laid + 1, N); scene.setAttribute('aria-label', t('brPick', laid + 1, N));
        };
        return b; }));
      sh.body.replaceChildren(h('div', { class: 'wstage brstage' }, makeScene(), msg, pool)); sh.foot.replaceChildren(); sh.body.scrollTop = 0;
    }
    const list = cur => h('ol', { class: 'brlist' }, ...BRIDGE.map((p, i) => h('li', { style: '--pc:' + p.c, class: i === cur ? 'now' : '' }, tx(p.t))));
    function done() {
      if (!sh.body.isConnected) return;
      makeScene(); scene.classList.add('full'); scene.setAttribute('aria-label', t('brDone'));
      sh.body.replaceChildren(h('div', { class: 'wstage brstage' }, scene, h('p', { class: 'brmsg' }, t('brDone')), list(-1), h('p', { class: 'bigq' }, t('brCrossQ'))));
      sh.foot.replaceChildren(h('div', { style: 'display:grid;gap:8px' }, h('button', { class: 'btn pri full', onclick: () => cross(0) }, t('brCross')), h('button', { class: 'btn full', onclick: () => finish(false) }, t('brOnly'))));
      sh.body.scrollTop = 0;
    }
    function cross(j) {
      const p = BRIDGE[j]; makeScene(); scene.classList.add('full', 'walking'); scene.style.setProperty('--p', j / N);
      scene.querySelectorAll('.brslot').forEach((s, i) => s.classList.toggle('now', i === j));
      scene.setAttribute('aria-label', t('brStep', j + 1, N));
      requestAnimationFrame(() => requestAnimationFrame(() => scene.style.setProperty('--p', (j + 1) / N)));
      sh.body.replaceChildren(h('div', { class: 'wstage brstage' }, scene,
        h('article', { class: 'brcard', style: '--pc:' + p.c }, h('small', {}, t('brStep', j + 1, N)), h('b', {}, tx(p.t)), h('p', {}, tx(p.d))),
        h('p', { class: 'sec brstop' }, t('brStop'))));
      sh.foot.replaceChildren(h('button', { class: 'btn pri full', onclick: () => j + 1 < N ? cross(j + 1) : finish(true) }, j + 1 < N ? t('brSaid') : t('done')));
      sh.body.scrollTop = 0;
    }
    function finish(crossed) {
      K.endScreen(sh, g, crossed ? 30 : 20, start, h('div', { class: 'endx' }, list(N), h('p', { class: 'bigq' }, t(crossed ? 'brEnd' : 'brBuilt')), h('p', { class: 'sec' }, t('brNote'))));
    }
    start();
  }

  /* ============ role swap: the parent plays the teen and the teen plays the parent for one minute, then each says what surprised them ============ */
  function swap(K, g) {
    const { h, t, tx } = K, SECS = 60; let deck, si, timer = 0, left;
    const stop = () => { clearInterval(timer); timer = 0; };
    const sh = K.shell(g, stop);
    const face = (who, ring) => { const im = h('img', { alt: '' }); im.src = K.avatar(who); im.style.setProperty('--pc', PCOL[ring]); return im; };
    const P = () => K.name('parent'), C = () => K.name('teen');
    const start = () => { stop(); deck = K.shuffle(SWAP); si = 0; intro(); };
    function intro() {
      sh.body.replaceChildren(h('div', { class: 'wstage rsstage' }, h('div', { class: 'rshero' }, K.art('swap')), h('h2', {}, tx(g.t)), h('p', { class: 'bigq' }, t('swHow'))));
      sh.foot.replaceChildren(h('button', { class: 'btn pri full', onclick: scene }, t('swGo'))); sh.body.scrollTop = 0;
    }
    const roles = s => h('div', { class: 'rsduo' }, // each person, with the other's colour ring and the other's line
      h('div', { class: 'rsrole', style: '--pc:' + PCOL.teen }, face('parent', 'teen'), h('b', {}, t('swPlays', P(), C())), h('small', {}, t('swLine')), h('q', {}, tx(s.k))),
      h('i', { class: 'rsswap', 'aria-hidden': 'true' }),
      h('div', { class: 'rsrole', style: '--pc:' + PCOL.parent }, face('teen', 'parent'), h('b', {}, t('swPlays', C(), P())), h('small', {}, t('swLine')), h('q', {}, tx(s.p))));
    const card = s => h('article', { class: 'rscard' }, h('small', {}, t('swScene')), h('b', {}, tx(s.t)), h('p', {}, tx(s.d)));
    function scene() {
      const s = deck[si % deck.length];
      sh.body.replaceChildren(h('div', { class: 'wstage rsstage' }, card(s), roles(s)));
      sh.foot.replaceChildren(h('div', { style: 'display:grid;grid-template-columns:1fr 2fr;gap:8px' },
        h('button', { class: 'btn', onclick: () => { si++; scene(); } }, t('swOther')), h('button', { class: 'btn pri', onclick: () => play(s) }, t('swStart'))));
      sh.body.scrollTop = 0;
    }
    function play(s) {
      left = SECS;
      const arc = s_('circle', { class: 'rsarc', cx: 60, cy: 60, r: 52, pathLength: 1 }), num = h('b', {}, String(left));
      const ring = h('div', { class: 'rsring', role: 'timer', 'aria-label': t('swLeft', left) }, (() => { const v = s_('svg', { viewBox: '0 0 120 120', 'aria-hidden': 'true' }, s_('circle', { class: 'rsbg', cx: 60, cy: 60, r: 52 }), arc); return v; })(), num);
      const msg = h('p', { class: 'rsmsg', role: 'status' });
      const pause = h('button', { class: 'btn' }, t('swPause')), end = h('button', { class: 'btn pri' }, t('swStop'));
      const tick = () => { left--; num.textContent = String(Math.max(left, 0)); arc.style.strokeDashoffset = String(1 - left / SECS); if (left % 10 === 0) ring.setAttribute('aria-label', t('swLeft', left));
        if (left <= 0) { stop(); K.vib(); ring.classList.add('over'); msg.textContent = t('swTime'); pause.hidden = true; end.style.gridColumn = '1 / -1'; end.textContent = t('swNextQ'); } };
      const run = () => { timer = setInterval(tick, 1000); };
      pause.onclick = () => { if (timer) { stop(); pause.textContent = t('swGoOn'); ring.classList.add('paused'); } else { run(); pause.textContent = t('swPause'); ring.classList.remove('paused'); } };
      end.onclick = () => { stop(); reflect(0); };
      sh.body.replaceChildren(h('div', { class: 'wstage rsstage' }, h('p', { class: 'rsttl' }, tx(s.t)), ring, msg, roles(s)));
      sh.foot.replaceChildren(h('div', { style: 'display:grid;grid-template-columns:1fr 1fr;gap:8px' }, pause, end)); sh.body.scrollTop = 0;
      arc.style.strokeDashoffset = '0'; run();
    }
    function reflect(k) {
      const who = k ? 'teen' : 'parent', me = K.name(who), them = K.name(k ? 'parent' : 'teen');
      sh.body.replaceChildren(h('div', { class: 'wstage rsstage' }, h('div', { class: 'rsask', style: '--pc:' + PCOL[who] }, face(who, who), h('p', { class: 'bigq' }, t('swAsk1', me, them)), h('p', {}, t('swAsk2', them)))));
      sh.foot.replaceChildren(h('button', { class: 'btn pri full', onclick: () => k ? finish() : reflect(1) }, k ? t('done') : t('swNextQ'))); sh.body.scrollTop = 0;
    }
    function finish() { K.endScreen(sh, g, 20, start, h('div', { class: 'endx' }, h('p', { class: 'bigq' }, t('swEnd')), h('p', { class: 'sec' }, t('swNote')))); }
    const s_ = s; // the svg helper at the top of this file
    start();
  }

  /* ============ feelings bingo: a 3 by 3 board for the week, kept in the play data; tap a feeling when it is said out loud ============ */
  function bingo(K, g) {
    const { h, t, tx } = K, sh = K.shell(g), P = K.play();
    const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
    const pad = n => String(n).padStart(2, '0');
    const monday = () => { const [y, m, d] = K.todayKey().split('-').map(Number), x = new Date(y, m - 1, d); x.setDate(d - (x.getDay() + 6) % 7); return x.getFullYear() + '-' + pad(x.getMonth() + 1) + '-' + pad(x.getDate()); };
    const ok = b => b && Array.isArray(b.cells) && b.cells.length === 9 && b.cells.every(i => Number.isInteger(i) && BINGO[i]) && Array.isArray(b.on) && b.on.length === 9;
    function load() { const wk = monday(); if (!ok(P.bingo) || P.bingo.wk !== wk) { P.bingo = { wk, cells: K.shuffle([...BINGO.keys()]).slice(0, 9), on: Array(9).fill(0) }; K.savePlay(); } return P.bingo; }
    const full = B => LINES.filter(l => l.every(i => B.on[i]));
    function board() {
      const B = load(); let lines = full(B).length;
      const svg = s('svg', { class: 'bglines', viewBox: '0 0 3 3', 'aria-hidden': 'true' });
      const draw = () => { svg.replaceChildren(...full(B).map(l => { const a = l[0], z = l[2], X = i => (rtl() ? 2 - i % 3 : i % 3) + .5, Y = i => Math.floor(i / 3) + .5;
        return s('line', { x1: X(a), y1: Y(a), x2: X(z), y2: Y(z), pathLength: 1 }); })); };
      const msg = h('p', { class: 'bgmsg', role: 'status' }, B.on.some(Boolean) ? (lines ? t('bgLine') : t('bgTap')) : t('bgTap'));
      const grid = h('div', { class: 'bggrid' + (lines ? ' lit' : '') + (B.on.every(Boolean) ? ' all' : '') }, ...B.cells.map((fi, i) => {
        const f = BINGO[fi], b = h('button', { class: 'bgcell press', 'aria-pressed': String(!!B.on[i]), style: '--bc:' + f.c + ';--d:' + (i * .04) + 's' }, h('span', {}, tx(f.t)));
        b.onclick = () => { B.on[i] = B.on[i] ? 0 : 1; K.savePlay(); b.setAttribute('aria-pressed', String(!!B.on[i])); K.vib();
          const n = full(B).length, all = B.on.every(Boolean); grid.classList.toggle('lit', n > 0); grid.classList.toggle('all', all); draw();
          if (all) { msg.textContent = t('bgAll'); K.celebrate(); } else if (n > lines) { msg.textContent = t('bgLine'); grid.classList.remove('pop'); void grid.offsetWidth; grid.classList.add('pop'); } else msg.textContent = t(n ? 'bgLine' : 'bgTap');
          lines = n; };
        return b; }), svg);
      draw();
      sh.body.replaceChildren(h('div', { class: 'wstage bgstage' }, h('div', { class: 'bghd' }, K.art('bingo'), h('div', {}, h('h2', {}, tx(g.t)), h('small', {}, t('bgWeek', K.fmt(B.wk, { day: 'numeric', month: 'long' }))))),
        B.on.some(Boolean) ? null : h('p', { class: 'bghow' }, t('bgHow')), grid, msg));
      sh.foot.replaceChildren(h('div', { style: 'display:grid;grid-template-columns:1fr 1fr;gap:8px' }, h('button', { class: 'btn', onclick: () => sh.api.close() }, t('bgLater')), h('button', { class: 'btn pri', onclick: finish }, t('bgFin'))));
      sh.body.scrollTop = 0;
    }
    function finish() { K.endScreen(sh, g, 20, board, h('div', { class: 'endx' }, h('p', { class: 'bigq' }, t('bgEnd')), h('p', { class: 'sec' }, t('bgNew') + ' ' + t('bgNote')))); }
    board();
  }

  /* ============ fortunately, unfortunately: eight sentences in turns; the story draws hills that end on a high point ============ */
  function luck(K, g) {
    const { h, t, tx } = K, sh = K.shell(g), N = 8; let deck, si, k, first = 'parent';
    const ORDER = ['parent', 'teen', 'teen', 'parent', 'parent', 'teen', 'teen', 'parent']; // each says both kinds of sentence
    const good = i => i % 2 === 1; // 0 unfortunately, 1 fortunately, ..., 7 fortunately
    const face = who => { const im = h('img', { alt: '' }); im.src = K.avatar(who); im.style.setProperty('--pc', PCOL[who]); return im; };
    const start = () => { deck = K.shuffle(LUCK); si = 0; intro(); };
    function intro() {
      sh.body.replaceChildren(h('div', { class: 'wstage lkstage' }, h('div', { class: 'lkhero' }, K.art('luck')), h('h2', {}, tx(g.t)), h('p', { class: 'bigq' }, t('lkHow'))));
      sh.foot.replaceChildren(h('button', { class: 'btn pri full', onclick: () => whoStarts(K, sh, w => { first = w; opening(); }) }, t('lkGo'))); sh.body.scrollTop = 0;
    }
    function hills(n) { // the story line: up for fortunately, down for unfortunately; n points said so far
      const W = 300, H = 120, x = i => 14 + i * (W - 28) / N, ys = [H / 2]; let y = H / 2;
      for (let i = 0; i < N; i++) { y = good(i) ? Math.max(14, y - 34) : Math.min(H - 14, y + 30); ys.push(y); }
      const X = i => rtl() ? W - x(i) : x(i), pts = ys.slice(0, n + 1).map((v, i) => [X(i), v]);
      const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
      return s('svg', { class: 'lkhills', viewBox: `0 0 ${W} ${H}`, 'aria-hidden': 'true' }, s('path', { class: 'lkpath', d }),
        ...pts.map((p, i) => s('circle', { class: 'lkdot' + (i === 0 ? ' st' : good(i - 1) ? ' up' : ' dn') + (i === n && n ? ' new' : ''), cx: p[0], cy: p[1], r: i === 0 ? 5 : 6.5 })));
    }
    function opening() {
      const line = deck[si % deck.length];
      sh.body.replaceChildren(h('div', { class: 'wstage lkstage' }, hills(0), h('article', { class: 'lkcard st' }, h('small', {}, t('lkStart')), h('b', {}, tx(line)), h('p', { class: 'sec' }, t('lkRead')))));
      sh.foot.replaceChildren(h('div', { style: 'display:grid;grid-template-columns:1fr 2fr;gap:8px' }, h('button', { class: 'btn', onclick: () => { si++; opening(); } }, t('lkOther')), h('button', { class: 'btn pri', onclick: () => { k = 0; turn(); } }, t('next'))));
      sh.body.scrollTop = 0;
    }
    function turn() {
      const who = first === 'parent' ? ORDER[k] : other(ORDER[k]), up = good(k);
      sh.body.replaceChildren(h('div', { class: 'wstage lkstage' }, hills(k),
        h('article', { class: 'lkcard ' + (up ? 'up' : 'dn'), style: '--pc:' + PCOL[who] }, h('small', {}, t('lkN', k + 1, N)), h('div', { class: 'whos' }, face(who), h('p', {}, t('lkTurn', K.name(who)))), h('b', { class: 'lkword' }, t(up ? 'lkF' : 'lkU')))));
      sh.foot.replaceChildren(h('button', { class: 'btn pri full', onclick: () => { K.vib(); k++; k < N ? turn() : finish(); } }, t('lkSaid'))); sh.body.scrollTop = 0;
    }
    function finish() { K.endScreen(sh, g, 20, start, h('div', { class: 'endx' }, h('div', { class: 'lkend' }, hills(N)), h('p', { class: 'bigq' }, t('lkEnd')), h('p', {}, t('lkAsk')), h('p', { class: 'sec' }, t('lkNote')))); }
    start();
  }

  /* ============ feelings memory: six pairs of a feeling picture and a word in its colour; the finder says when they last felt it ============ */
  function pairs(K, g) {
    const { h, t, tx } = K, sh = K.shell(g, () => clearTimeout(timer)); let cards, open, log, who, lock, grid, status, timer;
    const face = who => { const im = h('img', { alt: '' }); im.src = K.avatar(who); im.style.setProperty('--pc', PCOL[who]); return im; };
    const col = m => `var(--c${m + 1})`;
    const start = () => {
      const words = MOODS.map(m => K.shuffle(FINER[m])[0]);
      cards = K.shuffle(MOODS.flatMap((m, i) => [{ m: i, pic: 1 }, { m: i, pic: 0, w: words[i] }]));
      open = []; log = []; lock = false; intro();
    };
    function intro() {
      sh.body.replaceChildren(h('div', { class: 'wstage pmstage' }, h('div', { class: 'pmhero' }, K.art('pairs')), h('h2', {}, tx(g.t)), h('p', { class: 'bigq' }, t('pmHow'))));
      sh.foot.replaceChildren(h('button', { class: 'btn pri full', onclick: () => whoStarts(K, sh, w => { who = w; board(); }) }, t('pmGo'))); sh.body.scrollTop = 0;
    }
    const label = c => c.pic ? K.tv(MOOD_T, MOODS[c.m]) : tx(c.w);
    function say(msg, ask) {
      status.replaceChildren(h('div', { class: 'whos' }, face(who), h('p', { role: 'status' }, msg)));
      status.style.setProperty('--pc', PCOL[who]); status.classList.toggle('ask', !!ask);
    }
    function board() {
      grid = h('div', { class: 'pmgrid' }, ...cards.map((c, i) => {
        const b = h('button', { class: 'pmcard', 'aria-label': t('pmCard', i + 1), style: '--mc:' + col(c.m) + ';--d:' + (i * .035) + 's' },
          h('span', { class: 'pmin', 'aria-hidden': 'true' },
            h('span', { class: 'pmback' }, h('i')),
            h('span', { class: 'pmface ' + (c.pic ? 'pic' : 'word') }, c.pic ? K.art(MOOD_KEY[MOODS[c.m]]) : h('b', {}, tx(c.w)))));
        b._c = c; b.onclick = () => tap(b); return b;
      }));
      status = h('div', { class: 'pmstatus' });
      sh.body.replaceChildren(h('div', { class: 'wstage pmstage play' }, status, grid));
      sh.foot.replaceChildren(); say(t('pmTurn', K.name(who))); sh.body.scrollTop = 0;
    }
    const flip = (b, on) => { b.classList.toggle('open', on); b.setAttribute('aria-label', on ? label(b._c) : t('pmCard', [...grid.children].indexOf(b) + 1)); };
    function tap(b) {
      if (lock || b.classList.contains('open')) return;
      flip(b, true); open.push(b); if (open.length < 2) return;
      lock = true; const [a, c] = open;
      if (a._c.m !== c._c.m) {
        timer = setTimeout(() => { flip(a, false); flip(c, false); open = []; who = other(who); lock = false; say(t('pmNo', K.name(who))); }, 1200);
        return;
      }
      timer = setTimeout(() => {
        const w = (a._c.pic ? c : a)._c.w; log.push({ m: a._c.m, w, who }); K.vib();
        for (const x of [a, c]) { x.classList.add('got'); x.style.setProperty('--pc', PCOL[who]); x.disabled = true; }
        say(h('span', {}, h('b', { class: 'pmword', style: '--mc:' + col(a._c.m) }, t('pmYes', tx(w))), h('br'), t('pmAsk', K.name(who))), true);
        sh.foot.replaceChildren(h('button', { class: 'btn pri full', onclick: () => {
          open = []; lock = false; sh.foot.replaceChildren();
          if (log.length === MOODS.length) return finish();
          who = other(who); say(t('pmTurn', K.name(who)));
        } }, t('pmSaid')));
        sh.foot.firstChild.focus({ preventScroll: true });
      }, 450);
    }
    function finish() {
      K.endScreen(sh, g, 20, start, h('div', { class: 'endx' }, h('p', { class: 'bigq' }, t('pmEnd')),
        h('div', { class: 'elist' }, ...log.map(x => h('div', { style: '--pc:' + PCOL[x.who] }, K.art(MOOD_KEY[MOODS[x.m]]), h('b', {}, tx(x.w)), h('small', {}, t('pmBy', K.name(x.who)))))),
        h('p', {}, t('pmEndQ')), h('p', { class: 'sec' }, t('pmNote'))));
    }
    start();
  }

  /* ============ only questions: one minute of talking in questions only; a soft buzz for whoever forgets; then open and closed questions ============ */
  function asks(K, g) {
    const { h, t, tx } = K, SECS = 60; let deck, si, timer = 0, left, first = 'teen';
    const stop = () => { clearInterval(timer); timer = 0; };
    const sh = K.shell(g, stop);
    const face = who => { const im = h('img', { alt: '' }); im.src = K.avatar(who); im.style.setProperty('--pc', PCOL[who]); return im; };
    const start = () => { stop(); deck = K.shuffle(QTOPIC); si = 0; intro(); };
    function intro() {
      sh.body.replaceChildren(h('div', { class: 'wstage oqstage' }, h('div', { class: 'oqhero' }, K.art('asks'), h('i', { 'aria-hidden': 'true' }), h('i', { 'aria-hidden': 'true' })), h('h2', {}, tx(g.t)), h('p', { class: 'bigq' }, t('oqHow'))));
      sh.foot.replaceChildren(h('button', { class: 'btn pri full', onclick: () => whoStarts(K, sh, w => { first = w; topic(); }) }, t('oqGo'))); sh.body.scrollTop = 0;
    }
    const card = q => h('article', { class: 'oqcard' }, h('small', {}, t('oqTopic')), h('b', {}, tx(q)));
    function topic() {
      const q = deck[si % deck.length];
      sh.body.replaceChildren(h('div', { class: 'wstage oqstage' }, card(q), h('div', { class: 'whos', style: '--pc:' + PCOL[first] }, face(first), h('p', {}, t('oqFirst', K.name(first))))));
      sh.foot.replaceChildren(h('div', { style: 'display:grid;grid-template-columns:1fr 2fr;gap:8px' },
        h('button', { class: 'btn', onclick: () => { si++; topic(); } }, t('oqOther')), h('button', { class: 'btn pri', onclick: () => play(q) }, t('swStart'))));
      sh.body.scrollTop = 0;
    }
    function play(q) {
      left = SECS;
      const arc = s('circle', { class: 'rsarc', cx: 60, cy: 60, r: 52, pathLength: 1 }), num = h('b', {}, String(left));
      const ring = h('div', { class: 'rsring oqring', role: 'timer', 'aria-label': t('swLeft', left) }, s('svg', { viewBox: '0 0 120 120', 'aria-hidden': 'true' }, s('circle', { class: 'rsbg', cx: 60, cy: 60, r: 52 }), arc), num);
      const msg = h('p', { class: 'rsmsg oqmsg', role: 'status' }, t('oqTapHint'));
      const buzz = who => { const b = h('button', { class: 'oqbuzz press', style: '--pc:' + PCOL[who] }, face(who), h('span', {}, t('oqForgot', K.name(who))));
        b.onclick = () => { K.vib(); msg.textContent = t('oqOops', K.name(who)); for (const el of [b, ring]) { el.classList.remove('bz'); void el.offsetWidth; el.classList.add('bz'); } };
        return b; };
      const pause = h('button', { class: 'btn' }, t('swPause')), end = h('button', { class: 'btn pri' }, t('swStop'));
      const tick = () => { left--; num.textContent = String(Math.max(left, 0)); arc.style.strokeDashoffset = String(1 - left / SECS); if (left % 10 === 0) ring.setAttribute('aria-label', t('swLeft', left));
        if (left <= 0) { stop(); K.vib(); ring.classList.add('over'); msg.textContent = t('oqTime'); pause.hidden = true; end.style.gridColumn = '1 / -1'; end.textContent = t('next'); } };
      const run = () => { timer = setInterval(tick, 1000); };
      pause.onclick = () => { if (timer) { stop(); pause.textContent = t('swGoOn'); ring.classList.add('paused'); } else { run(); pause.textContent = t('swPause'); ring.classList.remove('paused'); } };
      end.onclick = () => { stop(); learn(); };
      sh.body.replaceChildren(h('div', { class: 'wstage oqstage' }, h('p', { class: 'rsttl' }, tx(q)), ring, msg, h('div', { class: 'oqbuzzes' }, buzz('parent'), buzz('teen'))));
      sh.foot.replaceChildren(h('div', { style: 'display:grid;grid-template-columns:1fr 1fr;gap:8px' }, pause, end)); sh.body.scrollTop = 0;
      arc.style.strokeDashoffset = '0'; run();
    }
    function learn() {
      const col = (k, cls) => h('div', { class: 'oqcol ' + cls }, h('b', {}, t(k === 'open' ? 'oqOpenT' : 'oqClosedT')), ...QOPEN[k].map(x => h('p', {}, tx(x))));
      sh.body.replaceChildren(h('div', { class: 'wstage oqstage' }, h('h2', {}, t('oqLearn')), h('div', { class: 'oqcols' }, col('open', 'op'), col('closed', 'cl')), h('p', { class: 'bigq' }, t('oqAsk'))));
      sh.foot.replaceChildren(h('button', { class: 'btn pri full', onclick: finish }, t('done'))); sh.body.scrollTop = 0;
    }
    function finish() { K.endScreen(sh, g, 20, start, h('div', { class: 'endx' }, h('p', { class: 'bigq' }, t('oqEnd')), h('p', { class: 'sec' }, t('oqNote')))); }
    start();
  }

  /* ============ yes, and…: a pretend family day built sentence on sentence; a sun crosses the sky from morning to night ============ */
  function yesand(K, g) {
    const { h, t, tx } = K, sh = K.shell(g), N = 8; let deck, si, k, first = 'parent', day;
    const SKY = ['#FFB38A', '#FFD27A', '#7FD3FF', '#6FB8FF', '#FFC37A', '#FF8A6B', '#8F6BFF', '#3E4BB8'];
    const face = who => { const im = h('img', { alt: '' }); im.src = K.avatar(who); im.style.setProperty('--pc', PCOL[who]); return im; };
    const whoAt = i => i % 2 ? other(first) : first;
    const start = () => { deck = K.shuffle(YESDAY); si = 0; intro(); };
    function intro() {
      sh.body.replaceChildren(h('div', { class: 'wstage yastage' }, h('div', { class: 'yahero' }, K.art('yesand')), h('h2', {}, tx(g.t)), h('p', { class: 'bigq' }, t('yaHow'))));
      sh.foot.replaceChildren(h('button', { class: 'btn pri full', onclick: pick }, t('yaGo'))); sh.body.scrollTop = 0;
    }
    function pick() {
      day = deck[si % deck.length];
      sh.body.replaceChildren(h('div', { class: 'wstage yastage' }, arc(-1), h('article', { class: 'yacard st' }, h('small', {}, t('yaDay')), h('b', {}, tx(day)))));
      sh.foot.replaceChildren(h('div', { style: 'display:grid;grid-template-columns:1fr 2fr;gap:8px' }, h('button', { class: 'btn', onclick: () => { si++; pick(); } }, t('yaOther')),
        h('button', { class: 'btn pri', onclick: () => whoStarts(K, sh, w => { first = w; k = 0; turn(); }) }, t('next'))));
      sh.body.scrollTop = 0;
    }
    function arc(n) { // the day: n sentences said; -1 before the first. The sun moves along the arc, the sky changes colour.
      const W = 300, H = 150, cx = 150, cy = 136, r = 120, pt = i => { const a = Math.PI * (1 - (i + .5) / N), x = cx + r * Math.cos(a); return [rtl() ? W - x : x, cy - r * Math.sin(a)]; };
      const lit = Math.max(n, 0), now = Math.min(Math.max(n, 0), N - 1), [sx, sy] = pt(now);
      const d = 'M ' + (rtl() ? W - 30 : 30) + ' ' + cy + ' A ' + r + ' ' + r + ' 0 0 ' + (rtl() ? 0 : 1) + ' ' + (rtl() ? 30 : W - 30) + ' ' + cy;
      return h('div', { class: 'yasky' + (n >= N - 1 ? ' night' : ''), style: '--sky:' + SKY[now] }, s('svg', { viewBox: `0 0 ${W} ${H}`, 'aria-hidden': 'true' },
        s('path', { class: 'yaarc', d }), ...Array.from({ length: N }, (_, i) => { const [x, y] = pt(i); return s('circle', { class: 'yastar' + (i < lit ? ' on' : ''), cx: x, cy: y, r: 4 }); }),
        n >= 0 ? s('circle', { class: 'yasun', cx: sx, cy: sy, r: n >= N - 1 ? 13 : 15 }) : s('g'), s('line', { class: 'yaground', x1: 10, y1: cy + 2, x2: W - 10, y2: cy + 2 })),
        h('small', { class: 'yatime' }, n >= 0 ? t('yaT' + now) : ''));
    }
    function turn() {
      const who = whoAt(k), msg = h('p', { class: 'yamsg', role: 'status' });
      sh.body.replaceChildren(h('div', { class: 'wstage yastage' }, arc(k),
        h('article', { class: 'yacard' + (k ? ' yes' : ''), style: '--pc:' + PCOL[who] }, h('small', {}, t('yaN', k + 1, N) + ' · ' + tx(day)),
          h('div', { class: 'whos' }, face(who), h('p', {}, k ? t('yaTurn', K.name(who)) : t('yaStartQ', K.name(who)))), k ? h('b', { class: 'yaword' }, t('yaYes')) : null, msg)));
      const said = h('button', { class: 'btn pri', onclick: () => { K.vib(); k++; k < N ? turn() : finish(); } }, t('yaSaid'));
      const oops = h('button', { class: 'btn yaoops', onclick: () => { K.vib(); msg.textContent = t('yaRetry'); const c = sh.body.querySelector('.yacard'); c.classList.remove('bz'); void c.offsetWidth; c.classList.add('bz'); } }, t('yaOops'));
      sh.foot.replaceChildren(k ? h('div', { style: 'display:grid;grid-template-columns:auto 1fr;gap:8px' }, oops, said) : (said.classList.add('full'), said)); sh.body.scrollTop = 0;
    }
    function real() { // one idea from the pretend day can go on "our list for this year" in the profile
      let by = first; const inp = h('input', { class: 'yainp', maxlength: '80', placeholder: t('yaPh'), 'aria-label': t('yaPh') });
      const chip = who => { const b = h('button', { class: 'chip press', 'aria-pressed': String(by === who), onclick: () => { by = who; for (const c of row.children) c.setAttribute('aria-pressed', String(c === b)); } }, K.name(who)); return b; };
      const row = h('div', { class: 'yawho', role: 'group', 'aria-label': t('yaWhose') }, chip('parent'), chip('teen'));
      const box = h('div', { class: 'yareal' }, h('p', {}, h('b', {}, t('yaReal'))), inp, h('small', {}, t('yaWhose')), row);
      const add = h('button', { class: 'btn full', onclick: () => { const x = inp.value.trim(); if (!x) return inp.focus();
        const P = K.play(); P.bucket = [...(P.bucket || []), { x: x.slice(0, 80), r: by, d: K.todayKey(), done: '' }]; K.savePlay(); K.vib();
        box.replaceChildren(h('p', { class: 'yadone', role: 'status' }, t('yaAdded'))); } }, t('yaAdd'));
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') add.click(); });
      box.append(add); return box;
    }
    function finish() { K.endScreen(sh, g, 20, start, h('div', { class: 'endx' }, arc(N - 1), h('p', { class: 'bigq' }, t('yaEnd')), real(), h('p', { class: 'sec' }, t('yaNote')))); }
    start();
  }

  /* ============ tic-tac-talk: three pieces each (the oldest fades), every cell holds a question for whoever plays there ============ */
  function ttt(K, g) {
    const { h, t, tx } = K, sh = K.shell(g), LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
    let cells, pool, mine, who, heard, lock, grid, svg, status;
    const face = w => { const im = h('img', { alt: '' }); im.src = K.avatar(w); im.style.setProperty('--pc', PCOL[w]); return im; };
    const token = w => w === 'parent' ? s('svg', { class: 'ttk', viewBox: '0 0 40 40', 'aria-hidden': 'true' }, s('circle', { cx: 20, cy: 20, r: 13, pathLength: 1 }))
      : s('svg', { class: 'ttk', viewBox: '0 0 40 40', 'aria-hidden': 'true' }, s('path', { d: 'M9 9 31 31', pathLength: 1 }), s('path', { d: 'M31 9 9 31', pathLength: 1 }));
    const start = () => { const qs = K.shuffle(TTQ); cells = qs.slice(0, 9).map(q => ({ q, who: null })); pool = qs.slice(9); mine = { parent: [], teen: [] }; heard = 0; lock = false; intro(); };
    function intro() {
      sh.body.replaceChildren(h('div', { class: 'wstage ttstage' }, h('div', { class: 'tthero' }, K.art('ttt')), h('h2', {}, tx(g.t)), h('p', { class: 'bigq' }, t('ttHow'))));
      sh.foot.replaceChildren(h('button', { class: 'btn pri full', onclick: () => whoStarts(K, sh, w => { who = w; board(); }) }, t('ttGo'))); sh.body.scrollTop = 0;
    }
    function say(msg, ask) { status.replaceChildren(h('div', { class: 'whos' }, face(who), h('p', { role: 'status' }, msg))); status.style.setProperty('--pc', PCOL[who]); status.classList.toggle('ask', !!ask); }
    function board() {
      svg = s('svg', { class: 'bglines ttlines', viewBox: '0 0 3 3', 'aria-hidden': 'true' });
      grid = h('div', { class: 'ttgrid' }, ...cells.map((c, i) => { const b = h('button', { class: 'ttcell press', style: '--d:' + (i * .04) + 's' }); b.onclick = () => place(i); return b; }), svg);
      status = h('div', { class: 'pmstatus ttstatus' });
      sh.body.replaceChildren(h('div', { class: 'wstage ttstage play' }, status, grid));
      stopBtn(); paint(); turnMsg(); sh.body.scrollTop = 0;
    }
    const stopBtn = () => sh.foot.replaceChildren(h('button', { class: 'btn full', onclick: () => finish(null) }, t('ttStop')));
    const turnMsg = () => say(mine[who].length === 3 ? h('span', {}, t('ttTurn', K.name(who)), h('br'), h('small', {}, t('ttOld'))) : t('ttTurn', K.name(who)));
    function paint() {
      const old = mine[who].length === 3 ? mine[who][0] : -1;
      [...grid.querySelectorAll('.ttcell')].forEach((b, i) => { const c = cells[i];
        b.className = 'ttcell press' + (c.who ? ' on ' + (c.who === 'parent' ? 'p' : 't') : '') + (i === old ? ' old' : '');
        b.style.setProperty('--pc', c.who ? PCOL[c.who] : 'transparent');
        b.replaceChildren(c.who ? token(c.who) : h('span', { class: 'ttq' }, tx(c.q)));
        b.setAttribute('aria-label', c.who ? K.name(c.who) : t('ttCell', tx(c.q))); b.disabled = !!c.who || lock; });
    }
    function place(i) {
      if (lock || cells[i].who) return;
      if (mine[who].length === 3) { const o = mine[who].shift(); pool.push(cells[o].q); cells[o] = { q: pool.shift(), who: null }; }
      cells[i].who = who; mine[who].push(i); heard++; K.vib();
      const line = LINES.find(l => l.every(j => cells[j].who === who)); lock = true; paint();
      if (line) { const X = j => (rtl() ? 2 - j % 3 : j % 3) + .5, Y = j => Math.floor(j / 3) + .5; svg.replaceChildren(s('line', { x1: X(line[0]), y1: Y(line[0]), x2: X(line[2]), y2: Y(line[2]), pathLength: 1 })); grid.classList.add('lit'); }
      say(h('span', {}, line ? h('b', { class: 'ttwin' }, t('ttWin', K.name(who))) : null, line ? h('br') : null, t('ttAnswer', K.name(who)), ' ', h('b', {}, tx(cells[i].q))), true);
      sh.foot.replaceChildren(h('button', { class: 'btn pri full', onclick: () => { if (line) return finish(who); lock = false; who = other(who); stopBtn(); paint(); turnMsg(); } }, t('ttDone')));
      sh.foot.firstChild.focus({ preventScroll: true });
    }
    function finish(winner) {
      K.endScreen(sh, g, 20, start, h('div', { class: 'endx' }, winner ? h('p', { class: 'bigq' }, t('ttWin', K.name(winner))) : null,
        heard ? h('p', {}, t('ttHeard', heard)) : null, h('p', { class: 'bigq' }, t('ttEnd')), h('p', { class: 'sec' }, t('ttNote'))));
    }
    start();
  }

  /* ============ one word each: one sentence written together, one word per turn; the words line up as a glowing ribbon ============ */
  function oneword(K, g) {
    const { h, t, tx } = K, sh = K.shell(g), MIN = 4, MAX = 24; let deck, si, theme, who, words;
    const face = w => { const im = h('img', { alt: '' }); im.src = K.avatar(w); im.style.setProperty('--pc', PCOL[w]); return im; };
    const start = () => { deck = K.shuffle(OWTHEME); si = 0; words = []; intro(); };
    function intro() {
      sh.body.replaceChildren(h('div', { class: 'wstage owstage' }, h('div', { class: 'owhero' }, K.art('oneword')), h('h2', {}, tx(g.t)), h('p', { class: 'bigq' }, t('owHow'))));
      sh.foot.replaceChildren(h('button', { class: 'btn pri full', onclick: pick }, t('owGo'))); sh.body.scrollTop = 0;
    }
    function pick() {
      theme = deck[si % deck.length];
      sh.body.replaceChildren(h('div', { class: 'wstage owstage' }, h('article', { class: 'oqcard owcard' }, h('small', {}, t('owTheme')), h('b', {}, tx(theme)))));
      sh.foot.replaceChildren(h('div', { style: 'display:grid;grid-template-columns:1fr 2fr;gap:8px' }, h('button', { class: 'btn', onclick: () => { si++; pick(); } }, t('owOther')),
        h('button', { class: 'btn pri', onclick: () => whoStarts(K, sh, w => { who = w; words = []; write(); }) }, t('next'))));
      sh.body.scrollTop = 0;
    }
    const ribbon = (fresh) => h('p', { class: 'owribbon' + (words.length ? '' : ' empty'), 'aria-live': 'polite' }, ...(words.length ? words.map((x, i) => h('span', { class: 'oww' + (fresh && i === words.length - 1 ? ' new' : ''), style: '--pc:' + PCOL[x.r] }, x.w)) : [t('owEmpty')]));
    function write(fresh, note) {
      const inp = h('input', { class: 'yainp owinp', maxlength: '20', autocomplete: 'off', placeholder: t('owPh'), 'aria-label': t('owTurn', K.name(who)) });
      const hint = h('small', { class: 'owhint', role: 'status' }, note ? t('owOne') : '');
      const add = () => { const w = inp.value.trim().split(/\s+/)[0] || ''; if (!w) return inp.focus(); const multi = /\s/.test(inp.value.trim());
        words.push({ w: w.slice(0, 20), r: who }); K.vib(); who = other(who); write(true, multi); };
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); add(); } });
      const full = words.length >= MAX;
      sh.body.replaceChildren(h('div', { class: 'wstage owstage' }, h('small', { class: 'owtheme' }, tx(theme)), ribbon(fresh),
        full ? null : h('div', { class: 'owturn', style: '--pc:' + PCOL[who] }, h('div', { class: 'whos' }, face(who), h('p', {}, t('owTurn', K.name(who)))),
          h('div', { class: 'owrow' }, inp, h('button', { class: 'btn pri', onclick: add }, t('owAdd'))), hint),
        words.length ? h('button', { class: 'btn owundo', onclick: () => { const x = words.pop(); who = x.r; write(); } }, t('owUndo')) : null));
      const ready = h('button', { class: 'btn pri full', disabled: words.length < MIN, onclick: finish }, t('owReady'));
      sh.foot.replaceChildren(ready); sh.body.scrollTop = 0;
      if (!full) inp.focus({ preventScroll: true });
    }
    function finish() {
      K.endScreen(sh, g, 20, start, h('div', { class: 'endx' }, h('small', { class: 'owtheme' }, tx(theme)), ribbon(), h('p', { class: 'bigq' }, t('owRead')), h('p', {}, t('owEnd')), h('p', { class: 'sec' }, t('owNote'))));
    }
    start();
  }

  /* ============ shrink the storm: say how big the feeling is, then each slow breath (hold to breathe in, let go to breathe out) shrinks the cloud ============ */
  function storm(K, g) {
    const { h, t, tx } = K, IN = 4, OUT = 5; let size, need, done, tmr = 0, iv = 0;
    const stop = () => { clearTimeout(tmr); clearInterval(iv); tmr = iv = 0; };
    const sh = K.shell(g, stop);
    const sky = lvl => { // lvl from 1 (full storm) to 0 (calm); drawn with own shapes
      const rain = h('div', { class: 'smrain', 'aria-hidden': 'true' }, ...Array.from({ length: 9 }, (_, i) => h('i', { style: `--x:${12 + i * 9.5}%;--d:${(i * .17) % 1}s` })));
      return h('div', { class: 'smsky', style: '--l:' + lvl, 'aria-hidden': 'true' }, h('div', { class: 'smsun' }),
        s('svg', { class: 'smcloud', viewBox: '0 0 200 120' }, s('path', { class: 'smbolt', d: 'M104 70 90 96h12l-8 22 22-32h-12l8-16z' }),
          s('path', { class: 'smshape', d: 'M52 92a26 26 0 0 1-2-52 36 36 0 0 1 68-12 30 30 0 0 1 38 24 22 22 0 0 1-4 40z' })), rain);
    };
    const start = () => { stop(); done = 0; intro(); };
    function intro() {
      sh.body.replaceChildren(h('div', { class: 'wstage smstage' }, h('div', { class: 'smhero' }, K.art('storm')), h('h2', {}, tx(g.t)), h('p', { class: 'bigq' }, t('smHow'))));
      sh.foot.replaceChildren(h('button', { class: 'btn pri full', onclick: askSize }, t('smGo'))); sh.body.scrollTop = 0;
    }
    function askSize() {
      const pick = i => { size = i; need = 3 + i; done = 0; K.vib(); breathe(t('smOk')); };
      sh.body.replaceChildren(h('div', { class: 'wstage smstage' }, h('h2', {}, t('smSizeQ')),
        h('div', { class: 'smsizes' }, ...[0, 1, 2].map(i => h('button', { class: 'smsize press', style: '--z:' + (.55 + i * .22), onclick: () => pick(i) }, h('span', { class: 'smmini', 'aria-hidden': 'true' }, s('svg', { viewBox: '0 0 200 120' }, s('path', { d: 'M52 92a26 26 0 0 1-2-52 36 36 0 0 1 68-12 30 30 0 0 1 38 24 22 22 0 0 1-4 40z' }))), h('b', {}, t('smS' + i)))))));
      sh.foot.replaceChildren(); sh.body.scrollTop = 0;
    }
    function breathe(first) {
      stop(); let state = 'idle', n = 0;
      const lvl = () => 1 - done / need, view = sky(lvl());
      const info = h('p', { class: 'bigq sminfo', role: 'status', 'aria-live': 'polite' }, first ? h('span', {}, first, h('br'), t('smPress')) : t('smPress'));
      const dots = h('div', { class: 'hddots smdots', 'aria-hidden': 'true' }, ...Array.from({ length: need }, (_, j) => h('i', { class: j < done ? 'on' : j === done ? 'cur' : '', style: '--hc:#7FD3FF' })));
      const pad = h('button', { class: 'smpad', 'aria-label': t('smCloud') }, view);
      const down = e => { if (state !== 'idle') return; if (e && e.pointerId != null) { try { pad.setPointerCapture(e.pointerId); } catch (_) {} }
        state = 'hold'; n = IN; pad.classList.add('in'); info.textContent = t('smIn', n); K.vib();
        iv = setInterval(() => { n--; if (n > 0 && state === 'hold') info.textContent = t('smIn', n); }, 1000);
        tmr = setTimeout(() => { if (state !== 'hold') return; clearInterval(iv); state = 'ready'; pad.classList.add('ready'); info.textContent = t('smLet'); K.vib(); }, IN * 1000); };
      const up = () => {
        if (state === 'ready') { state = 'out'; stop(); pad.classList.remove('in', 'ready'); pad.classList.add('out'); info.textContent = t('smOut');
          done++; view.style.setProperty('--l', lvl()); dots.children[done - 1].className = 'on'; if (dots.children[done]) dots.children[done].className = 'cur';
          tmr = setTimeout(() => { pad.classList.remove('out'); if (done >= need) return calm(); state = 'idle'; info.textContent = t('smAgain') + ' ' + t('smPress'); }, OUT * 1000); return; }
        if (state !== 'hold') return; stop(); state = 'idle'; pad.classList.remove('in'); info.textContent = t('smSoon');
      };
      pad.addEventListener('pointerdown', e => { e.preventDefault(); down(e); });
      pad.addEventListener('pointerup', up); pad.addEventListener('pointercancel', up); pad.addEventListener('lostpointercapture', up);
      pad.addEventListener('contextmenu', e => e.preventDefault());
      pad.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); down(); } });
      pad.addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); up(); } });
      sh.body.replaceChildren(h('div', { class: 'wstage smstage' }, pad, dots, info));
      sh.foot.replaceChildren(); sh.body.scrollTop = 0;
    }
    function calm() {
      stop(); const msg = h('p', { class: 'sminfo', role: 'status' });
      const chips = h('div', { class: 'smhelp' }, ...SM_HELP.map(x => { const b = h('button', { class: 'chip press', 'aria-pressed': 'false', onclick: () => { for (const c of chips.children) c.setAttribute('aria-pressed', String(c === b)); msg.textContent = t('smPick'); K.vib(); } }, tx(x)); return b; }));
      sh.body.replaceChildren(h('div', { class: 'wstage smstage' }, sky(0), h('p', { class: 'bigq' }, t('smSmall')), chips, msg));
      sh.foot.replaceChildren(h('button', { class: 'btn pri full', onclick: () => K.endScreen(sh, g, 20, start, h('div', { class: 'endx' }, h('p', { class: 'bigq' }, t('smEnd')), h('p', { class: 'sec' }, t('smNote')))) }, t('done')));
      sh.body.scrollTop = 0;
    }
    start();
  }

  /* ============ pass the orb: tap to hand the orb to the other; it stops at a surprise moment and the holder answers a light question ============ */
  function passorb(K, g) {
    const { h, t, tx } = K, R = 4; let qs, round, holder, tmr = 0, log;
    const stop = () => { clearTimeout(tmr); tmr = 0; };
    const sh = K.shell(g, stop);
    const face = w => { const im = h('img', { alt: '' }); im.src = K.avatar(w); im.style.setProperty('--pc', PCOL[w]); return im; };
    const start = () => { stop(); qs = K.shuffle(TTQ); round = 0; log = []; intro(); };
    function intro() {
      sh.body.replaceChildren(h('div', { class: 'wstage postage' }, h('div', { class: 'pohero' }, K.art('passorb')), h('h2', {}, tx(g.t)), h('p', { class: 'bigq' }, t('poHow'))));
      sh.foot.replaceChildren(h('button', { class: 'btn pri full', onclick: () => whoStarts(K, sh, w => { holder = w; play(); }) }, t('poGo'))); sh.body.scrollTop = 0;
    }
    function play() {
      stop(); const end = w => h('div', { class: 'poend', style: '--pc:' + PCOL[w] }, face(w), h('b', {}, K.name(w)));
      const orb = h('button', { class: 'poorb', 'aria-label': t('poOrb'), disabled: true }, h('i', { 'aria-hidden': 'true' }));
      const track = h('div', { class: 'potrack', 'data-at': holder }, end('parent'), orb, end('teen'));
      const info = h('p', { class: 'bigq poinfo', role: 'status' }, t('poHold', K.name(holder)));
      const card = h('div', { class: 'pocard', hidden: true });
      orb.onclick = () => { holder = other(holder); track.dataset.at = holder; info.textContent = t('poHold', K.name(holder)); orb.classList.remove('hop'); void orb.offsetWidth; orb.classList.add('hop'); };
      const go = h('button', { class: 'btn pri full', onclick: () => { go.disabled = true; orb.disabled = false; track.classList.add('live'); orb.focus({ preventScroll: true });
        tmr = setTimeout(() => { orb.disabled = true; track.classList.remove('live'); track.classList.add('stopped'); K.vib();
          const q = qs[round % qs.length]; log.push({ w: holder, q }); info.textContent = t('poStop', K.name(holder));
          card.hidden = false; card.style.setProperty('--pc', PCOL[holder]); card.replaceChildren(h('small', {}, t('poAsk', K.name(holder))), h('b', {}, tx(q)));
          sh.foot.replaceChildren(h('button', { class: 'btn pri full', onclick: () => { round++; round < R ? play() : finish(); } }, t('poDone'))); sh.foot.firstChild.focus({ preventScroll: true });
        }, 5000 + Math.random() * 7000); } }, t('poStart'));
      sh.body.replaceChildren(h('div', { class: 'wstage postage' }, h('small', { class: 'poround' }, t('poRound', round + 1, R)), track, info, card));
      sh.foot.replaceChildren(go); sh.body.scrollTop = 0;
    }
    function finish() {
      K.endScreen(sh, g, 20, start, h('div', { class: 'endx' }, h('div', { class: 'polog' }, ...log.map(x => h('div', { style: '--pc:' + PCOL[x.w] }, face(x.w), h('span', {}, h('small', {}, K.name(x.w)), h('b', {}, tx(x.q)))))),
        h('p', { class: 'bigq' }, t('poEnd')), h('p', { class: 'sec' }, t('poNote'))));
    }
    start();
  }


  /* ============ leaves on the stream: write a passing thought on a leaf and watch the river carry it away; nothing is saved ============ */
  function leaves(K, g) {
    const { h, t, tx } = K, MIN = 3; let n, who, tms = [];
    const stop = () => { tms.forEach(clearTimeout); tms = []; };
    const sh = K.shell(g, stop);
    const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.hasAttribute('data-still');
    const face = w => { const im = h('img', { alt: '' }); im.src = K.avatar(w); return im; };
    const start = () => { stop(); n = 0; who = 'parent'; intro(); };
    function intro() {
      sh.body.replaceChildren(h('div', { class: 'wstage lvstage lvintro' }, h('div', { class: 'lvhero' }, K.art('leaves')), h('h2', {}, tx(g.t)), h('p', { class: 'bigq' }, t('lvHow'))));
      sh.foot.replaceChildren(h('button', { class: 'btn pri full', onclick: river }, t('lvGo'))); sh.body.scrollTop = 0;
    }
    function river() {
      stop();
      const water = h('div', { class: 'lvriver', 'aria-hidden': 'true' }, h('i', { class: 'lvflow a' }), h('i', { class: 'lvflow b' }), h('i', { class: 'lvflow c' }));
      const info = h('p', { class: 'sec lvinfo', role: 'status', 'aria-live': 'polite' }, t('lvFirst'));
      const inp = h('input', { class: 'gnin lvin', type: 'text', maxlength: '28', enterkeyhint: 'send', placeholder: t('lvPh'), 'aria-label': t('lvAsk') });
      const put = h('button', { class: 'btn pri lvput', disabled: true }, K.ic('sparkle'), t('lvPut'));
      const end = h('button', { class: 'btn pri full', disabled: true, onclick: finish }, t('lvDone'));
      const seg = h('div', { class: 'lvwho', role: 'group', 'aria-label': t('lvWho') }, ...['parent', 'teen'].map(w => {
        const b = h('button', { class: 'press', 'aria-pressed': String(w === who), style: '--pc:' + PCOL[w], onclick: () => { who = w; for (const c of seg.children) c.setAttribute('aria-pressed', String(c === b)); row.style.setProperty('--pc', PCOL[w]); inp.focus({ preventScroll: true }); } }, face(w), h('span', {}, K.name(w)));
        return b; }));
      const row = h('div', { class: 'lvrow gnrow on', style: '--pc:' + PCOL[who] }, inp, put);
      const float = word => {
        const leaf = h('div', { class: 'lvleaf', style: `--pc:${PCOL[who]};--x:${18 + Math.random() * 44}%;--r:${Math.round(Math.random() * 30 - 15)}deg` }, h('span', {}, word));
        water.append(leaf);
        if (still()) { leaf.classList.add('calm'); tms.push(setTimeout(() => leaf.classList.add('gone'), 1800)); tms.push(setTimeout(() => leaf.remove(), 5200)); }
        else tms.push(setTimeout(() => leaf.remove(), 11000));
      };
      const send = () => { const w = inp.value.trim(); if (!w) return; float(w); inp.value = ''; put.disabled = true; n++; K.vib();
        info.textContent = t(n < MIN ? 'lvGoes' : 'lvMore', n); end.disabled = n < MIN; inp.focus({ preventScroll: true }); };
      inp.addEventListener('input', () => { put.disabled = !inp.value.trim(); });
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); send(); } });
      put.onclick = send;
      const ideas = h('div', { class: 'cnsug lvideas' }, ...K.shuffle(LV_IDEAS).slice(0, 5).map(x => h('button', { class: 'press', onclick: () => { inp.value = tx(x); put.disabled = false; inp.focus({ preventScroll: true }); } }, tx(x))));
      sh.body.replaceChildren(h('div', { class: 'wstage lvstage' }, water, seg, row, h('small', { class: 'sec gnhint' }, t('lvIdeas')), ideas, info));
      sh.foot.replaceChildren(end); sh.body.scrollTop = 0;
    }
    function finish() {
      stop();
      K.endScreen(sh, g, 15, start, h('div', { class: 'endx' }, h('div', { class: 'lvriver lvcalm', 'aria-hidden': 'true' }, h('i', { class: 'lvflow a' }), h('i', { class: 'lvflow b' }), h('div', { class: 'lvhero' }, K.art('leaves'))),
        h('p', { class: 'bigq' }, t('lvEnd', n)), h('p', { class: 'sec' }, t('lvNote'))));
    }
    start();
  }

  /* ============ happy categories: a letter is drawn; together find a word for each warm category before the soft timer ends ============ */
  function cats(K, g) {
    const { h, t, tx } = K, SECS = 120, N = 5; let tmr = 0, spin = 0, found, letter, list, left;
    const stop = () => { clearInterval(tmr); clearTimeout(spin); tmr = spin = 0; };
    const sh = K.shell(g, stop);
    const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.hasAttribute('data-still');
    const face = w => { const im = h('img', { alt: '' }); im.src = K.avatar(w); return im; };
    const letters = () => t('hcLetters').split(' ');
    const start = () => { stop(); intro(); };
    function intro() {
      sh.body.replaceChildren(h('div', { class: 'wstage hcstage hcintro' }, h('div', { class: 'hchero' }, K.art('cats')), h('h2', {}, tx(g.t)), h('p', { class: 'bigq' }, t('hcHow'))));
      sh.foot.replaceChildren(h('button', { class: 'btn pri full', onclick: draw }, t('hcGo'))); sh.body.scrollTop = 0;
    }
    function draw() {
      stop(); const L = letters(); letter = L[Math.floor(Math.random() * L.length)];
      list = K.shuffle(HC_CATS).slice(0, N); found = list.map(() => ({ parent: false, teen: false }));
      const orb = h('div', { class: 'hcorb', 'aria-hidden': 'true' }, h('b', {}, L[0]));
      const msg = h('p', { class: 'bigq hcmsg', role: 'status' }, t('hcDrawing'));
      const go = h('button', { class: 'btn pri full', disabled: true, onclick: play }, t('hcStart'));
      sh.body.replaceChildren(h('div', { class: 'wstage hcstage hcdraw' }, orb, msg)); sh.foot.replaceChildren(go); sh.body.scrollTop = 0;
      let k = 0; const hops = still() ? 0 : 14;
      const land = () => { orb.firstChild.textContent = letter; orb.classList.add('won'); msg.textContent = t('hcLetter', letter); go.disabled = false; K.vib(); go.focus({ preventScroll: true }); };
      const hop = () => { if (!orb.isConnected) return; if (k >= hops) return land(); k++; orb.firstChild.textContent = L[Math.floor(Math.random() * L.length)]; orb.classList.remove('tick'); void orb.offsetWidth; orb.classList.add('tick'); spin = setTimeout(hop, 50 * Math.pow(1.18, k)); };
      hops ? (spin = setTimeout(hop, 200)) : land();
    }
    function play() {
      stop(); left = SECS;
      const ring = h('div', { class: 'hcring', style: '--p:1', 'aria-hidden': 'true' }, h('b', {}, letter));
      const clock = h('small', { class: 'hcclock', 'aria-live': 'off' }, t('hcLeft', left));
      const end = h('button', { class: 'btn pri full', onclick: finish }, t('hcDone'));
      const cards = list.map((c, i) => {
        const btn = w => { const b = h('button', { class: 'hcwho press', 'aria-pressed': 'false', style: '--pc:' + PCOL[w], 'aria-label': t('hcFound', K.name(w), tx(c)) }, face(w), K.ic('check'));
          b.onclick = () => { found[i][w] = !found[i][w]; b.setAttribute('aria-pressed', String(found[i][w])); card.classList.toggle('both', found[i].parent && found[i].teen); card.classList.toggle('one', found[i].parent !== found[i].teen); if (found[i][w]) K.vib(); paint(); };
          return b; };
        const card = h('div', { class: 'hccard' }, h('span', { class: 'hccat' }, h('b', {}, tx(c))), h('span', { class: 'hcbtns' }, btn('parent'), btn('teen')));
        return card; });
      const count = h('p', { class: 'sec hccount', role: 'status' });
      const paint = () => { const n = found.reduce((a, f) => a + f.parent + f.teen, 0); count.textContent = n ? t('hcCount', n) : t('hcTap'); };
      sh.body.replaceChildren(h('div', { class: 'wstage hcstage' }, h('div', { class: 'hctop' }, ring, h('div', {}, h('b', {}, t('hcLetter', letter)), clock)), h('div', { class: 'hccards' }, ...cards), count));
      sh.foot.replaceChildren(end); paint(); sh.body.scrollTop = 0;
      tmr = setInterval(() => { left--; ring.style.setProperty('--p', (left / SECS).toFixed(3)); clock.textContent = left > 0 ? t('hcLeft', left) : t('hcTime');
        if (left === 10) ring.classList.add('low'); if (left <= 0) { clearInterval(tmr); tmr = 0; ring.classList.add('over'); K.vib(); end.textContent = t('hcSee'); } }, 1000);
    }
    function finish() {
      stop(); const n = found.reduce((a, f) => a + f.parent + f.teen, 0), both = found.filter(f => f.parent && f.teen).length;
      K.endScreen(sh, g, 15, draw, h('div', { class: 'endx' }, h('div', { class: 'hcring hcbig over', style: '--p:1', 'aria-hidden': 'true' }, h('b', {}, letter)),
        h('ul', { class: 'hcsum' }, ...list.map((c, i) => h('li', { class: found[i].parent && found[i].teen ? 'both' : found[i].parent || found[i].teen ? 'one' : '' }, h('span', {}, tx(c)), h('span', { class: 'hcdots' }, ...['parent', 'teen'].map(w => found[i][w] ? face(w) : h('i', { 'aria-hidden': 'true' })))))),
        h('p', { class: 'bigq' }, n ? t('hcEnd', n, both) : t('hcEnd0')), h('p', { class: 'sec' }, t('hcNote'))));
    }
    start();
  }

  /* ============ rose, bud, thorn: an evening check-in; a small plant grows a rose, thorns and a bud as both answer; nothing is saved ============ */
  function rose(K, g) {
    const { h, t, tx } = K, sh = K.shell(g), STEPS = ['rose', 'thorn', 'bud'], COL = { rose: '#FF6F91', thorn: '#9BD36A', bud: '#FFC56B' };
    const face = w => { const im = h('img', { alt: '' }); im.src = K.avatar(w); return im; };
    const plant = k => s('svg', { class: 'rbplant', viewBox: '0 0 160 220', 'data-k': String(k), 'aria-hidden': 'true' },
      s('ellipse', { class: 'rbpot', cx: '80', cy: '206', rx: '46', ry: '9' }),
      s('path', { class: 'rbstem', d: 'M80 204C78 170 86 140 80 108 76 86 82 66 80 52', pathLength: '1' }),
      s('path', { class: 'rbleaf', d: 'M80 150c-18-2-30-12-34-24 16-2 30 6 34 24z' }), s('path', { class: 'rbleaf r', d: 'M81 128c16-4 28-14 30-26-16 0-28 8-30 26z' }),
      s('g', { class: 'rbthorns' }, s('path', { d: 'M79 176l-9-4 9-3z' }), s('path', { d: 'M82 160l9-3-9-4z' }), s('path', { d: 'M78 118l-9-4 9-3z' }), s('path', { d: 'M82 96l9-3-9-4z' })),
      s('g', { class: 'rbrose' }, ...[0, 72, 144, 216, 288].map(a => s('ellipse', { cx: '80', cy: '34', rx: '13', ry: '20', transform: `rotate(${a} 80 46)` })), s('circle', { class: 'rbcore', cx: '80', cy: '46', r: '10' })),
      s('g', { class: 'rbbud' }, s('path', { class: 'rbbudleaf', d: 'M80 120c12-8 26-8 34-2-8 8-20 9-34 2z' }), s('path', { class: 'rbbudhead', d: 'M114 120c9-12 7-30-6-40-11 12-11 28 6 40z' }), s('path', { class: 'rbbudleaf', d: 'M114 120c-8-4-12-12-10-20 6 4 10 12 10 20z' })));
    const start = () => intro();
    function intro() {
      sh.body.replaceChildren(h('div', { class: 'wstage rbstage rbintro' }, h('div', { class: 'rbhero' }, K.art('rose')), h('h2', {}, tx(g.t)), h('p', { class: 'bigq' }, t('rbHow'))));
      sh.foot.replaceChildren(h('button', { class: 'btn pri full', onclick: () => step(0) }, t('rbGo'))); sh.body.scrollTop = 0;
    }
    function step(k) {
      const key = STEPS[k], said = { parent: false, teen: false };
      const go = h('button', { class: 'btn pri full', disabled: true, onclick: () => k < 2 ? step(k + 1) : finish() }, t(k < 2 ? 'next' : 'rbSee'));
      const info = h('p', { class: 'sec rbinfo', role: 'status' }, t('rbTap'));
      const who = w => { const b = h('button', { class: 'rbwho press', 'aria-pressed': 'false', style: '--pc:' + PCOL[w] }, face(w), h('span', {}, K.name(w)), K.ic('check'));
        b.onclick = () => { said[w] = !said[w]; b.setAttribute('aria-pressed', String(said[w])); if (said[w]) K.vib(); const ok = said.parent && said.teen; go.disabled = !ok; info.textContent = ok ? t('rbGrow') : t('rbTap'); view.dataset.k = String(ok ? k + 1 : k); };
        return b; };
      const view = plant(k);
      sh.body.replaceChildren(h('div', { class: 'wstage rbstage', style: '--rc:' + COL[key] },
        h('div', { class: 'ghd' }, h('b', {}, t('rbStep', k + 1)), h('h2', {}, t('rb_' + key))), h('p', { class: 'bigq rbq' }, t('rbQ_' + key)),
        h('div', { class: 'rbgarden' }, view), h('div', { class: 'rbwhos' }, who('parent'), who('teen')),
        h('small', { class: 'sec rbhelp' }, t('rbHelp_' + key)), info));
      sh.foot.replaceChildren(go); sh.body.scrollTop = 0;
    }
    function finish() {
      K.endScreen(sh, g, 15, start, h('div', { class: 'endx' }, h('div', { class: 'rbgarden rbdone' }, plant(3)),
        h('p', { class: 'bigq' }, t('rbEnd')), h('p', { class: 'sec' }, t('rbNote'))));
    }
    start();
  }

  /* ============ draw it, guess it: one draws a secret word with glowing lines, the other guesses from four; then swap ============ */
  function drawit(K, g) {
    const { h, t, tx } = K, R = 4, SECS = 60; let deck, round, drawer, log, tmr = 0;
    const stop = () => { clearInterval(tmr); tmr = 0; };
    const sh = K.shell(g, stop);
    const face = w => { const im = h('img', { alt: '' }); im.src = K.avatar(w); im.style.setProperty('--pc', PCOL[w]); return im; };
    const col = w => getComputedStyle(document.documentElement).getPropertyValue(w === 'parent' ? '--pp' : '--pt').trim() || '#7FE3D0';
    const start = () => { stop(); deck = K.shuffle(DR_WORDS); round = 0; log = []; intro(); };
    function intro() {
      sh.body.replaceChildren(h('div', { class: 'wstage drstage drintro' }, h('div', { class: 'drhero' }, K.art('drawit')), h('h2', {}, tx(g.t)), h('p', { class: 'bigq' }, t('drHow'))));
      sh.foot.replaceChildren(h('button', { class: 'btn pri full', onclick: () => whoStarts(K, sh, w => { drawer = w; secret(); }) }, t('drGo'))); sh.body.scrollTop = 0;
    }
    function secret() {
      stop(); const word = deck[round % deck.length], guesser = other(drawer);
      const card = h('button', { class: 'drsecret press', 'aria-label': t('drPeek') }, h('span', { class: 'drq', 'aria-hidden': 'true' }, '?'), h('small', {}, t('drPeek')));
      const go = h('button', { class: 'btn pri full', disabled: true, onclick: () => draw(word) }, t('drStart'));
      card.onclick = () => { card.classList.add('open'); card.replaceChildren(h('small', {}, t('drYour')), h('b', {}, tx(word))); card.disabled = true; go.disabled = false; K.vib(); };
      sh.body.replaceChildren(h('div', { class: 'wstage drstage' }, h('small', { class: 'poround' }, t('poRound', round + 1, R)),
        h('div', { class: 'drturn', style: '--pc:' + PCOL[drawer] }, face(drawer), h('p', { class: 'bigq' }, t('drOnly', K.name(drawer), K.name(guesser)))), card));
      sh.foot.replaceChildren(go); sh.body.scrollTop = 0;
    }
    function draw(word) {
      stop(); const strokes = [], C = col(drawer); let size = 0, left = SECS, cur = null;
      const cv = h('canvas', { class: 'drcv', role: 'img', 'aria-label': t('drArea') }), c = cv.getContext('2d');
      const line = st => { if (st.length < 2) return; c.beginPath(); c.moveTo(st[0][0] * size, st[0][1] * size); for (const p of st.slice(1)) c.lineTo(p[0] * size, p[1] * size); c.stroke(); };
      const paint = () => { c.clearRect(0, 0, size, size); c.lineCap = c.lineJoin = 'round'; c.strokeStyle = C; c.lineWidth = size / 70; c.shadowColor = C; c.shadowBlur = size / 40; strokes.forEach(line); };
      const fit = () => { const n = Math.round(cv.clientWidth * Math.min(devicePixelRatio || 1, 2)); if (n && n !== size) { size = cv.width = cv.height = n; paint(); } };
      new ResizeObserver(fit).observe(cv);
      const at = e => { const b = cv.getBoundingClientRect(); return [(e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height]; };
      const sync = () => { undo.disabled = clear.disabled = !strokes.length; };
      drag(cv, e => { if (cur) return false; e.preventDefault(); cur = [at(e)]; strokes.push(cur); },
        e => { const evs = e.getCoalescedEvents && e.getCoalescedEvents().length ? e.getCoalescedEvents() : [e]; for (const x of evs) { const q = at(x), l = cur[cur.length - 1]; if (Math.hypot(q[0] - l[0], q[1] - l[1]) > .004) cur.push(q); } paint(); },
        () => { if (cur && cur.length < 2) strokes.pop(); cur = null; paint(); sync(); });
      const undo = h('button', { class: 'btn', onclick: () => { strokes.pop(); paint(); sync(); } }, t('mdUndo')), clear = h('button', { class: 'btn', onclick: () => { strokes.length = 0; paint(); sync(); } }, t('mdClear'));
      const clock = h('div', { class: 'drclock', style: '--p:1', 'aria-hidden': 'true' }, h('b', {}, String(left)));
      const go = h('button', { class: 'btn pri full', onclick: () => guess(word, cv) }, t('drReady'));
      sh.body.replaceChildren(h('div', { class: 'wstage drstage' }, h('div', { class: 'drtop', style: '--pc:' + PCOL[drawer] }, face(drawer), h('p', {}, t('drDraw', K.name(drawer))), clock),
        h('div', { class: 'drpad' }, cv), h('p', { class: 'sec drhint' }, t('drRule')), h('div', { class: 'mact' }, undo, clear)));
      sh.foot.replaceChildren(go); sync(); fit(); sh.body.scrollTop = 0;
      tmr = setInterval(() => { left--; clock.style.setProperty('--p', (left / SECS).toFixed(3)); clock.firstChild.textContent = String(Math.max(left, 0)); if (left <= 10) clock.classList.add('low');
        if (left <= 0) { stop(); K.vib(); guess(word, cv); } }, 1000);
    }
    function guess(word, cv) {
      stop(); const guesser = other(drawer), opts = K.shuffle([word, ...K.shuffle(DR_WORDS.filter(w => w !== word)).slice(0, 3)]);
      const info = h('p', { class: 'bigq drinfo', role: 'status' }, t('drWhich', K.name(guesser)));
      const next = h('button', { class: 'btn pri full', onclick: () => { round++; if (round < R) { drawer = guesser; secret(); } else finish(); } }, t(round + 1 < R ? 'drNext' : 'drEndBtn'));
      const grid = h('div', { class: 'drchoices' }, ...opts.map(w => { const b = h('button', { class: 'chip press drchoice', onclick: () => {
        const ok = w === word; for (const x of grid.children) { x.disabled = true; if (x._w === word) x.classList.add('right'); } if (!ok) b.classList.add('miss');
        log.push({ d: drawer, w: word, ok }); K.vib();
        info.replaceChildren(h('b', {}, ok ? t('drYes') : t('drNo', tx(word))), h('br'), t('drTalk', K.name(drawer)));
        sh.foot.replaceChildren(next); next.focus({ preventScroll: true }); } }, tx(w)); b._w = w; return b; }));
      cv.classList.add('done');
      sh.body.replaceChildren(h('div', { class: 'wstage drstage' }, h('div', { class: 'drpad small' }, cv), info, grid));
      sh.foot.replaceChildren(); sh.body.scrollTop = 0;
    }
    function finish() {
      const n = log.filter(x => x.ok).length;
      K.endScreen(sh, g, 20, start, h('div', { class: 'endx' }, h('div', { class: 'polog' }, ...log.map(x => h('div', { style: '--pc:' + PCOL[x.d] }, face(x.d), h('span', {}, h('small', {}, K.name(x.d) + (x.ok ? ' ✓' : '')), h('b', {}, tx(x.w)))))),
        h('p', { class: 'bigq' }, t('drEnd', n, R)), h('p', { class: 'sec' }, t('drNote'))));
    }
    start();
  }

  /* ============ mirror me: one leads a glowing dot on the top half, the other mirrors it on the bottom half; the closer, the brighter ============ */
  function mirror(K, g) {
    const { h, t, tx } = K, R = 2, SECS = 20; let round, leader, scores, raf = 0, tmr = 0;
    const stop = () => { cancelAnimationFrame(raf); clearInterval(tmr); raf = tmr = 0; };
    const sh = K.shell(g, stop);
    const face = w => { const im = h('img', { alt: '' }); im.src = K.avatar(w); im.style.setProperty('--pc', PCOL[w]); return im; };
    const col = w => getComputedStyle(document.documentElement).getPropertyValue(w === 'parent' ? '--pp' : '--pt').trim() || '#7FE3D0';
    const start = () => { stop(); round = 0; scores = []; intro(); };
    function intro() {
      sh.body.replaceChildren(h('div', { class: 'wstage mrstage mrintro' }, h('div', { class: 'mrhero' }, K.art('mirror')), h('h2', {}, tx(g.t)), h('p', { class: 'bigq' }, t('mrHow'))));
      sh.foot.replaceChildren(h('button', { class: 'btn pri full', onclick: () => whoStarts(K, sh, w => { leader = w; ready(); }) }, t('mrGo'))); sh.body.scrollTop = 0;
    }
    function ready() {
      stop(); const fol = other(leader);
      sh.body.replaceChildren(h('div', { class: 'wstage mrstage' }, h('small', { class: 'poround' }, t('poRound', round + 1, R)),
        h('div', { class: 'mrroles' }, h('div', { style: '--pc:' + PCOL[leader] }, face(leader), h('b', {}, K.name(leader)), h('small', {}, t('mrLead'))),
          h('div', { style: '--pc:' + PCOL[fol] }, face(fol), h('b', {}, K.name(fol)), h('small', {}, t('mrFollow')))),
        h('p', { class: 'bigq' }, t('mrReady', K.name(leader), K.name(fol)))));
      sh.foot.replaceChildren(h('button', { class: 'btn pri full', onclick: play }, t('mrStart'))); sh.body.scrollTop = 0;
    }
    function play() {
      stop(); const fol = other(leader), CL = col(leader), CF = col(fol), still = matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.hasAttribute('data-still');
      const cv = h('canvas', { class: 'mrcv', role: 'img', 'aria-label': t('mrArea') }), c = cv.getContext('2d');
      let W = 0, H = 0, dpr = Math.min(devicePixelRatio || 1, 2), left = SECS, glow = 0, sum = 0, n = 0;
      const pts = { lead: null, fol: null }, trails = { lead: [], fol: [] }, owner = new Map();
      const fit = () => { const w = Math.round(cv.clientWidth * dpr), hh = Math.round(cv.clientHeight * dpr); if (w && (w !== W || hh !== H)) { W = cv.width = w; H = cv.height = hh; } };
      new ResizeObserver(fit).observe(cv);
      const at = e => { const b = cv.getBoundingClientRect(); return [(e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height]; };
      const put = (id, p) => { const k = owner.get(id); if (!k) return; const q = k === 'lead' ? [p[0], Math.min(p[1], .5)] : [p[0], Math.max(p[1], .5)]; pts[k] = q; trails[k].push(q); if (trails[k].length > (still ? 6 : 24)) trails[k].shift(); };
      cv.addEventListener('pointerdown', e => { e.preventDefault(); const p = at(e), k = p[1] < .5 ? 'lead' : 'fol'; if ([...owner.values()].includes(k)) return; owner.set(e.pointerId, k); try { cv.setPointerCapture(e.pointerId); } catch (_) {} put(e.pointerId, p); });
      cv.addEventListener('pointermove', e => { if (owner.has(e.pointerId)) put(e.pointerId, at(e)); });
      const lift = e => { const k = owner.get(e.pointerId); if (!k) return; owner.delete(e.pointerId); pts[k] = null; };
      cv.addEventListener('pointerup', lift); cv.addEventListener('pointercancel', lift);
      const dot = (p, C, r, a) => { c.globalAlpha = a; c.fillStyle = C; c.shadowColor = C; c.shadowBlur = r * 2; c.beginPath(); c.arc(p[0] * W, p[1] * H, r, 0, 7); c.fill(); };
      const frame = () => {
        if (!cv.isConnected) return; fit(); c.clearRect(0, 0, W, H);
        let close = 0; const L = pts.lead, F = pts.fol;
        if (L && F) { const mx = L[0], my = 1 - L[1]; close = Math.max(0, 1 - Math.hypot((F[0] - mx) * 1.4, (F[1] - my) * 2) / .5); sum += close; n++; }
        const now = performance.now(), dt = Math.min(.25, (now - (frame.t || now)) / 1000); frame.t = now; glow += (close - glow) * Math.min(1, dt * 4);
        c.globalAlpha = .5; c.strokeStyle = 'rgba(200,240,255,.35)'; c.setLineDash([6 * dpr, 8 * dpr]); c.lineWidth = dpr; c.shadowBlur = 0; c.beginPath(); c.moveTo(0, H / 2); c.lineTo(W, H / 2); c.stroke(); c.setLineDash([]);
        const R0 = Math.min(W, H) * (.05 + glow * .09), g2 = c.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, R0 * 3);
        g2.addColorStop(0, `rgba(255,240,190,${.25 + glow * .75})`); g2.addColorStop(1, 'rgba(255,200,120,0)'); c.globalAlpha = 1; c.shadowBlur = 0; c.fillStyle = g2; c.beginPath(); c.arc(W / 2, H / 2, R0 * 3, 0, 7); c.fill();
        if (L) dot([L[0], 1 - L[1]], CL, 16 * dpr, .18);
        for (const k of ['lead', 'fol']) trails[k].forEach((p, i, a) => dot(p, k === 'lead' ? CL : CF, (3 + 7 * i / a.length) * dpr, .15 + .6 * i / a.length));
        if (L) dot(L, CL, 12 * dpr, 1); if (F) dot(F, CF, 12 * dpr, 1); c.globalAlpha = 1;
        meter.style.setProperty('--g', glow.toFixed(3)); raf = requestAnimationFrame(frame);
      };
      const clock = h('b', { class: 'mrclock' }, String(left)), meter = h('div', { class: 'mrmeter', style: '--g:0', 'aria-hidden': 'true' }, h('i'));
      const tip = h('p', { class: 'sec mrtip', role: 'status' }, t('mrTip'));
      sh.body.replaceChildren(h('div', { class: 'wstage mrstage mrplay' },
        h('div', { class: 'mrbar' }, h('span', { style: '--pc:' + PCOL[leader] }, face(leader), t('mrLead')), clock, h('span', { style: '--pc:' + PCOL[fol] }, face(fol), t('mrFollow'))),
        h('div', { class: 'mrpad' }, h('small', { class: 'mrlab mrt' }, K.name(leader)), cv, h('small', { class: 'mrlab mrb' }, K.name(fol))), meter, tip));
      sh.foot.replaceChildren(); fit(); sh.body.scrollTop = 0; raf = requestAnimationFrame(frame);
      tmr = setInterval(() => { left--; clock.textContent = String(Math.max(left, 0)); if (left > 0) return;
        stop(); K.vib(); const pct = n ? Math.round(sum / n * 100) : 0, kind = pct >= 60 ? 'mrGreat' : pct >= 30 ? 'mrGood' : 'mrTry'; scores.push({ l: leader, kind });
        tip.textContent = t(kind);
        sh.foot.replaceChildren(h('button', { class: 'btn pri full', onclick: () => { round++; if (round < R) { leader = fol; ready(); } else finish(); } }, t(round + 1 < R ? 'mrSwap' : 'drEndBtn'))); }, 1000);
    }
    function finish() {
      K.endScreen(sh, g, 20, start, h('div', { class: 'endx' }, h('div', { class: 'polog' }, ...scores.map(x => h('div', { style: '--pc:' + PCOL[x.l] }, face(x.l), h('span', {}, h('small', {}, t('mrLedBy', K.name(x.l))), h('b', {}, t(x.kind)))))),
        h('p', { class: 'bigq' }, t('mrEnd')), h('p', { class: 'sec' }, t('mrNote'))));
    }
    start();
  }
  /* ============ two hands, one light: a co-op maze; one moves the light left and right, the other up and down ============ */
  function duo(K, g) {
    const { h, t, tx } = K, SIZES = [[5, 6], [6, 8], [7, 9]], N = 1, E = 2, S = 4, Wd = 8;
    let lvl, sideH, log, keyOn = null;
    const stop = () => { if (keyOn) { removeEventListener('keydown', keyOn); keyOn = null; } };
    const sh = K.shell(g, stop);
    const face = w => { const im = h('img', { alt: '' }); im.src = K.avatar(w); im.style.setProperty('--pc', PCOL[w]); return im; };
    const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.hasAttribute('data-still');
    /* a perfect maze (one way between any two cells) by a random depth-first walk; walls[i] holds the sides that are closed */
    function maze(C, R) {
      const walls = Array(C * R).fill(N | E | S | Wd), seen = Array(C * R).fill(false), st = [0]; seen[0] = true;
      const D = [[0, -1, N, S], [1, 0, E, Wd], [0, 1, S, N], [-1, 0, Wd, E]];
      while (st.length) {
        const i = st[st.length - 1], x = i % C, y = (i / C) | 0;
        const nb = D.filter(([dx, dy]) => { const a = x + dx, b = y + dy; return a >= 0 && b >= 0 && a < C && b < R && !seen[b * C + a]; });
        if (!nb.length) { st.pop(); continue; }
        const [dx, dy, w1, w2] = nb[(Math.random() * nb.length) | 0], j = (y + dy) * C + x + dx;
        walls[i] &= ~w1; walls[j] &= ~w2; seen[j] = true; st.push(j);
      }
      return walls;
    }
    const start = () => { stop(); lvl = 0; log = []; intro(); };
    function intro() {
      sh.body.replaceChildren(h('div', { class: 'wstage dustage duintro' }, h('div', { class: 'duhero' }, K.art('duo')), h('h2', {}, tx(g.t)), h('p', { class: 'bigq' }, t('duHow'))));
      sh.foot.replaceChildren(h('button', { class: 'btn pri full', onclick: () => whoStarts(K, sh, w => { sideH = w; play(); }) }, t('duGo'))); sh.body.scrollTop = 0;
    }
    function play() {
      stop(); const [C, R] = SIZES[lvl], walls = maze(C, R), sideV = other(sideH), U = 10, goal = C * R - 1;
      let pos = 0, moving = false, done = false; const lit = new Set([0]);
      const svg = s('svg', { viewBox: `-2 -2 ${C * U + 4} ${R * U + 4}`, class: 'dusvg', role: 'img', 'aria-label': t('duArea') });
      const trail = s('g', { class: 'dutrail' });
      const wl = s('path', { class: 'duwall', d: (() => { let d = ''; for (let i = 0; i < C * R; i++) { const x = (i % C) * U, y = ((i / C) | 0) * U, w = walls[i];
        if (w & N) d += `M${x} ${y}h${U}`; if (w & Wd) d += `M${x} ${y}v${U}`; if ((w & E) && i % C === C - 1) d += `M${x + U} ${y}v${U}`; if ((w & S) && ((i / C) | 0) === R - 1) d += `M${x} ${y + U}h${U}`; } return d; })() });
      const gx = (goal % C) * U + U / 2, gy = ((goal / C) | 0) * U + U / 2;
      const home = s('g', { class: 'duhome', transform: `translate(${gx} ${gy})` }, s('circle', { r: '4.2', class: 'duhalo' }), s('path', { d: 'M-2.6 .4 0-2.2 2.6 .4V2.6H-2.6Z', class: 'duhouse' }));
      const orb = s('g', { class: 'duorb' }, s('circle', { r: '3.6', class: 'duglow' }), s('circle', { r: '2.2', class: 'ducore' }));
      svg.append(trail, wl, home, orb);
      const place = () => { orb.setAttribute('transform', `translate(${(pos % C) * U + U / 2} ${((pos / C) | 0) * U + U / 2})`); };
      const dot = i => trail.append(s('circle', { cx: String((i % C) * U + U / 2), cy: String(((i / C) | 0) * U + U / 2), r: '1.1' }));
      const tip = h('p', { class: 'sec dutip', role: 'status' }, t('duTip'));
      const move = (dir, who) => {
        if (done || moving) return; const x = pos % C, y = (pos / C) | 0, M = { L: [Wd, -1, 0], R: [E, 1, 0], U: [N, 0, -1], D: [S, 0, 1] }[dir];
        if (walls[pos] & M[0]) { orb.classList.remove('bump'); void orb.getBBox(); orb.classList.add('bump'); K.vib(); tip.textContent = t('duWall'); return; }
        pos = (y + M[2]) * C + x + M[1]; place(); if (!lit.has(pos)) { lit.add(pos); dot(pos); } tip.textContent = t('duTip');
        if (!still()) { moving = true; setTimeout(() => { moving = false; }, 130); }
        if (pos === goal) win();
      };
      const btn = (dir, who, lab, d) => h('button', { class: 'dubtn press', style: '--pc:' + PCOL[who], 'aria-label': t(lab), onclick: () => move(dir, who) }, h('span', { html: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>` }));
      const pad = (who, kind) => h('div', { class: 'dupad', style: '--pc:' + PCOL[who] }, h('div', { class: 'duwho' }, face(who), h('b', {}, K.name(who)), h('small', {}, t(kind === 'h' ? 'duSideH' : 'duSideV'))),
        h('div', { class: 'dukeys' }, ...(kind === 'h' ? [btn('L', who, 'duL', 'M15 5 8 12l7 7'), btn('R', who, 'duR', 'M9 5l7 7-7 7')] : [btn('U', who, 'duU', 'M5 15l7-7 7 7'), btn('D', who, 'duD', 'M5 9l7 7 7-7')])));
      sh.body.replaceChildren(h('div', { class: 'wstage dustage duplay' }, h('small', { class: 'poround' }, t('duLevel', lvl + 1, SIZES.length)),
        h('div', { class: 'dubox', dir: 'ltr' }, svg), tip, h('div', { class: 'dupads', dir: 'ltr' }, pad(sideH, 'h'), pad(sideV, 'v'))));
      sh.foot.replaceChildren(); sh.body.scrollTop = 0; place();
      keyOn = e => { const k = { ArrowLeft: 'L', ArrowRight: 'R', ArrowUp: 'U', ArrowDown: 'D' }[e.key]; if (!k || !svg.isConnected) return; e.preventDefault(); move(k, k === 'L' || k === 'R' ? sideH : sideV); };
      addEventListener('keydown', keyOn);
      function win() {
        done = true; stop(); K.vib(); svg.classList.add('won'); svg.closest('.duplay').classList.add('won'); log.push({ h: sideH, v: sideV });
        tip.textContent = t('duHome'); const q = h('div', { class: 'duq' }, h('b', {}, t('duHome')), h('p', { class: 'bigq' }, t('duQ' + (lvl % 3))));
        setTimeout(() => { if (!svg.isConnected) return; tip.replaceWith(q);
          sh.foot.replaceChildren(h('button', { class: 'btn pri full', onclick: () => { lvl++; if (lvl < SIZES.length) { sideH = sideV; play(); } else finish(); } }, t(lvl + 1 < SIZES.length ? 'duNext' : 'drEndBtn'))); }, still() ? 0 : 700);
      }
    }
    function finish() {
      K.endScreen(sh, g, 20, start, h('div', { class: 'endx' }, h('div', { class: 'polog' }, ...log.map((x, i) => h('div', { style: '--pc:' + PCOL[x.h] }, face(x.h), h('span', {}, h('small', {}, t('duLevel', i + 1, SIZES.length)), h('b', { class: 'duwhoh' }, h('span', { role: 'img', 'aria-label': t('duSideH') }, '↔'), h('bdi', {}, K.name(x.h)), h('span', { role: 'img', 'aria-label': t('duSideV') }, '↕'), h('bdi', {}, K.name(x.v))))))),
        h('p', { class: 'bigq' }, t('duEnd')), h('p', { class: 'sec' }, t('mrNote'))));
    }
    start();
  }
  /* ============ choose the path together: a short story with three forks; both pick, and when they differ they talk and choose together ============ */
  function fork(K, g) {
    const { h, t, tx } = K, sh = K.shell(g);
    let story, step, picks, path;
    const face = w => { const im = h('img', { alt: '' }); im.src = K.avatar(w); return im; };
    const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.hasAttribute('data-still');
    /* the road so far: one fork per step, the chosen branch glows, the other stays a faint dashed line */
    const road = () => { const X = i => 14 + i * 62, Y = c => c === 'a' ? 10 : 34; let y = 22;
      const svg = s('svg', { viewBox: '0 0 214 44', class: 'fkroad', 'aria-hidden': 'true' });
      for (let i = 0; i < 3; i++) { const x0 = X(i), x1 = X(i) + 62, c = path[i];
        ['a', 'b'].forEach(k => svg.append(s('path', { d: `M${x0} ${y}C${x0 + 30} ${y} ${x1 - 30} ${Y(k)} ${x1} ${Y(k)}`, class: c === k ? 'on' : c ? 'off' : i === step ? 'next' : 'off' })));
        svg.append(s('circle', { cx: String(x0), cy: String(y), r: '4', class: i < step || c ? 'done' : i === step ? 'now' : '' })); if (c) y = Y(c); else break; }
      if (path.length === 3) svg.append(s('circle', { cx: String(X(3)), cy: String(y), r: '5', class: 'end' }));
      if (rtl()) svg.style.transform = 'scaleX(-1)'; return svg; };
    const start = () => { path = []; step = 0; choose(); };
    function choose() {
      const card = (st, i) => h('button', { class: 'fkpick press', style: `--fc:${['#FFB86B', '#7FD6FF'][i]}`, onclick: () => { story = st; begin(); } }, h('b', {}, tx(st.t)), h('span', {}, tx(st.s)));
      sh.body.replaceChildren(h('div', { class: 'wstage fkstage fkintro' }, h('div', { class: 'fkhero' }, K.art('fork')), h('h2', {}, tx(g.t)), h('p', { class: 'bigq' }, t('fkHow')),
        h('div', { class: 'fkpicks' }, ...FK_STORIES.map(card))));
      sh.foot.replaceChildren(); sh.body.scrollTop = 0;
    }
    function begin() { path = []; step = 0; scene(tx(story.intro)); }
    function scene(lead) {
      const f = story.forks[step]; picks = { parent: null, teen: null };
      const msg = h('p', { class: 'fkmsg', role: 'status' }, t('fkBoth'));
      const opts = ['a', 'b'].map(k => {
        const tog = who => h('button', { class: 'fkme', style: '--pc:' + PCOL[who], 'aria-pressed': 'false', 'aria-label': t('fkMine', K.name(who)), onclick: e => { e.stopPropagation(); pick(who, k); } }, face(who));
        return h('div', { class: 'fkopt', 'data-k': k }, h('p', {}, tx(f[k][0])), h('div', { class: 'fkmes' }, tog('parent'), tog('teen')));
      });
      const box = h('div', { class: 'fkopts' }, ...opts);
      function paint() { opts.forEach(o => o.querySelectorAll('.fkme').forEach((b, j) => { const who = j ? 'teen' : 'parent'; b.setAttribute('aria-pressed', String(picks[who] === o.dataset.k)); })); }
      function pick(who, k) {
        if (box.classList.contains('locked')) return; picks[who] = k; paint();
        if (!picks.parent || !picks.teen) { msg.textContent = t('fkWait', K.name(picks.parent ? 'teen' : 'parent')); return; }
        if (picks.parent === picks.teen) { lock(k); msg.textContent = t('fkSame'); K.vib(); setTimeout(() => go(k), still() ? 200 : 900); return; }
        /* they differ: each says why, then one tap on a card chooses for both */
        box.classList.add('differ'); msg.textContent = t('fkDiffer');
        opts.forEach(o => { o.setAttribute('role', 'button'); o.setAttribute('tabindex', '0'); o.setAttribute('aria-label', t('fkTogether') + K.col() + ' ' + o.querySelector('p').textContent);
          const both = () => { if (box.classList.contains('locked')) return; lock(o.dataset.k); picks.parent = picks.teen = o.dataset.k; paint(); msg.textContent = t('fkAgreed'); setTimeout(() => go(o.dataset.k), still() ? 200 : 700); };
          o.onclick = both; o.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); both(); } }; });
      }
      function lock(k) { box.classList.add('locked'); opts.forEach(o => o.classList.toggle('chosen', o.dataset.k === k)); }
      function go(k) { if (!box.isConnected) return; path.push(k); const said = tx(f[k][1]); step++; step < 3 ? scene(said) : ending(said); }
      sh.body.replaceChildren(h('div', { class: 'wstage fkstage' }, road(), h('small', { class: 'poround' }, t('fkStep', step + 1, 3)),
        h('div', { class: 'fkpage' }, lead ? h('p', { class: 'fklead' }, lead) : null, h('p', { class: 'fkscene' }, tx(f.s))), box, msg));
      sh.foot.replaceChildren(); sh.body.scrollTop = 0;
    }
    function ending(said) {
      const open = path.filter(k => k === 'b').length, e = open === 3 ? 2 : open === 2 ? 1 : 0;
      K.endScreen(sh, g, 20, () => { path = []; step = 0; choose(); }, h('div', { class: 'endx fkend' }, road(), h('p', { class: 'fklead' }, said), h('p', { class: 'bigq' }, t('fkEnd' + e)),
        h('div', { class: 'duq' }, h('b', {}, t('fkTalk')), h('p', { class: 'bigq' }, tx(story.q))), h('p', { class: 'sec' }, t('fkOther'))));
    }
    start();
  }
  /* ============ five small steps: draw a feeling card, then walk five stones together: what happened, the body, the name, the need, one small step ============ */
  function steps(K, g) {
    const { h, t, tx } = K, sh = K.shell(g), N = 5;
    const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.hasAttribute('data-still');
    let card, teller, k, picked;
    const draw = () => { const m = MOODS[Math.random() * MOODS.length | 0], f = FINER[m]; return { m, w: f[Math.random() * f.length | 0], s: SP_SCENES[Math.random() * SP_SCENES.length | 0] }; };
    const face = who => { const im = h('img', { alt: '' }); im.src = K.avatar(who); im.style.setProperty('--pc', PCOL[who]); return im; };
    /* the path: five stones, the lit ones glow in the colour of the feeling */
    const path = at => h('ol', { class: 'spath', 'aria-label': at < 0 ? t('spS1') + ', ' + t('spS2') + ', ' + t('spS3') + ', ' + t('spS4') + ', ' + t('spS5') : t('spOf', Math.min(at + 1, N), N) }, ...Array.from({ length: N }, (_, i) =>
      h('li', { class: i < at ? 'lit' : i === at ? 'now' : '', style: '--d:' + (i * .08).toFixed(2) + 's' }, h('i', { 'aria-hidden': 'true' }), h('small', {}, t('spS' + (i + 1))))));
    const cardEl = () => h('div', { class: 'spcard n-' + MOOD_KEY[card.m] }, h('span', { class: 'sporb', 'aria-hidden': 'true' }, K.art(MOOD_KEY[card.m])),
      h('small', {}, K.tv(MOOD_T, card.m)), h('b', {}, tx(card.w)), h('p', {}, tx(card.s)));
    const start = () => { card = draw(); intro(); };
    function intro() {
      sh.body.replaceChildren(h('div', { class: 'wstage spstage' }, h('div', { class: 'fkhero sphero' }, K.art('steps')), h('h2', {}, tx(g.t)), h('p', { class: 'bigq' }, t('spHow')), path(-1)));
      sh.foot.replaceChildren(h('button', { class: 'btn pri full', onclick: deal }, K.ic('sparkle'), t('spDraw'))); sh.body.scrollTop = 0;
    }
    function deal() {
      const flip = h('div', { class: 'spflip' + (still() ? '' : ' in') }, cardEl());
      sh.body.replaceChildren(h('div', { class: 'wstage spstage' }, h('small', { class: 'poround' }, t('spCard')), flip, h('p', { class: 'sec' }, t('spCardS'))));
      sh.foot.replaceChildren(h('div', { style: 'display:grid;grid-template-columns:1fr 1fr;gap:8px' },
        h('button', { class: 'btn', onclick: () => { card = draw(); deal(); } }, K.ic('refresh'), t('spOther')),
        h('button', { class: 'btn pri', onclick: () => whoStarts(K, sh, r => { teller = r; k = 0; picked = null; stone(); }) }, t('spWalk'))));
      sh.body.scrollTop = 0;
    }
    function stone() {
      const lis = other(teller), go = h('button', { class: 'btn pri full', onclick: () => { K.vib(); k++; k < N ? stone() : finish(); } }, t(k < N - 1 ? 'spHeard' : 'spLast'));
      const extra = k === 2 ? h('div', { class: 'cnsug spnames' }, ...[...FINER[card.m], ...FINER[MOODS[(MOODS.indexOf(card.m) + 3) % MOODS.length]]].map(w =>
          h('button', { class: 'press', 'aria-pressed': String(w === card.w), onclick: e => { card.w = w; e.currentTarget.parentNode.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget))); K.vib(); } }, tx(w))))
        : k === 4 ? h('div', { class: 'cnsug spideas' }, ...K.shuffle(SP_STEPS).slice(0, 4).map(x =>
          h('button', { class: 'press', 'aria-pressed': 'false', onclick: e => { picked = x; e.currentTarget.parentNode.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget))); K.vib(); } }, tx(x))))
        : null;
      sh.body.replaceChildren(h('div', { class: 'wstage spstage n-' + MOOD_KEY[card.m] }, path(k),
        h('div', { class: 'spmini' }, h('b', {}, tx(card.w)), h('span', {}, tx(card.s))),
        h('div', { class: 'spq' + (still() ? '' : ' in') }, h('small', {}, t('spStep', k + 1, N)), h('h3', {}, t('spQ' + (k + 1))), h('p', { class: 'sec' }, t('spH' + (k + 1)))),
        extra,
        h('div', { class: 'sproles' }, h('span', { class: 'on' }, face(teller), t('spTells', K.name(teller))), h('span', {}, face(lis), t('spAsks', K.name(lis))))));
      sh.foot.replaceChildren(go); sh.body.scrollTop = 0;
    }
    function finish() {
      const end = h('div', { class: 'endx spend n-' + MOOD_KEY[card.m] }, path(N), h('div', { class: 'spmini' }, h('b', {}, tx(card.w)), h('span', {}, tx(card.s))),
        picked ? h('div', { class: 'duq' }, h('b', {}, t('spPicked')), h('p', { class: 'bigq' }, tx(picked))) : null,
        h('p', { class: 'bigq' }, t('spEnd', K.name(other(teller)))), h('p', { class: 'sec' }, t('spSwap', K.name(other(teller)))));
      picked = null; // nothing is kept
      K.endScreen(sh, g, 20, start, end);
    }
    start();
  }
  return { under, wave, mandala, lights, echo, sides, wheel, stars, senses, jar, words, listen, compl, mime, wish, values, dice, know, goodnight, hold, weather, bridge, swap, bingo, luck, pairs, asks, yesand, ttt, oneword, storm, passorb, leaves, cats, rose, drawit, mirror, duo, fork, steps };
})();
