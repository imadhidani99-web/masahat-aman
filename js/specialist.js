/* Specialist space. All data stays in this browser (localStorage); nothing is sent anywhere. */
(() => {
'use strict';
if (!Element.prototype.replaceChildren) Element.prototype.replaceChildren = function (...k) { this.textContent = ''; this.append(...k); }; // older phones
const KEY = 'masahat_sp_v1';
const STAGES = ['ملاحظة', 'استماع', 'تحليل', 'تدخل', 'تتبع', 'مراجعة'];
const TYPES = {
  fact: { l: 'واقعة', c: '#2E7D5B', d: 'ما شوهد أو سُمع فعلًا: من، ماذا، متى، كم مرة.' },
  judgement: { l: 'حكم', c: '#B23A48', d: 'رأي في الشخص. أعد صياغته كواقعة؛ لا يظهر في التقرير.' },
  hypothesis: { l: 'فرضية', c: '#9A4F0C', d: 'تفسير محتمل يحتاج إلى تحقق، وليس تشخيصًا.' },
  missing: { l: 'معطى ناقص', c: '#0E5566', d: 'ما لا نعرفه بعد، ومن يمكن أن نسأله.' },
  parent: { l: 'تقرير الوالد', c: '#5B3FD1', d: 'ملاحظة قصيرة عمّا قاله الوالد. لصق التقرير الأسبوعي كاملًا يكون في بطاقة «تقارير الوالد».' }
};

const isObj = x => !!x && typeof x === 'object' && !Array.isArray(x);
const str = x => (typeof x === 'string' ? x : '');
const num = x => (typeof x === 'number' && isFinite(x) && x >= 0 ? x : null);
function clean(o) {
  if (!isObj(o) || !Array.isArray(o.cases)) return null;
  return { v: 1, cases: o.cases.filter(isObj).map(c => ({
    id: str(c.id) || uid(), code: str(c.code) || '؟', level: str(c.level), reason: str(c.reason), opened: str(c.opened),
    stage: Number.isInteger(c.stage) && STAGES[c.stage] ? c.stage : 0,
    notes: (Array.isArray(c.notes) ? c.notes : []).filter(n => isObj(n) && Object.prototype.hasOwnProperty.call(TYPES, n.type)).map(n => ({ id: str(n.id) || uid(), type: n.type, text: str(n.text), at: str(n.at) })),
    risk: { on: !!(c.risk && c.risk.on), what: str(c.risk && c.risk.what), reported: str(c.risk && c.risk.reported) },
    next: isDate(c.next) ? c.next : '',
    reports: (Array.isArray(c.reports) ? c.reports : []).filter(r => isObj(r) && str(r.text)).map(r => ({ id: str(r.id) || uid(), at: isDate(r.at) ? r.at : '', text: str(r.text).slice(0, 20000) })),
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
try { db = clean(JSON.parse(localStorage.getItem(KEY))) || db; } catch (e) {
  /* unreadable data: keep a copy once, before a later save writes over it */
  try { const raw = localStorage.getItem(KEY); if (raw && !localStorage.getItem(KEY + '_unread')) localStorage.setItem(KEY + '_unread', raw); } catch (e2) { /* storage closed */ }
}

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
  n.append(...kids.flat(Infinity).filter(x => x != null && x !== false));
  return n;
}
/* Text the specialist typed keeps its own direction inside an Arabic line (a French reason, an English note). */
const bi = t => h('bdi', {}, t);
/* A date such as 2026-12-10 after Arabic words would show as 10-12-2026: each date is isolated too. */
const bd = d => h('bdi', { class: 'sp-d' }, d);
/* A date field shows the browser's own format (12/24/2026 on an English computer): an Arabic line under it says the day in words. */
const arDay = k => { if (!isDate(k)) return ''; const [y, m, d] = k.split('-').map(Number); try { return new Date(y, m - 1, d).toLocaleDateString('ar-u-nu-latn', { calendar: 'gregory', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { return k; } };
const sayDate = inp => { const s = h('small', { class: 'sp-dl', 'aria-hidden': 'true' }, arDay(inp.value)); const up = () => { s.textContent = arDay(inp.value); }; inp.addEventListener('input', up); inp.addEventListener('change', up); return [inp, s]; };
const dates = s => String(s).split(/(\d{4}-\d\d-\d\d)/).map((x, i) => (i % 2 ? bd(x) : x)).filter(x => x !== '');
const joinN = (parts, sep) => parts.filter(Boolean).flatMap((p, i) => (i ? [sep, p] : [p]));
let timer, failAt = -1e9;
function toast(m) { if (performance.now() - failAt < 1500) return; const t = $('#toast'); t.firstElementChild.textContent = m; t.classList.add('on'); clearTimeout(timer); timer = setTimeout(() => t.classList.remove('on'), 2400); }
function save() { storeDrafts(); try { localStorage.setItem(KEY, JSON.stringify(db)); return true; } catch (e) { failAt = -1e9; toast('تعذّر الحفظ في هذا المتصفح'); failAt = performance.now(); return false; } } // the message of the same tap ("added") must not cover it
/* Run 34: words typed in a case but not added yet. A tap on a stage, a measure or a deleted note draws the case again and used to empty these fields.
   They are kept per case until they are added; the browser asks before the page closes with one of them.
   Run 38: they are also written on this device when the page goes out of sight (a phone can close it without asking) and come back at the next start. */
const DRAFTK = KEY + '_drafts', DRAFT = {};
try { const o = JSON.parse(localStorage.getItem(DRAFTK)); if (isObj(o)) for (const id in o) if (isObj(o[id]) && (id === ' new' || db.cases.some(c => c.id === id))) { DRAFT[id] = {}; for (const k in o[id]) DRAFT[id][k] = str(o[id][k]); } } catch (e) { /* no drafts */ }
function storeDrafts() { try { if (Object.values(DRAFT).some(d => Object.keys(d).some(k => k !== 'type' && d[k].trim()))) localStorage.setItem(DRAFTK, JSON.stringify(DRAFT)); else localStorage.removeItem(DRAFTK); } catch (e) { /* storage closed or full */ } }
const outOfSight = () => { const a = document.activeElement; if (a && (a.tagName === 'TEXTAREA' || (a.tagName === 'INPUT' && /^(text|number)$/.test(a.type)))) a.dispatchEvent(new Event('change')); storeDrafts(); }; // a field that saves when it is left is saved too
document.addEventListener('visibilitychange', () => { if (document.hidden) outOfSight(); }); addEventListener('pagehide', outOfSight);
const drafts = c => DRAFT[c.id] || (DRAFT[c.id] = {});
const NEWC = { id: ' new' }; // run 37: the "new case" fields keep their words too, while a case is opened or a file is imported
const keepDraft = (c, k, el) => { const d = drafts(c); if (d[k]) el.value = d[k]; el.addEventListener('input', () => { d[k] = el.value; }); return el; };
addEventListener('beforeunload', e => { if (Object.values(DRAFT).some(d => ['note', 'report', 'val', 'reason'].some(k => d[k] && d[k].trim()))) { e.preventDefault(); e.returnValue = ''; } });
/* Run 34: the back button of the phone or the browser closes the open case and shows the list, instead of leaving the page. */
let pushed = false;
function openCase(id) { openId = id; if (!pushed) { try { history.pushState({ sp: 1 }, ''); pushed = true; } catch (e) { /* no history here */ } } render(); window.scrollTo(0, 0); }
function closeCase() { if (pushed) history.back(); else { openId = null; render(); window.scrollTo(0, 0); } }
addEventListener('popstate', () => { pushed = false; const a = document.activeElement; if (a && a.blur) a.blur(); /* a field being typed in is saved first */ if (openId) { openId = null; render(); window.scrollTo(0, 0); } });
/* A change made in a second window is taken in, so this one does not write over it. While a field is being typed in, the open case
   takes the new data in place (the page's buttons and fields keep pointing at it) and the page is drawn again later. */
addEventListener('storage', e => { if (e.key !== KEY || !e.newValue) return;
  try { const got = clean(JSON.parse(e.newValue)); if (!got) return;
    got.cases = got.cases.map(n => { const o = db.cases.find(x => x.id === n.id); return o ? Object.assign(o, n, { goal: Object.assign(o.goal, n.goal), risk: Object.assign(o.risk, n.risk) }) : n; });
    db = got; if (!/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName)) render(); } catch (e2) { /* keep what is here */ } });
const tag = (l, c) => h('span', { class: 'sp-tag', style: 'background:' + c }, l);
/** The text of a chosen file; older phones have no file.text(). */
const readFile = f => (f.text ? f.text() : new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsText(f); }));
/** A button that needs a second tap before it deletes. */
function confirmBtn(label, act) {
  let armed = false;
  const b = h('button', { class: 'btn sm', style: 'color:var(--red)', onclick: () => { if (armed) return act(); armed = true; b.textContent = 'اضغط مرة أخرى للتأكيد'; setTimeout(() => { armed = false; b.textContent = label; }, 3500); } }, label);
  return b;
}

/* ---------- case list ---------- */
function listView() {
  const code = keepDraft(NEWC, 'code', h('input', { class: 'inp', placeholder: 'رمز الحالة، مثل: ت-01', maxlength: '20', 'aria-label': 'رمز الحالة' }));
  const level = keepDraft(NEWC, 'level', h('input', { class: 'inp', placeholder: 'المستوى الدراسي', maxlength: '40', 'aria-label': 'المستوى الدراسي' }));
  const reason = keepDraft(NEWC, 'reason', h('input', { class: 'inp', placeholder: 'سبب المواكبة', maxlength: '120', 'aria-label': 'سبب المواكبة' }));
  const err = h('p', { class: 'sp-err', role: 'alert' });
  const add = e => {
    e.preventDefault();
    const v = code.value.trim();
    if (!v) { err.textContent = 'أدخل رمز الحالة.'; return code.focus(); }
    if (db.cases.some(c => c.code === v)) { err.textContent = 'هذا الرمز مستعمل في حالة أخرى.'; return code.focus(); }
    const c = { id: uid(), code: v, level: level.value.trim(), reason: reason.value.trim(), opened: today(), stage: 0, notes: [], risk: { on: false, what: '', reported: '' }, next: '', reports: [], goal: { name: '', before: null, target: null, now: null, hist: [] } };
    delete DRAFT[NEWC.id]; db.cases.unshift(c); save(); openCase(c.id);
  };
  const file = h('input', { type: 'file', accept: '.json,application/json', class: 'sr', onchange: async () => {
    const f = file.files[0]; if (!f) return;
    try {
      const txt = await readFile(f); file.value = ''; // the same file can be chosen again
      const got = clean(JSON.parse(txt));
      if (!got) throw new Error('bad file');
      const fresh = []; let more = 0;
      for (const n of got.cases) { const o = db.cases.find(c => c.id === n.id); if (!o) fresh.push(n); else if (joinCase(o, n)) more++; }
      db.cases.push(...fresh); if (save()) toast('حالات أضيفت: ' + fresh.length + (more ? '، حالات اكتملت: ' + more : '')); render();
    } catch (e) { toast('ملف غير صالح'); }
  } });
  const sorted = [...db.cases].sort((a, b) => b.risk.on - a.risk.on);
  return [
    h('header', { class: 'sp-top' }, h('h1', {}, 'مساحة المختص'), h('a', { class: 'btn sm', href: 'index.html' }, 'تطبيق الوالد')),
    db.cases.length ? board() : null,
    h('section', { class: 'sp-card' }, h('h2', {}, 'حالة جديدة'),
      h('p', { class: 'sp-hint' }, 'استعمل رمزًا بدل اسم التلميذ. تبقى المعطيات في هذا المتصفح فقط وبلا تشفير، فلا تستعمل حاسوبًا مشتركًا.'),
      h('form', { class: 'sp-row', onsubmit: add }, code, level, reason, h('button', { class: 'btn pri', type: 'submit' }, 'افتح الحالة')), err),
    sorted.length ? sorted.map(c => h('button', { class: 'sp-case' + (c.risk.on ? ' risk' : ''), onclick: () => openCase(c.id) },
      h('span', {}, h('b', {}, c.code), h('small', {}, joinN([c.level && bi(c.level), c.reason && bi(c.reason)], ' · '))),
      chart(c, false), c.risk.on ? tag('خطر', '#B23A48') : null, tag(STAGES[c.stage], '#2A6A92')))
      : h('p', { class: 'empty' }, 'لا توجد حالات بعد.'),
    h('div', { class: 'sp-row', style: 'margin-top:18px' },
      h('button', { class: 'btn sm', disabled: !db.cases.length, onclick: exportAll }, 'تنزيل نسخة احتياطية'),
      h('label', { class: 'btn sm', style: 'flex:0 0 auto' }, 'استيراد نسخة', file))
  ];
}
/** Run 38: a case that is already here takes from the file only what it does not have (notes, reports, measures, empty fields). Before, all of it was left out without a word.
    Nothing here is replaced or deleted. An open risk in the file is taken too, unless this device recorded that the risk is over. */
function joinCase(o, n) {
  let k = 0; const add = (a, b) => { const have = new Set(a.map(x => x.id)); const L = b.filter(x => !have.has(x.id)); k += L.length; return [...a, ...L]; }, late = (a, b) => (a.at < b.at ? 1 : a.at > b.at ? -1 : 0);
  o.notes = add(o.notes, n.notes).sort(late); o.reports = add(o.reports, n.reports).sort(late);
  const g = o.goal; g.hist = add(g.hist, n.goal.hist).sort((a, b) => late(b, a)); g.now = g.hist.length ? g.hist[g.hist.length - 1].v : null;
  for (const f of ['level', 'reason', 'next']) if (!o[f] && n[f]) { o[f] = n[f]; k++; }
  if (!g.name && n.goal.name) { g.name = n.goal.name; k++; } for (const f of ['before', 'target']) if (g[f] == null && n.goal[f] != null) { g[f] = n.goal[f]; k++; }
  if (n.risk.on && !o.risk.on && !o.notes.some(x => x.text.startsWith('سُجّل زوال الخطر'))) { o.risk = n.risk; k++; }
  return k;
}
function exportAll() {
  const url = URL.createObjectURL(new Blob([JSON.stringify(db)], { type: 'application/json' }));
  const a = h('a', { href: url, download: 'masahat-specialist-' + today() + '.json' });
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/* ---------- one case ---------- */
function caseView(c) {
  return [
    h('header', { class: 'sp-top' }, h('button', { class: 'btn sm', onclick: closeCase }, 'رجوع'), h('h1', {}, c.code), h('button', { class: 'btn sm pri', onclick: () => printReport(c) }, 'تقرير للطباعة')),
    h('p', { class: 'sp-hint', style: 'margin-top:12px' }, joinN([c.level && bi(c.level), c.reason && bi(c.reason), ['فُتحت في ', bd(c.opened)]], ' · ')),
    riskCard(c),
    h('section', { class: 'sp-card' }, h('h2', {}, 'دورة التدخل'),
      h('div', { class: 'sp-stages' }, STAGES.map((s, i) => h('button', { class: i < c.stage ? 'past' : '', 'aria-current': i === c.stage ? 'step' : null, onclick: () => { c.stage = i; save(); render(); const b = document.querySelector('.sp-stages [aria-current]'); if (b) b.focus({ preventScroll: true }); } }, s))),
      h('label', { class: 'fld sp-next' }, h('span', {}, 'موعد المتابعة القادم'),
        ...sayDate(h('input', { class: 'inp', type: 'date', value: c.next, onchange: e => { c.next = isDate(e.target.value) ? e.target.value : ''; save(); } })))),
    h('div', { class: 'sp-cols' }, notesCard(c), goalCard(c)),
    reportsCard(c),
    h('div', { style: 'margin-top:18px' }, confirmBtn('حذف الحالة', () => { db.cases = db.cases.filter(x => x !== c); delete DRAFT[c.id]; save(); closeCase(); }))
  ];
}
function riskCard(c) {
  const r = c.risk;
  const miss = h('p', { class: 'sp-err' }, 'لم يُسجَّل رفع التقرير بعد.');
  miss.hidden = !!r.reported;
  if (!r.on) return h('section', { class: 'sp-card' }, h('div', { class: 'sp-row' }, h('span', { style: 'flex:1' }, 'هل هناك خطر على سلامة التلميذ؟'),
    h('button', { class: 'btn sm', style: 'color:var(--red)', onclick: () => { r.on = true; save(); render(); } }, 'نعم، هناك خطر')));
  return h('section', { class: 'sp-card sp-risk' }, h('h2', {}, 'سلامة أولًا'),
    h('ol', { style: 'margin:0 0 12px;padding-inline-start:20px' }, h('li', {}, 'تأكد من أن التلميذ في أمان الآن، ولا تتركه وحده.'), h('li', {}, 'ارفع تقريرًا فوريًا إلى المدير؛ القرار له وفق المساطر.'), h('li', {}, 'عند خطر مباشر: الإسعاف 15، الشرطة 19.')),
    h('label', { class: 'fld' }, h('span', {}, 'وصف الخطر بالوقائع'), h('textarea', { class: 'inp', style: 'min-height:80px', value: r.what, onchange: e => { r.what = e.target.value.trim(); save(); } })),
    h('label', { class: 'fld' }, h('span', {}, 'تاريخ رفع التقرير إلى المدير'), ...sayDate(h('input', { class: 'inp', type: 'date', max: today(), value: r.reported, onchange: e => { r.reported = isDate(e.target.value) ? e.target.value : ''; miss.hidden = !!r.reported; save(); } }))),
    miss,
    confirmBtn('زال الخطر', () => {
      c.notes.unshift({ id: uid(), type: 'fact', at: today(), text: 'سُجّل زوال الخطر.' + (r.what ? ' الوصف السابق: ' + r.what : '') + (r.reported ? ' رُفع التقرير في ' + r.reported + '.' : '') });
      c.risk = { on: false, what: '', reported: '' }; save(); render();
    }));
}
function notesCard(c) {
  const hint = h('p', { class: 'sp-hint', style: 'margin-top:8px' }, TYPES.fact.d);
  const type = h('select', { class: 'inp', 'aria-label': 'نوع الملاحظة', onchange: () => { drafts(c).type = type.value; hint.textContent = TYPES[type.value].d; } }, Object.entries(TYPES).map(([k, t]) => h('option', { value: k }, t.l)));
  if (TYPES[drafts(c).type]) { type.value = drafts(c).type; hint.textContent = TYPES[type.value].d; }
  const text = keepDraft(c, 'note', h('textarea', { class: 'inp', style: 'min-height:90px;margin-bottom:10px', 'aria-label': 'نص الملاحظة' }));
  return h('section', { class: 'sp-card' }, h('h2', {}, 'الملاحظات'), type, hint, text,
    h('button', { class: 'btn pri', onclick: () => { const v = text.value.trim(); if (!v) return text.focus(); c.notes.unshift({ id: uid(), type: type.value, text: v, at: today() }); delete drafts(c).note; delete drafts(c).type; save(); render(); } }, 'أضف الملاحظة'),
    c.notes.map(n => h('div', { class: 'sp-note' }, h('div', {}, tag(TYPES[n.type].l, TYPES[n.type].c), ' ', h('small', {}, n.at), h('p', { class: 'sp-ut' }, dates(n.text))),
      confirmBtn('حذف', () => { c.notes = c.notes.filter(x => x.id !== n.id); save(); render(); }))));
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
  const vmax = Math.max(1, ...pts.map(p => p.v), g.target || 0) * 1.12;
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
  // "before" and "target" redraw only the chart, so the next tap (often the other field) is not lost.
  const live = h('div', {});
  const paintLive = () => { const pr = progress(g); live.replaceChildren(...[
    chart(c, true) || h('p', { class: 'sp-hint', style: 'margin-top:12px' }, 'أدخل قيمة "قبل التدخل" وقياسًا واحدًا على الأقل ليظهر خط التطور.'),
    pr == null ? null : h('div', { class: 'sp-prog' + (pr < 0 ? ' away' : '') }, h('span', {}, pr < 0 ? 'ابتعد المؤشر عن الهدف' : pr >= 1 ? 'بلغ المؤشر الهدف' : 'التقدم نحو الهدف'),
      h('div', {}, h('i', { style: `width:${Math.max(0, Math.min(1, Math.abs(pr))) * 100}%` })), h('b', {}, Math.round(pr * 100) + '%'))].filter(Boolean)); };
  paintLive();
  const field = (k, l) => h('label', {}, l, h('input', { class: 'inp', type: 'number', min: '0', inputmode: 'decimal', value: g[k] == null ? '' : g[k], onchange: e => { g[k] = e.target.value === '' ? null : num(Number(e.target.value)); save(); paintLive(); } }));
  const val = keepDraft(c, 'val', h('input', { class: 'inp', type: 'number', min: '0', inputmode: 'decimal', placeholder: 'القيمة', 'aria-label': 'قيمة القياس' }));
  const at = h('input', { class: 'inp', type: 'date', max: today(), value: today(), 'aria-label': 'تاريخ القياس' });
  const err = h('p', { class: 'sp-err', role: 'alert' });
  const add = e => { e.preventDefault(); const v = num(Number(val.value)); if (val.value === '' || v == null) { err.textContent = 'أدخل قيمة صحيحة.'; return val.focus(); }
    if (!isDate(at.value) || at.value > today()) { err.textContent = 'اختر تاريخًا لا يتجاوز اليوم.'; return at.focus(); }
    delete drafts(c).val; g.hist.push({ id: uid(), at: at.value, v }); set(); toast('أضيف القياس'); };
  return h('section', { class: 'sp-card' }, h('h2', {}, 'قياس النتيجة'),
    h('label', { class: 'fld' }, h('span', {}, 'المؤشر'), h('input', { class: 'inp', placeholder: 'مثل: عدد الغيابات في الشهر', maxlength: '80', value: g.name, onchange: e => { g.name = e.target.value.trim(); save(); } })),
    h('div', { class: 'sp-row' }, field('before', 'قبل التدخل'), field('target', 'الهدف')),
    live,
    h('h3', { class: 'sp-h3' }, 'قياس جديد'),
    h('form', { class: 'sp-row', onsubmit: add }, val, at, h('button', { class: 'btn pri', type: 'submit' }, 'أضف')), err,
    g.hist.length ? h('ul', { class: 'sp-hist' }, [...g.hist].reverse().map(p => h('li', {}, h('span', {}, p.at), h('b', {}, String(p.v)), confirmBtn('حذف', () => { g.hist = g.hist.filter(x => x.id !== p.id); set(); })))) : null);
}

/* ---------- parent reports: the weekly text from the parent app, pasted or read from a file on this computer ---------- */
const MOODC = { calm: '#3FD8A0', hopeful: '#FFB547', tired: '#A68BFF', anxious: '#35C6EA', angry: '#FF6B6B', sad: '#6F95FF' };
const MOODW = { 'هادئ': 'calm', calme: 'calm', calm: 'calm', 'متفائل': 'hopeful', optimiste: 'hopeful', hopeful: 'hopeful', 'متعب': 'tired', 'fatigué·e': 'tired', tired: 'tired',
  'قلق': 'anxious', 'anxieux·se': 'anxious', anxious: 'anxious', 'غاضب': 'angry', 'en colère': 'angry', angry: 'angry', 'حزين': 'sad', triste: 'sad', sad: 'sad' };
const LABELS = { moods: ['المزاج', 'Humeur', 'Mood'], sits: ['المواقف', 'Situations'], refl: ['تأمّل الأسبوع', 'Réflexion', 'Reflection'], plans: ['الخطط المطبّقة', 'Plans appliqués', 'Plans applied'], teen: ['تسجيلات الابن', 'Check-ins de l’ado', 'Teen check-ins'] };
const label = (line, k) => LABELS[k].find(l => line.startsWith(l));
/** Reads the weekly report written by the parent app (in Arabic, French or English). What it does not recognise stays as plain lines. */
function parseReport(text) {
  const R = { week: '', days: null, moods: [], sits: [], refl: [], plans: '', teen: '', other: [] }; let sec = '', gap = false;
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim(); if (!line) { gap = true; continue; }
    const cont = !gap; gap = false;
    let m, l;
    if (!R.week && /مساحة أمان|Masahat Aman/.test(line)) { R.week = line.replace(/\s*[—-]\s*(مساحة أمان|Masahat Aman)\s*$/, ''); continue; }
    if (R.days == null && (m = line.match(/(\d+)\s*(?:من|sur|of)\s*7\b/))) { R.days = +m[1]; continue; }
    if ((l = label(line, 'moods')) && /[:：]/.test(line.slice(l.length, l.length + 3))) {
      R.moods = line.slice(line.indexOf(':') + 1).split(/[،,]/).map(x => { const mm = x.trim().match(/^(.+?)\s*×\s*(\d+)$/); return mm ? { name: mm[1], k: MOODW[mm[1].toLowerCase()] || '', n: +mm[2] } : null; }).filter(Boolean); sec = ''; continue; }
    if ((l = label(line, 'plans')) && line.includes(':')) { R.plans = line.slice(line.indexOf(':') + 1).trim(); sec = ''; continue; }
    if ((l = label(line, 'teen'))) { R.teen = line.slice(line.indexOf(':') + 1).trim(); sec = ''; continue; }
    if (label(line, 'sits') && line.endsWith(':')) { sec = 'sits'; continue; }
    if (label(line, 'refl') && line.endsWith(':')) { sec = 'refl'; continue; }
    if (sec === 'sits' && line.startsWith('✦') && R.sits.length) { R.sits[R.sits.length - 1].good = line.replace(/^✦\s*/, ''); continue; }
    if (sec === 'sits' && line.startsWith('- ')) { const [head, ...rest] = line.slice(2).split(' | '); const i = head.indexOf(': '); R.sits.push({ day: i > 0 ? head.slice(0, i) : '', text: i > 0 ? head.slice(i + 2) : head, more: rest, good: '' }); continue; }
    if (sec === 'refl' && line.startsWith('- ')) { R.refl.push(line.slice(2)); continue; }
    /* run 36: a situation or a reflection written on several lines (reports sent by older versions): the next line belongs to the one above */
    const S = R.sits[R.sits.length - 1];
    if (cont && sec === 'sits' && S) { if (S.good) S.good += ' ' + line; else { const [a, ...rest] = line.split(' | '); if (S.more.length) S.more[S.more.length - 1] += ' ' + a; else S.text += ' ' + a; S.more.push(...rest); } continue; }
    if (cont && sec === 'refl' && R.refl.length) { R.refl[R.refl.length - 1] += ' ' + line; continue; }
    R.other.push(line);
  }
  R.ok = !!(R.week || R.days != null || R.moods.length || R.sits.length);
  return R;
}
function reportView(r) {
  const P = parseReport(r.text);
  const raw = h('details', { class: 'sp-raw' }, h('summary', {}, 'النص كما وصل'), h('pre', { class: 'sp-ut' }, r.text));
  if (!P.ok) return [h('p', { class: 'sp-hint' }, 'لم نتعرف على شكل التقرير، فهذا نصه كما هو.'), h('pre', { class: 'sp-pre sp-ut' }, r.text)];
  const tot = P.moods.reduce((s, x) => s + x.n, 0) || 1;
  return [
    h('div', { class: 'sp-rtop' },
      P.days != null ? h('div', { class: 'sp-ring', style: `--p:${P.days / 7}`, role: 'img', 'aria-label': 'أيام مسجلة: ' + P.days + ' من 7' }, h('b', {}, String(P.days)), h('small', {}, 'من 7')) : null,
      h('div', { style: 'flex:1;min-width:0' }, h('b', {}, P.week ? bi(P.week) : 'تقرير أسبوعي'), h('small', {}, 'وصل في ', h('bdi', {}, r.at)),
        P.moods.length ? h('div', { class: 'sp-mbar', role: 'img', 'aria-label': P.moods.map(x => x.name + ' ' + x.n).join('، ') }, P.moods.map((x, i) => h('i', { style: `flex:${x.n / tot};background:${MOODC[x.k] || 'var(--sec)'};--d:${(i * .08).toFixed(2)}s` }))) : null,
        P.moods.length ? h('div', { class: 'sp-mkey' }, P.moods.map(x => h('span', { style: '--c:' + (MOODC[x.k] || 'var(--sec)') }, bi(x.name + ' ×' + x.n)))) : null)),
    P.sits.length ? h('ol', { class: 'sp-sits' }, P.sits.map(s => h('li', {}, h('small', {}, bi(s.day)), h('p', { class: 'sp-ut' }, s.text), s.more.length ? h('span', { class: 'sp-more' }, bi(s.more.join(' · '))) : null, s.good ? h('span', { class: 'sp-good' }, '✦ ', bi(s.good)) : null))) : null,
    P.plans ? h('p', { class: 'sp-line' }, h('b', {}, 'الخطط المطبّقة: '), bi(P.plans)) : null,
    P.teen ? h('p', { class: 'sp-line' }, h('b', {}, 'تسجيلات الابن: '), bi(P.teen)) : null,
    P.refl.length ? h('div', { class: 'sp-refl' }, h('b', {}, 'تأمّل الوالد'), h('ul', {}, P.refl.map(x => h('li', { class: 'sp-ut' }, x)))) : null,
    raw];
}
function reportsCard(c) {
  const ta = keepDraft(c, 'report', h('textarea', { class: 'inp', style: 'min-height:110px', placeholder: 'ألصق هنا التقرير الأسبوعي كما وصلك من تطبيق الوالد', 'aria-label': 'نص تقرير الوالد', maxlength: '20000' }));
  const err = h('p', { class: 'sp-err', role: 'alert' });
  const keep = text => { text = String(text || '').trim().slice(0, 20000); if (!text) { err.textContent = 'لا يوجد نص.'; return ta.focus(); }
    if (c.reports.some(r => r.text === text)) { err.textContent = 'هذا التقرير محفوظ من قبل.'; return; }
    c.reports.unshift({ id: uid(), at: today(), text }); if (text === ta.value.trim().slice(0, 20000)) delete drafts(c).report; save(); render(); toast('حُفظ تقرير الوالد'); };
  const file = h('input', { type: 'file', accept: '.txt,text/plain', class: 'sr', 'aria-label': 'ملف نصي', onchange: async () => { const f = file.files[0]; if (!f) return; if (f.size > 200000) { file.value = ''; err.textContent = 'الملف كبير جدًا.'; return; } const txt = await readFile(f); file.value = ''; keep(txt); } });
  return h('section', { class: 'sp-card sp-reps' }, h('h2', {}, 'تقارير الوالد'),
    h('p', { class: 'sp-hint' }, 'يُقرأ التقرير على هذا الجهاز فقط، ولا يُرسل إلى أي مكان.'),
    ta, h('div', { class: 'sp-row', style: 'margin-top:10px' }, h('button', { class: 'btn pri', onclick: () => keep(ta.value) }, 'احفظ التقرير'), h('label', { class: 'btn sm', style: 'flex:0 0 auto' }, 'أو افتح ملفًا نصيًا', file)), err,
    c.reports.map((r, i) => h('article', { class: 'sp-rep', style: `--d:${(i * .06).toFixed(2)}s` }, reportView(r), h('div', { style: 'margin-top:8px' }, confirmBtn('حذف التقرير', () => { c.reports = c.reports.filter(x => x.id !== r.id); save(); render(); })))));
}

/* ---------- board: the cases that need a look, most urgent first ---------- */
function reasons(c) {
  const R = [], t = today(), last = [c.opened, ...c.notes.map(n => n.at), ...c.reports.map(r => r.at), ...c.goal.hist.map(p => p.at)].filter(isDate).sort().pop();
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
      L.map((x, j) => h('button', { class: 'sp-bcard', style: `--d:${(j * .06).toFixed(2)}s`, onclick: () => openCase(x.c.id) },
        h('b', {}, x.c.code), h('small', {}, x.r.map(r => r[1]).join(' · ')), chart(x.c, false)))) : null; })));
}

/* ---------- printed report: judgements are never included ---------- */
function printReport(c) {
  const sec = (title, type) => { const L = c.notes.filter(n => n.type === type); return L.length ? [h('h2', {}, title), h('ul', {}, L.map(n => h('li', {}, n.at + ': ', bi(dates(n.text)))))] : []; };
  const g = c.goal;
  $('#print').replaceChildren(
    h('h1', {}, 'تقرير المواكبة الاجتماعية'),
    h('p', {}, joinN([['الحالة: ', bi(c.code)], c.level && ['المستوى: ', bi(c.level)], ['تاريخ التقرير: ', bd(today())]], ' — ')),
    h('p', {}, 'سبب المواكبة: ', c.reason ? bi(c.reason) : 'غير محدد', '. المرحلة الحالية: ' + STAGES[c.stage] + '.'),
    ...(c.risk.on ? [h('h2', {}, 'خطر على السلامة'), h('p', { class: 'sp-ut' }, c.risk.what ? dates(c.risk.what) : 'لم يوصف بعد.'), h('p', {}, c.risk.reported ? ['رُفع إلى المدير في ', bd(c.risk.reported), '.'] : 'لم يُسجَّل رفعه إلى المدير بعد.')] : []),
    ...sec('الوقائع', 'fact'), ...sec('فرضيات للتحقق', 'hypothesis'), ...sec('معطيات ناقصة', 'missing'),
    ...(g.name || g.before != null || g.target != null || g.now != null ? [h('h2', {}, 'قياس النتيجة'), h('p', {}, joinN([g.name ? bi(g.name) : 'المؤشر', g.before != null && 'قبل التدخل: ' + g.before, g.now != null && 'الآن: ' + g.now, g.target != null && 'الهدف: ' + g.target], ' — ')), ...(g.hist.length ? [h('ul', {}, g.hist.map(p => h('li', {}, p.at + ': ' + p.v)))] : []), ...(progress(g) != null ? [h('p', {}, 'التقدم نحو الهدف: ' + Math.round(progress(g) * 100) + '%')] : [])] : []),
    chart(c, true) || '',
    ...(() => { const L = c.reports.map(r => parseReport(r.text)).filter(P => P.ok); return L.length ? [h('h2', {}, 'ما نقله الوالد'), h('ul', {}, L.map(P => h('li', {}, joinN([P.week ? bi(P.week) : 'أسبوع', P.days != null && 'أيام مسجّلة: ' + P.days + ' من 7', P.moods.length && ['المزاج: ', joinN(P.moods.map(x => bi(x.name + ' ×' + x.n)), '، ')]], ' — '))))] : []; })(),
    h('p', { style: 'margin-top:8mm' }, 'هذا التقرير وصف اجتماعي تربوي، وليس تشخيصًا سريريًا.'),
    h('p', { style: 'margin-top:10mm' }, 'التوقيع:'));
  window.print();
}

function render() {
  const c = db.cases.find(x => x.id === openId);
  $('#sp').replaceChildren(...(c ? caseView(c) : listView()).flat().filter(Boolean));
}
let theme = ''; try { theme = (localStorage.getItem('masahat_v3_theme') || '').replace(/"/g, ''); } catch (e) { /* storage closed: the page still opens */ } // same choice as the parent app
document.documentElement.setAttribute('data-mode', theme !== 'light' && (theme !== 'auto' || matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light');
render();
})();
