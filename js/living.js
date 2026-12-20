/* The living layer: a mood-coloured sky, a WebGL orb, page transitions and small motion helpers.
   Loaded before app.js. Everything is decorative: without WebGL or with reduced motion the app works the same.
   The cursor glow and border light follow ideas from Magic UI (MIT), rewritten here in plain CSS and JS. */
/* run 27: iPhones before iOS 13.4 have no ResizeObserver (the year sky and four games use it): a small stand-in calls back after observe and on each window resize */
if (!window.ResizeObserver) window.ResizeObserver = class {
  constructor(cb) { this.on = () => cb([], this); }
  observe(el) { if (!this.n) { this.n = 1; addEventListener('resize', this.on); addEventListener('orientationchange', this.on); }
    let k = 0; const go = () => { if (el.isConnected && el.clientWidth) this.on(); else if (k++ < 180) requestAnimationFrame(go); }; requestAnimationFrame(go); } // first call once the element is on the page
  unobserve() {} disconnect() { removeEventListener('resize', this.on); removeEventListener('orientationchange', this.on); }
};
const LIVE = (() => {
  'use strict';
  const root = document.documentElement;
  const still = matchMedia('(prefers-reduced-motion: reduce)');

  /* ---- how much the phone can draw: 2 everything, 1 a still sky and a softer orb, 0 also no blur ---- */
  let mode = 'auto', level = 2, frames = 0, spent = 0, warm = 0;
  const quiet = () => still.matches || mode === 'off';
  function setLevel(n) { level = n; root.setAttribute('data-fx', n); }
  /** 'auto' measures and lowers the level by itself, 'on' keeps everything, 'off' stops the decorative motion. */
  function fx(m) { mode = ['auto', 'on', 'off'].includes(m) ? m : 'auto'; frames = spent = warm = 0; root.toggleAttribute('data-still', mode === 'off'); setLevel(mode === 'off' ? 1 : 2); setTimeout(start, 0); }
  /** Called with the time between two frames. A level drops when two seconds run under 40 frames a second.
      The first two seconds do not count (the page is loading), nor gaps over 180 ms (the browser is holding a hidden page back). */
  function measure(ms) {
    if (mode !== 'auto' || !level || ms > 180) return; frames++; spent += ms; if (spent < 2000) return;
    const fps = frames * 1000 / spent; frames = spent = 0;
    if (warm++ && fps < 40) { setLevel(level - 1); warm = 0; }
  }
  // two colours and a tempo for each mood; '' is the parent (teal) and the teen (coral) together
  const MOODFX = {
    '': ['#45E6D0', '#FF7A5C', .7], calm: ['#4FF0B0', '#2BB8E0', .4], hopeful: ['#FFCB57', '#FF8A5C', 1],
    tired: ['#B0A2FF', '#5C7BE0', .28], anxious: ['#55C8FF', '#8F7BFF', 1.7], angry: ['#FF7C6C', '#FFB03A', 2.2], sad: ['#86AAFF', '#4FC3D9', .35],
    // skies won at the end of a chapter (CHAPTERS in js/content.js)
    sea: ['#3FD8F0', '#3F7BFF', .5], dawn: ['#FF9EC0', '#FFC37A', .6], night: ['#A68BFF', '#3E5BE8', .4], garden: ['#8BE86B', '#1FC7A0', .6], feast: ['#FFD65A', '#FF6FA0', 1], aurora: ['#7CF5D6', '#B46BFF', .7], prism: ['#FF8FD8', '#6BD8FF', .8], cosmos: ['#8FA8FF', '#FFD27A', .45], moon: ['#9DB4FF', '#F5D58A', .3], honey: ['#FFB65C', '#E77BD0', .5], lagoon: ['#5CE1E6', '#7A6BFF', .5], ember: ['#FF7A59', '#FFD36B', .6], dusk: ['#FF9A8B', '#8F6BFF', .55], mend: ['#FF9F7A', '#6FD3FF', .45], week: ['#7CF5D6', '#FFCB57', .5], spark: ['#FFD27A', '#FF6FC8', .65], neon: ['#5CF2FF', '#FF5CA8', .7]
  };
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
  let goal = MOODFX[''], cur = { a: rgb(goal[0]), b: rgb(goal[1]), s: goal[2] };

  /* ---- sky ---- */
  const aura = document.createElement('div');
  aura.className = 'aura'; aura.setAttribute('aria-hidden', 'true'); aura.innerHTML = '<i></i><i></i><i></i>';
  document.body.prepend(aura);
  function mood(key) {
    goal = MOODFX[key] || MOODFX[''];
    root.style.setProperty('--m1', goal[0]); root.style.setProperty('--m2', goal[1]);
    if (quiet()) { cur = { a: rgb(goal[0]), b: rgb(goal[1]), s: goal[2] }; draw(); }
  }

  /* ---- orb ---- */
  const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const FS = `precision highp float;uniform vec2 r,m;uniform float t;uniform vec3 a,b;
  float h(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
  float n(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
    return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),
               mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
  float f(vec3 p){return n(p)*.55+n(p*2.1)*.3+n(p*4.3)*.15;}
  void main(){
    vec2 p=(gl_FragCoord.xy*2.-r)/r.y*1.38;float an=atan(p.y,p.x);
    float R=1.+.022*sin(an*3.+t*1.3)+.016*sin(an*5.-t*1.7);float d=length(p)/R;
    vec3 c=vec3(0.);float al=0.;
    if(d<1.){float z=sqrt(1.-d*d);vec3 N=vec3(p/R,z);
      vec3 q=N*1.35+vec3(0.,t*.16,t*.11);float w=f(q+1.7*f(q+vec3(t*.12)));
      c=mix(b*.95,a*.9,smoothstep(.38,.6,w));c=mix(c,a*1.15+.12,smoothstep(.62,.86,w)*.7);
      vec3 L=normalize(vec3(m*.9+vec2(-.35,.55),.9));float li=max(dot(N,L),0.);
      c*=.42+.72*li;c+=pow(li,38.)*.75;c+=a*pow(1.-z,2.4)*.95;al=smoothstep(1.,.975,d);}
    float g=exp(-max(d-1.,0.)*7.)*.42*smoothstep(1.38,1.12,length(p));
    gl_FragColor=vec4(c*al+a*g*(1.-al),al+g*(1.-al));}`;
  const cv = document.createElement('canvas'); cv.className = 'orbcv'; cv.setAttribute('aria-hidden', 'true');
  let gl = null, U = null, time = 0, last = 0, running = false, mx = 0, my = 0, tx = 0, ty = 0;
  function init() {
    gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
    if (!gl) return;
    const pr = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) {
      const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { gl = null; return; }
      gl.attachShader(pr, s);
    }
    gl.linkProgram(pr); gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    U = Object.fromEntries(['r', 'm', 't', 'a', 'b'].map(k => [k, gl.getUniformLocation(pr, k)]));
  }
  init();
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); running = false; });
  cv.addEventListener('webglcontextrestored', () => { init(); start(); });
  function draw() {
    if (!gl || !cv.isConnected) return;
    const size = Math.round(cv.clientWidth * Math.min(devicePixelRatio || 1, [.6, 1, 2][level])); if (!size) return;
    if (cv.width !== size) { cv.width = cv.height = size; gl.viewport(0, 0, size, size); }
    gl.uniform2f(U.r, size, size); gl.uniform2f(U.m, mx, my); gl.uniform1f(U.t, time);
    gl.uniform3fv(U.a, cur.a); gl.uniform3fv(U.b, cur.b); gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  const visible = () => cv.isConnected && cv.offsetParent !== null && !document.hidden;
  /* the page is locked when a sheet or the teen space is open: the orb inside the teen space still moves, unless a sheet covers it too (run 17) */
  const covered = () => !!document.body.style.overflow && !(cv.closest('.teenv') && !document.querySelector('.ovl,.fsx'));
  function frame(now) {
    if (!visible() || quiet()) { running = false; return; }
    measure(now - last);
    const dt = Math.min((now - last) / 1000, .05); last = now; const k = 1 - Math.exp(-dt * 3.2), A = rgb(goal[0]), B = rgb(goal[1]);
    for (let i = 0; i < 3; i++) { cur.a[i] += (A[i] - cur.a[i]) * k; cur.b[i] += (B[i] - cur.b[i]) * k; }
    cur.s += (goal[2] - cur.s) * k; time += dt * cur.s * 1.6; mx += (tx - mx) * k; my += (ty - my) * k;
    const box = cv.getBoundingClientRect();
    if (box.bottom > 0 && !covered()) draw(); // skip while scrolled away or covered by a sheet
    requestAnimationFrame(frame);
  }
  function start() {
    if (!gl) return;
    if (quiet()) { requestAnimationFrame(draw); return; }
    if (running) return; running = true; last = performance.now(); requestAnimationFrame(frame);
  }
  document.addEventListener('visibilitychange', start);
  /** The one orb on the page; it moves to whichever view asks for it. */
  function orb() { setTimeout(start, 0); const w = document.createElement('span'); w.className = gl ? 'orbw' : 'orbw flat'; w.append(cv); return w; }

  /* ---- light that follows the finger or the mouse ---- */
  addEventListener('pointermove', e => {
    tx = e.clientX / innerWidth * 2 - 1; ty = 1 - e.clientY / innerHeight * 2;
    const c = e.target.closest && e.target.closest('.clay,.gcard,.qt,.tile,.prof,.entry');
    if (c) { const b = c.getBoundingClientRect(); c.style.setProperty('--mx', e.clientX - b.left + 'px'); c.style.setProperty('--my', e.clientY - b.top + 'px'); }
  }, { passive: true });

  /** Change page with the browser's own view transition when it has one. */
  function page(change) {
    if (!document.startViewTransition || quiet() || document.hidden) { change(); return; }
    const tr = document.startViewTransition(change); for (const p of [tr.ready, tr.finished]) p.catch(() => {});
  }
  /** Theme change: the new colours open as a circle from the place the finger touched (keyboard: the middle). */
  let px = innerWidth / 2, py = innerHeight / 2;
  addEventListener('pointerdown', e => { px = e.clientX; py = e.clientY; }, { passive: true, capture: true });
  addEventListener('keydown', () => { px = innerWidth / 2; py = innerHeight / 2; }, { capture: true });
  function reveal(change) {
    if (!document.startViewTransition || quiet() || document.hidden) { change(); return; }
    const r = document.documentElement; r.classList.add('vt-reveal');
    const R = Math.hypot(Math.max(px, innerWidth - px), Math.max(py, innerHeight - py)), at = ` at ${px}px ${py}px)`;
    const tr = document.startViewTransition(change);
    tr.ready.then(() => r.animate({ clipPath: ['circle(0px' + at, `circle(${R}px` + at] },
      { duration: 700, easing: 'cubic-bezier(.3,.9,.2,1)', pseudoElement: '::view-transition-new(root)' })).catch(() => {});
    tr.finished.catch(() => {}).then(() => r.classList.remove('vt-reveal'));
  }
  /** Numbers run up to their value. */
  function count(box) {
    if (quiet() || document.hidden) return;
    box.querySelectorAll('.mstats b,.pts b,.pst b').forEach(b => {
      const n = [...b.childNodes].find(x => x.nodeType === 3 && /^\d+$/.test(x.data)); if (!n || +n.data < 2) return;
      const end = +n.data, t0 = performance.now(), D = 800;
      const step = now => { const p = Math.min(1, (now - t0) / D); n.data = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step); setTimeout(() => { n.data = end; }, D + 100);
    });
  }
  return { mood, fx, orb, page, reveal, count, start, get still() { return quiet(); } };
})();
