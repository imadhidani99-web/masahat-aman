/* Specialist space. All data stays in this browser (localStorage); nothing is sent anywhere. */
(() => {
'use strict';
const KEY = 'masahat_sp_v1';
const STAGES = ['ملاحظة', 'استماع', 'تحليل', 'تدخل', 'تتبع', 'مراجعة'];
const TYPES = {
  fact: { l: 'واقعة', c: '#2E7D5B', d: 'ما شوهد أو سُمع فعلًا: من، ماذا، متى، كم مرة.' },
  judgement: { l: 'حكم', c: '#B23A48', d: 'رأي في الشخص. أعد صياغته كواقعة؛ لا يظهر في التقرير.' },
  hypothesis: { l: 'فرضية', c: '#9A4F0C', d: 'تفسير محتمل يحتاج إلى تحقق، وليس تشخيصًا.' },
  missing: { l: 'معطى ناقص', c: '#0E5566', d: 'ما لا نعرفه بعد، ومن يمكن أن نسأله.' },
  parent: { l: 'تقرير الوالد', c: '#5B3FD1', d: 'ألصق هنا التقرير الأسبوعي الذي وصلك من تطبيق الوالد.' }
};

const isObj = x => !!x && typeof x === 'object' && !Array.isArray(x);
const str = x => (typeof x === 'string' ? x : '');
const num = x => (typeof x === 'number' && isFinite(x) && x >= 0 ? x : null);
function clean(o) {
  if (!isObj(o) || !Array.isArray(o.cases)) return null;
  return { v: 1, cases: o.cases.filter(isObj).map(c => ({
    id: str(c.id) || uid(), code: str(c.code) || '؟', level: str(c.level), reason: str(c.reason), opened: str(c.opened),
    stage: Number.isInteger(c.stage) && STAGES[c.stage] ? c.stage : 0,
    notes: (Array.isArray(c.notes) ? c.notes : []).filter(n => isObj(n) && Object.hasOwn(TYPES, n.type)).map(n => ({ id: str(n.id) || uid(), type: n.type, text: str(n.text), at: str(n.at) })),
    risk: { on: !!(c.risk && c.risk.on), what: str(c.risk && c.risk.what), reported: str(c.risk && c.risk.reported) },
    next: isDate(c.next) ? c.next : '',
    goal: cleanGoal(c.goal)
  })) };
}
const isDate = x => typeof x === 'string' && /^\d{4}-\d\d-\d\d$/.test(x);
/** The measure of a case: a value before, a target, and the measures taken since, by date. "now" is the latest measure. */
function cleanGoal(g) {
  g = isObj(g) ? g : {};
  const hist = (Array.isArray(g.hist) ? g.hist : []).filter(p => isObj(p) && isDate(p.at) && num(p.v) != null).map(p => ({ id: str(p.id) || uid(), at: p.at, v: p.v })).sort((a, b) => (a.at < b.at ? -1 : a.at > b.at ? 1 : 0));
  const now = num(g.now);
  if (!hist.length && now != null) hist.push({ id: uid(), at: today(), v: now }); // older data had one "now" value without a date
  return { name: str(g.name), before: num(g.before), target: num(g.target), now: hist.length ? hist[hist.length - 1].v : null, hist };
}
function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

let db = { v: 1, cases: [] }, openId = null;
try { db = clean(JSON.parse(localStorage.getItem(KEY))) || db; } catch (e) { /* first visit or unreadable data */ }

const $ = s => document.querySelector(s);
function h(tag, attrs, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
    else if (k === 'value') n.value = v;
    else if (k === 'html') n.innerHTML = v; // only for SVG built here from numbers and escaped text
    else n.setAttribute(k, v === true ? '' : v);
  }
  n.append(...kids.flat().filter(x => x != null && x !== false));
  return n;
}
let timer;
function toast(m) { const t = $('#toast'); t.firstElementChild.textContent = m; t.classList.add('on'); clearTimeout(timer); timer = setTimeout(() => t.classList.remove('on'), 2400); }
function save() { try { localStorage.setItem(KEY, JSON.stringify(db)); return true; } catch (e) { toast('تعذّر الحفظ في هذا المتصفح'); return false; } }
const tag = (l, c) => h('span', { class: 'sp-tag', style: 'background:' + c }, l);
/** A button that needs a second tap before it deletes. */
function confirmBtn(label, act) {
  let armed = false;
  const b = h('button', { class: 'btn sm', style: 'color:var(--red)', onclick: () => { if (armed) return act(); armed = true; b.textContent = 'اضغط مرة أخرى للتأكيد'; setTimeout(() => { armed = false; b.textContent = label; }, 3500); } }, label);
  return b;
}

/* ---------- case list ---------- */
function listView() {
  const code = h('input', { class: 'inp', placeholder: 'رمز الحالة، مثل: ت-01', maxlength: '20', 'aria-label': 'رمز الحالة' });
  const level = h('input', { class: 'inp', placeholder: 'المستوى الدراسي', maxlength: '40', 'aria-label': 'المستوى الدراسي' });
  const reason = h('input', { class: 'inp', placeholder: 'سبب المواكبة', maxlength: '120', 'aria-label': 'سبب المواكبة' });
  const err = h('p', { class: 'sp-err', role: 'alert' });
  const add = e => {
    e.preventDefault();
    const v = code.value.trim();
    if (!v) { err.textContent = 'أدخل رمز الحالة.'; return code.focus(); }
    if (db.cases.some(c => c.code === v)) { err.textContent = 'هذا الرمز مستعمل في حالة أخرى.'; return code.focus(); }
    const c = { id: uid(), code: v, level: level.value.trim(), reason: reason.value.trim(), opened: today(), stage: 0, notes: [], risk: { on: false, what: '', reported: '' }, next: '', goal: { name: '', before: null, target: null, now: null, hist: [] } };
    db.cases.unshift(c); save(); openId = c.id; render();
  };
  const file = h('input', { type: 'file', accept: '.json,application/json', class: 'sr', onchange: async () => {
    try {
      const got = clean(JSON.parse(await file.files[0].text()));
      if (!got) throw new Error('bad file');
      const have = new Set(db.cases.map(c => c.id)); const fresh = got.cases.filter(c => !have.has(c.id));
      db.cases.push(...fresh); save(); render(); toast('حالات أضيفت: ' + fresh.length);
    } catch (e) { toast('ملف غير صالح'); }
  } });
  const sorted = [...db.cases].sort((a, b) => b.risk.on - a.risk.on);
  return [
    h('header', { class: 'sp-top' }, h('h1', {}, 'مساحة المختص'), h('a', { class: 'btn sm', href: 'index.html' }, 'تطبيق الوالد')),
    db.cases.length ? board() : null,
    h('section', { class: 'sp-card' }, h('h2', {}, 'حالة جديدة'),
      h('p', { class: 'sp-hint' }, 'استعمل رمزًا بدل اسم التلميذ. تبقى المعطيات في هذا المتصفح فقط وبلا تشفير، فلا تستعمل حاسوبًا مشتركًا.'),
      h('form', { class: 'sp-row', onsubmit: add }, code, level, reason, h('button', { class: 'btn pri', type: 'submit' }, 'افتح الحالة')), err),
    sorted.length ? sorted.map(c => h('button', { class: 'sp-case' + (c.risk.on ? ' risk' : ''), onclick: () => { openId = c.id; render(); window.scrollTo(0, 0); } },
      h('span', {}, h('b', {}, c.code), h('small', {}, [c.level, c.reason].filter(Boolean).join(' · '))),
      chart(c, false), c.risk.on ? tag('خطر', '#B23A48') : null, tag(STAGES[c.stage], '#2A6A92')))
      : h('p', { class: 'empty' }, 'لا توجد حالات بعد.'),
    h('div', { class: 'sp-row', style: 'margin-top:18px' },
      h('button', { class: 'btn sm', disabled: !db.cases.length, onclick: exportAll }, 'تنزيل نسخة احتياطية'),
      h('label', { class: 'btn sm', style: 'flex:0 0 auto' }, 'استيراد نسخة', file))
  ];
}
function exportAll() {
  const url = URL.createObjectURL(new Blob([JSON.stringify(db)], { type: 'application/json' }));
  const a = h('a', { href: url, download: 'masahat-specialist-' + today() + '.json' });
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/* ---------- one case ---------- */
function caseView(c) {
  return [
    h('header', { class: 'sp-top' }, h('button', { class: 'btn sm', onclick: () => { openId = null; render(); } }, 'رجوع'), h('h1', {}, c.code), h('button', { class: 'btn sm pri', onclick: () => printReport(c) }, 'تقرير للطباعة')),
    h('p', { class: 'sp-hint', style: 'margin-top:12px' }, [c.level, c.reason, 'فُتحت في ' + c.opened].filter(Boolean).join(' · ')),
    riskCard(c),
    h('section', { class: 'sp-card' }, h('h2', {}, 'دورة التدخل'),
      h('div', { class: 'sp-stages' }, STAGES.map((s, i) => h('button', { class: i < c.stage ? 'past' : '', 'aria-current': i === c.stage ? 'step' : null, onclick: () => { c.stage = i; save(); render(); } }, s))),
      h('label', { class: 'fld sp-next' }, h('span', {}, 'موعد المتابعة القادم'),
        h('input', { class: 'inp', type: 'date', value: c.next, onchange: e => { c.next = isDate(e.target.value) ? e.target.value : ''; save(); render(); } }))),
    h('div', { class: 'sp-cols' }, notesCard(c), goalCard(c)),
    h('div', { style: 'margin-top:18px' }, confirmBtn('حذف الحالة', () => { db.cases = db.cases.filter(x => x !== c); openId = null; save(); render(); }))
  ];
}
function riskCard(c) {
  const r = c.risk;
  if (!r.on) return h('section', { class: 'sp-card' }, h('div', { class: 'sp-row' }, h('span', { style: 'flex:1' }, 'هل هناك خطر على سلامة التلميذ؟'),
    h('button', { class: 'btn sm', style: 'color:var(--red)', onclick: () => { r.on = true; save(); render(); } }, 'نعم، هناك خطر')));
  return h('section', { class: 'sp-card sp-risk' }, h('h2', {}, 'سلامة أولًا'),
    h('ol', { style: 'margin:0 0 12px;padding-inline-start:20px' }, h('li', {}, 'تأكد من أن التلميذ في أمان الآن، ولا تتركه وحده.'), h('li', {}, 'ارفع تقريرًا فوريًا إلى المدير؛ القرار له وفق المساطر.'), h('li', {}, 'عند خطر مباشر: الإسعاف 15، الشرطة 19.')),
    h('label', { class: 'fld' }, h('span', {}, 'وصف الخطر بالوقائع'), h('textarea', { class: 'inp', style: 'min-height:80px', value: r.what, onchange: e => { r.what = e.target.value.trim(); save(); } })),
    h('label', { class: 'fld' }, h('span', {}, 'تاريخ رفع التقرير إلى المدير'), h('input', { class: 'inp', type: 'date', max: today(), value: r.reported, onchange: e => { r.reported = e.target.value; save(); render(); } })),
    r.reported ? null : h('p', { class: 'sp-err' }, 'لم يُسجَّل رفع التقرير بعد.'),
    confirmBtn('زال الخطر', () => {
      c.notes.unshift({ id: uid(), type: 'fact', at: today(), text: 'سُجّل زوال الخطر.' + (r.what ? ' الوصف السابق: ' + r.what : '') + (r.reported ? ' رُفع التقرير في ' + r.reported + '.' : '') });
      c.risk = { on: false, what: '', reported: '' }; save(); render();
    }));
}
function notesCard(c) {
  const hint = h('p', { class: 'sp-hint', style: 'margin-top:8px' }, TYPES.fact.d);
  const type = h('select', { class: 'inp', 'aria-label': 'نوع الملاحظة', onchange: () => { hint.textContent = TYPES[type.value].d; } }, Object.entries(TYPES).map(([k, t]) => h('option', { value: k }, t.l)));
  const text = h('textarea', { class: 'inp', style: 'min-height:90px;margin-bottom:10px', 'aria-label': 'نص الملاحظة' });
  return h('section', { class: 'sp-card' }, h('h2', {}, 'الملاحظات'), type, hint, text,
    h('button', { class: 'btn pri', onclick: () => { const v = text.value.trim(); if (!v) return text.focus(); c.notes.unshift({ id: uid(), type: type.value, text: v, at: today() }); save(); render(); } }, 'أضف الملاحظة'),
    c.notes.map(n => h('div', { class: 'sp-note' }, h('div', {}, tag(TYPES[n.type].l, TYPES[n.type].c), ' ', h('small', {}, n.at), h('p', {}, n.text)),
      confirmBtn('حذف', () => { c.notes = c.notes.filter(x => x !== n); save(); render(); }))));
}
const esc = s => String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);
const days = (a, b) => Math.round((new Date(b) - new Date(a)) / 864e5);
const short = k => { const [, m, d] = k.split('-'); return +d + '/' + +m; };
/** How far the latest measure went from "before" towards the target: 1 reached, 0 no change, below 0 moved away. */
function progress(g) {
  if (g.before == null || g.target == null || g.now == null || g.before === g.target) return null;
  return Math.max(-1, Math.min(1.5, (g.before - g.now) / (g.before - g.target)));
}
/** The measures of a case over time: a line from "before" (on the day the case was opened) through each measure, and the target as a dashed line.
    Time runs in the reading direction, from right to left. big=false draws a small line for the case list. */
function chart(c, big) {
  const g = c.goal, first = (g.hist[0] || {}).at, start = isDate(c.opened) && !(first && first < c.opened) ? c.opened : first; // "before" stays the first point
  const pts = [...(g.before != null && start ? [{ at: start, v: g.before, b: true }] : []), ...g.hist].sort((a, b) => (a.at < b.at ? -1 : a.at > b.at ? 1 : 0));
  if (pts.length < 2) return null;
  const W = big ? 340 : 84, H = big ? 170 : 30, P = big ? [16, 14, 26, 14] : [4, 3, 4, 3];
  const t0 = +new Date(pts[0].at), t1 = Math.max(+new Date(pts[pts.length - 1].at), t0 + 864e5);
  const vmax = Math.max(1, ...pts.map(p => p.v), g.target ?? 0) * 1.12;
  const X = at => (P[3] + (1 - (new Date(at) - t0) / (t1 - t0)) * (W - P[1] - P[3])).toFixed(1);
  const Y = v => (P[0] + (1 - v / vmax) * (H - P[0] - P[2])).toFixed(1);
  const line = pts.map((p, i) => (i ? 'L' : 'M') + X(p.at) + ' ' + Y(p.v)).join(' ');
  const pr = progress(g), col = pr == null ? '#35C6EA' : pr >= 0 ? '#3FD8A0' : '#FF8A6C', id = 'g' + c.id.replace(/\W/g, '');
  let s = `<svg viewBox="0 0 ${W} ${H}" class="${big ? 'sp-chart' : 'sp-spark'}" role="img" aria-label="${esc(big ? 'تطور المؤشر عبر الزمن' : 'تطور المؤشر')}">`
    + `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity=".38"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient></defs>`;
  if (big) for (let i = 0; i <= 3; i++) { const y = P[0] + i * (H - P[0] - P[2]) / 3; s += `<line class="grid" x1="${P[3]}" x2="${W - P[1]}" y1="${y.toFixed(1)}" y2="${y.toFixed(1)}"/>`; }
  s += `<path class="area" fill="url(#${id})" d="${line} L${X(pts[pts.length - 1].at)} ${H - P[2]} L${X(pts[0].at)} ${H - P[2]} Z"/>`;
  if (g.target != null) s += `<line class="target" x1="${P[3]}" x2="${W - P[1]}" y1="${Y(g.target)}" y2="${Y(g.target)}"/>` + (big ? `<text class="tl" text-anchor="end" x="${W - P[1] - 2}" y="${(+Y(g.target) - 5).toFixed(1)}">الهدف ${g.target}</text>` : '');
  s += `<path class="ln" pathLength="1" stroke="${col}" d="${line}"/>`;
  if (big) {
    pts.forEach((p, i) => { const last = i === pts.length - 1; s += `<circle class="pt${p.b ? ' b' : ''}${last ? ' last' : ''}" style="--d:${(.3 + i / pts.length * .9).toFixed(2)}s" cx="${X(p.at)}" cy="${Y(p.v)}" r="${last ? 5.5 : 4}" fill="${p.b ? '#fff' : col}"/>`;
      if (last || p.b) s += `<text class="vl" x="${X(p.at)}" y="${(+Y(p.v) - 10).toFixed(1)}" text-anchor="middle">${p.v}</text>`; });
    s += `<text class="ax" x="${W - P[1]}" y="${H - 6}" text-anchor="end">${esc(short(pts[0].at))}</text><text class="ax" x="${P[3]}" y="${H - 6}">${esc(short(pts[pts.length - 1].at))}</text>`;
  }
  return h('span', { class: big ? 'sp-chartw' : 'sp-sparkw', html: s + '</svg>' });
}
function goalCard(c) {
  const g = c.goal;
  const set = () => { g.hist.sort((a, b) => (a.at < b.at ? -1 : a.at > b.at ? 1 : 0)); g.now = g.hist.length ? g.hist[g.hist.length - 1].v : null; save(); render(); };
  const field = (k, l) => h('label', {}, l, h('input', { class: 'inp', type: 'number', min: '0', inputmode: 'decimal', value: g[k] ?? '', onchange: e => { g[k] = e.target.value === '' ? null : num(Number(e.target.value)); save(); render(); } }));
  const val = h('input', { class: 'inp', type: 'number', min: '0', inputmode: 'decimal', placeholder: 'القيمة', 'aria-label': 'قيمة القياس' });
  const at = h('input', { class: 'inp', type: 'date', max: today(), value: today(), 'aria-label': 'تاريخ القياس' });
  const err = h('p', { class: 'sp-err', role: 'alert' });
  const add = e => { e.preventDefault(); const v = num(Number(val.value)); if (val.value === '' || v == null) { err.textContent = 'أدخل قيمة صحيحة.'; return val.focus(); }
    if (!isDate(at.value) || at.value > today()) { err.textContent = 'اختر تاريخًا لا يتجاوز اليوم.'; return at.focus(); }
    g.hist.push({ id: uid(), at: at.value, v }); set(); toast('أضيف القياس'); };
  const pr = progress(g);
  return h('section', { class: 'sp-card' }, h('h2', {}, 'قياس النتيجة'),
    h('label', { class: 'fld' }, h('span', {}, 'المؤشر'), h('input', { class: 'inp', placeholder: 'مثل: عدد الغيابات في الشهر', maxlength: '80', value: g.name, onchange: e => { g.name = e.target.value.trim(); save(); } })),
    h('div', { class: 'sp-row' }, field('before', 'قبل التدخل'), field('target', 'الهدف')),
    chart(c, true) || h('p', { class: 'sp-hint', style: 'margin-top:12px' }, 'أدخل قيمة "قبل التدخل" وقياسًا واحدًا على الأقل ليظهر خط التطور.'),
    pr == null ? null : h('div', { class: 'sp-prog' + (pr < 0 ? ' away' : '') }, h('span', {}, pr < 0 ? 'ابتعد المؤشر عن الهدف' : pr >= 1 ? 'بلغ المؤشر الهدف' : 'التقدم نحو الهدف'),
      h('div', {}, h('i', { style: `width:${Math.max(0, Math.min(1, Math.abs(pr))) * 100}%` })), h('b', {}, Math.round(pr * 100) + '%')),
    h('h3', { class: 'sp-h3' }, 'قياس جديد'),
    h('form', { class: 'sp-row', onsubmit: add }, val, at, h('button', { class: 'btn pri', type: 'submit' }, 'أضف')), err,
    g.hist.length ? h('ul', { class: 'sp-hist' }, [...g.hist].reverse().map(p => h('li', {}, h('span', {}, p.at), h('b', {}, String(p.v)), confirmBtn('حذف', () => { g.hist = g.hist.filter(x => x !== p); set(); })))) : null);
}

/* ---------- board: the cases that need a look, most urgent first ---------- */
function reasons(c) {
  const R = [], t = today(), last = [c.opened, ...c.notes.map(n => n.at), ...c.goal.hist.map(p => p.at)].filter(isDate).sort().pop();
  if (c.risk.on) R.push([0, c.risk.reported ? 'خطر مفتوح' : 'خطر لم يُرفع إلى المدير']);
  if (c.next && c.next <= t) R.push([1, c.next === t ? 'موعد المتابعة اليوم' : 'فات موعد المتابعة (' + short(c.next) + ')']);
  else if (c.next && days(t, c.next) <= 7) R.push([2, 'متابعة يوم ' + short(c.next)]);
  if (last && days(last, t) >= 14 && c.stage < STAGES.length - 1) R.push([3, 'لا جديد منذ ' + days(last, t) + ' يومًا']);
  const pr = progress(c.goal); if (pr != null && pr < 0) R.push([3, 'المؤشر يبتعد عن الهدف']);
  return R;
}
function board() {
  const COLS = [['عاجل', '#FF6B6B'], ['متابعة مستحقة', '#FFB547'], ['هذا الأسبوع', '#35C6EA'], ['تحتاج انتباهًا', '#A68BFF']];
  const items = db.cases.map(c => ({ c, r: reasons(c) })).filter(x => x.r.length).map(x => Object.assign(x, { p: Math.min(...x.r.map(r => r[0])) }));
  const head = h('div', { class: 'sp-bhead' }, h('h2', {}, 'لوحة المتابعة'), h('span', { class: 'sp-count' }, items.length ? items.length + ' / ' + db.cases.length : '✓'));
  if (!items.length) return h('section', { class: 'sp-card sp-board' }, head, h('p', { class: 'sp-hint', style: 'margin:0' }, 'لا حالة تحتاج متابعة الآن. أضف موعد متابعة لكل حالة ليظهر هنا في وقته.'));
  return h('section', { class: 'sp-card sp-board' }, head,
    h('div', { class: 'sp-cols4' }, COLS.map(([l, col], i) => { const L = items.filter(x => x.p === i); return L.length ? h('div', { class: 'sp-col', style: '--c:' + col },
      h('h3', {}, h('i', {}), l, h('small', {}, String(L.length))),
      L.map((x, j) => h('button', { class: 'sp-bcard', style: `--d:${(j * .06).toFixed(2)}s`, onclick: () => { openId = x.c.id; render(); window.scrollTo(0, 0); } },
        h('b', {}, x.c.code), h('small', {}, x.r.map(r => r[1]).join(' · ')), chart(x.c, false)))) : null; })));
}

/* ---------- printed report: judgements are never included ---------- */
function printReport(c) {
  const sec = (title, type) => { const L = c.notes.filter(n => n.type === type); return L.length ? [h('h2', {}, title), h('ul', {}, L.map(n => h('li', {}, n.at + ': ' + n.text)))] : []; };
  const g = c.goal;
  $('#print').replaceChildren(
    h('h1', {}, 'تقرير المواكبة الاجتماعية'),
    h('p', {}, ['الحالة: ' + c.code, c.level && 'المستوى: ' + c.level, 'تاريخ التقرير: ' + today()].filter(Boolean).join(' — ')),
    h('p', {}, 'سبب المواكبة: ' + (c.reason || 'غير محدد') + '. المرحلة الحالية: ' + STAGES[c.stage] + '.'),
    ...(c.risk.on ? [h('h2', {}, 'خطر على السلامة'), h('p', {}, c.risk.what || 'لم يوصف بعد.'), h('p', {}, c.risk.reported ? 'رُفع إلى المدير في ' + c.risk.reported + '.' : 'لم يُسجَّل رفعه إلى المدير بعد.')] : []),
    ...sec('الوقائع', 'fact'), ...sec('فرضيات للتحقق', 'hypothesis'), ...sec('معطيات ناقصة', 'missing'),
    ...(g.name || g.before != null || g.target != null || g.now != null ? [h('h2', {}, 'قياس النتيجة'), h('p', {}, [g.name || 'المؤشر', g.before != null && 'قبل التدخل: ' + g.before, g.now != null && 'الآن: ' + g.now, g.target != null && 'الهدف: ' + g.target].filter(Boolean).join(' — ')), ...(g.hist.length ? [h('ul', {}, g.hist.map(p => h('li', {}, p.at + ': ' + p.v)))] : []), ...(progress(g) != null ? [h('p', {}, 'التقدم نحو الهدف: ' + Math.round(progress(g) * 100) + '%')] : [])] : []),
    h('p', { style: 'margin-top:8mm' }, 'هذا التقرير وصف اجتماعي تربوي، وليس تشخيصًا سريريًا.'),
    h('p', { style: 'margin-top:10mm' }, 'التوقيع:'));
  window.print();
}

function render() {
  const c = db.cases.find(x => x.id === openId);
  $('#sp').replaceChildren(...(c ? caseView(c) : listView()).flat().filter(Boolean));
}
const theme = (localStorage.getItem('masahat_v3_theme') || '').replace(/"/g, ''); // same choice as the parent app
document.documentElement.setAttribute('data-mode', theme !== 'light' && (theme !== 'auto' || matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light');
render();
})();
