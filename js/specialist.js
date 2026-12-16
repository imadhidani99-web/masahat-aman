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
    goal: { name: str(c.goal && c.goal.name), before: num(c.goal && c.goal.before), target: num(c.goal && c.goal.target), now: num(c.goal && c.goal.now) }
  })) };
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
    const c = { id: uid(), code: v, level: level.value.trim(), reason: reason.value.trim(), opened: today(), stage: 0, notes: [], risk: { on: false, what: '', reported: '' }, goal: { name: '', before: null, target: null, now: null } };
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
    h('section', { class: 'sp-card' }, h('h2', {}, 'حالة جديدة'),
      h('p', { class: 'sp-hint' }, 'استعمل رمزًا بدل اسم التلميذ. تبقى المعطيات في هذا المتصفح فقط وبلا تشفير، فلا تستعمل حاسوبًا مشتركًا.'),
      h('form', { class: 'sp-row', onsubmit: add }, code, level, reason, h('button', { class: 'btn pri', type: 'submit' }, 'افتح الحالة')), err),
    sorted.length ? sorted.map(c => h('button', { class: 'sp-case' + (c.risk.on ? ' risk' : ''), onclick: () => { openId = c.id; render(); window.scrollTo(0, 0); } },
      h('span', {}, h('b', {}, c.code), h('small', {}, [c.level, c.reason].filter(Boolean).join(' · '))),
      c.risk.on ? tag('خطر', '#B23A48') : null, tag(STAGES[c.stage], '#2A6A92')))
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
      h('div', { class: 'sp-stages' }, STAGES.map((s, i) => h('button', { class: i < c.stage ? 'past' : '', 'aria-current': i === c.stage ? 'step' : null, onclick: () => { c.stage = i; save(); render(); } }, s)))),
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
function goalCard(c) {
  const g = c.goal;
  const field = (k, l) => h('label', {}, l, h('input', { class: 'inp', type: 'number', min: '0', inputmode: 'numeric', value: g[k] ?? '', onchange: e => { g[k] = e.target.value === '' ? null : num(Number(e.target.value)); save(); render(); } }));
  const rows = [['before', 'قبل', '#B23A48'], ['now', 'الآن', '#2A6A92'], ['target', 'الهدف', '#2E7D5B']].filter(([k]) => g[k] != null);
  const max = Math.max(1, ...rows.map(([k]) => g[k]));
  return h('section', { class: 'sp-card' }, h('h2', {}, 'قياس النتيجة'),
    h('label', { class: 'fld' }, h('span', {}, 'المؤشر'), h('input', { class: 'inp', placeholder: 'مثل: عدد الغيابات في الشهر', maxlength: '80', value: g.name, onchange: e => { g.name = e.target.value.trim(); save(); } })),
    h('div', { class: 'sp-row' }, field('before', 'قبل التدخل'), field('target', 'الهدف'), field('now', 'الآن')),
    rows.map(([k, l, col]) => h('div', { class: 'sp-bar' }, h('span', {}, l), h('div', {}, h('i', { style: `width:${g[k] / max * 100}%;background:${col}` })), h('b', {}, String(g[k])))));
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
    ...(g.name || g.before != null || g.target != null || g.now != null ? [h('h2', {}, 'قياس النتيجة'), h('p', {}, [g.name || 'المؤشر', g.before != null && 'قبل التدخل: ' + g.before, g.now != null && 'الآن: ' + g.now, g.target != null && 'الهدف: ' + g.target].filter(Boolean).join(' — '))] : []),
    h('p', { style: 'margin-top:8mm' }, 'هذا التقرير وصف اجتماعي تربوي، وليس تشخيصًا سريريًا.'),
    h('p', { style: 'margin-top:10mm' }, 'التوقيع:'));
  window.print();
}

function render() {
  const c = db.cases.find(x => x.id === openId);
  $('#sp').replaceChildren(...(c ? caseView(c) : listView()).flat().filter(Boolean));
}
const theme = (localStorage.getItem('masahat_v3_theme') || '').replace(/"/g, ''); // same choice as the parent app
document.documentElement.setAttribute('data-mode', theme === 'dark' || (theme !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light');
render();
})();
