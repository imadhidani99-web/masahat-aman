(() => {
'use strict';
{ const rc=Element.prototype.replaceChildren||function(...k){ this.textContent=""; this.append(...k); }; Element.prototype.replaceChildren=function(...k){ return rc.apply(this,k.flat(9).filter(x=>x!=null&&x!==false)); }; }
/* run 27: browsers without inert (iOS before 15.5, Chrome before 102): the property becomes an attribute that also hides the layer from screen readers,
   and a Tab that lands behind the top layer is sent back to the first button of the layer that can be reached */
if(!('inert' in HTMLElement.prototype)){
  Object.defineProperty(HTMLElement.prototype,'inert',{configurable:true,get(){ return this.hasAttribute('inert'); },
    set(v){ if(v){ this.setAttribute('inert',''); this.setAttribute('aria-hidden','true'); } else { this.removeAttribute('inert'); this.removeAttribute('aria-hidden'); } }});
  document.addEventListener('focusin',e=>{ const x=e.target; if(!x||!x.closest||!x.closest('[inert]')) return;
    const to=[...document.querySelectorAll('button,a[href],input,textarea,select,summary,[tabindex]:not([tabindex="-1"])')].find(n=>!n.disabled&&n.getClientRects().length&&!n.closest('[inert]'));
    if(to) to.focus({preventScroll:true}); else x.blur(); });
}
/* ============ storage ============ */
const KEY='masahat_v3', LANGK='masahat_v3_lang', THEMEK='masahat_v3_theme', LIKEK='masahat_v3_likes', SEENK='masahat_v3_seen', PLAYK='masahat_v3_play', BIOK='masahat_v3_bio';
const DEFAULT_CONTACT=''; // set by each family in Settings; never hard-code a number
const lsGet=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v);}catch(e){return d;}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true;}catch(e){return false;}};
const lsRaw=k=>{try{return localStorage.getItem(k);}catch(e){return null;}};
function fill(o){
  o=(o&&typeof o==='object'&&!Array.isArray(o))?o:{};
  o.v=3; o.names=Object.assign({parent:'',teen:''},o.names||{}); o.photos=Object.assign({parent:'',teen:''},o.photos||{});
  o.contact=String(o.contact||DEFAULT_CONTACT).replace(/\D/g,'')||DEFAULT_CONTACT; o.specialistName=o.specialistName||'';
  o.reminder=o.reminder||'weekly'; o.year=o.year||new Date().getFullYear();
  for(const k of ['days','weeks','months']) if(!o[k]||typeof o[k]!=='object') o[k]={};
  for(const k of ['plans','sent']) if(!Array.isArray(o[k])) o[k]=[];
  for(const [k,d] of Object.entries(o.days)){ if(!d||typeof d!=='object'){delete o.days[k];continue;}
    o.days[k]=Object.assign({situation:'',mood:'',parentReaction:'',teenReaction:'',good:[],tags:[],note:'',applied:''},d); for(const f of ['good','tags']) if(!Array.isArray(o.days[k][f])) o.days[k][f]=[]; }
  /* run 38: a changed or damaged file: pictures come from this phone only (never an address on the internet), and a broken plan does not stop the app */
  for(const r of ['parent','teen']) if(!/^(data:image\/|img\/avatars\/)/.test(o.photos[r])) o.photos[r]='';
  o.plans=o.plans.filter(p=>p&&typeof p==='object');
  return o;
}
{ const raw=lsRaw(KEY); if(raw){ try{JSON.parse(raw);}catch(e){ /* unreadable: keep a copy once, before a save writes over it */ if(lsRaw(KEY+'_unread')==null) try{localStorage.setItem(KEY+'_unread',raw);}catch(e2){} } } }
let S=fill(lsGet(KEY,null));
/* run 34: when the phone has no room left, say it in words, and do not let the "Saved" message of the same tap cover it */
let failAt=-1e9; const saveFail=()=>{ failAt=-1e9; toast(t('saveNo'),5200); failAt=performance.now(); return false; };
const save=()=>lsSet(KEY,S)||saveFail();
let PLAY=Object.assign({points:0,done:{},beh:[],chart:{},reward:'',goal:15,plans:[],therm:[]},lsGet(PLAYK,{}));
/** Our year (I24): the day each chapter was finished, in PLAY.chd {sky: day}. Chapters finished before this was added get 0 (no date, not on the timeline). */
function stampCh(){ if(typeof CHAPTERS==='undefined') return; const first=!PLAY.chd||typeof PLAY.chd!=='object'; if(first) PLAY.chd={};
  for(const c of CHAPTERS) if(!(c.sky in PLAY.chd)&&c.games.every(id=>PLAY.done&&PLAY.done[id])) PLAY.chd[c.sky]=first?0:todayKey(); }
if(!PLAY.chd) stampCh();
const savePlay=()=>{ stampCh(); return lsSet(PLAYK,PLAY)||saveFail(); };
const rawPick=(k,ok,d)=>{const r=(lsRaw(k)||'').replace(/"/g,'');return ok.includes(r)?r:d;};
const lsSetRaw=(k,v)=>{try{localStorage.setItem(k,v);}catch(e){}};
let LANG=rawPick(LANGK,['ar','fr','en'],'ar');
let THEME=rawPick(THEMEK,['light','dark','auto'],'dark');
const FXK='masahat_v3_fx'; let FX=rawPick(FXK,['auto','on','off'],'auto'); LIVE.fx(FX);

/* ============ helpers ============ */
const LI=()=>({ar:0,fr:1,en:2})[LANG];
/* French: a no-break space before ? ! and inside « », so the mark never sits alone on a new line (run 17) */
const nb=s=>LANG==='fr'&&typeof s==='string'?s.replace(/ ([?!»;])/g,'\u00A0$1').replace(/« /g,'«\u00A0'):s;
/* list comma and label colon in the screen's language: Arabic "، ", French " :" with a no-break space */
const comma=()=>LANG==='ar'?'، ':', ', col=()=>LANG==='fr'?'\u00A0:':':';
/* a text may hold one form per number ({one,two,few,many,other}), picked by the first number given; Arabic 3 to 10 take the plural (run 18) */
const PR={}; const plf=(v,a)=>{ const n=+a.find(x=>typeof x==='number'); let c='other'; try{ c=(PR[LANG]||(PR[LANG]=new Intl.PluralRules(LANG))).select(n); }catch(e){ c=n===1?'one':'other'; }
  return v[c]||(c==='zero'&&v.few)||v.many||v.other||v.one; };
const t=(k,...a)=>{let v=(T[k]||[k,k,k])[LI()]; if(v&&typeof v==='object') v=plf(v,a); let s=nb(v);a.forEach((v,i)=>{s=s.split('{'+i+'}').join(v);});return s;};
const tx=o=>o?nb(o[LANG]||o.ar):'';
const tv=(map,v)=>map[v]?nb(map[v][LI()]):v;
const $=(s,r=document)=>r.querySelector(s);
function h(tag,attrs,...kids){
  const n=document.createElement(tag);
  if(attrs) for(const [k,v] of Object.entries(attrs)){
    if(v==null||v===false) continue;
    if(k==='class') n.className=v; else if(k==='html') n.innerHTML=v;
    else if(k.startsWith('on')) n.addEventListener(k.slice(2),v);
    else if(k==='value') n.value=v; else n.setAttribute(k,v===true?'':String(v));
  }
  for(const c of kids.flat(9)){ if(c==null||c===false) continue; n.append(c instanceof Node?c:document.createTextNode(String(c))); }
  return n;
}
const pad=n=>String(n).padStart(2,'0');
const keyOf=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const parseKey=k=>{const [y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d);};
const addDays=(k,n)=>{const d=parseKey(k);d.setDate(d.getDate()+n);return keyOf(d);};
const todayKey=()=>keyOf(new Date());
const mondayOf=k=>{const d=parseKey(k);const w=(d.getDay()+6)%7;d.setDate(d.getDate()-w);return keyOf(d);};
const loc=()=>LANG==='ar'?'ar-u-nu-latn':LANG;
/* run 34: one date formatter per language and shape, made once: making one for each date was most of the work of the calendar and of the profile on slow phones */
const DFM={}; const dfmt=(d,o)=>{ const id=LANG+JSON.stringify(o); return (DFM[id]||(DFM[id]=new Intl.DateTimeFormat(loc(),Object.assign({calendar:'gregory'},o)))).format(d); };
const fmt=(k,o)=>{try{return dfmt(parseKey(k),o||{});}catch(e){return k;}};
/* run 34: a day of another year says its year (5 January 2025 and 5 January 2026 looked the same) */
const yr=k=>k.slice(0,4)===todayKey().slice(0,4)?{}:{year:'numeric'};
const diffDays=(a,b)=>Math.round((parseKey(b)-parseKey(a))/864e5);
function rel(k){const n=diffDays(k,todayKey());if(n===0)return t('today');if(n===1)return t('yesterday');if(n<7)return t('daysAgo',n);return fmt(k,Object.assign({day:'numeric',month:'long'},yr(k)));}
const hasDay=d=>!!(d&&(d.situation||d.mood||d.parentReaction||d.teenReaction||(d.good&&d.good.filter(Boolean).length)||d.note||d.applied));
const logged=()=>Object.keys(S.days).filter(k=>hasDay(S.days[k])).sort().reverse();
const nL=(n,k)=>t(n===1?k+'1':k); /* one day logged, one good moment: singular label (run 17) */
/* run 34: counted from the calendar date, not from local midnight: in Morocco the clock moves around Ramadan, and one day repeated the ideas of the day before (or skipped some) */
const dayIdx=()=>{ const [y,m,d]=todayKey().split('-').map(Number); return Math.round(Date.UTC(y,m-1,d)/864e5); };
const pName=()=>S.names.parent||t('parent'); const tName=()=>S.names.teen||t('teen');
/** 3D artwork: img/3d, Microsoft Fluent Emoji (MIT). */
const art=(name,cls)=>h('img',{class:'art '+(cls||''),src:'img/3d/'+name+'.png',alt:'',width:'64',height:'64',loading:'lazy',decoding:'async',draggable:'false'});
const pair=cls=>h('div',{class:'pair '+(cls||'')},h('img',{src:avatar('parent'),alt:''}),h('img',{src:avatar('teen'),alt:''}));
const face=m=>art(MOOD_KEY[m]||'memo');
const avatar=r=>S.photos[r]||(r==='teen'?AV_TEEN:AV_PARENT);
const likes=()=>new Set(lsGet(LIKEK,[]));
function setLike(k,on){const s=likes();on?s.add(k):s.delete(k);lsSet(LIKEK,[...s]);}
const seen=()=>{const o=lsGet(SEENK,{});return o.d===todayKey()?new Set(o.ids||[]):new Set();};
const markSeen=id=>{const s=seen();s.add(id);lsSet(SEENK,{d:todayKey(),ids:[...s]});};
const vib=()=>{try{navigator.vibrate&&navigator.vibrate(8);}catch(e){}};

/* ============ icons ============ */
const P={
 home:'<path d="M3 10.2 12 3l9 7.2V20a1 1 0 0 1-1 1h-5.5v-6.5h-5V21H4a1 1 0 0 1-1-1z"/>',
 homeF:'<path fill="currentColor" d="M3 10.2 12 3l9 7.2V20a1 1 0 0 1-1 1h-5.5v-6.5h-5V21H4a1 1 0 0 1-1-1z"/>',
 cal:'<rect x="3" y="4.5" width="18" height="16.5" rx="4"/><path d="M3 9.5h18"/><path d="M8 2.8v3.4"/><path d="M16 2.8v3.4"/><path d="M7.5 13.5h.01"/><path d="M12 13.5h.01"/><path d="M16.5 13.5h.01"/><path d="M7.5 17h.01"/><path d="M12 17h.01"/>',
 calF:'<path fill="currentColor" stroke="none" d="M7 4.5h10a4 4 0 0 1 4 4V9.5H3V8.5a4 4 0 0 1 4-4zM3 11h18v6a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z"/><path d="M8 2.8v3.4"/><path d="M16 2.8v3.4"/>',
 plus:'<rect x="3" y="3" width="18" height="18" rx="5.5"/><path d="M12 8v8"/><path d="M8 12h8"/>',
 game:'<path d="M7 7h10a5 5 0 0 1 4.9 6l-.6 3a2.6 2.6 0 0 1-4.6 1.2L15 15H9l-1.7 2.2A2.6 2.6 0 0 1 2.7 16l-.6-3A5 5 0 0 1 7 7z"/><path d="M7.5 10v3"/><path d="M6 11.5h3"/><path d="M15.5 11h.01"/><path d="M17.5 13h.01"/>',
 gameF:'<path fill="currentColor" d="M7 7h10a5 5 0 0 1 4.9 6l-.6 3a2.6 2.6 0 0 1-4.6 1.2L15 15H9l-1.7 2.2A2.6 2.6 0 0 1 2.7 16l-.6-3A5 5 0 0 1 7 7z"/><path stroke="var(--bg)" d="M7.5 10v3M6 11.5h3"/>',
 heart:'<path d="M12 20.5s-8.5-4.9-8.5-11A4.9 4.9 0 0 1 12 6.7a4.9 4.9 0 0 1 8.5 2.8c0 6.1-8.5 11-8.5 11z"/>',
 pulse:'<path d="M12 20.5s-8.5-4.9-8.5-11A4.9 4.9 0 0 1 12 6.7a4.9 4.9 0 0 1 8.5 2.8c0 6.1-8.5 11-8.5 11z"/><path d="M7 12.5h2.6l1.3-2.4 2 4.4 1.2-2h2.9"/>',
 comment:'<path d="M20.7 16.6A9 9 0 1 0 17 20.2L21.5 21z"/>',
 send:'<path d="M21.5 3 10.5 13.5"/><path d="M21.5 3 15 21l-4.5-7.5L3 9z"/>',
 bookmark:'<path d="M18.5 21 12 15.5 5.5 21V4.5a1.5 1.5 0 0 1 1.5-1.5h10a1.5 1.5 0 0 1 1.5 1.5z"/>',
 more:'<circle cx="5" cy="12" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="19" cy="12" r="1.4" fill="currentColor"/>',
 x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
 back:'<path d="M15 5l-7 7 7 7"/>', fwd:'<path d="m9 5 7 7-7 7"/>',
 grid:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18M15 3v18M3 9h18M3 15h18"/>',
 settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
 edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
 trash:'<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
 check:'<path d="M20 6 9 17l-5-5"/>', copy:'<rect x="9" y="9" width="12" height="12" rx="2.5"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
 chat:'<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22z"/><path d="M8 12h.01M12 12h.01M16 12h.01"/>',
 trophy:'<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.7V17c0 .6-.5 1-1 1.2-1.2.5-2 2-2 3.8"/><path d="M14 14.7V17c0 .6.5 1 1 1.2 1.2.5 2 2 2 3.8"/><path d="M18 2H6v7a6 6 0 0 0 12 0z"/>',
 wind:'<path d="M12.8 19.6A2 2 0 1 0 14 16H2"/><path d="M17.5 8a2.5 2.5 0 1 1 2 4H2"/><path d="M9.8 4.4A2 2 0 1 1 11 8H2"/>',
 sparkle:'<path d="M11 3.5 12.9 8.6 18 10.5l-5.1 1.9L11 17.5l-1.9-5.1L4 10.5l5.1-1.9z"/><path d="M19 3v4M21 5h-4"/>',
 triangle:'<path d="M12 3.5 21.5 20h-19z"/><circle cx="12" cy="3.5" r="1.6"/><circle cx="21.5" cy="20" r="1.6"/><circle cx="2.5" cy="20" r="1.6"/>',
 search:'<circle cx="11" cy="11" r="7.5"/><path d="m21 21-4.3-4.3"/>',
 refresh:'<path d="M3 12a9 9 0 0 1 15.5-6.2L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15.5 6.2L3 16"/><path d="M3 21v-5h5"/>',
 smile:'<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M9 9h.01M15 9h.01"/>',
 thermo:'<path d="M14 4v10.5a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0z"/><path d="M12 11v6"/>',
 lock:'<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/>',
 star:'<path d="m12 2.8 2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z"/>',
 puzzle:'<path d="M19.4 14.5a2 2 0 1 0 0-3V8a1 1 0 0 0-1-1h-3.5a2 2 0 1 0-3 0H8a1 1 0 0 0-1 1v3.5a2 2 0 1 0 0 3V18a1 1 0 0 0 1 1h3.5a2 2 0 1 1 3 0h3.9a1 1 0 0 0 1-1z"/>',
 square:'<rect x="4" y="4" width="16" height="16" rx="3"/>',
 globe:'<circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19"/><path d="M12 2.5a14.5 14.5 0 0 1 0 19 14.5 14.5 0 0 1 0-19z"/>',
 camera:'<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/>',
 bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
 report:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/>',
 book:'<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
 flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.4-.5-2-1-3-1-2.1-.2-4 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.2.4-2.3 1-3.3.5 1.2 1.3 2.3 2.5 2.8z"/>',
 moodCalm:'<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><path d="M8.5 9.5c.5-.6 1.5-.6 2 0M13.5 9.5c.5-.6 1.5-.6 2 0"/>',
 moodHopeful:'<circle cx="12" cy="12" r="10"/><path d="M7.5 13h9a4.5 4.5 0 0 1-9 0z"/><path d="M9 9h.01M15 9h.01"/>',
 moodTired:'<circle cx="12" cy="12" r="10"/><path d="M8 10h2.5M13.5 10h2.5M9.5 15.5h5"/>',
 moodAnxious:'<circle cx="12" cy="12" r="10"/><path d="M8 16c.7-.8 1.3-.8 2 0s1.3.8 2 0 1.3-.8 2 0 1.3.8 2 0"/><path d="M7.5 7.5 10 8.5M16.5 7.5 14 8.5M9 11h.01M15 11h.01"/>',
 moodAngry:'<circle cx="12" cy="12" r="10"/><path d="M16 16.5s-1.5-2-4-2-4 2-4 2"/><path d="m7.5 8 3 1.5M16.5 8l-3 1.5M9 11.5h.01M15 11.5h.01"/>',
 moodSad:'<circle cx="12" cy="12" r="10"/><path d="M16 16.5s-1.5-2-4-2-4 2-4 2"/><path d="M9 10h.01M15 10h.01"/>'
};
const ic=(name,cls,sw)=>h('span',{class:'i '+(cls||''),'aria-hidden':'true',html:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw||1.9}" stroke-linecap="round" stroke-linejoin="round">${P[name]||P.sparkle}</svg>`});

/* ============ toast ============ */
let toastT;
function toast(msg,ms){ if(performance.now()-failAt<1500) return; const el=$('#toast');el.firstChild.textContent=msg;el.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>el.classList.remove('on'),ms||2200);}


/* ============ voice: speech-to-text + voice notes ============ */
Object.assign(T,{
  speak:['تكلّم','Dicter','Dictate'], listening:['أستمع… اضغط للإيقاف','J’écoute… touchez pour arrêter','Listening… tap to stop'],
  micNo:['لم يُسمح باستعمال الميكروفون','Micro non autorisé','Microphone not allowed'], micErr:['تعذّر الاستماع، حاول مجددًا','Écoute impossible, réessayez','Couldn’t listen, try again'],
  vnote:['ملاحظة صوتية','Note vocale','Voice note'], vrec:['سجّل ملاحظة صوتية','Enregistrer une note vocale','Record a voice note'], vstop:['إيقاف','Arrêter','Stop'],
  vnNo:['لم تُحفظ الملاحظة الصوتية. قد تكون ذاكرة الهاتف ممتلئة.','La note vocale n’a pas été enregistrée. La mémoire du téléphone est peut-être pleine.','The voice note was not saved. The phone may be full.'],
  vdel:['حذف التسجيل','Supprimer l’enregistrement','Delete recording'], vhint:['حتى دقيقتين. تبقى على جهازك فقط.','Jusqu’à 2 minutes. Reste sur votre appareil.','Up to 2 minutes. Stays on your device only.'],
  voiceTip:['يمكنك أن تتكلم بدل الكتابة','Vous pouvez parler au lieu d’écrire','You can talk instead of typing']
});
const STT=(()=>{
  let mode=null, d=null, cur=null, rec=null, after=null, state='idle'; const subs=new Set();
  const langCode=()=>({ar:'ar-MA',fr:'fr-FR',en:'en-US'})[LANG];
  const setState=s=>{ state=s; subs.forEach(f=>{try{f(s);}catch(e){}}); };
  const emitPartial=txt=>{ if(cur) cur.partial(txt); };
  const emitFinal=txt=>{ if(cur) cur.final(txt); };
  async function init(){
    if(window.claude&&typeof window.claude.use==='function'){
      try{ d=await window.claude.use('dictation'); }catch(e){ d=null; }
      if(d){ mode='claude'; d.onPartial(e=>emitPartial(e.text||'')); d.onFinal(e=>emitFinal(e.text||''));
        d.onState(e=>{ if(e.state==='idle'){ if(e.reason==='not_granted') toast(t('micNo')); else if(e.reason==='upstream_error'||e.reason==='rate_limited') toast(t('micErr')); if(e.reason==='unavailable'){ mode=null; } cur&&cur.partial(''); cur=null; } setState(e.state==='idle'?'idle':'listening'); });
        setState('idle'); return; }
      return; // inside the artifact viewer the browser microphone is not available
    }
    const SR=window.SpeechRecognition||window.webkitSpeechRecognition; if(SR){ mode='web'; setState('idle'); }
  }
  function start(target){
    if(state!=='idle'&&cur===target){ stop(); return; }
    if(state!=='idle'){ stop(); if(mode==='web'){ after=target; return; } } /* run 36: the first field gets its last words, then the second one starts */
    cur=target;
    if(mode==='claude'){ setState('listening'); d.start({language:LANG}).catch(err=>{ const c=err&&err.code; if(c==='not_granted') toast(t('micNo')); else if(c!=='stopped'&&c!=='dismissed') toast(t('micErr')); if(c==='unavailable') d.start().catch(()=>{}); }); return; }
    if(mode==='web'){ const SR=window.SpeechRecognition||window.webkitSpeechRecognition; rec=new SR(); rec.lang=langCode(); rec.continuous=true; rec.interimResults=true;
      rec.onresult=e=>{ let interim=''; for(let i=e.resultIndex;i<e.results.length;i++){ const r=e.results[i]; if(r.isFinal) emitFinal(r[0].transcript); else interim+=r[0].transcript; } emitPartial(interim); };
      rec.onerror=e=>{ toast(e.error==='not-allowed'||e.error==='service-not-allowed'?t('micNo'):t('micErr')); };
      rec.onend=()=>{ cur&&cur.partial(''); cur=null; rec=null; const n=after; after=null; setState('idle'); if(n&&n.live()) start(n); };
      try{ rec.start(); setState('listening'); }catch(e){ toast(t('micErr')); setState('idle'); } }
  }
  function stop(){ after=null; if(mode==='claude'&&d) d.stop().catch(()=>{}); if(rec){ try{rec.stop();}catch(e){} } }
  return { init, start, stop, ok:()=>!!mode, on:f=>{subs.add(f);return()=>subs.delete(f);}, get state(){return state;}, get cur(){return cur;} };
})();
/** A mic button that dictates into an <input>/<textarea>. */
function micFor(field){
  const b=h('button',{class:'mic press',type:'button','aria-label':t('speak'),title:t('speak')},ic('mic','',2),h('span',{},t('speak')));
  let base='', shown='';
  /* run 36: words typed by hand (or a box emptied by Save) while the phone listens are taken as they are; before, the next heard word wrote over them */
  const put=v=>{ field.value=v; field.dispatchEvent(new Event('input')); }, sync=()=>{ const v=field.value; if(v!==base+shown) base=shown&&v.endsWith(shown)?v.slice(0,-shown.length):v; shown=''; };
  const target={ live:()=>document.body.contains(field), partial:txt=>{ sync(); shown=txt?(base&&!/\s$/.test(base)?' ':'')+txt:''; if(field.value!==base+shown) put(base+shown); },
    final:txt=>{ sync(); let s=txt; if(!base) s=s.replace(/^\s+/,''); else if(!/^\s/.test(s)&&!/\s$/.test(base)) s=' '+s; base+=s; put(base); } };
  b.addEventListener('click',()=>{ if(STT.cur!==target){ base=field.value; shown=''; } STT.start(target); });
  const paint=s=>{ const on=s!=='idle'&&STT.cur===target; b.classList.toggle('on',on); b.lastChild.textContent=on?t('listening'):t('speak'); b.hidden=!STT.ok(); };
  const un=STT.on(paint); paint(STT.state);
  const mo=new MutationObserver(()=>{ if(!document.body.contains(b)){ un(); mo.disconnect(); if(STT.cur===target) STT.stop(); } }); setTimeout(()=>mo.observe(document.body,{childList:true,subtree:true}),0);
  return b;
}
P.mic='<rect x="9" y="2.5" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3.5"/>';
P.play='<path fill="currentColor" stroke="none" d="M7 4.5v15a1 1 0 0 0 1.5.9l12-7.5a1 1 0 0 0 0-1.8l-12-7.5A1 1 0 0 0 7 4.5z"/>';
P.pause='<rect x="6" y="4.5" width="4" height="15" rx="1" fill="currentColor" stroke="none"/><rect x="14" y="4.5" width="4" height="15" rx="1" fill="currentColor" stroke="none"/>';

/* voice notes in IndexedDB */
/* run 31: a day saved with only a voice note keeps the words "voice note" in the language of that moment; show them in the current language, and never as the parent's own note */
const isVTag=d=>!!(d&&d.note&&T.vnote.includes(d.note)), noteOf=d=>isVTag(d)?t('vnote'):((d&&d.note)||'');
const VN=(()=>{
  let db=null; const keys=new Set();
  const open=()=>new Promise(res=>{ try{ const r=indexedDB.open('masahat_audio',1); r.onupgradeneeded=()=>r.result.createObjectStore('notes'); r.onsuccess=()=>{db=r.result;res(db);}; r.onerror=()=>res(null); }catch(e){res(null);} });
  const tx=(mode,fn)=>new Promise(res=>{ if(!db) return res(null); try{ const s=db.transaction('notes',mode).objectStore('notes'); const r=fn(s); r.onsuccess=()=>{ if(mode==='readonly') res(r.result); }; r.onerror=()=>res(null);
    if(mode!=='readonly'){ s.transaction.oncomplete=()=>res(r.result); s.transaction.onabort=()=>res(null); } /* run 37: a full phone refuses the note at the very end of the write */ }catch(e){res(null);} });
  async function init(){ await open(); const ks=await tx('readonly',s=>s.getAllKeys()); (ks||[]).forEach(k=>keys.add(k)); }
  return { init, any:()=>keys.size>0, has:k=>keys.has(k), get:k=>tx('readonly',s=>s.get(k)),
    /* run 34: the list of days with a voice note changes at once, so the day card drawn right after "Save" shows it; a note that could not be stored is said */
    put:async(k,v)=>{ const had=keys.has(k); keys.add(k); if(await tx('readwrite',s=>s.put(v,k))==null){ if(!had) keys.delete(k); toast(t('vnNo'),5200); return false; } return true; },
    del:async k=>{ keys.delete(k); await tx('readwrite',s=>s.delete(k)); },
    clear:async()=>{ keys.clear(); await tx('readwrite',s=>s.clear()); },
    canRecord:()=>!window.claude&&!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder) };
})();
const fmtDur=s=>{ s=Math.max(0,Math.round(s)); return Math.floor(s/60)+':'+String(s%60).padStart(2,'0'); };
const PLAYING=new Set(); /* run 31: one voice note at a time (the players are not in the page, so a page query found none) */
function voicePlayer(getRec){
  const audio=new Audio(); let url=null; const bars=h('span',{class:'vbars'},...Array.from({length:28},(_,i)=>h('i',{style:`height:${30+Math.round(Math.abs(Math.sin(i*1.7))*60)}%`})));
  const btn=h('button',{class:'vplay press','aria-label':t('vnote')},ic('play')); const time=h('small',{},'0:00');
  const box=h('div',{class:'vnote'},btn,bars,time);
  (async()=>{ const r=await getRec(); if(!r||!r.blob){ box.hidden=true; return; } url=URL.createObjectURL(r.blob); audio.src=url; time.textContent=fmtDur(r.dur||0); })();
  btn.addEventListener('click',()=>{ if(audio.paused){ PLAYING.forEach(a=>a!==audio&&a.pause()); audio.play().catch(()=>{}); } else audio.pause(); });
  audio.addEventListener('play',()=>{ PLAYING.add(audio); btn.replaceChildren(ic('pause')); }); audio.addEventListener('pause',()=>{ PLAYING.delete(audio); btn.replaceChildren(ic('play')); });
  audio.addEventListener('timeupdate',()=>{ if(!box.getClientRects().length||box.closest('[inert]')){ audio.pause(); return; } /* run 37: a voice note stops when its card is closed, covered or behind the passcode (nothing on screen could stop it) */
    const p=audio.duration?audio.currentTime/audio.duration:0; [...bars.children].forEach((b,i)=>b.classList.toggle('on',i/bars.children.length<p)); time.textContent=fmtDur(audio.currentTime||0); });
  audio.addEventListener('ended',()=>{ [...bars.children].forEach(b=>b.classList.remove('on')); });
  return box;
}
function recorderUI(state){ // state: {blob,dur,removed}
  const wrap=h('div',{class:'vrec'});
  let mr=null, chunks=[], t0=0, tick=null, stream=null, dead=false, fin=null, asking=false;
  const paint=()=>{
    if(mr){ const s=(performance.now()-t0)/1000; wrap.replaceChildren(h('button',{class:'vrb on press',onclick:stopRec},ic('square','',2.4)),h('span',{class:'vdot'}),h('b',{},fmtDur(s)),h('span',{class:'sec',style:'flex:1;font-size:.8rem'},t('vstop'))); return; }
    if(state.blob){ wrap.replaceChildren(voicePlayer(async()=>({blob:state.blob,dur:state.dur})),h('button',{class:'press vdel','aria-label':t('vdel'),title:t('vdel'),onclick:()=>{state.blob=null;state.dur=0;state.removed=true;paint();}},ic('trash'))); return; }
    wrap.replaceChildren(h('button',{class:'vrb press',onclick:startRec,'aria-label':t('vrec')},ic('mic','',2)),h('div',{style:'flex:1'},h('b',{style:'font-size:.88rem'},t('vrec')),h('small',{class:'sec',style:'display:block;font-size:.74rem'},t('vhint'))));
  };
  /* run 37: a second tap while the phone asks for the microphone started a second recording and left the microphone on */
  async function startRec(){ if(asking||mr) return; asking=true; try{ stream=await navigator.mediaDevices.getUserMedia({audio:true}); }catch(e){ toast(t('micNo')); return; } finally{ asking=false; }
    if(dead){ stream.getTracks().forEach(x=>x.stop()); return; }
    const type=['audio/webm;codecs=opus','audio/mp4','audio/webm'].find(x=>window.MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(x))||'';
    mr=new MediaRecorder(stream,type?{mimeType:type}:{}); chunks=[]; mr.ondataavailable=e=>{ if(e.data&&e.data.size) chunks.push(e.data); };
    mr.onstop=()=>{ if(dead){ stream.getTracks().forEach(x=>x.stop()); clearInterval(tick); mr=null; return; } state.dur=(performance.now()-t0)/1000; state.blob=new Blob(chunks,{type:mr.mimeType||'audio/webm'}); state.removed=false; stream.getTracks().forEach(x=>x.stop()); clearInterval(tick); mr=null; paint(); if(fin){ const f=fin; fin=null; f(); } };
    mr.start(); t0=performance.now(); vib(); tick=setInterval(()=>{ paint(); if((performance.now()-t0)>120000) stopRec(); },500); paint(); }
  function stopRec(){ if(mr&&mr.state!=='inactive') mr.stop(); }
  wrap.busy=()=>!!mr; wrap.finish=()=>new Promise(r=>{ if(!mr) return r(); fin=r; stopRec(); });
  wrap.cleanup=()=>{ dead=true; clearInterval(tick); stopRec(); };
  paint(); return wrap;
}

/* ============ overlays ============ */
const stack=[]; let zTop=80; const zNext=()=>{ if(!stack.length) zTop=(typeof teenOpen!=='undefined'&&teenOpen)?190:80; return ++zTop; };
/* a box still being typed in is saved first (its change event comes with the blur), as with a tap on the cross */
const leaveTop=()=>{ const x=stack[stack.length-1], a=document.activeElement, box=a&&/^(INPUT|TEXTAREA)$/.test(a.tagName)&&x.node.contains(a); if(box) a.blur(); (x.leave||x.close)(); if(box&&!x.closed&&a.isConnected) a.focus({preventScroll:true}); };
function onKey(e){ if(e.key==='Escape'&&stack.length){ e.preventDefault(); leaveTop(); } }
document.addEventListener('keydown',onKey);
/** Run 34: leaving by the cross, a tap outside, a swipe, Escape or the back button asks once more when typed words would be lost. */
const askLeave=(dirtyNow,close)=>{ let at=-1e9; return ()=>{ if(dirtyNow()&&performance.now()-at>4000){ at=performance.now(); toast(t('leaveQ'),3800); return false; } close(); return true; }; };
/** Run 34: the phone's back button closes the top layer (sheet, game, story, teen space) instead of leaving the app. */
/* Run 38: one entry for each open layer, added when the layer opens (after a touch). Before, the entry was added again inside "back", without a touch:
   Chrome skips such entries, so pressing back twice with two layers open left the app. depth = how many of our entries are behind this page. */
let depth=0; try{ depth=+(history.state&&history.state.ma)||0; }catch(e){}
let shutAt=-1e9; const layers=()=>stack.length+(SV?1:0)+(teenOpen?1:0);
const armBack=()=>{ while(depth<layers()){ try{ history.pushState({ma:depth+1},''); depth++; }catch(e){ return; } } };
addEventListener('popstate',()=>{ const was=depth; depth=+(history.state&&history.state.ma)||0; if(depth>=was) return; /* forward */
  if($('#lock')||!layers()){ if(performance.now()-shutAt>350) history.back(); return; } /* a layer closed by a tap in the same moment: stay */
  if(SV) closeStory(); else if(stack.length) leaveTop(); else exitTeen();
  if(!$('#lock')) armBack(); });
/** Only the top layer can be reached by keyboard and screen reader; behind the passcode screen nothing can. */
function shield(){
  const pin=!!$('#lock:not(.out)')||!!SV, top=stack[stack.length-1], teen=$('#teenv');
  for(const id of ['#app','#tabs']){ const n=$(id); if(n) n.inert=pin||!!top||teenOpen; }
  if(!$('#lock')&&(top||SV||teenOpen)) armBack();
  if(teen) teen.inert=pin||!!top; stack.forEach(x=>{ x.node.inert=pin||x!==top; });
}
/* run 36: a layer that is closing takes no more taps: a quick double tap on "Add" added the thing twice (the layer itself still catches the tap, so it does not reach the page behind) */
const dead=n=>{ shutAt=performance.now(); for(const c of n.children){ c.inert=true; c.style.pointerEvents="none"; } };
function lock(){document.body.style.overflow=stack.length?'hidden':'';shield();}
/** Moves the focus into a new layer and gives back a function that returns it where it was. */
/* focus goes back after the closing sheet's onClose has run; if the opener was redrawn (the games path after a win), focus its visible twin, else the current tab */
const twin=w=>{ const c=w.classList&&w.classList[0], x=w.textContent; return [...document.querySelectorAll(w.tagName+(c?'.'+c:''))].find(e=>e.isConnected&&e.getClientRects().length&&!e.closest('[inert]')&&e.textContent===x)||document.querySelector('#tabs [aria-current="page"]'); };
function holdFocus(node){ const was=document.activeElement; node.tabIndex=-1; node.focus({preventScroll:true}); return ()=>setTimeout(()=>{ const w=was&&!was.isConnected&&was!==document.body?twin(was):was; if(w&&w.isConnected&&!w.closest('[inert]')) w.focus({preventScroll:true}); }); }
function sheet(title,body,opts={}){
  const sb=h('div',{class:'sb'},body);
  const sh=h('div',{class:'sheet',role:'dialog','aria-modal':'true','aria-label':title||''},h('div',{class:'grab'}),title?h('div',{class:'sh'},title):null,sb);
  if(!title){ const hd=sb.querySelector('h1,h2,h3,b,strong'); sh.removeAttribute('aria-label'); if(hd&&hd.textContent.trim()){ hd.id=hd.id||'sh'+Math.random().toString(36).slice(2,8); sh.setAttribute('aria-labelledby',hd.id); } } // no title: named by its first heading
  const scrim=h('div',{class:'scrim'});
  const o=h('div',{class:'ovl'},scrim,sh);
  const api={node:o,close(){ if(api.closed)return; api.closed=true; dead(o); o.classList.remove('on'); sh.style.transform=''; const i=stack.indexOf(api); if(i>-1)stack.splice(i,1); lock(); back(); setTimeout(()=>o.remove(),330); opts.onClose&&opts.onClose(); }};
  let typed=opts.guard==='now'; if(opts.guard) sb.addEventListener('input',e=>{ typed=!!e.target.value; });
  api.leave=askLeave(()=>typed,()=>api.close());
  scrim.addEventListener('click',api.leave);
  // drag to dismiss
  let y0=null,dy=0,t0=0; const grab=sh.querySelector('.grab'), head=sh.querySelector('.sh');
  const down=e=>{y0=e.clientY;dy=0;t0=performance.now();sh.style.transition='none';e.target.setPointerCapture&&e.target.setPointerCapture(e.pointerId);};
  const move=e=>{if(y0==null)return;dy=Math.max(0,e.clientY-y0);sh.style.transform=`translateY(${dy}px)`;};
  const up=()=>{if(y0==null)return;sh.style.transition='';const v=dy/(performance.now()-t0);y0=null;if(!(dy>110||v>.6)||!api.leave()) sh.style.transform='';};
  for(const g of [grab,head].filter(Boolean)){g.addEventListener('pointerdown',down);g.addEventListener('pointermove',move);g.addEventListener('pointerup',up);g.addEventListener('pointercancel',up);}
  o.style.zIndex=zNext(); document.body.append(o); stack.push(api); lock(); const back=holdFocus(o); keepFocus(o,api);
  requestAnimationFrame(()=>requestAnimationFrame(()=>o.classList.add('on')));
  return api;
}
/* a step that redraws its buttons removes the one just pressed: keep the focus in the layer, on the same button drawn again (a chip that was toggled),
   else on the new step's heading (read by screen readers), else on the layer itself */
function keepFocus(o,api){
  o.addEventListener('click',e=>{ const was=e.target.closest&&e.target.closest('button'), wp=was&&!was.classList.contains('pri'), wl=wp&&was.getAttribute('aria-label'), wx=wp&&(wl?null:was.textContent), wc=was&&was.classList[0];
    setTimeout(()=>{ const a=document.activeElement; if(api.closed||!o.isConnected||(a&&a!==document.body&&a.isConnected)) return;
    const ok=x=>x.getClientRects().length&&!x.closest('[inert]')&&!x.disabled;
    /* run 22: an icon button (a star of the chart) has no text: find its twin by its name */
    const tw=(wx||wl)&&!o.querySelector('.endc')&&[...o.querySelectorAll('button'+(wc?'.'+wc:''))].find(x=>(wl?x.getAttribute('aria-label')===wl:x.textContent===wx)&&ok(x));
    if(tw) return tw.focus({preventScroll:true});
    const hd=o.querySelector('.endc h2')||[...o.querySelectorAll('h2,h3,.bigq,.qcard,.kpstep,[role=status]')].find(x=>x.textContent.trim()&&ok(x));
    if(hd){ if(!hd.hasAttribute('tabindex')) hd.tabIndex=-1; hd.focus({preventScroll:true}); } else o.focus({preventScroll:true}); },60); });
  /* run 30: a slider moved by keyboard (the star chart goal) draws its step again: keep the focus on the new slider */
  o.addEventListener('change',e=>{ const s=e.target; if(!s||s.type!=='range') return; const all=[...o.querySelectorAll('input[type=range]')], i=all.indexOf(s);
    setTimeout(()=>{ const a=document.activeElement; if(api.closed||!o.isConnected||(a&&a!==document.body&&a!==o&&a.isConnected)) return;
      const n=[...o.querySelectorAll('input[type=range]')].filter(x=>x.getClientRects().length&&!x.closest('[inert]'))[Math.max(0,i)]; if(n) n.focus({preventScroll:true}); },0); });
  /* run 22: an ending that comes by itself (a timer, as in box breathing) gets the focus when only the panel had it */
  let seen=null; new MutationObserver(()=>{ const e=o.querySelector('.endc h2'); if(!e||e===seen||api.closed) return; seen=e;
    setTimeout(()=>{ const a=document.activeElement; if(api.closed||!e.isConnected||(a&&a!==o&&a!==document.body&&a.isConnected)) return; if(!e.hasAttribute('tabindex')) e.tabIndex=-1; e.focus({preventScroll:true}); },80); }).observe(o,{childList:true,subtree:true});
}
function fullscreen(bar,body,foot){
  const o=h('div',{class:'fsx',role:'dialog','aria-modal':'true'},bar,body,foot||null), tt=bar&&bar.querySelector&&bar.querySelector('.t');
  if(tt&&tt.textContent.trim()) o.setAttribute('aria-label',tt.textContent.trim()); // the dialog is named by its title
  const api={node:o,close(){ if(api.closed)return; api.closed=true; dead(o); o.classList.remove('on'); const i=stack.indexOf(api); if(i>-1)stack.splice(i,1); lock(); back(); setTimeout(()=>o.remove(),360); api.onClose&&api.onClose(); }};
  o.style.zIndex=zNext(); document.body.append(o); stack.push(api); lock(); const back=holdFocus(o); keepFocus(o,api);
  requestAnimationFrame(()=>requestAnimationFrame(()=>o.classList.add('on')));
  return api;
}
function fbar(title,onX,right){
  return h('div',{class:'fbar'},h('button',{class:'x press','aria-label':t('close'),onclick:onX},ic('x')),h('div',{class:'t'},title),right||h('span'));
}

/* ============ router ============ */
const VIEWS=['home','cal','games','profile'];
let view='home'; const pos={}; const dirty=new Set(VIEWS);
function go(v,force){
  if(v===view&&!force){ window.scrollTo({top:0,behavior:'smooth'}); return; }
  pos[view]=window.scrollY; view=v;
  for(const x of VIEWS) $('#v-'+x).hidden=x!==v;
  if(dirty.has(v)||force){ render(v); }
  renderTop(); renderTabs();
  window.scrollTo(0,pos[v]||0);
}
const nav=v=>{ if(v===view) return go(v); LIVE.page(()=>{ go(v); LIVE.count($('#v-'+v)); LIVE.start(); }); };
const reView=()=>{ const y=window.scrollY; render(view); window.scrollTo(0,y); };
const refreshAll=()=>{ VIEWS.forEach(v=>dirty.add(v)); render(view); renderTop(); renderTabs(); };
function render(v){
  dirty.delete(v);
  const box=$('#v-'+v); const fn={home:vHome,cal:vCal,games:vGames,profile:vProfile}[v];
  box.replaceChildren(fn());
}

/* ============ top bar & tabs ============ */
function reportDue(){const last=S.sent.length?S.sent[S.sent.length-1].to:null;const wk=mondayOf(todayKey());const prevLogged=[0,1,2,3,4,5,6].some(i=>hasDay(S.days[addDays(wk,i-7)]));return prevLogged&&(!last||last<addDays(wk,-1));}
function renderTop(){
  if(!stack.length) syncMood();
  const top=$('#top'); let mid;
  if(view==='home') mid=h('div',{class:'brand'},h('img',{src:LOGO,alt:''}),h('span',{},LANG==='ar'?h('span',{},'مساحة ',h('span',{class:'lt'},'أمان')):h('span',{},'Masahat ',h('span',{class:'lt'},'Aman'))));
  else mid=h('div',{class:'ttl',role:'heading','aria-level':'1'},view==='cal'?t('cal'):view==='games'?t('gamesT'):pName()+' · '+tName());
  const left=h('button',{class:'tb press','aria-label':t('sos'),title:t('sos'),onclick:openSOS},ic('pulse'));
  const right=view==='profile'
    ? h('button',{class:'tb press','aria-label':t('settings'),onclick:openSettings},ic('settings'))
    : view==='cal' ? h('button',{class:'tb press','aria-label':t('search'),onclick:openSearch},ic('search'))
    : h('button',{class:'tb press','aria-label':t('activity'),title:t('weekly'),onclick:openActivity},ic('heart'),reportDue()?h('i',{class:'dot'}):null);
  top.replaceChildren(left,mid,right);
}
function renderTabs(){
  const b=(v,iconOn,iconOff,label)=>h('button',{class:'press','aria-current':view===v?'page':null,onclick:()=>nav(v)},view===v?h('i',{class:'ind'}):null,ic(view===v?iconOn:iconOff,'',view===v?2.1:1.8),h('span',{class:'tl'},label));
  $('#tabs').setAttribute('aria-label',t('aNav')); $('#tabs').replaceChildren(h('div',{class:'in'},
    b('home','homeF','home',t('home')), b('cal','calF','cal',t('cal')),
    h('button',{class:'press plus',onclick:()=>openComposer()},ic('plus'),h('span',{class:'tl'},t('newShort'))),
    b('games','gameF','game',t('games')),
    h('button',{class:'press','aria-current':view==='profile'?'page':null,onclick:()=>nav('profile')},view==='profile'?h('i',{class:'ind'}):null,h('img',{class:'av',src:avatar('parent'),alt:''}),h('span',{class:'tl'},t('profile')))));
}

/* ============ stories ============ */
function storyList(){
  const di=dayIdx(); const sit=SITS[di%SITS.length]; const ch=CHALLENGES[di%CHALLENGES.length]; const g=GAMES[di%GAMES.length];
  const list=[
    {id:'phrase',title:t('phrase'),c:'g1',icn:'chat',slides:[
      {bg:'g0',k:t('phrase'),txt:tx(sit.l)},
      ...sit.say.map(s=>({bg:'g1',k:t('sayLike'),txt:'«'+tx(s)+'»'})),
      {bg:'g2',k:t('avoid'),txt:tx(sit.avoid),btn:[t('sos'),()=>{closeStory();openSOS(sit.id);}]}]},
    {id:'challenge',title:t('challenge'),c:'g2',icn:'trophy',slides:[
      {bg:'g5',k:t('challenge'),txt:tx(ch)},
      {bg:'g0',k:t('afterDone'),txt:t('logIt'),btn:[t('logNow'),()=>{closeStory();openComposer(todayKey(),3,tx(ch));}]}]},
    {id:'breath',title:t('breathe'),c:'g3',icn:'wind',slides:[{bg:'g3',k:t('calmMin'),txt:t('breathTxt'),orb:true,dur:30000}]},
    {id:'game',title:t('gameOfDay'),c:'g4',icn:'game',slides:[{bg:g.c,k:t('gameOfDay'),txt:tx(g.t),sub:tx(g.d),btn:[t('play'),()=>{closeStory();openGame(g.id);}]}]}
  ];
  { const d=new Date(); if(d.getDate()<=7){ const pm=new Date(d.getFullYear(),d.getMonth()-1,1); const w=wrapStory(pm.getFullYear(),pm.getMonth()); if(w&&w.slides.length>=3) list.unshift(w); } }
  const ls=[...likes()].filter(k=>hasDay(S.days[k])&&k!==todayKey());
  if(ls.length){const k=ls[di%ls.length];const d=S.days[k];const gs=d.good.filter(Boolean), txt=d.situation||gs[0]||noteOf(d)||tv(MOOD_T,d.mood); /* run 38: a special day with only a note showed an empty slide, and a day without a situation said its good moment twice */
    if(txt) list.push({id:'memory',title:t('memory'),c:'g5',icn:'sparkle',slides:[{bg:'g4',k:fmt(k,{day:'numeric',month:'long',year:'numeric'}),txt,sub:(d.situation?gs:gs.slice(1)).join(' · ')}]});}
  return list;
}
function quickRow(){
  const L=storyList(), at=id=>L.findIndex(s=>s.id===id);
  const tile=(img,label,on)=>h('button',{class:'press',onclick:on},h('span',{class:'qt'},art(img)),h('span',{},label));
  return h('div',{class:'quick'}, tile('sos',t('sos'),()=>openSOS()), tile('box',t('breathe'),()=>openStory(at('breath'))),
    tile('game',t('gameOfDay'),()=>openStory(at('game'))), tile('folder',t('plans'),openPlans));
}
/** This week, Monday to Sunday: the mood face of each logged day. */
function weekStrip(){
  const tk=todayKey(), mon=mondayOf(tk);
  return h('div',{class:'week'},...[0,1,2,3,4,5,6].map(i=>{ const k=addDays(mon,i), d=S.days[k], has=hasDay(d);
    return h('button',{class:'press'+(k===tk?' now':''),disabled:k>tk,'aria-label':fmt(k,{weekday:'long',day:'numeric',month:'long'})+(has&&d.mood?' '+tv(MOOD_T,d.mood):''),onclick:()=>has?openDay(k):openComposer(k)},
      h('small',{},fmt(k,{weekday:LANG==='ar'?'long':'short'}).replace(/^ال/,'')),
      h('span',{class:'wd'+(has?' has':'')},has&&d.mood?face(d.mood):has?ic('check','',2.6):parseKey(k).getDate())); }));
}
/** Today's mood colours the whole app. */
const syncMood=()=>{ const d=S.days[todayKey()], m=d&&d.mood?MOOD_KEY[d.mood]:''; LIVE.mood(view==='games'?ownSky()||m:m||ownSky()); };
/** Buttons placed on a circle around the orb, in reading direction. */
function dial(nodes){
  const dir=document.documentElement.dir==='rtl'?-1:1, n=nodes.length;
  nodes.forEach((b,i)=>{ const a=-Math.PI/2+dir*i*2*Math.PI/n; b.style.cssText=`--i:${i};left:${50+41.5*Math.cos(a)}%;top:${50+41.5*Math.sin(a)}%`; });
  const ring=h('div',{class:'nodes in'},...nodes); setTimeout(()=>ring.classList.remove('in'),1400);
  return h('div',{class:'dial'},h('span',{'aria-hidden':'true',html:'<svg class="rings" viewBox="0 0 100 100"><circle class="r1" cx="50" cy="50" r="41.5"/><circle class="r2" cx="50" cy="50" r="33.5"/></svg>'}),teenOpen?h('span',{class:'orbw'}):LIVE.orb(),pair(),ring) /* the teen space keeps the one orb while it is open (run 17) */;
}
function moodNodes(){ let busy=false;
  return MOODS.map(m=>h('button',{class:'press n-'+MOOD_KEY[m],onpointerenter:e=>{ if(e.pointerType==='mouse'&&!busy) LIVE.mood(MOOD_KEY[m]); },onpointerleave:e=>{ if(e.pointerType==='mouse'&&!busy) syncMood(); },
    onclick:e=>{ if(busy) return; busy=true; e.currentTarget.classList.add('sel'); const b=e.currentTarget; LIVE.mood(MOOD_KEY[m]); vib(); setTimeout(()=>{ busy=false; b.classList.remove('sel'); openComposer(todayKey(),0,'','',m); },LIVE.still?0:420); }},
    h('span',{class:'bub'},face(m)),h('span',{},tv(MOOD_T,m)))); }
function weekNodes(){ const tk=todayKey(), mon=mondayOf(tk);
  return [0,1,2,3,4,5,6].map(i=>{ const k=addDays(mon,i), d=S.days[k], has=hasDay(d);
    return h('button',{class:'press'+(k===tk?' now':'')+(has&&d.mood?' n-'+MOOD_KEY[d.mood]:''),disabled:k>tk,'aria-label':fmt(k,{weekday:'long',day:'numeric',month:'long'})+(has&&d.mood?' '+tv(MOOD_T,d.mood):''),onclick:()=>has?openDay(k):openComposer(k)},
      h('span',{class:'bub wkd'},has&&d.mood?face(d.mood):has?ic('check','',2.6):parseKey(k).getDate()),h('span',{},fmt(k,{weekday:LANG==='ar'?'long':'short'}).replace(/^ال/,''))); }); }
function hero(){
  const done=hasDay(S.days[todayKey()]);
  return h('section',{class:'hero'},h('p',{class:'hdate'},fmt(todayKey(),{weekday:'long',day:'numeric',month:'long'})),
    h('h1',{},done?t('heroDone'):t('promptQ',tName())), dial(done?weekNodes():moodNodes()),
    h('button',{class:'btn hpri full press',onclick:()=>done?openDay(todayKey()):openComposer()},done?t('viewDay'):t('logDay')));
}
let SV=null;
function closeStory(){ if(!SV)return; cancelAnimationFrame(SV.raf); const n=SV.node, back=SV.back; SV=null; dead(n); n.classList.remove('on'); setTimeout(()=>n.remove(),200); document.removeEventListener('keydown',storyKey,true); lock(); dirty.add('home'); if(view==='home'){pos.home=window.scrollY;render('home');window.scrollTo(0,pos.home);} if(back) back(); }
function storyKey(e){ if(!SV)return; const rtl=document.documentElement.dir==='rtl';
  if(e.key==='Escape'){e.stopPropagation();closeStory();}
  if(e.key==='ArrowRight'){e.stopPropagation();SV.step(rtl?-1:1);} if(e.key==='ArrowLeft'){e.stopPropagation();SV.step(rtl?1:-1);} }
function openStory(start,custom){
  const list=custom||storyList(); let si=Math.max(0,start), i=0;
  const bars=h('div',{class:'sbars'}); const body=h('div',{class:'sbody','aria-live':'polite'});
  const head=h('div',{class:'shd'}); const frame=h('div',{class:'sframe'},bars,head,body);
  const node=h('div',{class:'story',role:'dialog','aria-modal':'true'},frame);
  let t0=0,el=0,paused=false,raf=0;
  /* run 35: a slide taller than the screen (a phone held sideways, long good moments) was cut at the top and bottom; it is now drawn a little smaller, so all of it shows */
  const fit=()=>{ if(!body.isConnected){ removeEventListener('resize',fit); return; } const a=body.firstElementChild, z=body.lastElementChild; if(!a) return;
    const need=z.offsetTop+z.offsetHeight-a.offsetTop, room=body.clientHeight; body.style.transform=need>room?`scale(${(room/need).toFixed(3)})`:''; };
  const showStory=(n,dir)=>{ if(n<0){ i=0; return showSlide(0); } if(n>=list.length){closeStory();return;} si=n; i=dir<0?list[si].slides.length-1:0; markSeen(list[si].id);
    const s=list[si]; bars.replaceChildren(...s.slides.map(()=>h('span',{},h('i',{}))));
    node.setAttribute('aria-label',s.title||t('appName')) /* run 22: a name for screen readers */;
    head.replaceChildren(h('span',{class:'lg'},s.own?h('img',{class:'ph',src:avatar('parent'),alt:''}):h('img',{src:LOGO,alt:''})),h('div',{},h('b',{},s.own?pName():t('appName')),' ',h('small',{},s.title)),h('button',{class:'x press','aria-label':t('close'),onclick:e=>{e.stopPropagation();closeStory();}},ic('x')));
    frame.classList.remove('swap'); void frame.offsetWidth; frame.classList.add('swap'); showSlide(i); };
  const showSlide=n=>{ const s=list[si]; if(n<0){ if(si>0) return showStory(si-1,-1); n=0; } if(n>=s.slides.length) return showStory(si+1,1);
    i=n; el=0; t0=performance.now(); const sl=s.slides[i];
    frame.className='sframe '+sl.bg+(frame.classList.contains('swap')?' swap':''); frame.style.removeProperty('--a'); frame.style.removeProperty('--b'); if(sl.ab){ frame.style.setProperty('--a',sl.ab[0]); frame.style.setProperty('--b',sl.ab[1]); }
    [...bars.children].forEach((b,j)=>{b.firstChild.style.width=j<i?'100%':'0%';});
    body.replaceChildren(...[h('p',{class:'skick'},sl.k), sl.orb?h('div',{class:'orb'},h('i',{})):null, sl.viz?sl.viz():null, sl.txt?h('p',{class:'stext'},sl.txt):null, sl.sub?h('p',{class:'ssub'},sl.sub):null,
      sl.btn?h('button',{class:'sbtn press',onclick:e=>{e.stopPropagation();sl.btn[1]();}},sl.btn[0]):null].filter(Boolean)); fit(); };
  /* run 36: a slide stays long enough to read its words slowly; in calm mode it waits for a tap; time away from the app does not count */
  const long=sl=>Math.max(sl.dur||6000,2500+80*(String(sl.txt||'').length+String(sl.sub||'').length)); let awayAt=0;
  const away=()=>{ if(!node.isConnected){ document.removeEventListener('visibilitychange',away); return; } if(document.hidden) awayAt=performance.now(); else if(awayAt){ if(!paused) t0+=performance.now()-awayAt; awayAt=0; } };
  const tick=now=>{ if(!SV)return; const sl=list[si].slides[i], dur=long(sl), wait=LIVE.still&&!sl.orb; const p=wait?dur:paused?el:el+(now-t0);
    const bar=bars.children[i]; if(bar) bar.firstChild.style.width=Math.min(100,p/dur*100)+'%'; if(!paused&&!wait&&p>=dur) showSlide(i+1); if(SV) SV.raf=raf=requestAnimationFrame(tick); };
  let x0=0,y0=0,down=0;
  frame.addEventListener('pointerdown',e=>{ if(e.target.closest('button'))return; x0=e.clientX;y0=e.clientY;down=performance.now();el+=performance.now()-t0;paused=true; });
  frame.addEventListener('pointermove',e=>{ if(!down)return; const dy=e.clientY-y0; if(dy>0) frame.style.transform=`translateY(${dy*.6}px) scale(${1-Math.min(dy,300)/1500})`; });
  const end=e=>{ if(!down)return; const dx=e.clientX-x0, dy=e.clientY-y0, held=performance.now()-down; down=0; paused=false; t0=performance.now(); frame.style.transform='';
    if(e.type==='pointercancel') return; /* run 37: a touch the phone takes over ends at 0,0: it was read as a swipe */
    if(dy>110){closeStory();return;}
    const rtl=document.documentElement.dir==='rtl';
    if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)){ const nextDir=(dx<0)!==rtl?1:-1; showStory(si+nextDir,nextDir); return; }
    if(held>250||e.target.closest('button'))return;
    const r=frame.getBoundingClientRect(); const x=(e.clientX-r.left)/r.width; const back=rtl?x>.68:x<.32; showSlide(i+(back?-1:1)); };
  frame.addEventListener('pointerup',end); frame.addEventListener('pointercancel',end);
  document.body.append(node); addEventListener('resize',fit); document.addEventListener('visibilitychange',away); document.addEventListener('keydown',storyKey,true);
  SV={node,raf:0,step:d=>showSlide(i+d)}; document.body.style.overflow='hidden'; shield(); SV.back=holdFocus(node) /* run 22: focus into the story, back to its opener on close */;
  showStory(si,1); requestAnimationFrame(()=>node.classList.add('on')); SV.raf=requestAnimationFrame(tick);
}

/* ============ posts ============ */
function dayPost(k){
  const d=S.days[k]; let liked=likes().has(k);
  const dn=fmt(k,{day:'numeric',month:'long'}) /* run 22: buttons of a day card name the day */, likeB=h('button',{class:'like press','aria-label':t('specialDay')+' · '+dn,title:t('specialDay')},ic('heart','',1.9));
  const paint=()=>likeB.setAttribute('aria-pressed',String(liked));
  const toggle=on=>{liked=on;setLike(k,on);paint();dirty.add('profile');dirty.add('cal');if(on){vib();toast(t('likedLine'));}};
  likeB.addEventListener('click',()=>toggle(!liked)); paint();
  const goods=d.good.filter(Boolean);
  const facts=[[t('iReacted'),d.parentReaction&&tv(PARENT_R,d.parentReaction)],[t('teenTook'),d.teenReaction&&tv(TEEN_R,d.teenReaction)],[t('good'),goods.join(comma())],[t('whyL'),goods.length&&d.why],[t('note'),isVTag(d)?(VN.has(k)?'':noteOf(d)):d.note],[t('appliedPlan'),d.applied&&planLabel(d.applied)]].filter(x=>x[1]);
  return h('article',{class:'post entry','data-k':k,ondblclick:()=>toggle(true)},
    h('div',{class:'eh'},h('span',{class:'em mood-'+(MOOD_KEY[d.mood]||'none')},d.mood?face(d.mood):art('memo')),
      h('div',{class:'who'},h('b',{},fmt(k,Object.assign({weekday:'long',day:'numeric',month:'long'},yr(k)))),h('small',{},d.mood?tv(MOOD_T,d.mood):rel(k))),
      likeB,h('button',{class:'more press','aria-label':t('edit')+' / '+t('shareSp')+' · '+dn,onclick:()=>postMenu(k)},ic('more'))),
    d.situation?h('p',{class:'etext'},d.situation):null,
    d.tags&&d.tags.length?h('div',{class:'etags'},...d.tags.map(x=>h('span',{},tv(TAGS,x)))):null,
    facts.length?h('dl',{class:'facts'},...facts.map(([l,v])=>h('div',{},h('dt',{},l),h('dd',{},v)))):null,
    VN.has(k)?voicePlayer(()=>VN.get(k)):null,
    teenLine(k));
}
function postMenu(k){
  let api; let confirm=false;
  const delB=h('button',{class:'danger',onclick:()=>{ if(!confirm){confirm=true;delB.lastChild.textContent=t('delQ');return;} delete S.days[k]; setLike(k,false); VN.del(k); save(); [...stack].reverse().forEach(x=>x.close()); toast(t('deleted')); refreshAll(); }},ic('trash'),h('span',{},t('del')));
  api=sheet(null,h('div',{class:'menu'},
    h('button',{onclick:()=>{api.close();openComposer(k);}},ic('edit'),h('span',{},t('edit'))),
    h('button',{onclick:()=>{api.close();shareDay(k);}},ic('send'),h('span',{},t('shareSp'))),
    delB,
    h('button',{onclick:()=>api.close()},ic('x'),h('span',{},t('cancel')))));
}
function dayText(k){ const d=S.days[k]; const L=[fmt(k,{weekday:'long',day:'numeric',month:'long'})];
  if(d.situation)L.push('• '+d.situation); if(d.mood)L.push(t('myMood')+col()+' '+tv(MOOD_T,d.mood));
  if(d.parentReaction)L.push(t('iReacted')+col()+' '+tv(PARENT_R,d.parentReaction)); if(d.teenReaction)L.push(t('teenTook')+col()+' '+tv(TEEN_R,d.teenReaction));
  const g=d.good.filter(Boolean); if(g.length)L.push(t('good')+col()+' '+g.join(' · ')); if(g.length&&d.why)L.push(t('whyL')+col()+' '+d.why); if(d.note)L.push(t('note')+col()+' '+noteOf(d)); return L.join('\n'); }
const wa=txt=>`https://wa.me/${S.contact}?text=${encodeURIComponent(txt)}`;
function shareDay(k){
  const txt=dayText(k); let api;
  api=sheet(t('shareSp'),h('div',{},h('pre',{class:'inp',style:'white-space:pre-wrap;font:inherit;min-height:0'},txt),
    h('div',{style:'display:grid;gap:8px;margin-top:12px'},
      h('a',{class:'btn pri full',href:wa(txt),target:'_blank',rel:'noopener'},ic('send'),t('sendWa')),
      h('button',{class:'btn full',onclick:()=>copyText(txt)},ic('copy'),t('copy')))));
}
/* run 34: "Copied" shows only when the text was copied; phones without the clipboard call (iOS before 13.4) use the older way */
function copyText(s){
  const old=()=>{ const was=document.activeElement, x=h('textarea',{readonly:true,'aria-hidden':'true',style:'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;font-size:16px'}); x.value=s; let ok=false;
    (stack.length?stack[stack.length-1].node:document.body).append(x); try{ x.focus({preventScroll:true}); x.select(); x.setSelectionRange(0,s.length); ok=document.execCommand('copy'); }catch(e){}
    x.remove(); if(was&&was.isConnected&&was.focus) was.focus({preventScroll:true}); toast(t(ok?'copied':'copyNo'),ok?0:4200); return ok; };
  if(navigator.clipboard&&navigator.clipboard.writeText) return navigator.clipboard.writeText(s).then(()=>{ toast(t('copied')); return true; },old);
  return Promise.resolve(old());
}
function tipPost(){
  const sit=SITS[dayIdx()%SITS.length];
  return h('section',{class:'clay sky tip'},
    h('div',{class:'ch'},h('div',{},h('h2',{},t('situationFor',tx(sit.l))),h('p',{class:'lead'},t('sayLike'))),art(sit.art||sit.id)),
    ...sit.say.map(s=>h('blockquote',{},h('p',{},tx(s)),h('button',{class:'press','aria-label':t('copy')+' · '+tx(s).slice(0,40),title:t('copy'),onclick:()=>copyText(tx(s))},ic('copy')))),
    h('p',{class:'tavoid'},h('b',{},t('avoid')+col()+' '),tx(sit.avoid)));
}
/** Glimmer hunt (I60): three small good things to spot together today, a new three each day from GLIMMERS.
    PLAY.glim keeps only today's taps {d, f:[indexes]}; tomorrow it starts empty. No count, no streak. */
function glimPost(){
  const tk=todayKey(); if(!PLAY.glim||PLAY.glim.d!==tk) PLAY.glim={d:tk,f:[]};
  const G=PLAY.glim, n=GLIMMERS.length, o=dayIdx()*3, ids=[o%n,(o+1)%n,(o+2)%n], box=h('section',{class:'clay glim'});
  const paint=pop=>{ const all=ids.every(i=>G.f.includes(i)); box.classList.toggle('all',all);
    box.replaceChildren(h('div',{class:'ch'},h('div',{},h('h2',{},t('glT')),h('p',{},all?t('glAll'):t('glS'))),h('span',{class:'glsky','aria-hidden':'true'},...ids.map(i=>h('i',{class:G.f.includes(i)?'on':''})))),
      h('div',{class:'glrow'},...ids.map(i=>{ const on=G.f.includes(i);
        return h('button',{class:'glb press'+(on?' on':'')+(pop===i?' pop':''),'aria-pressed':String(on),onclick:()=>{ G.f=on?G.f.filter(x=>x!==i):[...G.f,i]; savePlay(); if(!on){ vib(); if(ids.every(x=>G.f.includes(x))) celebrate(); } paint(on?null:i); }},
          h('span',{class:'glstar','aria-hidden':'true'},ic(on?'check':'star')),h('span',{},tx(GLIMMERS[i]))); })),
      h('p',{class:'note glnote'},t('glNote'))); };
  paint(); return box;
}
function challengePost(){
  const ch=CHALLENGES[dayIdx()%CHALLENGES.length];
  return h('section',{class:'clay butter chal'},h('div',{class:'ch'},h('div',{},h('h2',{},t('challenge')),h('p',{},tx(ch))),art('trophy')),
    h('button',{class:'btn',onclick:()=>openComposer(todayKey(),3,tx(ch))},t('acceptCh')));
}
/* a note for later: the parent leaves one kind note in TEEN.letter; the teen finds it in the teen space and keeps it (TEEN.kept) or lets it go.
   The parent only sees that it was found, never the choice. It stays on this phone: the backup file does not carry it. */
function letterPost(){
  const L=TEEN.letter, wait=!!(L&&L.txt&&!L.seen);
  const cta=wait?h('button',{class:'btn',onclick:()=>{ const x=L.txt; TEEN.letter=null; saveTeen(); reView(); openLetter(x); }},t('lnBack')) /* run 37: the words come back in the box instead of being lost */
    :h('button',{class:'btn',onclick:()=>openLetter()},ic('edit'),t('lnNew'));
  return h('section',{class:'clay lnote'+(wait?' wait':'')},h('div',{class:'ch'},h('div',{},h('h2',{},t('lnT')),
      h('p',{},wait?t('lnWait',tName()):L&&L.seen?t('lnFound',tName()):t('lnS',tName()))),h('span',{class:'lnenv','aria-hidden':'true'},art('memo'))),
    wait?h('q',{class:'lnq'},L.txt):null,cta);
}
function openLetter(was){
  let api; const ta=h('textarea',{class:'inp',style:'min-height:110px',maxlength:'280',placeholder:t('lnPh'),'aria-label':t('lnT')}); ta.value=was||'';
  const go=h('button',{class:'btn pri full',style:'margin-top:12px',onclick:()=>{ const v=ta.value.trim(); if(!v){ta.focus();return;}
    TEEN.letter={txt:v,day:todayKey(),seen:false}; saveTeen(); vib(); toast(t('saved')); api.close(); reView(); }},ic('send'),t('lnLeave'));
  api=sheet(t('lnT'),h('div',{},h('p',{class:'sec',style:'margin:0 0 10px'},t('lnS',tName())),ta,
    h('div',{class:'tideas',style:'margin-top:10px'},...LETTER_IDEAS.map(x=>h('button',{class:'opt press',onclick:()=>{ta.value=tx(x);ta.focus();}},tx(x)))),go),{guard:was?'now':true});
}
/* kindness for the week: each picks one small kind act for the other (PLAY.kind). No score and no streak: a new week simply starts with empty cards. */
const weekKey=()=>{ const d=parseKey(todayKey()); d.setDate(d.getDate()-(d.getDay()+6)%7); return keyOf(d); };
function kindPost(){
  const wk=weekKey(); if(!PLAY.kind||PLAY.kind.wk!==wk){ PLAY.kind={wk}; }
  const K_=PLAY.kind, box=h('section',{class:'clay kind'});
  const card=r=>{ const o=r==='teen'?'parent':'teen', p=K_[r], nm=r==='teen'?tName():pName(), to=o==='teen'?tName():pName();
    const pic=h('img',{alt:'',class:'kav'}); pic.src=avatar(r);
    if(!p) return h('button',{class:'kc empty press',onclick:()=>pickKind(r)},pic,h('span',{},h('b',{},nm),h('small',{},t('kdPick',to))),ic('plus'));
    const done=h('button',{class:'kdone press','aria-pressed':String(!!p.done),'aria-label':t('kdDone'),onclick:()=>{ p.done=!p.done; savePlay(); if(p.done){ vib(); celebrate(); } paint(); }},ic('check'));
    return h('div',{class:'kc'+(p.done?' did':'')},pic,h('span',{},h('small',{},t('kdFor',nm,to)),h('b',{},tx(KIND_ACTS[r][p.i]||KIND_ACTS[r][0])),
      p.done?null:h('button',{class:'kchg press','aria-label':t('kdChange'),onclick:()=>pickKind(r)},ic('refresh'),t('kdChg'))),done);
  };
  const paint=()=>{ const both=K_.parent&&K_.teen&&K_.parent.done&&K_.teen.done;
    box.classList.toggle('both',!!both);
    box.replaceChildren(h('div',{class:'ch'},h('div',{},h('h2',{},t('kdT')),h('p',{},both?t('kdBoth'):t('kdS'))),h('span',{class:'kdglow','aria-hidden':'true'},art('gem'))),
      h('div',{class:'kcards'},card('parent'),card('teen')),h('p',{class:'note kdnote'},t('kdNote'))); };
  paint(); return box;
}
function pickKind(r){
  let api; const o=r==='teen'?'parent':'teen', to=o==='teen'?tName():pName();
  api=sheet(t('kdT'),h('div',{},h('p',{class:'sec',style:'margin:0 0 10px'},t('kdPickS',r==='teen'?tName():pName(),to)),
    h('div',{class:'tideas kdlist'},...KIND_ACTS[r].map((x,i)=>h('button',{class:'opt press',onclick:()=>{ PLAY.kind[r]={i,done:false}; savePlay(); vib(); api.close(); reView(); }},tx(x))))));
}
/* a ten-minute family meeting: three short steps once a week; the plan stays on the home until the next week (PLAY.meet, all of them in PLAY.meets) */
function meetPost(){
  const M=PLAY.meet&&PLAY.meet.wk===weekKey()?PLAY.meet:null, box=h('section',{class:'clay meet'+(M?' has':'')});
  const row=(icon,label,txt)=>txt?h('div',{class:'mtrow'},h('span',{class:'mtic','aria-hidden':'true'},ic(icon)),h('div',{},h('small',{},label),h('b',{},txt))):null;
  box.append(h('div',{class:'ch'},h('div',{},h('h2',{},t('mtT')),h('p',{},M?t('mtDoneS'):t('mtS'))),h('span',{class:'mtorb','aria-hidden':'true'},h('i'),h('i'),h('i'))));
  if(M){ box.append(h('div',{class:'mtplan'},row('refresh',t('mtFixL'),M.fix+(M.how?' · '+M.how:'')),row('sparkle',t('mtFunL'),M.fun)),
    h('button',{class:'btn',onclick:openMeet},ic('edit'),t('mtAgain'))); }
  else box.append(h('button',{class:'btn pri',onclick:openMeet},t('mtGo')));
  return box;
}
function openMeet(){
  let api, st=0; const P0=PLAY.meet&&PLAY.meet.wk===weekKey()?PLAY.meet:null;
  const D=P0?{good:[...P0.good],fix:P0.fix,how:P0.how,fun:P0.fun}:{good:['',''],fix:'',how:'',fun:''}, was=JSON.stringify(D), old=oldDraft('meet'+weekKey()), body=h('div',{class:'mtflow'}), foot=h('div',{class:'mtfoot'});
  if(old){ for(const f of ['fix','how','fun']) if(typeof old[f]==='string') D[f]=old[f]; if(Array.isArray(old.good)) D.good=[0,1].map(i=>String(old.good[i]||'')); }
  const drop=holdDraft('meet'+weekKey(),()=>JSON.stringify(D)!==was&&D);
  const field=(val,ph,label,set)=>{ const ta=h('textarea',{class:'inp mtin',maxlength:'140',rows:'2',placeholder:ph,'aria-label':label}); ta.value=val; ta.addEventListener('input',()=>{ set(ta.value); go.disabled=!ok(); }); return ta; };
  const who=r=>{ const im=h('img',{alt:''}); im.src=avatar(r); return h('div',{class:'mtwho'},im,h('b',{},r==='teen'?tName():pName())); };
  const ok=()=>st===0?D.good.some(x=>x.trim()):st===1?!!D.fix.trim():!!D.fun.trim();
  const go=h('button',{class:'btn pri full'});
  const steps=[
    ()=>[h('p',{class:'mtrule'},t('mtRule')),who('parent'),field(D.good[0],t('mtGoodPh'),t('mtGoodL',pName()),v=>D.good[0]=v),who('teen'),field(D.good[1],t('mtGoodPh'),t('mtGoodL',tName()),v=>D.good[1]=v)],
    ()=>[field(D.fix,t('mtFixPh'),t('mtFixL'),v=>D.fix=v),h('p',{class:'sec mtsub'},t('mtHowQ')),field(D.how,t('mtHowPh'),t('mtHowQ'),v=>D.how=v)],
    ()=>[field(D.fun,t('mtFunPh'),t('mtFunL'),v=>D.fun=v),h('div',{class:'tideas mtideas'},...MEET_FUN.map(x=>h('button',{class:'opt press',onclick:()=>{ D.fun=tx(x); paint(); }},tx(x))))]
  ];
  const paint=()=>{
    body.replaceChildren(h('div',{class:'mtsteps','aria-hidden':'true'},...[0,1,2].map(i=>h('i',{class:i<st?'did':i===st?'on':''}))),
      h('h3',{class:'mtq'},t('mtQ'+(st+1))),h('p',{class:'sec mtsub'},t('mtQ'+(st+1)+'s')),...steps[st]());
    go.textContent=st<2?t('next'):t('mtSave'); go.disabled=!ok();
    foot.replaceChildren(st?h('div',{style:'display:grid;grid-template-columns:auto 1fr;gap:8px'},h('button',{class:'btn',onclick:()=>{st--;paint();}},t('mtBack')),go):go);
  };
  go.onclick=()=>{ if(!ok()) return; if(st<2){ st++; paint(); return; }
    const rec={wk:weekKey(),d:todayKey(),good:D.good.map(x=>x.trim()),fix:D.fix.trim(),how:D.how.trim(),fun:D.fun.trim()};
    PLAY.meet=rec; PLAY.meets=[...(PLAY.meets||[]).filter(m=>m.wk!==rec.wk),rec]; savePlay(); vib(); celebrate(); api.close(); reView(); };
  paint(); api=sheet(t('mtT'),h('div',{},body,foot),{guard:old?'now':true,onClose:drop});
}
/** On this day (I57): a good moment from exactly one week, one month, three months, six months or one year ago comes back on the home.
    Only days with a good moment are shown, so a hard day is never brought back. Nothing new is stored. */
function onThisDay(){
  const tk=todayKey(), back=(n,u)=>{ const d=parseKey(tk); if(u==='m'){ const day=d.getDate(); d.setDate(1); d.setMonth(d.getMonth()-n);
    if(new Date(d.getFullYear(),d.getMonth()+1,0).getDate()<day) return null; d.setDate(day); } else d.setDate(d.getDate()-n*7); return keyOf(d); };
  for(const [n,u,lab] of [[12,'m','otd12'],[6,'m','otd6'],[3,'m','otd3'],[1,'m','otd1'],[1,'w','otdW']]){
    const k=back(n,u), d=k&&S.days[k], g=d&&hasDay(d)?d.good.filter(Boolean):[];
    if(!g.length) continue;
    const g0=g[dayIdx()%g.length], o={day:'numeric',month:'long'}; if(n===12) o.year='numeric';
    return h('button',{class:'clay otd press n-'+(MOOD_KEY[d.mood]||'none'),onclick:()=>openDay(k),'aria-label':t(lab)+col()+' '+g0},
      h('span',{class:'otdorb','aria-hidden':'true'},h('i'),h('i'),h('i')),
      h('span',{class:'otdtx'},h('small',{},t(lab)+' · '+fmt(k,o)),h('b',{},g0),h('em',{},t('otdAsk'))),
      ic('sparkle','otdgo'));
  }
  return null;
}
function vHome(){
  const L=logged(), shown=L.slice(0,feedN), done=hasDay(S.days[todayKey()]);
  const body=h('div',{class:'hbody'},quickRow());
  if(!done&&L.length) body.append(h('section',{class:'clay wk7'},weekStrip()));
  if((TEEN.days[todayKey()]||TEEN.wins.some(w=>w.share&&w.day===todayKey()))&&!done) body.append(h('section',{class:'clay'},h('h2',{},t('teenToday',tName())),teenLine(todayKey())));
  body.append(tipPost()); const otd=onThisDay(); if(otd) body.append(otd); body.append(challengePost());
  if(shown.length) body.append(h('section',{class:'days'},h('h2',{},t('lastDays')),...shown.map(dayPost),
    L.length>feedN?h('button',{class:'btn full',onclick:()=>{const y=window.scrollY;feedN+=10;render('home');window.scrollTo(0,y);}},t('olderDays')):null));
  return h('div',{},hero(),body);
}
let feedN=5;

/* ============ composer ============ */
/* run 38: a phone short of memory can close the app while the parent looks at another one, and the day being written was lost.
   When the app goes out of sight the words are kept in DRAFTK; the next start opens "Log your day" with them. Saving or leaving the day removes them. */
const DRAFTK='masahat_v3_draft';
function openDraft(){ const d=lsGet(DRAFTK,null); if(!d) return;
  if(!d.D||typeof d.D!=='object'||!isKey(d.k)||d.k>todayKey()){ try{localStorage.removeItem(DRAFTK);}catch(e){} return; }
  openComposer(d.k,+d.step||0,'','','',d.D); if(!pinSet()&&lsRaw('masahat_v3_teenmode')!=='1') toast(t('draftBack'),4200); }
/* the same for a specialist plan (its text is often copied from another app) and the family meeting: the words come back when the same form is opened again */
const holdDraft=(id,get)=>{ const k=DRAFTK+'_'+id, keep=()=>{ const v=get(); if(v) lsSet(k,v); }, hid=()=>{ if(document.hidden) keep(); };
  document.addEventListener('visibilitychange',hid); addEventListener('pagehide',keep);
  return ()=>{ document.removeEventListener('visibilitychange',hid); removeEventListener('pagehide',keep); try{localStorage.removeItem(k);}catch(e){} }; };
const oldDraft=id=>{ const d=lsGet(DRAFTK+'_'+id,null); if(!d||typeof d!=='object') return null; setTimeout(()=>toast(t('draftBack'),4200),350); return d; };
/* a box that saves when it is left (month and week reflections, Settings) is saved too when the app goes out of sight or the day changes */
const flushBox=()=>{ const a=document.activeElement; if(a&&(a.tagName==='TEXTAREA'||(a.tagName==='INPUT'&&/^(text|tel|search)$/.test(a.type)))) a.dispatchEvent(new Event('change')); };
document.addEventListener('visibilitychange',()=>{ if(document.hidden) flushBox(); }); addEventListener('pagehide',flushBox);
function openComposer(k,startStep,prefillGood,prefillPlan,prefillMood,draft){
  k=k||todayKey(); const base=S.days[k]||{}; const D=Object.assign({situation:'',mood:'',parentReaction:'',teenReaction:'',good:[],tags:[],note:'',applied:'',why:''},JSON.parse(JSON.stringify(base))); if(isVTag(D)) D.note='';
  if(draft){ for(const f of ['situation','mood','parentReaction','teenReaction','note','why']) if(typeof draft[f]==='string') D[f]=draft[f]; for(const f of ['good','tags']) if(Array.isArray(draft[f])) D[f]=draft[f].map(String); D.applied=draft.applied||''; }
  if(prefillPlan) D.applied=prefillPlan; if(prefillMood) D.mood=prefillMood; D.good=[0,1,2].map(i=>D.good[i]||''); if(prefillGood&&!D.good.includes(prefillGood)){const e=D.good.indexOf(''); if(e>-1) D.good[e]=prefillGood; else if(!D.note.includes(prefillGood)) D.note+=(D.note?'\n':'')+prefillGood; /* run 36: three good moments already: the challenge goes to the note, it replaced the third one */}
  const N=4; let step=startStep||0; let key=k;
  const prog=h('div',{class:'prog'},...Array.from({length:N},()=>h('i',{})));
  const nextB=h('button',{class:'nx press'}); const titleEl=h('span',{'aria-live':'polite'});
  const backB=h('button',{class:'fbk press flipx','aria-label':t('aPrev'),onclick:()=>show(step-1)},ic('back'));
  const bar=h('div',{class:'fbar'},h('button',{class:'x press','aria-label':t('close'),onclick:()=>api.leave()},ic('x')),h('div',{class:'t fmid'},backB,titleEl,h('i',{'aria-hidden':'true'})),nextB);
  // pages
  /* run 31: the voice note lives in a slot that follows the date, so another day's note is never shown, saved or deleted here */
  const vstate={blob:null,dur:0,removed:false}; let recUI=VN.canRecord()?recorderUI(vstate):null; const recSlot=recUI?h('div',{},recUI):null; let vTok=0;
  const repaintVoice=()=>{ if(!recSlot) return; recUI.cleanup&&recUI.cleanup(); recUI=recorderUI(vstate); recSlot.replaceChildren(recUI); };
  const loadVoice=kk=>{ const my=++vTok; if(!VN.has(kk)) return; VN.get(kk).then(r=>{ if(my!==vTok) return; if(r&&r.blob&&!vstate.blob&&!vstate.removed){ vstate.blob=r.blob; vstate.dur=r.dur||0; vstate.orig=true; repaintVoice(); } }); };
  const resetVoice=kk=>{ vTok++; Object.assign(vstate,{blob:null,dur:0,removed:false,orig:false}); repaintVoice(); loadVoice(kk); };
  loadVoice(k);
  const ta=h('textarea',{class:'inp',placeholder:t('q1ph'),'aria-label':t('q1')}); ta.value=D.situation; ta.addEventListener('input',()=>{D.situation=ta.value;});
  const dateIn=h('input',{type:'date',class:'inp',value:key,'aria-label':t('aDate'),max:todayKey(),style:'width:auto'});
  /* run 34: a date the app cannot take (empty, or after today) stayed in the field while the day was saved on another date: the field goes back to the day in use */
  dateIn.addEventListener('blur',()=>{ if(dateIn.value!==key) dateIn.value=key; });
  /* run 30: a saved day loads alone (no leftovers of the day shown before); moving to a day with no entry empties the steps
     only when they still hold another saved day untouched, so nothing the parent typed is lost and no day is copied by mistake */
  const BLANK=()=>({situation:'',mood:'',parentReaction:'',teenReaction:'',good:['','',''],tags:[],note:'',applied:'',why:''});
  let loaded=S.days[k]&&!draft&&!prefillGood&&!prefillPlan&&!prefillMood?JSON.stringify(D):null;
  const newRec=()=>!!(vstate.blob&&!vstate.orig)||!!(recUI&&recUI.busy());
  const move=nk=>{ key=nk; dateIn.value=key; const b=S.days[key];
    if(b){ Object.assign(D,BLANK(),JSON.parse(JSON.stringify(b))); D.why=b.why||''; if(isVTag(D)) D.note=''; D.good=[0,1,2].map(i=>D.good[i]||''); loaded=JSON.stringify(D); resetVoice(key); }
    else if(loaded&&JSON.stringify(D)===loaded){ Object.assign(D,BLANK()); loaded=null; if(!newRec()) resetVoice(key); }
    else { if(vstate.orig||vstate.removed){ resetVoice(key); } return; }
    ta.value=D.situation; paintAll(); words0=words(); };
  /* run 37: words (or a voice note) not saved yet, and a date that already has an entry: the entry took their place without a word. Now the parent chooses. */
  const mix=nk=>{ const m=JSON.parse(JSON.stringify(D)), rec=vstate.blob&&!vstate.orig?{blob:vstate.blob,dur:vstate.dur}:null; move(nk);
    const join=(a,b)=>!b.trim()||a.includes(b.trim())?a:a.trim()?a.trim()+'\n'+b.trim():b.trim();
    D.situation=join(D.situation,m.situation); D.note=join(D.note,m.note); D.why=D.why||m.why;
    for(const g of m.good.map(x=>x.trim()).filter(Boolean)){ if(D.good.includes(g)) continue; const e=D.good.indexOf(''); if(e>-1) D.good[e]=g; else D.note=join(D.note,g); }
    for(const f of ['mood','parentReaction','teenReaction','applied']) D[f]=D[f]||m[f]; D.tags=[...new Set([...D.tags,...m.tags])];
    if(rec){ Object.assign(vstate,rec,{removed:false,orig:false}); repaintVoice(); } ta.value=D.situation; paintAll(); };
  const askDay=nk=>{ const can=!S.days[key]&&!(newRec()&&VN.has(nk)), pickd=f=>()=>{ ask.close(); f(); };
    const ask=sheet(t('dayHas',fmt(nk,{day:'numeric',month:'long'})),h('div',{style:'display:grid;gap:8px'},h('p',{class:'sec',style:'margin:0 0 4px'},t('dayHasS')),
      can?h('button',{class:'btn pri full',onclick:pickd(()=>mix(nk))},t('dayAdd')):null,
      h('button',{class:'btn full',onclick:pickd(()=>move(nk))},t('dayOpen')), h('button',{class:'btn full'+(can?'':' pri'),onclick:pickd(()=>{})},t('dayStay'))),{onClose:()=>{ dateIn.value=key; }}); };
  dateIn.addEventListener('change',()=>{ const nk=dateIn.value; if(!(isKey(nk)&&nk<=todayKey())||nk===key) return;
    const mine=loaded?words()!==words0:!!(D.situation.trim()||D.note.trim()||D.good.some(x=>x.trim()));
    if(!S.days[nk]||!(mine||newRec())) return move(nk);
    if(recUI&&recUI.busy()) recUI.finish().then(()=>{ if(!api.closed) askDay(nk); }); else askDay(nk); });
  const tagBox=h('div',{class:'opts',style:'margin:0'});
  const paintTags=()=>tagBox.replaceChildren(...Object.keys(TAGS).map(x=>h('button',{class:'opt press','aria-pressed':String(D.tags.includes(x)),onclick:()=>{D.tags=D.tags.includes(x)?D.tags.filter(y=>y!==x):[...D.tags,x];paintTags();}},tv(TAGS,x))));
  const p1=h('div',{class:'pg'},h('div',{style:'display:flex;gap:10px;align-items:center;margin-bottom:12px'},h('img',{src:avatar('parent'),alt:'',style:'width:40px;height:40px;border-radius:50%;object-fit:cover'}),h('b',{},pName()),h('span',{style:'flex:1'}),dateIn),
    h('p',{class:'bigq'},t('q1')),ta,
    h('div',{class:'vrow'},micFor(ta),STT.ok()?h('small',{class:'sec'},t('voiceTip')):null),
    h('p',{class:'tagq'},t('tagsQ')),tagBox,
    recSlot);
  const moodBox=h('div',{class:'moods'});
  const p2=h('div',{class:'pg'},h('p',{class:'bigq'},t('q2')),moodBox);
  const prBox=h('div',{class:'opts'}), trBox=h('div',{class:'opts'});
  const p3=h('div',{class:'pg'},h('p',{class:'bigq'},t('q3a')),prBox,h('p',{class:'bigq'},t('q3b',tName())),trBox);
  const goodIns=[0,1,2].map(i=>{const x=h('input',{class:'inp',placeholder:t('q4ph'),'aria-label':t('good')+' '+(i+1),maxlength:'200'});x.value=D.good[i];x.addEventListener('input',()=>{D.good[i]=x.value;paintWhy();});return x;});
  /* G2: "Why did it happen?" one optional line for the day's good moments, shown once a good moment is typed */
  const whyIn=h('input',{class:'inp',placeholder:t('whyPh'),maxlength:'200'}); whyIn.value=D.why||''; whyIn.addEventListener('input',()=>{D.why=whyIn.value;});
  const whyBox=h('label',{class:'fld whyf'},h('span',{},t('whyQ')),whyIn);
  const paintWhy=()=>{ whyBox.hidden=!D.good.some(s=>s&&s.trim()); };
  const noteIn=h('textarea',{class:'inp',placeholder:t('noteph'),style:'min-height:80px'}); noteIn.value=D.note; noteIn.addEventListener('input',()=>{D.note=noteIn.value;});
  const planBox=h('div',{class:'opts'});
  const paintPlans=()=>{ const ps=S.plans.filter(p=>p.status!=='مؤجلة'||String(p.id)===String(D.applied));
    if(!ps.length){ planBox.replaceChildren(h('button',{class:'opt press',onclick:()=>{ if(api.leave()) openPlans(); }},ic('report'),' ',t('addPlansHint'))); return; }
    planBox.replaceChildren(h('button',{class:'opt press','aria-pressed':String(!D.applied),onclick:()=>{D.applied='';paintPlans();}},t('none')),
      ...ps.map(p=>h('button',{class:'opt press','aria-pressed':String(String(D.applied)===String(p.id)),onclick:()=>{D.applied=p.id;paintPlans();}},p.title))); };
  const p4=h('div',{class:'pg'},h('p',{class:'bigq'},t('q4')),h('div',{style:'display:grid;gap:8px;margin-bottom:16px'},...goodIns),whyBox,
    h('label',{class:'fld'},h('span',{},t('note')),noteIn,h('div',{class:'vrow',style:'margin-top:8px'},micFor(noteIn))),h('p',{class:'bigq',style:'font-size:1.05rem'},t('planQ')),planBox);
  const pages=[p1,p2,p3,p4]; const track=h('div',{class:'track'},...pages); track.addEventListener("scroll",()=>{ track.scrollLeft=0; }); /* run 38: a field tapped while the step was still sliding in left the page shifted to the side */
  function paintMoods(){ LIVE.mood(MOOD_KEY[D.mood]||''); moodBox.replaceChildren(...MOODS.map(m=>h('button',{class:'mo press mood-'+MOOD_KEY[m],'aria-pressed':String(D.mood===m),onclick:()=>{D.mood=D.mood===m?'':m;paintMoods();if(D.mood){vib();setTimeout(()=>show(2),260);}}},face(m),tv(MOOD_T,m)))); }
  function paintOpts(){ const mk=(box,map,f)=>box.replaceChildren(...Object.keys(map).map(v=>h('button',{class:'opt press','aria-pressed':String(D[f]===v),onclick:()=>{D[f]=D[f]===v?'':v;paintOpts();}},tv(map,v)))); mk(prBox,PARENT_R,'parentReaction'); mk(trBox,TEEN_R,'teenReaction'); }
  function paintAll(){ if(!Array.isArray(D.tags)) D.tags=[]; paintTags(); paintMoods(); paintOpts(); goodIns.forEach((x,i)=>x.value=D.good[i]); whyIn.value=D.why||''; paintWhy(); noteIn.value=D.note; paintPlans(); }
  function show(n){ step=Math.max(0,Math.min(N-1,n)); const dir=document.documentElement.dir==='rtl'?1:-1;
    pages.forEach((p,i)=>{ p.style.transform=`translateX(${dir*step*100}%)`; p.inert=i!==step; });
    [...prog.children].forEach((x,i)=>x.classList.toggle('on',i<=step));
    titleEl.textContent=t('stepOf',step+1,N); backB.style.visibility=step?'':'hidden'; nextB.textContent=step===N-1?t('publish'):t('next');
    if(step===0) setTimeout(()=>ta.focus({preventScroll:true}),360); }
  nextB.addEventListener('click',()=>{ if(step<N-1) show(step+1); else publish(); });
  function publish(){
    /* run 36: Save while the voice note is still recording ends the recording and keeps it (it was lost) */
    if(recUI&&recUI.busy()){ nextB.disabled=true; recUI.finish().then(()=>{ nextB.disabled=false; if(!api.closed) publish(); }); return; }
    const out={situation:D.situation.trim(),mood:D.mood,parentReaction:D.parentReaction,teenReaction:D.teenReaction,good:D.good.map(s=>s.trim()).filter(Boolean).slice(0,3),tags:D.tags,note:D.note.trim(),applied:D.applied};
    if(vstate.blob&&!vstate.orig) VN.put(key,{blob:vstate.blob,dur:vstate.dur,at:new Date().toISOString()});
    if(vstate.removed&&!vstate.blob) VN.del(key);
    if(!hasDay(out)&&vstate.blob){ out.note=t('vnote'); }
    /* run 34: a day that held only a voice note, now deleted by the parent, goes away with it (it stayed as an empty "voice note" day) */
    if(!hasDay(out)){ const o=S.days[key]; if(o&&isVTag(o)&&vstate.removed&&!hasDay(Object.assign({},o,{note:''}))){ delete S.days[key]; setLike(key,false); save(); api.close(); toast(t('deleted')); refreshAll(); return; }
      api.close(); return; }
    const prev=S.days[key]; S.days[key]=Object.assign({},prev||{},out); const why=out.good.length?String(D.why||'').trim().slice(0,200):''; if(why) S.days[key].why=why; else delete S.days[key].why; if(!S.startedOn) S.startedOn=key;
    if(!save()){ if(prev) S.days[key]=prev; else delete S.days[key]; return; } /* no room: the composer stays open with the text */
    api.close(); toast(t('posted')); refreshAll(); if(view!=='home') go('home'); else window.scrollTo({top:0,behavior:'smooth'}); }
  // swipe between steps
  /* run 37: a scroll of the page ends with "pointercancel"; the old start point stayed, and the next tap on a button could jump to another step */
  let sx=null; track.addEventListener('pointerdown',e=>{ sx=e.target.closest('input,textarea,button')?null:e.clientX; }); track.addEventListener('pointercancel',()=>{ sx=null; });
  track.addEventListener('pointerup',e=>{ if(sx==null)return; const dx=e.clientX-sx; sx=null; if(Math.abs(dx)<60)return; const rtl=document.documentElement.dir==='rtl'; show(step+(((dx<0)!==rtl)?1:-1)); });
  const api=fullscreen(bar,h('div',{style:'display:flex;flex-direction:column;flex:1;min-height:0'},prog,track)); api.node.setAttribute('aria-label',t('newPost'));
  const words=()=>JSON.stringify([D.situation,D.good,D.note,D.why||'']); let words0=draft?'':words();
  const keep=()=>{ if(words()!==words0) lsSet(DRAFTK,{k:key,step,D}); }, hid=()=>{ if(document.hidden) keep(); };
  document.addEventListener('visibilitychange',hid); addEventListener('pagehide',keep);
  api.leave=askLeave(()=>words()!==words0||newRec(),()=>api.close());
  api.onClose=()=>{ document.removeEventListener('visibilitychange',hid); removeEventListener('pagehide',keep); try{localStorage.removeItem(DRAFTK);}catch(e){}
    syncMood(); STT.stop(); document.querySelectorAll('.vrec').forEach(n=>n.cleanup&&n.cleanup()); };
  paintAll(); show(step);
}

/* ============ mood insights ============ */
const GOOD_MOODS=['هادئ','متفائل'];
function insightData(days){
  const from=days?addDays(todayKey(),1-days):''; const ks=logged().filter(k=>k>=from&&k<=todayKey()&&MOOD_KEY[S.days[k].mood]);
  const isGood=k=>GOOD_MOODS.includes(S.days[k].mood); const good=ks.filter(isGood).length, n=ks.length, base=n?good/n:0; const F=new Map();
  const add=(kind,label,k)=>{ const id=kind+'|'+label; const f=F.get(id)||{kind,label,n:0,good:0}; f.n++; if(isGood(k))f.good++; F.set(id,f); };
  ks.forEach(k=>{ const d=S.days[k]; new Set(d.tags||[]).forEach(x=>add(t('insTag'),tv(TAGS,x),k));
    if(d.parentReaction) add(t('insMe'),tv(PARENT_R,d.parentReaction),k); if(d.teenReaction) add(t('insTeen'),tv(TEEN_R,d.teenReaction),k);
    if(d.good.filter(Boolean).length) add('',t('insGoodM'),k); });
  const fs=[...F.values()].filter(f=>f.n>=3).map(f=>Object.assign(f,{diff:f.good/f.n-base}));
  return {n,good,enough:n>=7,wk:weekdayData(ks,isGood),up:fs.filter(f=>f.diff>=.1).sort((a,b)=>b.diff-a.diff).slice(0,5),down:fs.filter(f=>f.diff<=-.1).sort((a,b)=>a.diff-b.diff).slice(0,5)};
}
/* I55: days of the week; for each weekday the usual mood and the share of good days, only with 14 logged days or more */
function weekdayData(ks,isGood){
  const W=Array.from({length:7},()=>({n:0,good:0,m:{}}));
  ks.forEach(k=>{ const w=W[(parseKey(k).getDay()+6)%7], m=S.days[k].mood; w.n++; if(isGood(k))w.good++; w.m[m]=(w.m[m]||0)+1; });
  W.forEach(w=>{ w.top=Object.keys(w.m).sort((a,b)=>w.m[b]-w.m[a])[0]||''; w.r=w.n?w.good/w.n:0; });
  const ok=W.filter(w=>w.n>=2); if(ks.length<14||ok.length<4) return null;
  const best=ok.reduce((a,b)=>b.r>a.r?b:a), worst=ok.reduce((a,b)=>b.r<a.r?b:a);
  return {W,best:best.r-worst.r>=.25?W.indexOf(best):-1,worst:best.r-worst.r>=.25?W.indexOf(worst):-1};
}
function weekdayCard(wk){
  const name=i=>{const d=parseKey('2024-01-01');d.setDate(1+i);return dfmt(d,{weekday:'long'});};
  const short=i=>{const d=parseKey('2024-01-01');d.setDate(1+i);return dfmt(d,{weekday:'short'}).replace(/^ال/,'');};
  return h('section',{class:'clay inswk'},h('div',{class:'ch'},h('h2',{},t('wkT')),art('cal')),h('p',{class:'note',style:'margin:0 0 10px'},t('wkS')),
    h('div',{class:'wkrow'},...wk.W.map((w,i)=>h('div',{class:'wkday'+(i===wk.best?' best':'')+(i===wk.worst?' hard':''),role:'img','aria-label':name(i)+col()+' '+(w.n>=2?tv(MOOD_T,w.top)+comma()+t('insGoodN',w.good,w.n):t('wkFew'))},
      h('span',{class:'wkorb',style:'--r:'+(w.n>=2?Math.max(w.r,.08):0).toFixed(2)},h('i',{class:w.n>=2&&w.top?'c-'+MOOD_KEY[w.top]:''})),h('b',{},short(i)),h('small',{},w.n>=2?w.good+'/'+w.n:'—')))),
    wk.best>=0?h('p',{class:'wkline'},ic('sparkle'),h('span',{},t('wkBest',name(wk.best)))):null,
    wk.worst>=0?h('p',{class:'wkline'},ic('heart'),h('span',{},t('wkHard',name(wk.worst)))):null);
}
function openInsights(){
  let days=30; const body=h('div',{});
  const name=f=>(f.kind?f.kind+col()+' ':'')+f.label;
  const row=(f,good)=>{ const v=good?f.good:f.n-f.good; return h('li',{},h('b',{},name(f)),h('div',{class:'insbar','aria-hidden':'true'},h('i',{class:good?'gd':'hd',style:`width:${v/f.n*100}%`})),h('small',{},t(good?'insGoodN':'insHardN',v,f.n))); };
  const list=(title,img,fs,good)=>h('section',{class:'clay '+(good?'mint':'rose')},h('div',{class:'ch'},h('h2',{},title),art(img)),fs.length?h('ul',{class:'insl'},...fs.map(f=>row(f,good))):h('p',{},t('insNone')));
  const paint=()=>{ const D=insightData(days), hard=D.n-D.good;
    const txt=[t('insT'),days?t('insD',days):t('insAll'),t('insGood')+col()+' '+D.good+' · '+t('insHard')+col()+' '+hard,'',t('insWithGood')+col(),...(D.up.length?D.up.map(f=>'- '+name(f)+' ('+t('insGoodN',f.good,f.n)+')'):[t('insNone')]),'',t('insWithHard')+col(),...(D.down.length?D.down.map(f=>'- '+name(f)+' ('+t('insHardN',f.n-f.good,f.n)+')'):[t('insNone')]),'',t('insNote')].join('\n');
    body.replaceChildren(h('div',{class:'segs'},...[30,90,0].map(x=>h('button',{'aria-pressed':String(x===days),onclick:()=>{days=x;paint();}},x?t('insD',x):t('insAll')))),
      ...(D.enough?[
        h('div',{class:'insum'},h('div',{class:'clay mint'},art('hopeful'),h('b',{},D.good),h('span',{},t('insGood'))),h('div',{class:'clay rose'},art('sad'),h('b',{},hard),h('span',{},t('insHard')))),
        D.wk?weekdayCard(D.wk):null,
        list(t('insWithGood'),'chart',D.up,true),list(t('insWithHard'),'anger',D.down,false),
        h('p',{class:'note'},t('insNote')),
        h('div',{style:'display:grid;gap:8px;margin-top:14px'},h('a',{class:'btn pri full',href:wa(txt),target:'_blank',rel:'noopener'},ic('send'),t('sendWa')),h('button',{class:'btn full',onclick:()=>copyText(txt)},ic('copy'),t('copy')))
      ]:[h('div',{class:'clay sky insfew'},art('cal'),h('p',{},t('insFew',D.n)))])); };
  paint(); sheet(t('insT'),body);
}
const insightCard=()=>h('button',{class:'clay sky inscard press',onclick:openInsights},art('dist'),h('span',{},h('b',{},t('insT')),h('small',{},t('insS'))));

/* ============ calendar ============ */
let calMode='month', calY=new Date().getFullYear(), calM=new Date().getMonth();
const WEEK=()=>{const base=parseKey('2024-01-01');return Array.from({length:7},(_,i)=>{const d=new Date(base);d.setDate(1+i);return dfmt(d,{weekday:'narrow'});});};
function vCal(){
  const wrap=h('div',{});
  const seg=h('div',{class:'seg',role:'group'},h('button',{'aria-pressed':String(calMode==='month'),onclick:()=>{calMode='month';render('cal');}},t('month')),h('button',{'aria-pressed':String(calMode==='year'),onclick:()=>{calMode='year';render('cal');}},t('year')));
  wrap.append(seg, calMode==='month'?monthView():yearView());
  return wrap;
}
function legend(){ return h('div',{class:'legend'},...MOODS.map(m=>h('span',{},h('i',{class:'c-'+MOOD_KEY[m]}),tv(MOOD_T,m))),h('span',{},h('i',{style:'background:var(--chip)'}),t('legendEmpty'))); }
function monthView(){
  const first=new Date(calY,calM,1); const days=new Date(calY,calM+1,0).getDate(); const off=(first.getDay()+6)%7; const tk=todayKey(); const lk=likes();
  const title=dfmt(first,{calendar:'gregory',month:'long',year:'numeric'});
  const mv=n=>{calM+=n;if(calM<0){calM=11;calY--;}if(calM>11){calM=0;calY++;}render('cal');};
  const head=h('div',{class:'mhead'},h('h2',{},title),h('div',{class:'nav'},
    h('button',{class:'todayb press',onclick:()=>{const d=new Date();calY=d.getFullYear();calM=d.getMonth();render('cal');}},t('toToday')),
    h('button',{class:'press flipx','aria-label':t('aPrev'),onclick:()=>mv(-1)},ic('back')),h('button',{class:'press flipx','aria-label':t('aNext'),onclick:()=>mv(1)},ic('fwd'))));
  const grid=h('div',{class:'mgrid'});
  for(let i=0;i<off;i++) grid.append(h('span',{class:'cell empty'}));
  const mk=[];
  for(let d=1;d<=days;d++){ const k=`${calY}-${pad(calM+1)}-${pad(d)}`; const D=S.days[k]; const has=hasDay(D); if(has)mk.push(k);
    const cls='cell press'+(has?' logged mood-'+(MOOD_KEY[D.mood]||'none'):'')+(k===tk?' today':'')+(k>tk?' future':'');
    grid.append(h('button',{class:cls,disabled:k>tk?true:null,'aria-label':fmt(k,{weekday:'long',day:'numeric',month:'long'})+(has?comma()+(D.mood?tv(MOOD_T,D.mood):t('viewDay')):'')+(lk.has(k)?comma()+t('specialDay'):''),onclick:()=>has?openDay(k):openComposer(k)},
      h('span',{},d), has&&D.mood?face(D.mood):null, lk.has(k)?ic('heart','hr'):null, has&&D.good.filter(Boolean).length?h('i',{class:'gd'}):null, TEEN.days[k]?h('i',{class:'tdt',title:tName()}):null)); }
  let sx=null; grid.addEventListener('pointerdown',e=>{sx=e.clientX;}); grid.addEventListener('pointerup',e=>{ if(sx==null)return; const dx=e.clientX-sx; sx=null; if(Math.abs(dx)>70){ const rtl=document.documentElement.dir==='rtl'; mv(((dx<0)!==rtl)?1:-1);} });
  const moods={}; MOODS.forEach(m=>moods[m]=0); let goods=[]; mk.forEach(k=>{const D=S.days[k]; if(moods[D.mood]!=null)moods[D.mood]++; D.good.filter(Boolean).forEach(g=>goods.push([k,g]));});
  const max=Math.max(1,...Object.values(moods));
  if(mk.length) head.lastChild.prepend(h('button',{class:'todayb press',style:'background:var(--brand);color:#fff',onclick:()=>{const w=wrapStory(calY,calM);if(w)openStory(-1,[w]);}},t('wrapBtn')));
  const out=h('div',{},head,h('div',{class:'wk'},...WEEK().map(w=>h('span',{},w))),grid,legend(),
    h('div',{class:'mstats'},h('div',{},h('b',{},mk.length),h('small',{},nL(mk.length,'logged'))),h('div',{},h('b',{},goods.length),h('small',{},nL(goods.length,'goodN')))));
  if(mk.length){
    out.append(h('div',{class:'secttl'},t('moodMonth')),h('div',{class:'bars'},...MOODS.map(m=>h('div',{class:'r'},h('span',{},tv(MOOD_T,m)),h('span',{class:'tr'},h('i',{class:'c-'+MOOD_KEY[m],style:`width:${moods[m]/max*100}%`})),h('b',{},moods[m])))));
    if(goods.length) out.append(h('div',{class:'secttl'},t('bestMoments')),h('ul',{class:'goodlist'},...goods.slice(-6).reverse().map(([k,g])=>h('li',{},ic('sparkle'),h('span',{style:'flex:1'},g),h('small',{},fmt(k,{day:'numeric',month:'short'}))))));
  } else out.append(h('p',{class:'empty',style:'padding:20px'},t('noMonth')));
  out.append(insightCard(),monthRefl());
  return out;
}
/** The living picture of the year, above the twelve small months. */
function skyCard(n){
  const names=Array.from({length:12},(_,m)=>dfmt(new Date(calY,m,1),{calendar:'gregory',month:LANG==='ar'?'long':'short'}).replace('.','')), lk=likes();
  const get=k=>{ const D=S.days[k]; return hasDay(D)?{mood:MOOD_KEY[D.mood]||'none',good:D.good.filter(Boolean).length,special:lk.has(k)}:null; };
  const open=k=>{ const D=S.days[k], has=hasDay(D); return {go:()=>has?openDay(k):openComposer(k),kids:[has&&D.mood?face(D.mood):ic(has?'check':'plus','',2.2),h('span',{},h('b',{},fmt(k,{weekday:'long',day:'numeric',month:'long'})),h('small',{},has?tv(MOOD_T,D.mood)||t('viewDay'):t('logDay'))),ic('fwd','flipx')]}; };
  return h('section',{class:'skyc1'},yearSky({year:calY,today:todayKey(),get,months:names,open,label:t('ysLabel',calY,n),center:[h('b',{},n),h('small',{},nL(n,'logged'))]}),h('p',{class:'sec'},n?t('ysHint'):t('ysNone')));
}
function yearView(){
  const tk=todayKey(); let n=0; const total=(new Date(calY,1,29).getMonth()===1)?366:365;
  const head=h('div',{class:'yhead'},h('h2',{style:'margin:0;font-size:1.25rem'},calY),h('div',{class:'mhead'},h('div',{class:'nav'},
    h('button',{class:'press flipx','aria-label':t('aPrev'),onclick:()=>{calY--;render('cal');}},ic('back')),h('button',{class:'press flipx','aria-label':t('aNext'),onclick:()=>{calY++;render('cal');}},ic('fwd')))));
  const grid=h('div',{class:'ygrid'});
  for(let m=0;m<12;m++){ const first=new Date(calY,m,1); const days=new Date(calY,m+1,0).getDate(); const off=(first.getDay()+6)%7; const g=h('div',{class:'g'});
    for(let i=0;i<off;i++) g.append(h('i',{class:'e'}));
    for(let d=1;d<=days;d++){ const k=`${calY}-${pad(m+1)}-${pad(d)}`; const D=S.days[k]; const has=hasDay(D); if(has)n++; g.append(h('i',{class:(has?'c-'+(MOOD_KEY[D.mood]||'none'):'')+(k===tk?' t':'')})); }
    grid.append(h('button',{class:'ym press',onclick:()=>{calM=m;calMode='month';render('cal');window.scrollTo(0,0);}},h('h3',{},dfmt(first,{calendar:'gregory',month:'long'})),g)); }
  return h('div',{},head,skyCard(n),legend(),h('p',{class:'sec',style:'margin:14px 14px 0'},t('yearStat',n,total)),grid);
}
function openDay(k){ if(!S.days[k]) return openComposer(k); sheet(null,h('div',{style:'margin:-12px -16px'},dayPost(k)),{onClose:()=>{ if(dirty.has(view)){ const y=window.scrollY; render(view); window.scrollTo(0,y);} }}); }

/* ============ profile ============ */
let pTab='grid'; const pMax={grid:24,liked:24};
/** Shelf of good moments (I4): the latest good moments the parent logged, as small orbs in the colour of the day's mood. Nothing new is stored. */
function shelf(L){
  /* the day's "why" (G2) goes with its first good moment only */
  const items=[]; for(const k of L){ S.days[k].good.filter(Boolean).forEach((g,j)=>{ if(items.length<10) items.push([k,g,j?'':(S.days[k].why||'')]); }); if(items.length>=10) break; }
  if(!items.length) return null;
  const shake=('DeviceMotionEvent' in window)&&matchMedia('(pointer: coarse)').matches;
  return h('section',{class:'shelf','aria-label':t('shelfT')},h('div',{class:'shelfh'},h('h3',{class:'secttl'},t('shelfT')),
      h('button',{class:'btn sm shkb',onclick:()=>{ askMotion(); drawMemory(); }},ic('sparkle'),t('shkB'))),
    shake?h('p',{class:'shkh'},t('shkHint')):null,
    h('div',{class:'orbs'},...items.map(([k,g,w],i)=>h('button',{class:'morb press n-'+(MOOD_KEY[S.days[k].mood]||'none'),style:'--i:'+i,onclick:()=>openDay(k),'aria-label':fmt(k,{day:'numeric',month:'long'})+col()+' '+g+(w?'. '+t('whyL')+col()+' '+w:'')},
      h('i',{'aria-hidden':'true'}),h('span',{},g),w?h('em',{class:'mwhy','aria-hidden':'true'},w):null,h('small',{},fmt(k,{day:'numeric',month:'short'}))))));
}
/** Shake for a memory (I11): one good moment from any logged day falls out of the shelf. Shaking the phone on the profile does the same. */
let lastMemory='';
function drawMemory(){
  const all=[]; for(const k of logged()) for(const g of S.days[k].good.filter(Boolean)) all.push([k,g]);
  if(!all.length||stack.length||teenOpen||SV||$('#lock')) return; /* run 38: not behind a story or the passcode screen */ /* run 36: the same words twice in one day no longer loop for ever */
  const others=all.filter(x=>x[0]+x[1]!==lastMemory), pool=others.length?others:all, pickd=pool[Math.floor(Math.random()*pool.length)];
  const [k,g]=pickd; lastMemory=k+g; vib(); let api;
  api=sheet(t('shkT'),h('div',{class:'mdraw n-'+(MOOD_KEY[S.days[k].mood]||'none')},h('i',{class:'mdorb','aria-hidden':'true'}),
    h('small',{},rel(k)),h('p',{class:'mdtxt'},g),h('p',{class:'sec'},t('shkAsk')),
    h('div',{class:'mdb'},h('button',{class:'btn',onclick:()=>{ api.close(); openDay(k); }},t('shkOpen')),h('button',{class:'btn pri',onclick:()=>{ api.close(); setTimeout(drawMemory,360); }},ic('sparkle'),t('shkMore')))));
}
/** iPhones ask once before they share motion; other phones send it at once. */
let motionAsked=false;
function askMotion(){ if(motionAsked) return; motionAsked=true; try{ const D=window.DeviceMotionEvent; if(D&&typeof D.requestPermission==='function') D.requestPermission().catch(()=>{}); }catch(e){} }
{ let hits=[], quiet=0;
  addEventListener('devicemotion',e=>{ if(view!=='profile'||stack.length||teenOpen) return; const a=e.accelerationIncludingGravity||e.acceleration; if(!a) return;
    const f=Math.hypot(a.x||0,a.y||0,a.z||0), now=e.timeStamp; if(f<22||now<quiet) return; hits=hits.filter(x=>now-x<700); hits.push(now);
    if(hits.length>=3){ hits=[]; quiet=now+1500; drawMemory(); } }); }
/** A letter in time (I22): parent and teen each write a letter, sealed in PLAY.cap until the chosen day, then opened together.
    The app never shows the words before that day. Opened letters are all kept in PLAY.caps. */
const daysTo=k=>Math.round((parseKey(k)-parseKey(todayKey()))/864e5);
function capsule(){
  const C=PLAY.cap, box=h('section',{class:'clay capsule'+(C?(daysTo(C.open)<=0?' ready':' sealed'):'')});
  const orb=h('span',{class:'cporb','aria-hidden':'true'},h('i'),h('i'),art('memo'));
  if(!C){ box.append(h('div',{class:'ch'},h('div',{},h('h2',{},t('tcT')),h('p',{},t('tcS'))),orb),h('button',{class:'btn pri',onclick:writeCapsule},ic('edit'),t('tcNew'))); }
  else if(daysTo(C.open)>0){ let arm=false; const n=daysTo(C.open);
    const cancel=h('button',{class:'btn sm tccancel',onclick:()=>{ if(!arm){ arm=true; cancel.textContent=t('tcSure'); return; } PLAY.cap=null; savePlay(); render('profile'); }},t('tcCancel'));
    box.append(h('div',{class:'ch'},h('div',{},h('h2',{},t('tcT')),h('p',{},t('tcSealed',fmt(C.open,{day:'numeric',month:'long',year:'numeric'})))),orb),
      h('div',{class:'tcwait'},h('b',{},String(n)),h('span',{},t('tcDays',n))),h('p',{class:'note'},t('tcNote')),cancel); }
  else box.append(h('div',{class:'ch'},h('div',{},h('h2',{},t('tcT')),h('p',{},t('tcReady'))),orb),h('button',{class:'btn pri',onclick:openCapsule},ic('sparkle'),t('tcOpen')));
  const old=(PLAY.caps||[]).slice().reverse();
  if(old.length) box.append(h('details',{class:'tcold'},h('summary',{},t('tcOld',old.length)),...old.map(c=>h('div',{class:'tcone'},h('small',{},fmt(c.made,{month:'short',year:'numeric'})+' → '+fmt(c.open,{month:'short',year:'numeric'})),
    h('p',{},h('b',{},pName()+col()+' '),c.p),h('p',{},h('b',{},tName()+col()+' '),c.t)))));
  return box;
}
function writeCapsule(){
  let api, st=0, m=3; const D={p:'',t:''}, body=h('div',{class:'tcflow'}), go=h('button',{class:'btn pri full'});
  const who=r=>{ const im=h('img',{alt:''}); im.src=avatar(r); return h('div',{class:'mtwho'},im,h('b',{},r==='teen'?tName():pName())); };
  const paint=()=>{
    if(st===0){ body.replaceChildren(h('p',{class:'sec'},t('tcWhen')),h('div',{class:'segs tcm',role:'group','aria-label':t('tcWhen')},...[1,3,6].map(n=>h('button',{class:'press','aria-pressed':String(m===n),onclick:e=>{ m=n; e.currentTarget.parentNode.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===e.currentTarget))); }},t('tcM'+n)))),
        h('p',{class:'note'},t('tcNote'))); go.textContent=t('next'); go.disabled=false; return; }
    const r=st===1?'parent':'teen', o=st===1?'teen':'parent', ta=h('textarea',{class:'inp',style:'min-height:130px',maxlength:'400',placeholder:t('tcPh'),'aria-label':t('tcWrite',r==='teen'?tName():pName())});
    ta.value=D[r==='teen'?'t':'p']; ta.addEventListener('input',()=>{ D[r==='teen'?'t':'p']=ta.value; go.disabled=!ta.value.trim(); });
    body.replaceChildren(who(r),h('p',{class:'tclook'},t('tcLook',o==='teen'?tName():pName())),ta,h('p',{class:'sec'},t('tcIdeas')));
    go.textContent=st===1?t('tcPass',tName()):t('tcSeal'); go.disabled=!ta.value.trim(); setTimeout(()=>ta.focus({preventScroll:true}),50);
  };
  go.onclick=()=>{ if(st<2){ st++; paint(); return; }
    PLAY.cap={made:todayKey(),open:addMonths(todayKey(),m),p:D.p.trim().slice(0,400),t:D.t.trim().slice(0,400)}; savePlay(); vib(); celebrate(); api.close(); toast(t('tcDone')); render('profile'); };
  paint(); api=sheet(t('tcT'),h('div',{},body,go),{guard:true});
}
function openCapsule(){
  const C=PLAY.cap; if(!C) return; let api, k=0;
  const body=h('div',{class:'tcread'}), go=h('button',{class:'btn pri full'});
  const paint=()=>{ const r=k?'teen':'parent', im=h('img',{alt:''}); im.src=avatar(r);
    body.replaceChildren(h('small',{class:'sec'},t('tcFrom',fmt(C.made,{day:'numeric',month:'long',year:'numeric'}))),
      h('div',{class:'tcpaper',style:'--pc:var('+(k?'--pt':'--pp')+')'},h('div',{class:'mtwho'},im,h('b',{},r==='teen'?tName():pName())),h('p',{},k?C.t:C.p)));
    go.textContent=k?t('tcKeep'):t('tcNext',tName()); };
  go.onclick=()=>{ if(!k){ k=1; vib(); paint(); return; } PLAY.caps=[...(PLAY.caps||[]),C]; PLAY.cap=null; savePlay(); celebrate(); api.close(); render('profile'); };
  paint(); vib(); api=sheet(t('tcT'),h('div',{},body,h('p',{class:'sec',style:'text-align:center'},t('tcTalk')),go));
}
/** Strengths I saw (I23): PLAY.strengths holds {r: who saw, s: strength index, x: example, d: day}, all kept.
    Eight stars in a small sky; each grows with the times it was seen, and a tap shows its latest example. */
const ST_POS=[[15,60],[28,24],[43,56],[56,18],[69,50],[82,22],[84,74],[34,84]];
function strengthsCard(){
  const A=PLAY.strengths||[], box=h('section',{class:'clay strengths'}), say=h('p',{class:'stsay','aria-live':'polite'},A.length?t('stTap'):t('stNone'));
  const n=i=>A.filter(x=>x.s===i).length, NS='http://www.w3.org/2000/svg', svg=document.createElementNS(NS,'svg');
  svg.setAttribute('viewBox','0 0 100 100'); svg.setAttribute('preserveAspectRatio','none'); svg.setAttribute('aria-hidden','true'); svg.setAttribute('class','stlines');
  /* G3: 24 strengths, eight places in the sky: the strengths seen most, then the first eight not yet seen */
  const seenIx=[...new Set(A.map(x=>x.s))].filter(i=>STRENGTHS[i]).sort((a,b)=>n(b)-n(a));
  const shown=[...seenIx,...STRENGTHS.map((_,i)=>i).filter(i=>!seenIx.includes(i))].slice(0,ST_POS.length), extra=Math.max(0,seenIx.length-ST_POS.length);
  const lit=shown.map((s,j)=>j).filter(j=>n(shown[j]));
  for(let j=1;j<lit.length;j++){ const a=ST_POS[lit[j-1]], b=ST_POS[lit[j]], l=document.createElementNS(NS,'line'); l.setAttribute('x1',a[0]); l.setAttribute('y1',a[1]); l.setAttribute('x2',b[0]); l.setAttribute('y2',b[1]); l.style.setProperty('--d',(j*.15)+'s'); svg.append(l); }
  const newWay=S=>S.ex?h('span',{class:'stnew'},h('b',{},t('stNew')),' ',tx(S.ex)):null;
  const stars=shown.map((i,j)=>{ const S=STRENGTHS[i], c=n(i), last=[...A].reverse().find(x=>x.s===i);
    return h('button',{class:'ststar press'+(c?' on':''),style:`--x:${ST_POS[j][0]}%;--y:${ST_POS[j][1]}%;--sc:${S.c};--z:${Math.min(1+c*.18,1.9)};--i:${j}`,'aria-label':tx(S.t)+(c?' ×'+c:''),
      onclick:()=>{ vib(); if(!last){ say.replaceChildren(h('b',{},h('i',{class:'stdot',style:'--sc:'+S.c,'aria-hidden':'true'}),tx(S.t)+col()+' '),S.s?tx(S.s)+' ':'',h('small',{},t('stNone'))); return; } const by=last.r==='teen'?tName():pName(), to=last.r==='teen'?pName():tName();
        let arm=false; const del=h('button',{class:'link stdel',onclick:()=>{ if(!arm){ arm=true; del.textContent=t('stDelQ'); return; } PLAY.strengths=(PLAY.strengths||[]).filter(x=>x!==last); savePlay(); render('profile'); }},t('stDel'));
        say.replaceChildren(h('small',{},t('stSaw',by,to)),h('b',{},h('i',{class:'stdot',style:'--sc:'+S.c,'aria-hidden':'true'}),tx(S.t)+col()+' '),last.x,newWay(S),del); }},
      h('i',{'aria-hidden':'true'}),h('span',{},tx(S.t))); });
  if(extra) stars.push(h('small',{class:'stextra'},t('stMore',extra)));
  box.append(h('div',{class:'ch'},h('div',{},h('h2',{},t('stT')),h('p',{},t('stS')))),h('div',{class:'stsky'},svg,...stars),say,
    h('button',{class:'btn',onclick:addStrength},ic('plus'),t('stAdd')));
  return box;
}
function addStrength(){
  let api, who='parent', pick=-1; const body=h('div',{class:'stflow'});
  const ta=h('textarea',{class:'inp',maxlength:'140',rows:'2',placeholder:t('stPh'),'aria-label':t('stEx')});
  const go=h('button',{class:'btn pri full',disabled:true,onclick:()=>{ const x=ta.value.trim(); if(pick<0||!x) return;
    PLAY.strengths=[...(PLAY.strengths||[]),{r:who,s:pick,x:x.slice(0,140),d:todayKey()}]; savePlay(); vib(); celebrate(); api.close(); render('profile'); }},ic('star'),t('stSave'));
  const ok=()=>{ go.disabled=!(pick>=0&&ta.value.trim()); }; ta.addEventListener('input',ok);
  /* G3: six families as tabs, the four strengths of the open family as chips, and one plain sentence for the chosen one */
  let fam=0; const q=h('p',{class:'kwh'}), fams=h('div',{class:'segs stfams',role:'group','aria-label':t('stFam')}), chips=h('div',{class:'stchips'}), desc=h('p',{class:'stdesc','aria-live':'polite'});
  const paintSt=()=>{ fams.replaceChildren(...ST_FAM.map((F,k)=>h('button',{class:'press','aria-pressed':String(fam===k),style:'--sc:'+F.c,onclick:()=>{ fam=k; paintSt(); }},h('i',{'aria-hidden':'true'}),tx(F.t))));
    const cf=fams.children[fam]; if(cf&&fams.isConnected) cf.scrollIntoView({inline:'nearest',block:'nearest'});
    chips.replaceChildren(...STRENGTHS.map((S,i)=>[S,i]).filter(([S])=>S.f===fam).map(([S,i])=>h('button',{class:'press',style:'--sc:'+S.c,'aria-pressed':String(pick===i),onclick:()=>{ pick=i; paintSt(); ok(); }},h('i',{'aria-hidden':'true'}),tx(S.t))));
    const P=STRENGTHS[pick]; desc.replaceChildren(...(P&&P.s?[h('b',{},tx(P.t)+col()+' '),tx(P.s)]:[])); };
  paintSt();
  const seg=h('div',{class:'segs kwwho',role:'group','aria-label':t('stWho')});
  const paint=()=>{ seg.replaceChildren(...['parent','teen'].map(r=>{ const im=h('img',{alt:''}); im.src=avatar(r); return h('button',{class:'press kwwhob','aria-pressed':String(who===r),onclick:()=>{ who=r; paint(); seg.querySelector('[aria-pressed="true"]').focus(); }},im,r==='teen'?tName():pName()); }));
    q.textContent=t('stPick',who==='teen'?pName():tName()); };
  paint(); body.append(h('p',{class:'kwh'},t('stWho')),seg,q,fams,chips,desc,h('p',{class:'kwh'},t('stEx')),ta,go);
  api=sheet(t('stAdd'),body,{guard:true});
}
/** Our year, a timeline (I24): milestones taken only from what is already saved. Nothing new is stored but the chapter days (PLAY.chd).
    The teen's own space (check-ins, notes, wins) is not read. Each item: {d: day, k: a day to open, c: colour class, ic: icon, t: title, x: more}. */
const isKey=k=>typeof k==='string'&&/^\d{4}-\d\d-\d\d$/.test(k);
function yearMoments(){
  const M=[], add=o=>{ if(isKey(o.d)) M.push(o); }, mood=k=>'n-'+(MOOD_KEY[S.days[k].mood]||'none'), L=logged().slice().reverse();
  if(L.length) add({d:L[0],k:L[0],c:mood(L[0]),ic:'sparkle',t:t('tlFirst'),x:S.days[L[0]].situation||''});
  for(const n of [10,30,50,100,200,300,365,500]) if(L.length>=n) add({d:L[n-1],k:L[n-1],c:mood(L[n-1]),ic:'cal',t:t('tlDays',n)});
  for(const [sk,d] of Object.entries(PLAY.chd||{})){ const i=CHAPTERS.findIndex(c=>c.sky===sk); if(i>=0&&d) add({d,c:'sk-'+sk+' tlsky',ic:'trophy',t:t('tlCh',i+1,tx(CHAPTERS[i].t)),x:t('chWon',tx(CHAPTERS[i].n))}); }
  for(const c of PLAY.cons||[]) add({d:c.d,c:'tl-cons',ic:'star',t:t('tlCons',String(c.n||'').slice(0,40))});
  for(const m of PLAY.meets||[]) add({d:m.d,c:'tl-meet',ic:'chat',t:t('tlMeet'),x:m.fun?t('tlFun',m.fun):''});
  const th={}; for(const n of PLAY.thanks||[]) if(isKey(n.d)){ const mo=n.d.slice(0,7); th[mo]=th[mo]||{n:0,d:n.d}; th[mo].n++; if(n.d>th[mo].d) th[mo].d=n.d; }
  for(const v of Object.values(th)) add({d:v.d,c:'tl-thanks',ic:'heart',t:t('tlThanks',v.n)});
  for(const c of PLAY.caps||[]){ add({d:c.made,c:'tl-cap',ic:'edit',t:t('tlSeal')}); add({d:c.open,c:'tl-cap',ic:'sparkle',t:t('tlOpen')}); }
  if(PLAY.cap) add({d:PLAY.cap.made,c:'tl-cap',ic:'edit',t:t('tlSeal'),x:t('tlUntil',fmt(PLAY.cap.open,{day:'numeric',month:'long',year:'numeric'}))});
  const seen=new Set(); for(const s of PLAY.strengths||[]){ if(seen.has(s.s)||!STRENGTHS[s.s]) continue; seen.add(s.s); add({d:s.d,c:'tl-st',sc:STRENGTHS[s.s].c,ic:'star',t:t('tlSt',tx(STRENGTHS[s.s].t))}); }
  for(const v of PLAY.vals||[]) if(Array.isArray(v.b)&&typeof VALUES!=='undefined') add({d:v.d,c:'tl-vals',ic:'heart',t:t('tlVals',v.b.filter(i=>VALUES[i]).map(i=>tx(VALUES[i].t)).join(LANG==='ar'?'، ':', '))});
  for(const b of PLAY.bucket||[]) if(b.done) add({d:b.done,c:'tl-list',ic:'check',t:t('tlList',b.x)});
  return M.filter(m=>m.d<=todayKey()).sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0);
}
function timelineCard(){
  const M=yearMoments(); if(!M.length) return null; const last=M.slice(-9);
  return h('section',{class:'clay tline'},h('div',{class:'ch'},h('div',{},h('h2',{},t('tlT')),h('p',{},t('tlS',M.length,fmt(M[0].d,{month:'long',year:'numeric'}))))),
    h('div',{class:'tlmini','aria-hidden':'true'},h('i',{class:'tlbeam'}),...last.map((m,i)=>h('span',{class:'tldot '+m.c,style:'--i:'+i+(m.sc?';--sc:'+m.sc:'')}))),
    h('button',{class:'btn',onclick:openTimeline},ic('sparkle'),t('tlOpenB')));
}
function openTimeline(){
  const M=yearMoments().reverse(), groups=[]; let api;
  for(const m of M){ const mo=m.d.slice(0,7); if(!groups.length||groups[groups.length-1].mo!==mo) groups.push({mo,items:[]}); groups[groups.length-1].items.push(m); }
  let n=0; const item=m=>{ const i=n++, st='--i:'+Math.min(i,14)+(m.sc?';--sc:'+m.sc:''), head=[h('span',{class:'tlnode','aria-hidden':'true'},ic(m.ic)),h('span',{class:'tltx'},h('small',{},fmt(m.d,{day:'numeric',month:'long'})),h('b',{},m.t))];
    if(m.k) return h('li',{class:'tlitem '+m.c,style:st},h('button',{class:'tlbtn press',onclick:()=>openDay(m.k)},...head,m.x?h('span',{class:'tlx'},m.x):null,h('span',{class:'tlgo'},t('tlDay'))));
    if(!m.x) return h('li',{class:'tlitem '+m.c,style:st},h('div',{class:'tlbtn'},...head));
    const more=h('span',{class:'tlx',hidden:true},m.x);
    return h('li',{class:'tlitem '+m.c,style:st},h('button',{class:'tlbtn press','aria-expanded':'false',onclick:e=>{ const o=more.hidden; more.hidden=!o; e.currentTarget.setAttribute('aria-expanded',String(o)); }},...head,more)); };
  const body=h('div',{class:'tlfull'},h('p',{class:'sec'},t('tlHow')),
    ...groups.map(g=>h('section',{class:'tlmonth'},h('h3',{},dfmt(parseKey(g.mo+'-01'),{calendar:'gregory',month:'long',year:'numeric'})),h('ol',{},...g.items.map(item)))),
    h('p',{class:'note'},t('tlNote')));
  api=sheet(t('tlT'),body);
}
/** Our list for this year (I28): PLAY.bucket holds {x: text, r: who added it, d: day added, done: day done or ''}, all kept. Shared, so in the backup. */
/** Our family crest (I61): PLAY.crest {s: shape, a, b: colours, y: symbol, w: three words}. Drawn as SVG from these few numbers. */
const CR_COL=['#45E6D0','#7FD6FF','#9F8CFF','#FF8FB1','#FFB86B','#FFD978','#7BE495','#FF6B6B'];
const CR_SYM=['heart','star','home','sparkle','book','globe','wind','smile'];
const CR_SHAPE=['M60 6 108 22V64c0 34-22 56-48 70C34 120 12 98 12 64V22Z','M60 12a56 56 0 1 1 0 112a56 56 0 1 1 0-112Z','M60 8l50 29v62l-50 29-50-29V37Z','M60 6c30 34 50 54 50 78a50 50 0 0 1-100 0c0-24 20-44 50-78Z'];
let crN=0;
function crestSvg(c,small){
  const id='crg'+(++crN), sh=CR_SHAPE[c.s]||CR_SHAPE[0], A=CR_COL[c.a]||CR_COL[0], B=CR_COL[c.b]||CR_COL[2];
  return h('span',{class:'crsvg'+(small?' sm':''),'aria-hidden':'true',html:`<svg viewBox="0 0 120 140"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${A}"/><stop offset="1" stop-color="${B}"/></linearGradient>`+
    `<radialGradient id="${id}h" cx=".35" cy=".25" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>`+
    `<path d="${sh}" fill="url(#${id})"/><path d="${sh}" fill="url(#${id}h)"/><path d="${sh}" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="2.5"/>`+
    `<path d="${sh}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.5" transform="translate(60 70) scale(.84) translate(-60 -70)"/>`+
    (small?'':`<g transform="translate(36 46) scale(2)" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="filter:drop-shadow(0 1px 2px rgba(0,0,0,.35))">${P[CR_SYM[c.y]]||P.heart}</g>`)+`</svg>`});
}
function crestCard(){
  const C=PLAY.crest, box=h('section',{class:'clay crest'+(C?' has':'')});
  box.append(h('div',{class:'ch'},h('div',{},h('h2',{},t('crT')),h('p',{},C?t('crHas'):t('crS')))));
  if(C){ box.append(h('div',{class:'crshow',role:'img','aria-label':t('crA')+col()+' '+C.w.filter(Boolean).join(', ')},h('div',{class:'crglow'},crestSvg(C)),h('p',{class:'crwords','aria-hidden':'true'},...C.w.filter(Boolean).flatMap((w,i)=>i?[h('i',{'aria-hidden':'true'},'✦'),h('b',{},w)]:[h('b',{},w)]))),h('button',{class:'btn',onclick:openCrest},ic('edit'),t('crEdit'))); }
  else box.append(h('div',{class:'crshow empty'},crestSvg({s:0,a:1,b:2,y:0})),h('button',{class:'btn pri',onclick:openCrest},ic('sparkle'),t('crMake')));
  return box;
}
function openCrest(){
  let api; const C=Object.assign({s:0,a:0,b:2,y:0,w:['','','']},PLAY.crest||{}); C.w=[...C.w,'','',''].slice(0,3);
  const prev=h('div',{class:'crprev'}), words=h('p',{class:'crwords'});
  const paint=()=>{ prev.replaceChildren(crestSvg(C)); words.replaceChildren(...C.w.filter(x=>x.trim()).flatMap((w,i)=>i?[h('i',{'aria-hidden':'true'},'✦'),h('b',{},w)]:[h('b',{},w)])); save.disabled=!C.w.some(x=>x.trim());
    body.querySelectorAll('[data-k]').forEach(b=>b.setAttribute('aria-pressed',String(C[b.dataset.k]===+b.dataset.v))); };
  const opt=(k,v,kids,label)=>h('button',{class:'crop press','data-k':k,'data-v':String(v),'aria-label':label,'aria-pressed':'false',onclick:()=>{ C[k]=v; vib(); paint(); }},kids);
  const ins=C.w.map((v,i)=>{ const n=h('input',{class:'inp',maxlength:'18',placeholder:t('crW',i+1),'aria-label':t('crW',i+1)}); n.value=v; n.addEventListener('input',()=>{ C.w[i]=n.value; paint(); }); return n; });
  const save=h('button',{class:'btn pri full',onclick:()=>{ if(!C.w.some(x=>x.trim())) return; PLAY.crest={s:C.s,a:C.a,b:C.b,y:C.y,w:C.w.map(x=>x.trim()),d:todayKey()}; savePlay(); vib(); celebrate(); api.close(); const y=window.scrollY; render('profile'); window.scrollTo(0,y); }},ic('check'),t('crSave'));
  const body=h('div',{class:'crflow'},h('div',{class:'crtop'},prev,words),
    h('h3',{class:'secttl'},t('crShape')),h('div',{class:'crops'},...CR_SHAPE.map((_,i)=>opt('s',i,crestSvg({s:i,a:C.a,b:C.b},true),t('crShape')+' '+(i+1)))),
    h('h3',{class:'secttl'},t('crCol1')),h('div',{class:'crops col'},...CR_COL.map((c,i)=>opt('a',i,h('i',{style:'background:'+c}),t('crCol1')+' '+(i+1)))),
    h('h3',{class:'secttl'},t('crCol2')),h('div',{class:'crops col'},...CR_COL.map((c,i)=>opt('b',i,h('i',{style:'background:'+c}),t('crCol2')+' '+(i+1)))),
    h('h3',{class:'secttl'},t('crSym')),h('div',{class:'crops sym'},...CR_SYM.map((s,i)=>opt('y',i,ic(s),t('crSym')+' '+(i+1)))),
    h('h3',{class:'secttl'},t('crWords')),h('p',{class:'sec',style:'margin:0 0 8px'},t('crWordsS')),h('div',{class:'crins'},...ins),
    h('div',{class:'tideas crideas'},...CR_WORDS.map(x=>h('button',{class:'opt press',onclick:()=>{ const j=ins.findIndex(n=>!n.value.trim()); const k=j<0?2:j; ins[k].value=tx(x); C.w[k]=tx(x); paint(); }},tx(x)))),save);
  paint(); api=sheet(t('crT'),body,{guard:true});
}
let blLast=null;
function bucketCard(){
  const B=PLAY.bucket||[], open=B.filter(b=>!b.done), done=B.filter(b=>b.done).sort((a,b)=>a.done<b.done?1:-1);
  const keep=()=>{ const y=window.scrollY; savePlay(); render('profile'); window.scrollTo(0,y); };
  const row=b=>{ let arm=false;
    const del=b.done?null:h('button',{class:'bldel press','aria-label':t('blDel')+col()+' '+b.x,onclick:()=>{ if(!arm){ arm=true; del.classList.add('arm'); del.textContent=t('blDelQ'); return; } PLAY.bucket=(PLAY.bucket||[]).filter(x=>x!==b); keep(); }},ic('x'));
    return h('li',{class:'blrow'+(b.done?' done':'')+(b===blLast?' pop':'')},
      h('button',{class:'blcheck press','aria-pressed':String(!!b.done),'aria-label':t('blMark',b.x),onclick:()=>{ b.done=b.done?'':todayKey(); blLast=b; vib(); if(b.done) celebrate(); keep(); }},ic('check','',3)),
      h('span',{class:'bltx'},h('b',{},b.x),h('small',{},b.done?fmt(b.done,{day:'numeric',month:'long'}):t('blBy',b.r==='teen'?tName():pName()))),del); };
  return h('section',{class:'clay bucket'},h('div',{class:'ch'},h('div',{},h('h2',{},t('blT')),h('p',{},t('blS')))),
    open.length?h('ul',{class:'bllist'},...open.map(row)):h('p',{class:'sec blempty'},t('blEmpty')),
    done.length?h('details',{class:'bldone'},h('summary',{},ic('sparkle'),t('blDone',done.length)),h('ul',{class:'bllist'},...done.map(row))):null,
    h('button',{class:'btn',onclick:addBucket},ic('plus'),t('blAdd')));
}
function addBucket(){
  let api, who='parent'; const ta=h('input',{class:'inp',maxlength:'80',placeholder:t('blPh'),'aria-label':t('blWhat')});
  const go=h('button',{class:'btn pri full',disabled:true,onclick:()=>{ const x=ta.value.trim(); if(!x) return;
    PLAY.bucket=[...(PLAY.bucket||[]),{x:x.slice(0,80),r:who,d:todayKey(),done:''}]; savePlay(); vib(); api.close(); render('profile'); }},ic('plus'),t('blSave'));
  ta.addEventListener('input',()=>{ go.disabled=!ta.value.trim(); });
  ta.addEventListener('keydown',e=>{ if(e.key==='Enter'&&ta.value.trim()) go.click(); });
  const seg=h('div',{class:'segs kwwho',role:'group','aria-label':t('blWho')});
  const paint=()=>seg.replaceChildren(...['parent','teen'].map(r=>{ const im=h('img',{alt:''}); im.src=avatar(r); return h('button',{class:'press kwwhob','aria-pressed':String(who===r),onclick:()=>{ who=r; paint(); seg.querySelector('[aria-pressed="true"]').focus(); }},im,r==='teen'?tName():pName()); }));
  const have=new Set((PLAY.bucket||[]).map(b=>b.x));
  const ideas=h('div',{class:'cnideas cnsug blideas'},...BL_IDEAS.filter(i=>!have.has(tx(i))).map(i=>h('button',{class:'press',onclick:()=>{ ta.value=tx(i); go.disabled=false; ta.focus(); }},tx(i))));
  paint(); api=sheet(t('blAdd'),h('div',{class:'stflow'},h('p',{class:'kwh'},t('blWho')),seg,h('p',{class:'kwh'},t('blWhat')),ta,h('p',{class:'kwh'},t('blIdeas')),ideas,go),{guard:true});
}
/** F4: the profile cards sit in three groups that open and close (PG keeps which are open while the app runs; "this week" starts open).
    A group also opens by itself when something in it waits for the family, like a letter in time whose day has come. */
const PG={week:true};
function pGroup(id,icon,kids){
  kids=kids.filter(Boolean); if(!kids.length) return null;
  const hint=kids.map(k=>{ const x=k.querySelector('h2,h3,b'); return x?x.textContent.trim():''; }).filter(Boolean).join(' · ');
  const d=h('details',{class:'pgrp pg-'+id},h('summary',{},h('span',{class:'pgic','aria-hidden':'true'},ic(icon)),h('span',{class:'pgtx'},h('b',{},t('pg_'+id)),h('span',{class:'sr'},LANG==='ar'?'، ':', '),h('small',{},hint)),ic('back','pgchev')),h('div',{class:'pgin'},...kids));
  d.open=!!PG[id]||kids.some(k=>k.classList.contains('ready')); d.addEventListener('toggle',()=>{ PG[id]=d.open; }); return d;
}
function vProfile(){
  const L=logged(); const goods=L.reduce((n,k)=>n+S.days[k].good.filter(Boolean).length,0); const lk=likes();
  const list=pTab==='grid'?L:L.filter(k=>lk.has(k));
  /* run 34: the newest 24 days first, the others on demand: with two years of days the page was 58,000 px long */
  const more=()=>list.length>pMax[pTab]?h('button',{class:'btn full pmore',onclick:e=>{ const from=pMax[pTab]; pMax[pTab]+=48; const b=e.currentTarget, add=list.slice(from,pMax[pTab]).map(tile); grid.firstChild.append(...add); const n=more(); n?b.replaceWith(n):b.remove(); add[0].focus({preventScroll:true}); }},t('olderDays')):null;
  const tile=k=>{const d=S.days[k];const dt=parseKey(k);return h('button',{class:'tile press mood-'+(MOOD_KEY[d.mood]||'none'),onclick:()=>openDay(k),'aria-label':fmt(k,Object.assign({day:'numeric',month:'long'},yr(k)))+(d.mood?comma()+tv(MOOD_T,d.mood):'')},
      h('span',{class:'d'},dt.getDate(),h('small',{},dfmt(dt,{calendar:'gregory',month:'short'})),yr(k).year?h('small',{class:'ty'},dt.getFullYear()):null),d.situation?h('span',{class:'x'},d.situation):null,d.mood?face(d.mood):null,lk.has(k)?ic('heart','hr'):null);};
  const grid=list.length?h('div',{},h('div',{class:'pgrid'},...list.slice(0,pMax[pTab]).map(tile)),more())
    : h('div',{class:'empty'},ic(pTab==='grid'?'plus':'heart'),h('b',{},pTab==='grid'?t('noPosts'):t('noSpecial')),h('span',{},pTab==='grid'?t('noPostsSub'):t('noSpecialSub')),pTab==='grid'?h('div',{style:'margin-top:14px'},h('button',{class:'btn pri',onclick:()=>openComposer()},t('newPost'))):null);
  return h('div',{},
    h('div',{class:'prof'},
      h('div',{class:'prow'},h('button',{class:'duo press','aria-label':t('avT'),onclick:()=>openAvatar('parent')},h('img',{class:'a',src:avatar('parent'),alt:''}),h('img',{class:'b',src:avatar('teen'),alt:''})),
        h('div',{class:'pst'},h('div',{},h('b',{},L.length),h('span',{},nL(L.length,'logged'))),h('div',{},h('b',{},goods),h('span',{},nL(goods,'goodN'))))),
      h('p',{class:'pname'},pName()+' & '+tName()),
      h('p',{class:'pbio'},lsGet(BIOK,'')||t('bioDefault')),
      h('div',{class:'pbtns'},h('button',{class:'btn press',onclick:openSettings},t('editProfile')),h('button',{class:'btn press',onclick:openActivity},t('weekly')))),
    h('div',{class:'hl'},h('button',{class:'press',onclick:openTeen},h('span',{class:'c'},h('img',{src:avatar('teen'),alt:'',style:'width:100%;height:100%;border-radius:50%;object-fit:cover'})),h('span',{},t('teenMode'))),h('button',{class:'press',onclick:openPlans},h('span',{class:'c'},art('folder')),h('span',{},t('plans'))),...SITS.filter(s=>!s.good).map(s=>h('button',{class:'press',onclick:()=>openSOS(s.id)},h('span',{class:'c'},art(s.art||s.id)),h('span',{},tx(s.l))))),
    pGroup('week','cal',[meetPost(),letterPost()]),
    pGroup('year','star',[timelineCard(),shelf(L),bucketCard()]),
    pGroup('heart','heart',[strengthsCard(),crestCard(),capsule()]),
    h('div',{class:'ptabs',role:'tablist'},
      h('button',{role:'tab','aria-selected':String(pTab==='grid'),'aria-label':t('allDays'),onclick:()=>{pTab='grid';render('profile');}},ic('grid')),
      h('button',{role:'tab','aria-selected':String(pTab==='liked'),'aria-label':t('specials'),onclick:()=>{pTab='liked';render('profile');}},ic('heart'))),
    grid);
}

/* ============ characters ============ */
const AVS=Array.from({length:12},(_,i)=>'img/avatars/a'+(i+1)+'.svg');
/** Pick a drawn character, a photo or the original drawing. `only` hides the parent/teen switch. */
function openAvatar(role,onDone,only){
  const body=h('div',{}); let r=role;
  const set=v=>{ S.photos[r]=v; save(); paint(); onDone&&onDone(); if(S.onboarded) refreshAll(); };
  const paint=()=>{
    const fi=h('input',{type:'file',accept:'image/*',class:'sr'});
    fi.addEventListener('change',async()=>{ const f=fi.files&&fi.files[0]; if(!f)return; try{ set(await resizePhoto(f)); }catch(e){ toast(t('badFile')); } });
    body.replaceChildren(
      only?null:h('div',{class:'segs'},...['parent','teen'].map(x=>h('button',{'aria-pressed':String(x===r),onclick:()=>{r=x;paint();}},x==='teen'?tName():pName()))),
      h('img',{class:'avbig',src:avatar(r),alt:''}),
      h('div',{class:'avgrid'},...AVS.map((s,i)=>h('button',{class:'press','aria-label':t('avN',i+1),'aria-pressed':String(S.photos[r]===s),onclick:()=>{vib();set(s);}},h('img',{src:s,alt:'',loading:'lazy'})))),
      h('div',{class:'avacts'},h('label',{class:'btn'},t('avUp'),fi),h('button',{class:'btn',onclick:()=>set('')},t('avDef'))),
      h('p',{class:'note'},t('photoNote')));
  };
  paint(); sheet(t('avT'),body);
}

/* ============ settings ============ */
function resizePhoto(file){ return new Promise((res,rej)=>{ const r=new FileReader(); r.onload=()=>{ const img=new Image(); img.onload=()=>{ const s=Math.min(1,420/Math.max(img.width,img.height)); const c=document.createElement('canvas'); c.width=Math.round(img.width*s); c.height=Math.round(img.height*s); const g=c.getContext('2d'); g.fillStyle='#fff'; g.fillRect(0,0,c.width,c.height); /* a picture with a clear background turned black */ g.drawImage(img,0,0,c.width,c.height); res(c.toDataURL('image/jpeg',.82)); }; img.onerror=rej; img.src=r.result; }; r.onerror=rej; r.readAsDataURL(file); }); }
/* run 32: a backup file replaces the journal, but games won, chapters won and letters in time on this phone are kept (rule: never lose what a family won) */
function mergePlay(f){ const shelf={}; for(const k of ['strengths','thanks','bucket','meets','cons','vals','words','plans','therm','talkFav']) if(Array.isArray(PLAY[k])) shelf[k]=PLAY[k]; const crest=PLAY.crest, meet=PLAY.meet; const was={done:PLAY.done||{},chd:PLAY.chd,cap:PLAY.cap,caps:Array.isArray(PLAY.caps)?PLAY.caps:[]};
  PLAY=Object.assign(PLAY,f); const done=Object.assign({},PLAY.done&&typeof PLAY.done==='object'?PLAY.done:{});
  for(const id in was.done) done[id]=Math.max(+done[id]||0,+was.done[id]||0)||1; PLAY.done=done;
  if(was.chd&&typeof was.chd==='object'){ const c=Object.assign({},PLAY.chd&&typeof PLAY.chd==='object'?PLAY.chd:{}); for(const k in was.chd) c[k]=c[k]||was.chd[k]||0; PLAY.chd=c; }
  const kc=c=>c&&[c.made,c.open,c.p,c.t].join('|'), seen=new Set();
  PLAY.caps=[...(Array.isArray(PLAY.caps)?PLAY.caps:[]),...was.caps].filter(c=>{ const k=kc(c); if(!c||!c.open||seen.has(k)) return false; seen.add(k); return true; }).sort((a,b)=>a.made<b.made?-1:a.made>b.made?1:0);
  /* run 37: strengths seen, thank-you notes, our list, meetings and the rest made on this phone after the file are kept too, each one once */
  for(const k in shelf){ const id=k==='bucket'?x=>[x.x,x.r,x.d].join('|'):k==='meets'?x=>x.wk:x=>JSON.stringify(x), M=new Map(); for(const x of [...(Array.isArray(PLAY[k])?PLAY[k]:[]),...shelf[k]]) if(x){ const i=id(x), o=M.get(i); if(!o) M.set(i,x); else if(k==='bucket'&&!o.done&&x.done) o.done=x.done; else if(k==='meets'&&x.d>=o.d) M.set(i,x); }
    PLAY[k]=[...M.values()]; if(PLAY[k].every(x=>isKey(x.d))) PLAY[k].sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0); }
  if(!PLAY.crest&&crest) PLAY.crest=crest; if(meet&&(!PLAY.meet||meet.wk>=PLAY.meet.wk)) PLAY.meet=meet;
  if(!PLAY.cap&&was.cap) PLAY.cap=was.cap; if(PLAY.cap&&seen.has(kc(PLAY.cap))) PLAY.cap=null;
  stampCh(); }

/** Erase all data (Settings, or a forgotten code). Run 34: also the teen space held in memory, the voice notes, the unreadable copy and the backup date,
    which stayed on the phone before. The language, the theme and the specialist space are not touched. */
function wipe(){
  try{[KEY,LIKEK,SEENK,PLAYK,BIOK,PINK,TEENK,TMODEK,KEY+'_unread','masahat_v3_lastbk',...Object.keys(localStorage).filter(k=>k.startsWith(DRAFTK))].forEach(k=>localStorage.removeItem(k));}catch(e){}
  VN.clear(); S=fill({}); PLAY={points:0,done:{},beh:[],chart:{},reward:'',goal:15,plans:[],therm:[]}; TEEN=loadTeen();
  freeParent(); [...stack].reverse().forEach(x=>x.close()); const tv0=$('#teenv'); if(tv0){ teenOpen=false; tv0.remove(); document.body.style.overflow=''; }
  view='home'; for(const k in pos) delete pos[k]; feedN=5; pTab='grid'; pMax.grid=pMax.liked=24; repWeek=0; chOpen.clear(); boot(); window.scrollTo(0,0);
}
function openSettings(){
  let api;
  const inp=(val,ph,on,attrs)=>{const x=h('input',Object.assign({class:'inp',placeholder:ph||''},attrs||{}));x.value=val||'';x.addEventListener('change',()=>{on(x.value.trim());save();refreshAll();});return x;};
  const photo=role=>{ const img=h('img',{src:avatar(role),alt:''}); return h('button',{class:'press',onclick:()=>openAvatar(role,()=>{img.src=avatar(role);},true)},img,role==='teen'?tName():pName(),h('span',{class:'link'},t('avT'))); };
  const segs=(cur,items,on)=>h('div',{class:'segs'},...items.map(([v,l])=>h('button',{'aria-pressed':String(cur===v),onclick:e=>{on(v);[...e.currentTarget.parentNode.children].forEach(b=>b.setAttribute('aria-pressed',String(b===e.currentTarget)));}},l)));
  const bio=h('textarea',{class:'inp',style:'min-height:70px',maxlength:'150'}); bio.value=lsGet(BIOK,'')||''; bio.addEventListener('change',()=>{lsSet(BIOK,bio.value.trim());refreshAll();});
  const imp=h('input',{type:'file',accept:'application/json,.json',class:'sr'});
  /* I56: read the file, show what it holds, and replace the journal only after one more tap */
  const impBox=h('div',{class:'impbox',hidden:true,'aria-live':'polite'});
  const doImport=o=>{ const app=o.app||o, was=S; for(const k of Object.keys(app.days)) if(!isKey(k)) delete app.days[k]; if(!Array.isArray(o.likes)) delete o.likes; /* run 34: a damaged file cannot stop the app from opening */ S=fill(app); if(!S.onboarded){S.onboarded=true;S.startedOn=S.startedOn||was.startedOn||todayKey();} ['parent','teen'].forEach(r=>{ if(!S.names[r]) S.names[r]=was.names[r]; }); save(); if(o.likes)lsSet(LIKEK,o.likes); if(typeof o.bio==='string')lsSet(BIOK,o.bio.slice(0,150)); if(o.play&&typeof o.play==='object'){mergePlay(o.play);savePlay();} if(o.teen&&o.teen.days){const keep=TEEN;for(const k in o.teen.days){const f=o.teen.days[k],m=keep.days[k];if(f&&f.priv&&!f.msg&&m&&m.priv&&m.msg)o.teen.days[k]=Object.assign({},f,{msg:m.msg});}TEEN=Object.assign({},o.teen,{notes:keep.notes,kept:keep.kept,letter:keep.letter,wins:[...keep.wins.filter(w=>!w.share),...(Array.isArray(o.teen.wins)?o.teen.wins.filter(w=>w&&w.share):[])]});saveTeen();} toast(t('imported')); api.close(); refreshAll(); };
  const impMsg=(cls,kids)=>{ impBox.hidden=false; impBox.className='impbox '+cls; impBox.replaceChildren(...kids); };
  imp.addEventListener('change',()=>{ const f=imp.files&&imp.files[0]; imp.value=''; if(!f)return; const r=new FileReader();
    r.onload=()=>{ let o; try{ o=JSON.parse(r.result); }catch(e){ o=null; }
      const app=o&&(o.app||o), ok=app&&app.days&&typeof app.days==='object'&&!Array.isArray(app.days);
      if(!ok){ impMsg('bad',[ic('triangle'),h('p',{},t('impBad'))]); return; }
      const ks=Object.keys(app.days).filter(k=>/^\d{4}-\d{2}-\d{2}$/.test(k)&&hasDay(app.days[k])).sort(), n=ks.length;
      const when=o.exportedAt&&!isNaN(Date.parse(o.exportedAt))?dfmt(new Date(o.exportedAt),{day:'numeric',month:'long',year:'numeric'}):'';
      impMsg('ask',[h('b',{},t('impHolds',n)),
        n>1?h('p',{},t('impRange',fmt(ks[0],{day:'numeric',month:'short',year:'numeric'}),fmt(ks[n-1],{day:'numeric',month:'short',year:'numeric'})))
        :n===1?h('p',{},t('impOne',fmt(ks[0],{day:'numeric',month:'long',year:'numeric'}))):null,
        when?h('p',{},t('impMade',when)):null,
        h('p',{class:'note'},t('impWarn',Object.keys(S.days).filter(k=>hasDay(S.days[k])).length)),
        h('div',{class:'impbtns'},h('button',{class:'btn',onclick:()=>{impBox.hidden=true;impBox.replaceChildren();}},t('cancel')),h('button',{class:'btn pri',onclick:()=>doImport(o)},t('impGo')))]);
      const go=impBox.querySelector('.pri'); if(go) go.focus(); };
    r.readAsText(f); });
  /* I52: is the journal protected from being cleared, and when was the last backup file? */
  const BKK='masahat_v3_lastbk', markBk=()=>{ lsSetRaw(BKK,todayKey()); paintSafe(); };
  const safeSt=h('p',{class:'safest'}), safeBk=h('p',{class:'note'}), safeBtn=h('button',{class:'btn full',hidden:true},ic('lock'),t('safeAsk'));
  const SM=navigator.storage&&navigator.storage.persisted?navigator.storage:null;
  const paintSafe=()=>{ let last=''; try{ last=localStorage.getItem(BKK)||''; }catch(e){}
    const nDays=Object.keys(S.days).filter(k=>hasDay(S.days[k])).length, age=last?Math.round((parseKey(todayKey())-parseKey(last))/864e5):-1;
    safeBk.textContent=last?t('bkLast',fmt(last,{day:'numeric',month:'long',year:'numeric'})):t('bkNever');
    safeBk.classList.toggle('old',nDays>=7&&(age<0||age>30)); if(nDays>=7&&(age<0||age>30)) safeBk.textContent+=' '+t(last?'bkOld':'bkWhy');
    if(!SM){ safeSt.hidden=true; return; }
    SM.persisted().then(p=>{ safeSt.replaceChildren(ic(p?'check':'lock'),h('span',{},t(p?'safeOn':'safeOff'))); safeSt.classList.toggle('on',p); safeBtn.hidden=p; }).catch(()=>{ safeSt.hidden=true; }); };
  safeBtn.addEventListener('click',()=>{ if(!SM||!SM.persist)return; SM.persist().then(ok=>{ if(!ok) toast(t('safeNo')); paintSafe(); }).catch(()=>toast(t('safeNo'))); });
  paintSafe();
  const bundle=()=>JSON.stringify({app:S,likes:[...likes()],play:PLAY,teen:teenShared(),bio:lsGet(BIOK,''),exportedAt:new Date().toISOString()});
  const lockSw=h('button',{class:'sw',role:'switch','aria-checked':String(pinSet()),'aria-label':t('lockT'),onclick:()=>{ if(pinSet()){ try{localStorage.removeItem(PINK);}catch(e){} lockSw.setAttribute('aria-checked','false'); toast(t('pinOff')); } else setupPin(ok=>lockSw.setAttribute('aria-checked',String(!!ok))); }});
  let rc=false; const resetB=h('button',{class:'btn full',style:'color:var(--red)',onclick:()=>{ if(!rc){rc=true;resetB.textContent=t('resetQ');return;} wipe(); }},t('reset'));
  api=sheet(t('settings'),h('div',{},
    h('div',{class:'fld'},h('span',{},t('photos')),h('div',{class:'ph-up'},photo('parent'),photo('teen')),h('p',{class:'note'},t('photoNote'))),
    h('label',{class:'fld'},h('span',{},t('parentName')),inp(S.names.parent,t('parent'),v=>S.names.parent=v,{maxlength:'40'})),
    h('label',{class:'fld'},h('span',{},t('teenName')),inp(S.names.teen,t('teen'),v=>S.names.teen=v,{maxlength:'40'})),
    h('label',{class:'fld'},h('span',{},t('bio')),bio),
    h('label',{class:'fld'},h('span',{},t('spName')),inp(S.specialistName,'',v=>S.specialistName=v)),
    h('label',{class:'fld'},h('span',{},t('spNum')),(()=>{ /* run 34: WhatsApp needs the country code: a Moroccan 06… or 07… number is written as 2126… in the field, where the parent sees it */
      const x=inp(S.contact,'2126…',v=>{ x.value=S.contact=v.replace(/\D/g,'').replace(/^00/,'').replace(/^0([5-7]\d{8})$/,'212$1')||DEFAULT_CONTACT; },{inputmode:'tel',dir:'ltr'}); return x; })()),
    h('div',{class:'fld'},h('span',{},t('lang')),segs(LANG,[['ar','العربية'],['fr','Français'],['en','English']],v=>{LANG=v;lsSetRaw(LANGK,v);applyLang();api.close();refreshAll();
      /* run 30: Settings opens again in the new language, on the language row, so the theme can be chosen next without looking for Settings */
      setTimeout(()=>{ openSettings(); setTimeout(()=>{ const lb={ar:'العربية',fr:'Français',en:'English'}[v], b=[...document.querySelectorAll('[role=dialog] button[aria-pressed="true"]')].reverse().find(x=>x.textContent===lb); if(b){ b.focus(); } },60); },0); })),
    h('div',{class:'fld'},h('span',{},t('theme')),segs(THEME,[['auto',t('auto')],['light',t('light')],['dark',t('dark')]],v=>{THEME=v;try{localStorage.setItem(THEMEK,v);}catch(e){}LIVE.reveal(applyTheme);})),
    h('div',{class:'fld'},h('span',{},t('fxT')),segs(FX,[['auto',t('auto')],['on',t('fxOn')],['off',t('fxOff')]],v=>{FX=v;lsSetRaw(FXK,v);LIVE.fx(v);}),h('p',{class:'note'},t('fxS'))),
    h('div',{class:'fld'},h('span',{},t('lockT')),h('div',{class:'toggle'},h('span',{style:'flex:1;font-weight:500;font-size:.86rem'},t('lockS')),lockSw)),
    h('div',{class:'fld'},h('span',{},t('backup')),h('div',{style:'display:grid;gap:8px'},
      h('div',{class:'safe glassy'},safeSt,safeBk,VN.any()?h('p',{class:'note'},t('bkVoice')):null,safeBtn),
      h('button',{class:'btn full',onclick:()=>copyText(bundle()).then(ok=>{ if(ok) markBk(); })},ic('copy'),t('copyData')),
      h('button',{class:'btn full',onclick:()=>{ try{ const a=h('a',{href:URL.createObjectURL(new Blob([bundle()],{type:'application/json'})),download:'masahat-aman-'+todayKey()+'.json'}); document.body.append(a); a.click(); a.remove(); }catch(e){ copyText(bundle()); } markBk(); }},ic('report'),t('dlData')),
      h('label',{class:'btn full'},ic('book'),t('importData'),imp),impBox)),
    h('a',{class:'btn full',style:'margin-bottom:8px',href:'specialist.html'},ic('book'),t('spSpace')),
    resetB));
}

/* ============ activity / weekly report ============ */
let repWeek=0;
/* F80: full month names, written once when the week is in one month: "14 to 20 December", "du 14 au 20 décembre", "December 14 to 20" */
const wkRange=(a,b)=>{ const L={day:'numeric',month:'long'}, D={day:'numeric'}, one=a.slice(0,7)===b.slice(0,7); return [fmt(a,one&&LANG!=='en'?D:L),fmt(b,one&&LANG==='en'?D:L)]; };
/* run 36: each entry of the report stays on one line: a situation typed on two lines lost its second line, and the reactions after it, in the specialist's card */
const one=s=>String(s||'').replace(/\s*[\r\n]+\s*/g,' ').trim();
function weekText(mon){
  const ks=[0,1,2,3,4,5,6].map(i=>addDays(mon,i)); const L=ks.filter(k=>hasDay(S.days[k])); const moods={};
  L.forEach(k=>{const m=S.days[k].mood;if(m)moods[m]=(moods[m]||0)+1;});
  const out=[t('hi')+(S.specialistName?' '+S.specialistName:'')+(LANG==='ar'?'،':','),
    t('repHead',...wkRange(ks[0],ks[6])),'', t('repDays',L.length)];
  if(Object.keys(moods).length) out.push(t('repMoods')+col()+' '+Object.entries(moods).map(([m,n])=>tv(MOOD_T,m)+' ×'+n).join(comma()));
  if(L.length){ out.push('',t('repSits')+col()); L.forEach(k=>{const d=S.days[k]; let s='- '+fmt(k,{weekday:'short',day:'numeric'})+col()+' '+(one(d.situation)||'—'); if(d.parentReaction)s+=' | '+t('iReacted')+col()+' '+tv(PARENT_R,d.parentReaction); if(d.teenReaction)s+=' | '+t('teenTook')+col()+' '+tv(TEEN_R,d.teenReaction); out.push(s); const g=d.good.filter(Boolean); if(g.length) out.push('  ✦ '+g.join(' · ')); }); }
  const ap=[...new Set(L.map(k=>S.days[k].applied).filter(Boolean))]; if(ap.length) out.push('',t('repPlans')+col()+' '+ap.map(id=>planLabel(id)+' ('+L.filter(k=>String(S.days[k].applied)===String(id)).length+')').join(comma()));
  const tk=ks.filter(k=>TEEN.days[k]); if(tk.length){ out.push('',t('repTeen')+' ('+tName()+')'+col()+' '+tk.map(k=>{const d=TEEN.days[k];return fmt(k,{weekday:'short'})+' '+tv(MOOD_T,d.mood)+(d.need?' / '+tv(NEEDS,d.need):'');}).join(comma())); }
  const w=S.weeks[mon]; if(w&&Object.values(w).some(Boolean)){ out.push('',t('repRefl')+col()); [['situation','r1'],['myState','r2'],['worked','r3'],['teenFeeling','r4'],['next','r5']].forEach(([f,l])=>{ if(w[f]) out.push('- '+t(l)+col()+' '+one(w[f])); }); }
  return out.join('\n');
}
function openActivity(){
  let api; const body=h('div',{});
  const paint=()=>{
    const mon=addDays(mondayOf(todayKey()),repWeek*7); const txt=weekText(mon);
    const w=Object.assign({situation:'',myState:'',worked:'',teenFeeling:'',next:''},S.weeks[mon]||{});
    /* F78: a reflection is saved on change without drawing the sheet again, so the box the parent taps next keeps the focus (and the phone keyboard) */
    let pre, waA, cur=txt; const fld=(f,l)=>{const x=h('textarea',{class:'inp',style:'min-height:64px'});x.value=w[f];x.addEventListener('change',()=>{w[f]=x.value.trim();S.weeks[mon]=w;save();cur=weekText(mon);pre.textContent=cur;waA.href=wa(cur);});return h('label',{class:'fld'},h('span',{},t(l)),x);};
    const sent=()=>{S.sent.push({from:mon,to:addDays(mon,6),at:new Date().toISOString()});save();renderTop();};
    const cp=h('button',{class:'btn full',onclick:()=>copyText(cur)},ic('copy'),t('copy'));
    pre=h('pre',{class:'inp',style:'white-space:pre-wrap;font:inherit;font-size:.86rem;min-height:0;max-height:240px;overflow:auto'},txt);
    waA=h('a',{class:'btn pri full',href:wa(txt),target:'_blank',rel:'noopener',onclick:sent},ic('send'),t('sendWa'));
    body.replaceChildren(
      h('div',{class:'segs',style:'margin-bottom:12px'},h('button',{'aria-pressed':String(repWeek===-1),onclick:()=>{repWeek=-1;paint();}},t('prevWeek')),h('button',{'aria-pressed':String(repWeek===0),onclick:()=>{repWeek=0;paint();}},t('thisWeek'))),
      h('button',{class:'btn full',style:'margin-bottom:12px',onclick:openInsights},art('dist'),t('insT')),
      reportDue()?h('div',{class:'toggle',style:'margin-bottom:12px'},ic('bell'),h('span',{style:'flex:1'},t('repDue'))):null,
      h('p',{class:'sec',style:'margin:0 0 8px'},t('repSub')),
      pre,
      h('div',{style:'display:grid;gap:8px;margin:12px 0 18px'},waA,cp),
      h('div',{class:'secttl',style:'padding:6px 0'},t('reflTitle')),
      fld('situation','r1'),fld('myState','r2'),fld('worked','r3'),fld('teenFeeling','r4'),fld('next','r5'));
  };
  repWeek=reportDue()?-1:0; paint(); api=sheet(t('repTitle'),body);
}

/* ============ SOS ============ */
/** G4: kindness to yourself after a hard day or a shout. Four short steps in a glass group that opens and closes; nothing is saved. */
function kindPath(){
  let st=0, say=-1, step=-1, shown=-1; const body=h('div',{class:'kpbody','aria-live':'polite'});
  const d=h('details',{class:'pgrp pg-kind'},h('summary',{},h('span',{class:'pgic','aria-hidden':'true'},ic('heart')),h('span',{class:'pgtx'},h('b',{},t('kpT')),h('small',{},t('kpH'))),ic('back','pgchev')),h('div',{class:'pgin'},body));
  const pick=(list,cur,on)=>h('div',{class:'kpopts'},...list.map((x,i)=>h('button',{class:'press','aria-pressed':String(cur===i),onclick:()=>on(i)},tx(x))));
  const paint=()=>{ const dots=h('div',{class:'kpdots','aria-hidden':'true'},...[0,1,2,3].map(i=>h('i',{class:i<=st?'on':''}))), cl='kpstep'+(shown!==st?' in':''); shown=st;
    if(st>3){ body.replaceChildren(dots,h('div',{class:cl},h('p',{class:'kpend'},t('kpEnd')),step>=0?h('p',{class:'kpsum'},h('b',{},t('kp4T')+col()+' '),tx(KP_STEP[step])):null),
      h('button',{class:'btn sm',onclick:()=>{ st=0; say=-1; step=-1; paint(); }},t('kpAgain'))); return; }
    const k=[['kp1T','kp1'],['kp2T','kp2'],['kp3T','kp3'],['kp4T','kp4']][st];
    body.replaceChildren(dots,h('div',{class:cl},h('b',{},t(k[0])),h('p',{},t(k[1]))),
      st===2?pick(KP_SAY,say,i=>{ say=i; paint(); }):st===3?pick(KP_STEP,step,i=>{ step=i; paint(); }):null,
      h('button',{class:'btn pri sm',onclick:()=>{ st++; paint(); }},st===3?t('done'):t('next'))); };
  paint(); return d;
}
function openSOS(sitId){
  let api, cur=sitId||'anger', bt=[];
  const ring=h('div',{class:'orb',style:'width:110px;height:110px;margin:0'},h('i',{style:'animation:none;transform:scale(.8);transition:transform 4s ease-in-out'}));
  const lbl=h('b',{},t('breathNow'));
  const bBtn=h('button',{class:'btn pri sm',onclick:()=>{ bt.forEach(clearTimeout); bt=[]; let tm=0; const dot=ring.firstChild;
    for(let i=0;i<3;i++){ bt.push(setTimeout(()=>{dot.style.transitionDuration='4s';dot.style.transform='scale(1.7)';lbl.textContent=t('inhale');},tm)); tm+=4000; bt.push(setTimeout(()=>{dot.style.transitionDuration='6s';dot.style.transform='scale(.8)';lbl.textContent=t('exhale');},tm)); tm+=6000; }
    bt.push(setTimeout(()=>{lbl.textContent=t('endOne');},tm)); }},t('begin'));
  const chips=h('div',{class:'chipsrow',style:'padding:0;margin-bottom:10px'}); const box=h('div',{});
  const paint=()=>{ const s=SITS.find(x=>x.id===cur)||SITS[0];
    chips.replaceChildren(...SITS.filter(x=>!x.good||x.id===cur).map(x=>h('button',{class:'chip press','aria-pressed':String(x.id===cur),onclick:()=>{cur=x.id;paint();}},tx(x.l))));
    box.replaceChildren(h('p',{class:'sec',style:'margin:0 0 4px;font-size:.8rem;font-weight:700'},t('sayLike')),h('div',{class:'say'},...s.say.map(l=>h('div',{},h('span',{},tx(l)),h('button',{class:'press','aria-label':t('copy')+' · '+tx(l).slice(0,40),onclick:()=>copyText(tx(l))},ic('copy'))))),
      h('p',{class:'avoid'},h('b',{},t('avoid')),tx(s.avoid))); };
  paint();
  api=sheet(t('sosT'),h('div',{},
    h('ol',{class:'steps'},...[['s1','s1d'],['s2','s2d'],['s3','s3d'],['s4','s4d']].map(([a,b],i)=>h('li',{},h('span',{class:'n'},i+1),h('div',{},h('b',{},t(a)),h('small',{},t(b)))))),
    h('div',{style:'display:flex;gap:16px;align-items:center;margin:16px 0;padding:14px;border-radius:16px;background:var(--chip2)'},ring,h('div',{style:'display:grid;gap:8px'},lbl,bBtn)),
    h('div',{class:'secttl',style:'padding:4px 0 8px'},t('whatSay')),chips,box,kindPath(),
    h('div',{style:'display:grid;gap:8px;margin-top:14px'},
      h('button',{class:'btn full',onclick:()=>{api.close();openComposer();}},ic('plus'),t('newPost')),
      h('a',{class:'btn pri full',href:wa(t('helpMsg')),target:'_blank',rel:'noopener'},ic('send'),t('askSp'))),
    h('p',{class:'note',style:'margin-top:12px'},t('safety'))),{onClose:()=>bt.forEach(clearTimeout)});
}

/* ============ game path ============ */
const pathNext=()=>PATH.find(id=>!PLAY.done[id]);
function celebrate(){ const R=document.documentElement; if(typeof window.confetti!=='function'||R.hasAttribute('data-still')) return; const slow=R.getAttribute('data-fx')==='0', o={disableForReducedMotion:true,zIndex:400,colors:['#FF7558','#FFC65C','#3FA87A','#4BA3D6','#8F80D6'],ticks:160};
  window.confetti(Object.assign({particleCount:slow?40:70,spread:75,origin:{x:.5,y:.45}},o)); if(slow) return; setTimeout(()=>{window.confetti(Object.assign({particleCount:35,angle:60,spread:55,origin:{x:0,y:.6}},o));window.confetti(Object.assign({particleCount:35,angle:120,spread:55,origin:{x:1,y:.6}},o));},220); }
/* chapters: a finished chapter gives a sky. What is open comes from the finished games, so nothing else is stored but the chosen sky. */
// a chapter once finished (stamped in PLAY.chd) stays finished, even when the chapters are regrouped (F5)
const chLeft=c=>PLAY.chd&&(c.sky in PLAY.chd)?0:c.games.filter(id=>!PLAY.done[id]).length;
const ownSky=()=>{ const c=CHAPTERS.find(x=>x.sky===PLAY.sky); return c&&!chLeft(c)?c.sky:''; };
function useSky(k){ PLAY.sky=k; savePlay(); vib(); LIVE.mood(k); }
/** The sky button of a chapter: locked with the number of games left, or ready to use. */
function skyChip(c,after){
  const left=chLeft(c), on=ownSky()===c.sky;
  return h('button',{class:'skyc press sk-'+c.sky+(left?' lock':''),disabled:left>0,'aria-pressed':String(on),onclick:()=>{ useSky(on?'':c.sky); after&&after(); }},
    h('i',{'aria-hidden':'true'}),h('span',{},left?t('chLock',tx(c.n),left):tx(c.n)),left?null:h('small',{},on?t('chOn'):t('chUse')));
}
/** Shown at the end of the game that finishes a chapter. */
function chapterGift(c){
  const box=h('div',{class:'gift sk-'+c.sky}); const paint=()=>box.replaceChildren(h('b',{},t('chDone',CHAPTERS.indexOf(c)+1)),h('p',{},t('chWon',tx(c.n))),skyChip(c,paint),h('small',{},t('chWhere'))); paint(); return box;
}
/** The chapter that this first win finishes, if any. Call it before the win is saved. */
const closing=id=>{ const c=CHAPTERS.find(x=>x.games.includes(id)); return c&&!PLAY.done[id]&&chLeft(c)===1?c:null; };
const chOpen=new Set(); // chapters opened by hand in this visit (nothing saved)
function gamePath(){
  const n=PATH.length, done=PATH.filter(id=>PLAY.done[id]).length, nx=pathNext(), H=172; let k=0;
  const chap=(c,ci)=>{
    const m=c.games.length, last=ci===CHAPTERS.length-1, X=c.games.map(()=>Math.round(50+27*Math.sin((k++)*1.15+.5))), Y=i=>i*H+84, tall=m*H+(last?166:30);
    const pts=[[50,0],...X.map((x,i)=>[x,Y(i)]),[50,last?m*H+76:tall]];
    const lines=pts.slice(1).map(([x,y],i)=>{ const [a,b]=pts[i], id=c.games[i]||'', prev=c.games[i-1]; const on=id?PLAY.done[id]:PLAY.done[prev], cur=id&&id===nx;
      return `<path d="M${a} ${b}C${a} ${(b+y)/2} ${x} ${(b+y)/2} ${x} ${y}" class="${on?'on':''}${cur?' cur':''}"/>`; }).join('');
    const node=(x,y,kids,cls,on)=>h(on?'button':'div',{class:'pnode '+cls,style:`left:${x}%;top:${y}px`,onclick:on||null},...kids);
    /* F16: only the chapter of the next game shows its long path; the others show a short row of their games (each still opens with one tap) */
    const open=chOpen.has(c.sky)||(nx?c.games.includes(nx):last);
    const mini=h('div',{class:'chmini',hidden:open||null},...c.games.map(id=>{ const g=GAMES.find(x=>x.id===id), ok=!!PLAY.done[id];
      return h('button',{class:'chm press '+g.c+(ok?' ok':''),onclick:()=>openGame(id)},h('span',{class:'pc'},art(id),ok?h('span',{class:'pok'},ic('check','',3)):null),h('span',{class:'pl'},tx(g.t))); }));
    const tog=h('button',{class:'chtog press','aria-expanded':String(open),'aria-describedby':'chh'+ci,onclick:()=>{ const o=tog.getAttribute('aria-expanded')!=='true'; tog.setAttribute('aria-expanded',String(o)); tog.lastChild.textContent=t(o?'chFold':'chShow'); body.hidden=!o; mini.hidden=o; story.hidden=!o; o?chOpen.add(c.sky):chOpen.delete(c.sky); }},ic('fwd','chev'),h('span',{},t(open?'chFold':'chShow')));
    /* run 27: the story sentence shows with the open path only; a folded chapter keeps its name, sky and games */
    const story=h('p',{hidden:open?null:true},tx(c.s));
    const body=h('div',{class:'pathb',style:`height:${tall}px`,hidden:open?null:true},
        h('span',{class:'pathl','aria-hidden':'true',html:`<svg viewBox="0 0 100 ${tall}" preserveAspectRatio="none">${lines}</svg>`}),
        ...c.games.map((id,i)=>{ const g=GAMES.find(x=>x.id===id), ok=!!PLAY.done[id];
          return node(X[i],Y(i)-44,[id===nx?h('span',{class:'pstart'},t('pathStart')):null,h('span',{class:'pc'},art(id),ok?h('span',{class:'pok'},ic('check','',3)):null),h('span',{class:'pl'},tx(g.t))],g.c+(ok?' ok':'')+(id===nx?' nx':''),()=>openGame(id)); }),
        last?node(50,m*H+32,[h('span',{class:'pc'},art('trophy')),h('span',{class:'pl'},t('pathEnd'))],'g5 end'+(done===n?' ok':'')):null);
    return h('section',{class:'chap sk-'+c.sky+(chLeft(c)?'':' full')},
      h('header',{class:'chead'},h('small',{},t('chN',ci+1)),h('h2',{id:'chh'+ci},tx(c.t)),story,skyChip(c,()=>render('games')),tog),
      mini,body);
  };
  return h('div',{class:'path'},
    h('div',{class:'pathp'},h('b',{},done===n?t('pathDone'):t('pathN',done,n)),h('div',{class:'insbar'},h('i',{class:'cr',style:`width:${done/n*100}%`})),done===n?null:h('small',{},t('pathHint'))),
    ...CHAPTERS.map(chap));
}

/* ============ pick a game for us (I51): choose what would help now and how long, then the app picks one game ============ */
let pickWant='talk', pickShort=false, pickLast='';
function pickCard(){
  const WANT={calm:['calm'],talk:['talk','feel'],fun:['act']};
  const out=h('div',{class:'pkout',role:'status','aria-live':'polite'});
  const seg=(items,cur,set)=>h('div',{class:'pkseg',role:'group'},...items.map(([v,l])=>h('button',{class:'chip press','aria-pressed':String(cur()===v),onclick:e=>{ set(v); [...e.currentTarget.parentNode.children].forEach(b=>b.setAttribute('aria-pressed',String(b===e.currentTarget))); }},t(l))));
  const still=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.hasAttribute('data-still');
  const pick=()=>{
    let list=GAMES.filter(g=>WANT[pickWant].includes(g.cat)&&(!pickShort||g.mins<=5)&&g.who!=='parent');
    if(!list.length) list=GAMES.filter(g=>WANT[pickWant].includes(g.cat));
    const pool=list.flatMap(g=>g.id===pickLast&&list.length>1?[]:PLAY.done[g.id]?[g]:[g,g]);
    const g=pool[Math.floor(Math.random()*pool.length)]; pickLast=g.id;
    const show=x=>out.replaceChildren(h('div',{class:'pkres '+x.c},h('span',{class:'pkart'},art(x.id)),h('div',{},h('b',{},tx(x.t)),h('small',{},tx(x.d)),h('div',{class:'meta'},h('span',{},t(x.who==='together'?'together':x.who==='parent'?'forParent':'forTeen')),h('span',{},x.mins+' '+t('min'))))));
    const land=()=>{ show(g); out.firstChild.classList.add('won'); out.append(h('div',{class:'pkacts'},h('button',{class:'btn pri',onclick:()=>openGame(g.id)},t('pkPlay')),h('button',{class:'btn',onclick:pick},t('pkOther')))); vib(); };
    if(still()) return land();
    let k=0; const spin=()=>{ if(!out.isConnected) return; if(k>=9) return land(); show(list[(k*5+Math.floor(Math.random()*list.length))%list.length]); out.firstChild.classList.add('spin'); k++; setTimeout(spin,60*Math.pow(1.22,k)); }; spin();
  };
  return h('section',{class:'gpick'},
    h('div',{class:'pkhead'},ic('sparkle'),h('div',{},h('b',{},t('pkT')),h('small',{},t('pkS')))),
    seg([['calm','pkCalm'],['talk','pkTalk'],['fun','pkFun']],()=>pickWant,v=>pickWant=v),
    seg([[false,'pkAny'],[true,'pkShort']],()=>pickShort,v=>pickShort=v),
    h('button',{class:'btn pri full pkgo',onclick:pick},ic('sparkle'),t('pkGo')), out);
}
/* ============ games ============ */
let gCat='all';
function vGames(){
  const cats=[['all','pathT'],['talk','catTalk'],['think','catThink'],['feel','catFeel'],['act','catAct'],['calm','catCalm']];
  const list=GAMES.filter(g=>gCat==='all'||g.cat===gCat);
  const card=g=>h('button',{class:'gcard press '+g.c+(g.wide?' wide':''),onclick:()=>openGame(g.id)},
    art(g.id), h('div',{style:g.wide?'flex:1':'display:contents'},h('b',{},tx(g.t)),h('small',{},tx(g.d)),
      h('div',{class:'meta'},h('span',{},t(g.who==='together'?'together':g.who==='parent'?'forParent':'forTeen')),h('span',{},g.mins+' '+t('min')))),
    PLAY.done[g.id]?h('span',{class:'done'},ic('check','',3)):null);
  const sections=gCat==='all'?[]:[[cats.find(c=>c[0]===gCat)[1],list]];
  return h('div',{},
    h('div',{class:'ghero'},art('game'),h('div',{},h('b',{},t('gamesT')),h('small',{},t('gamesS'))),h('div',{class:'pts'},h('b',{},PLAY.points),h('small',{},t('points')))),
    badgesRow(),
    h('div',{class:'chipsrow'},...cats.map(([c,l])=>h('button',{class:'chip press','aria-pressed':String(gCat===c),onclick:()=>{gCat=c;render('games');}},t(l)))),
    gCat==='all'?pickCard():null,
    gCat==='all'?glimPost():null,
    gCat==='all'?kindPost():null,
    gCat==='all'?gamePath():null,
    ...sections.map(([l,gs])=>[h('div',{class:'gsec'},t(l)),h('div',{class:'ggrid'},...gs.map(card))]),
    h('div',{class:'cbt'},h('b',{},t('cbtT')),t('cbtD')));
}
function award(id,pts){ PLAY.points+=pts; PLAY.done[id]=Math.max(PLAY.done[id]||0,pts)||1; savePlay(); dirty.add('games'); dirty.add('profile'); }
/** Run 34: the phone's screen stays on while a game is open (the breathing and the one-minute turns are played without touching it).
    It may sleep again when the game closes, or after four minutes without a touch. Browsers without this call are left as they are. */
let wakeL=null, wakeN=0, wakeT=0;
const sleepOk=()=>{ clearTimeout(wakeT); if(wakeL){ const w=wakeL; wakeL=null; w.release().catch(()=>{}); } };
const stayOn=()=>{ if(!navigator.wakeLock||!wakeN||document.hidden) return; clearTimeout(wakeT); wakeT=setTimeout(sleepOk,240000);
  if(!wakeL) navigator.wakeLock.request('screen').then(w=>{ if(!wakeN||wakeL){ w.release().catch(()=>{}); return; } wakeL=w; w.addEventListener('release',()=>{ if(wakeL===w) wakeL=null; }); }).catch(()=>{}); };
document.addEventListener('visibilitychange',stayOn); document.addEventListener('pointerdown',stayOn,{passive:true});
function gameShell(g){
  const body=h('div',{class:'gbody'}); const foot=h('div',{class:'gfoot'});
  /* run 37: the buttons at the bottom change place with each step: the second tap of a quick double tap fell on the new one ("Start", then at once "Stop") */
  let footAt=-1e9; foot.addEventListener('click',e=>{ const now=performance.now(); if(now-footAt<300){ e.stopPropagation(); e.preventDefault(); return; } footAt=now; },true);
  const api=fullscreen(fbar(tx(g.t),()=>api.leave()),body,foot);
  /* run 36: words typed in the games that keep them ask before they are lost, as in the sheets */
  let typed=null; body.addEventListener('input',e=>{ if(/^(TEXTAREA|INPUT)$/.test(e.target.tagName)&&e.target.type!=='range') typed=e.target; });
  api.node.addEventListener('click',()=>{ if(g.id==='ps'?body.querySelector('.endc'):typed&&!typed.isConnected) typed=null; },true);
  api.leave=askLeave(()=>!!typed&&(g.id==='ps'?!body.querySelector('.endc'):['stars','jar','words','yesand'].includes(g.id)&&typed.isConnected&&!!typed.value.trim()),()=>api.close());
  wakeN++; stayOn();
  api.onClose=()=>{ if(--wakeN<=0){ wakeN=0; sleepOk(); } if(view==='games'||view==='profile'){ render(view); } };
  return {api,body,foot};
}
function endScreen(sh,g,pts,replay,extra){
  const first=!PLAY.done[g.id], gift=closing(g.id); award(g.id,pts); vib(); if(first) celebrate(); const nx=pathNext();
  sh.body.replaceChildren(h('div',{class:'endc'},art(first?'trophy':g.id),h('h2',{},first?t('stageDone'):t('endT')),h('p',{class:'sec'},t('endS',pts)),first?h('p',{class:'sec'},t('pathN',PATH.filter(id=>PLAY.done[id]).length,PATH.length)):null,gift?chapterGift(gift):null,extra||null));
  const goNext=first&&nx&&!teenOpen;
  sh.foot.replaceChildren(h('div',{style:'display:grid;gap:8px'},goNext?h('button',{class:'btn pri full',onclick:()=>{sh.api.close();openGame(nx);}},t('nextStage')):null,
    h('div',{style:'display:grid;grid-template-columns:1fr 1fr;gap:8px'},h('button',{class:'btn',onclick:replay},t('playAgain')),h('button',{class:'btn'+(goNext?'':' pri'),onclick:()=>sh.api.close()},t('done')))));
}
/** n items of a list, the ones from the last play come last. */
function pick(id,items,n){
  const last=new Set((PLAY.last||{})[id]||[]); const order=shuffle([...items.keys()]).sort((a,b)=>last.has(a)-last.has(b)).slice(0,n);
  PLAY.last=Object.assign({},PLAY.last,{[id]:order}); savePlay(); return order.map(i=>items[i]);
}
function quiz(g,deal,render1){ // generic multiple-choice runner; deal() gives the questions of one play
  const sh=gameShell(g); let i=0, score=0, items=[], res=[], missed=[];
  const run=()=>{ i=0; score=0; res=[]; missed=[]; items=deal(); step(); };
  const bar=()=>h('div',{class:'qprog','aria-hidden':'true'},...items.map((_,j)=>h('i',{class:j<res.length?(res[j]?'ok':'no'):j===i?'cur':''})));
  const review=()=>missed.length?h('div',{class:'endx'},h('p',{class:'bigq'},t('rvT')),h('ul',{class:'wlog'},...missed.map(m=>h('li',{},h('span',{},m.q),h('b',{},ic('check','',2.6),m.a)))))
    :h('p',{class:'rvall'},t('rvAll'));
  function step(){
    if(i>=items.length) return endScreen(sh,g,score*10,run,review());
    const it=items[i]; const {q,opts,a,expl,c,kick}=render1(it,i); let answered=false;
    const fb=h('div',{role:'status'}); const prog=h('div',{},bar()), pts=h('span',{},t('scoreL')+col()+' '+score*10);
    const nextB=h('button',{class:'btn pri full',disabled:true,onclick:()=>{i++;step();}},i===items.length-1?t('done'):t('next'));
    const card=h('div',{class:'qcard qin '+(c||g.c)},h('small',{},kick||t('qOf',i+1,items.length)),h('p',{},q),art(g.id,'qart'));
    const ans=h('div',{class:'ans qans'+(opts.length===3&&opts[0].ic?' tri':'')},...opts.map((o,j)=>h('button',{class:'press',style:`--i:${j}`,onclick:e=>{
      if(answered)return; answered=true; const ok=j===a; res.push(ok); if(ok){score++;vib();pts.textContent=t('scoreL')+col()+' '+score*10;} else missed.push({q,a:opts[a].l});
      e.currentTarget.classList.add(ok?'ok':'no'); if(!ok) ans.children[a].classList.add('ok'); ans.classList.add('off'); card.classList.add(ok?'yes':'hmm');
      prog.replaceChildren(bar()); fb.replaceChildren(h('div',{class:'fb'},h('b',{},ok?t('correct'):t('notQuite')),expl||'')); nextB.disabled=false; nextB.focus({preventScroll:true}); fb.scrollIntoView({block:'nearest',behavior:LIVE.still?'auto':'smooth'}); }},o.ic?ic(o.ic):null,o.l)));
    sh.body.replaceChildren(prog,card,ans,fb); sh.body.scrollTop=0;
    sh.foot.replaceChildren(h('div',{class:'score'},h('span',{},t('qOf',i+1,items.length)),pts),nextB);
  }
  run();
}
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
function openGame(id){
  const g=GAMES.find(x=>x.id===id); if(!g) return;
  if(id==='tri') return quiz(g,()=>pick(id,TRI,7),it=>({q:tx(it),kick:t('triQ'),opts:[{l:t('thought'),ic:'chat'},{l:t('feeling'),ic:'heart'},{l:t('behaviour'),ic:'game'}],a:it.a,expl:tx(TRI_EXPL[it.a])}));
  if(id==='dist') return quiz(g,()=>pick(id,DISTQ,6),it=>{ const others=shuffle([0,1,2,3,4].filter(x=>x!==it.a)).slice(0,2); const idx=shuffle([it.a,...others]);
    return {q:tx(it),kick:t('whichDist'),opts:idx.map(x=>({l:tx(DIST[x].n)})),a:idx.indexOf(it.a),expl:tx(DIST[it.a].d)}; });
  if(id==='reframe') return quiz(g,()=>pick(id,REFRAME,5),it=>{ const idx=shuffle([0,1,2]); return {q:tx(it.q),kick:t('pickBalanced'),opts:idx.map(x=>({l:tx(it.o[x])})),a:idx.indexOf(it.a),c:'g3'}; });
  if(id==='emo') return quiz(g,()=>pick(id,EMO,6),it=>{ const idx=shuffle([0,1,2]); return {q:tx(it.q),kick:t('emoQ'),opts:idx.map(x=>({l:tx(it.o[x])})),a:idx.indexOf(it.a),c:'g4'}; });
  if(id==='therm') return thermGame(g);
  if(id==='chart') return chartGame(g);
  if(id==='ps') return psGame(g);
  if(id==='box') return boxGame(g);
  if(id==='talk') return talkGame(g);
  if(PLAYS[id]) return PLAYS[id](KIT,g);
}
/** What the games in js/games.js may use. shell(g,leave) runs leave() when the game closes. */
/** a reward without an end screen, for open decks: points, and the chapter gift if this closes a chapter */
const softWin=(id,pts)=>{ const gift=closing(id); if(!PLAY.done[id]) celebrate(); award(id,pts); if(gift) sheet(null,chapterGift(gift)); else toast(t("ptsPlus",pts)); };
const KIT={h,t,tx,col,tv,ic,art,avatar,shuffle,vib,celebrate,toast,endScreen,todayKey,fmt,softWin,play:()=>PLAY,savePlay,name:r=>r==='teen'?tName():pName(),shell(g,leave){ const sh=gameShell(g), c=sh.api.onClose; sh.api.onClose=()=>{ leave&&leave(); c(); }; return sh; }};
function thermGame(g){
  const sh=gameShell(g); const st={emo:null,before:5,cope:null,after:5}; let stp=0;
  const therm=v=>h('div',{class:'therm'},...Array.from({length:11},(_,i)=>h('i',{style:`height:${12+i*8}%;background:${i<=v?(i<4?'#2E9E6B':i<7?'#E6A23A':'#D9502F'):'var(--chip)'}`})));
  const slider=(val,on)=>{ const vis=h('div',{},therm(val)); const num=h('b',{style:'font-size:2rem;display:block;text-align:center'},val);
    const s=h('input',{type:'range',min:'0',max:'10',value:String(val),class:'slider','aria-label':t(stp===3?'thermQ4':'thermQ2')}); s.addEventListener('input',()=>{const v=+s.value;on(v);num.textContent=v;vis.replaceChildren(therm(v));}); return h('div',{},num,vis,s); };
  const next=h('button',{class:'btn pri full'},t('next'));
  next.onclick=()=>{ if(stp===0&&st.emo==null)return; if(stp===2&&st.cope==null)return; stp++; paint(); };
  function paint(){
    if(stp>3){ const drop=st.before-st.after; PLAY.therm.push({d:todayKey(),e:st.emo,b:st.before,a:st.after}); savePlay();
      return endScreen(sh,g,30,()=>{stp=0;st.emo=null;st.cope=null;st.before=st.after=5;paint();},h('div',{},h('p',{style:'font-weight:600'},drop>0?t('thermRes',st.before,st.after):t('thermSame')),PLAY.therm.length>1?h('div',{},h('p',{class:'sec'},t('thHist')),h('div',{class:'thist','aria-hidden':'true'},...PLAY.therm.slice(-7).map(x=>h('div',{},h('i',{style:`height:${8+x.b*9.2}%`}),h('i',{style:`height:${8+x.a*9.2}%`})))),h('small',{class:'sec'},t('thBA'))):null)); }
    const q=[t('thermQ1'),t('thermQ2'),t('thermQ3'),t('thermQ4')][stp]; let content;
    if(stp===0) content=h('div',{class:'opts'},...EMOTIONS.map((e,i)=>h('button',{class:'opt press','aria-pressed':String(st.emo===i),onclick:()=>{st.emo=i;paint();}},tx(e))));
    if(stp===1) content=slider(st.before,v=>{st.before=v;st.after=v;});
    if(stp===2) content=h('div',{class:'ans'},...COPING.map((c,i)=>h('button',{class:'press'+(st.cope===i?' ok':''),onclick:()=>{st.cope=i;paint();}},tx(c))));
    if(stp===3) content=slider(st.after,v=>{st.after=v;});
    sh.body.replaceChildren(h('div',{class:'qcard '+g.c},h('small',{},(stp+1)+' / 4'),h('p',{},q)),content);
    next.textContent=stp===3?t('done'):t('next'); sh.foot.replaceChildren(next);
  }
  paint();
}
function chartGame(g){
  const sh=gameShell(g); const mon=mondayOf(todayKey()); const ks=[0,1,2,3,4,5,6].map(i=>addDays(mon,i)); const tk=todayKey();
  let draft=''; /* run 37: a behaviour being typed stays in its box when a star is tapped */
  function stars(){ let n=0; ks.forEach(k=>{const c=PLAY.chart[k]||{}; PLAY.beh.forEach(b=>{if(c[b.id])n++;});}); return n; }
  function paint(){
    const n=stars(); const goal=PLAY.goal||15;
    const custom=h('input',{class:'inp',placeholder:t('behPh'),maxlength:'60'}); custom.value=draft; custom.addEventListener('input',()=>{draft=custom.value;});
    const addCustom=()=>{const v=custom.value.trim(); if(!v||PLAY.beh.length>=3)return; draft=''; PLAY.beh.push({id:'b'+Date.now(),l:v}); savePlay(); paint();};
    const table=PLAY.beh.length?h('table',{class:'bgrid'},h('thead',{},h('tr',{},...ks.map(k=>h('th',{},dfmt(parseKey(k),{weekday:'narrow'}))))),
      h('tbody',{},...PLAY.beh.flatMap(b=>[h('tr',{class:'bname'},h('td',{colspan:'7'},h('div',{class:'bnrow'},h('span',{},b.l),h('button',{class:'bdel press','aria-label':t('del')+' · '+b.l,onclick:e=>{const x=e.currentTarget; if(!x.classList.contains('ask')){x.classList.add('ask');x.textContent=t('del');return;} PLAY.beh=PLAY.beh.filter(y=>y!==b);savePlay();paint();}},'×')))),h('tr',{},
        ...ks.map(k=>{const on=!!(PLAY.chart[k]&&PLAY.chart[k][b.id]);return h('td',{},h('button',{class:'press','aria-pressed':String(on),disabled:k>tk?true:null,'aria-label':b.l+comma()+fmt(k,{weekday:'long',day:'numeric',month:'long'}),onclick:()=>{PLAY.chart[k]=PLAY.chart[k]||{};PLAY.chart[k][b.id]=!on;if(!on){PLAY.points+=5;vib();}else PLAY.points=Math.max(0,PLAY.points-5);savePlay();paint();}},on?ic('star','',2.2):null));}))]))):null;
    const reward=h('input',{class:'inp',placeholder:t('rewardPh'),maxlength:'80'}); reward.value=PLAY.reward||''; reward.addEventListener('change',()=>{PLAY.reward=reward.value.trim();savePlay();});
    const goalIn=h('input',{type:'range',min:'5',max:'21',value:String(goal),class:'slider','aria-label':t('goal',goal)}); goalIn.addEventListener('change',()=>{PLAY.goal=+goalIn.value;savePlay();paint();});
    sh.body.replaceChildren(
      h('div',{class:'qcard '+g.c},h('p',{style:'font-size:1rem;font-weight:600'},t('chartS'))),
      PLAY.beh.length<3?h('div',{},h('div',{class:'opts'},...BEH_PRESETS.filter(p=>!PLAY.beh.some(b=>b.l===tx(p))).map(p=>h('button',{class:'opt press',onclick:()=>{PLAY.beh.push({id:'b'+Date.now(),l:tx(p)});savePlay();paint();}},'+ '+tx(p)))),
        h('div',{style:'display:flex;gap:8px;margin-bottom:16px'},custom,h('button',{class:'btn',onclick:addCustom},t('addBeh')))):null,
      table,
      h('div',{style:'margin-top:16px'},h('div',{class:'score'},h('span',{},t('starsN',n)),h('span',{},t('goal',goal))),
        h('div',{class:'tr',style:'height:10px;border-radius:9px;background:var(--chip);overflow:hidden'},h('i',{style:`display:block;height:100%;width:${Math.min(100,n/goal*100)}%;background:var(--gold)`})),goalIn),
      n>=goal?h('div',{class:'fb'},h('b',{},t('rewardWon')),PLAY.reward||''):null,
      h('label',{class:'fld',style:'margin-top:14px'},h('span',{},t('reward')),reward),
      h('p',{class:'note'},t('chartTip')));
    sh.foot.replaceChildren(h('button',{class:'btn pri full',onclick:()=>{ const gift=closing('chart'); if(!PLAY.done.chart){PLAY.done.chart=1;savePlay();celebrate();} dirty.add('games'); sh.api.close(); if(gift) sheet(null,chapterGift(gift)); }},t('done')));
  }
  paint();
}
function psGame(g){
  const sh=gameShell(g); const P0={problem:'',sols:['',''],rate:{},choice:-1,plan:'',review:''}; let st=JSON.parse(JSON.stringify(P0)); let stp=0;
  const next=h('button',{class:'btn pri full'});
  function paint(){
    const titles=['ps1','ps2','ps3','ps4','ps5']; let c;
    if(stp===0){ const x=h('textarea',{class:'inp',placeholder:t('psPh1')}); x.value=st.problem; x.addEventListener('input',()=>st.problem=x.value); c=x; }
    if(stp===1){ c=h('div',{style:'display:grid;gap:8px'},...st.sols.map((s,i)=>{const x=h('input',{class:'inp',placeholder:t('solPh')});x.value=s;x.addEventListener('input',()=>st.sols[i]=x.value);return x;}),
      st.sols.length<6?h('button',{class:'btn',onclick:()=>{st.sols.push('');paint();}},'+ '+t('addSol')):null); }
    const sols=st.sols.map((s,i)=>[s.trim(),i]).filter(x=>x[0]);
    if(stp===2){ c=h('div',{style:'display:grid;gap:12px'},...sols.map(([s,i])=>h('div',{},h('b',{style:'display:block;margin-bottom:6px'},s),h('div',{class:'segs'},...[['good3',2],['ok3',1],['bad3',0]].map(([l,v])=>h('button',{'aria-pressed':String(st.rate[i]===v),onclick:()=>{st.rate[i]=v;paint();}},t(l))))))); }
    if(stp===3){ const best=sols.slice().sort((a,b)=>(st.rate[b[1]]||0)-(st.rate[a[1]]||0)); if(!sols.some(x=>x[1]===st.choice)&&best[0]) st.choice=best[0][1];
      const x=h('textarea',{class:'inp',placeholder:t('planPh'),style:'min-height:90px'}); x.value=st.plan; x.addEventListener('input',()=>st.plan=x.value);
      c=h('div',{},h('div',{class:'ans',style:'margin-bottom:12px'},...sols.map(([s,i])=>h('button',{class:'press'+(st.choice===i?' ok':''),onclick:()=>{st.choice=i;paint();}},s))),x); }
    if(stp===4){ const x=h('input',{class:'inp',placeholder:t('reviewPh')}); x.value=st.review; x.addEventListener('input',()=>st.review=x.value);
      c=h('div',{},x, PLAY.plans.length?h('div',{style:'margin-top:18px'},h('div',{class:'secttl',style:'padding:0 0 8px'},t('plansSaved')),h('ul',{class:'goodlist',style:'padding:0'},...PLAY.plans.slice(-4).reverse().map(p=>h('li',{},ic('puzzle'),h('span',{style:'flex:1'},h('b',{},p.problem),h('br'),p.choice),h('small',{},p.d))))):null); }
    sh.body.replaceChildren(h('div',{class:'prog',style:'padding:0 0 12px'},...[0,1,2,3,4].map(i=>h('i',{class:i<=stp?'on':''}))),h('div',{class:'qcard '+g.c},h('small',{},(stp+1)+' / 5'),h('p',{},t(titles[stp]))),c);
    next.textContent=stp===4?t('savePlan'):t('next'); sh.foot.replaceChildren(h('div',{style:'display:grid;grid-template-columns:auto 1fr;gap:8px'},stp?h('button',{class:'btn',onclick:()=>{stp--;paint();}},ic('back','flipx')):h('span'),next));
  }
  next.onclick=()=>{ if(stp===0&&!st.problem.trim())return; if(stp===1&&st.sols.filter(s=>s.trim()).length<1)return; if(stp<4){stp++;return paint();}
    const ch=st.sols[st.choice]||''; PLAY.plans.push({problem:st.problem.trim(),choice:ch.trim(),plan:st.plan.trim(),review:st.review.trim(),d:fmt(todayKey(),{day:'numeric',month:'short'})}); savePlay();
    const P=PLAY.plans[PLAY.plans.length-1]; endScreen(sh,g,40,()=>{st=JSON.parse(JSON.stringify(P0));stp=0;paint();},h('div',{class:'planend'},h('small',{},t('psYours')),h('b',{},P.choice),P.plan?h('p',{},P.plan):null,P.review?h('p',{class:'sec'},P.review):null)); };
  paint();
}
function boxGame(g){
  /* two rhythms (I15): the square, 4 in, 4 hold, 4 out, 4 hold; or a softer one, 4 in and 6 out. Each phase: word, seconds, orb big, where the trace ends (of 4). */
  const RHY={box:[['inhale',4,1,1],['hold',4,1,2],['exhale',4,0,3],['hold',4,0,4]],soft:[['inhale',4,1,2],['exhale',6,0,4]]};
  const sh=gameShell(g); let timer=0, rounds=4, rh=RHY[PLAY.boxR]?PLAY.boxR:'box';
  const stop=()=>clearInterval(timer), c0=sh.api.onClose; sh.api.onClose=()=>{ stop(); c0(); };
  function ready(){
    stop(); const word=h('b',{},''), num=h('span',{},''), lab=h('div',{class:'bl',role:'status'},word), orb=h('i',{class:'borb'});
    const box=h('div',{class:'bx2'},h('span',{class:'btrack','aria-hidden':'true',html:'<svg viewBox="0 0 100 100"><rect class="a" x="3" y="3" width="94" height="94" rx="20"/><rect class="b" pathLength="4" x="3" y="3" width="94" height="94" rx="20"/></svg>'}),orb,num);
    const pick=(vals,cur,lab,set)=>{ const row=h('div',{class:'segs'},...vals.map(v=>h('button',{'aria-pressed':String(v===cur()),onclick:e=>{ set(v); [...row.children].forEach(b=>b.setAttribute('aria-pressed',String(b===e.currentTarget))); }},lab(v)))); return row; };
    const seg=pick([2,3,4],()=>rounds,n=>t('bx'+n),n=>{rounds=n;});
    const rseg=pick(['box','soft'],()=>rh,r=>t(r==='box'?'bxSq':'bxSoft'),r=>{rh=r;PLAY.boxR=r;savePlay();word.textContent=intro();});
    const opts=h('div',{class:'bxopts'},rseg,seg);
    const intro=()=>rh==='box'?t('boxS').split(/[،,]/)[0]:t('bxSoftL'), dots=h('div',{class:'edots'}); word.textContent=intro();
    const start=h('button',{class:'btn pri full',onclick:()=>{
      start.disabled=true; opts.replaceWith(dots); dots.replaceChildren(...Array.from({length:rounds},()=>h('i',{}))); const trace=box.querySelector('.b'); let s=0;
      const P=RHY[rh], per=P.reduce((a,p)=>a+p[1],0);
      const tick=()=>{ if(s>=rounds*per){ stop(); endScreen(sh,g,20,ready); return; }
        const r=s%per; let i=0, st=0; while(r>=st+P[i][1]){ st+=P[i][1]; i++; } const [w,len,big,to]=P[i]; num.textContent=len-(r-st);
        if(r===st){ word.textContent=t(w); orb.className='borb '+(big?'big':''); orb.style.transitionDuration=len+'s';
          if(i===0){ trace.style.transition='none'; trace.style.strokeDashoffset=4; void trace.getBoundingClientRect(); }
          trace.style.transition=`stroke-dashoffset ${len}s linear`; trace.style.strokeDashoffset=4-to; [...dots.children].forEach((d,j)=>d.classList.toggle('on',j<=Math.floor(s/per))); vib(); }
        s++; };
      tick(); timer=setInterval(tick,1000); }},t('begin'));
    sh.body.replaceChildren(h('div',{class:'wstage'},lab,box,opts)); sh.foot.replaceChildren(start);
  }
  ready();
}


/* ============ specialist plans ============ */
const uid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const planById=id=>S.plans.find(p=>String(p.id)===String(id));
const planLabel=v=>{ if(!v) return ''; const p=planById(v); return p?p.title:t('plan'); };
/** k plus n months; a day the target month does not have becomes its last day (31 January + 1 month = 28 or 29 February, not 3 March). */
function addMonths(k,n){const d=parseKey(k),day=d.getDate();d.setDate(1);d.setMonth(d.getMonth()+n);d.setDate(Math.min(day,new Date(d.getFullYear(),d.getMonth()+1,0).getDate()));return keyOf(d);}
function milestones(){ const st=S.startedOn||todayKey(); return [[t('m1'),addDays(st,7)],[t('m2'),addMonths(st,2)],[t('m3'),addMonths(st,5)]]; }
function openPlans(){
  const body=h('div',{class:'gbody'});
  const addB=h('button',{class:'nx press','aria-label':t('addPlan'),onclick:()=>planForm()},ic('plus'));
  const api=fullscreen(fbar(t('plans'),()=>api.close(),addB),body);
  api.onClose=()=>{ dirty.add('profile'); dirty.add('home'); if(view==='profile'||view==='home') render(view); };
  const paint=()=>{
    const st=S.startedOn||todayKey(); const day=Math.min(150,Math.max(1,diffDays(st,todayKey())+1)); const tk=todayKey(); const sorted=S.plans.slice().sort((a,b)=>a.receivedOn<b.receivedOn?-1:1);
    const ms=milestones().map(([l,k],i)=>{ const got=sorted[i]; const soon=!got&&diffDays(tk,k)>=0&&diffDays(tk,k)<=7; const late=!got&&k<tk;
      const [lab,col]=got?[t('received'),'#2E9E6B']:soon?[t('dueSoon'),'#E69A2E']:late?[t('waiting'),'#D9502F']:[t('upcoming'),'var(--sec)'];
      return h('li',{},h('span',{class:'n',style:got?'background:#2E9E6B':''},got?ic('check','',3):i+1),h('div',{style:'flex:1'},h('b',{},l),h('small',{},fmt(k,{day:'numeric',month:'long',year:'numeric'}))),h('span',{class:'pill',style:`color:${col};border-color:${col}`},lab)); });
    body.replaceChildren(
      h('div',{class:'qcard g0',style:'min-height:0'},h('small',{},t('journey')),h('p',{style:'font-size:1.05rem'},t('dayOf',day)),
        h('div',{style:'height:6px;border-radius:9px;background:rgba(255,255,255,.25);overflow:hidden'},h('i',{style:`display:block;height:100%;width:${day/150*100}%;background:#fff`}))),
      h('ol',{class:'steps',style:'margin-bottom:18px'},...ms),
      S.plans.length?h('div',{style:'display:grid;gap:12px'},...S.plans.slice().sort((a,b)=>a.receivedOn<b.receivedOn?1:-1).map(planCard))
        :h('div',{class:'empty'},ic('report'),h('b',{},t('noPlans')),h('span',{},t('noPlansSub')),h('div',{style:'margin-top:14px'},h('button',{class:'btn pri',onclick:()=>planForm()},ic('plus'),t('addPlan')))));
  };
  function planCard(p){
    const n=Object.values(S.days).filter(d=>String(d.applied)===String(p.id)).length; let open=false;
    const bodyEl=h('p',{class:'pbody'},p.body||''); bodyEl.hidden=!p.body;
    const more=p.body&&p.body.length>180?h('button',{class:'link',style:'font-size:.82rem',onclick:()=>{open=!open;bodyEl.classList.toggle('open',open);more.textContent=open?t('showLess'):t('showMore');}},t('showMore')):null;
    const stSel=h('div',{class:'chipsrow',style:'padding:0;margin:8px 0'},...STATUSES.map(s=>h('button',{class:'chip press','aria-pressed':String(p.status===s),style:p.status===s?`background:${STATUS_C[s]};color:#fff`:'',onclick:()=>{p.status=s;save();paint();}},tv(STATUS_T,s))));
    return h('article',{class:'plan'},
      h('div',{class:'ph',style:'padding:0 0 6px'},h('span',{class:'mini plain'},h('img',{class:'logo',src:LOGO,alt:''})),h('div',{class:'who'},h('b',{},p.title),h('small',{},(S.specialistName||t('specialist'))+' · '+fmt(p.receivedOn,{day:'numeric',month:'long'}))),
        h('button',{class:'more press','aria-label':t('editPlan'),onclick:()=>planForm(p)},ic('edit'))),
      bodyEl,more,stSel,
      p.notes?h('p',{class:'sec',style:'margin:4px 0;font-size:.86rem'},p.notes):null,
      h('div',{style:'display:flex;align-items:center;gap:10px;margin-top:6px'},h('span',{class:'sec',style:'flex:1;font-size:.84rem'},t('appliedDays',n)),
        h('button',{class:'btn sm pri',onclick:()=>{api.close();openComposer(todayKey(),3,null,p.id);}},ic('check'),t('applyToday'))));
  }
  function planForm(p){
    const P0=p||{id:uid('pl'),title:'',body:'',receivedOn:todayKey(),status:STATUSES[1],linkFrom:'',linkTo:'',notes:''}; const D=Object.assign({},P0), dk='plan'+(p?p.id:''), old=oldDraft(dk); let sh;
    if(old) for(const f of ['title','body','receivedOn','notes']) if(typeof old[f]==='string') D[f]=old[f];
    const ti=h('input',{class:'inp',maxlength:'80'}); ti.value=D.title;
    const bo=h('textarea',{class:'inp',style:'min-height:140px'}); bo.value=D.body;
    const da=h('input',{type:'date',class:'inp',max:todayKey()}); da.value=D.receivedOn;
    const no=h('textarea',{class:'inp',style:'min-height:70px'}); no.value=D.notes;
    const segs=h('div',{class:'chipsrow',style:'padding:0;flex-wrap:wrap'},...STATUSES.map(s=>h('button',{class:'chip press','aria-pressed':String(D.status===s),onclick:e=>{D.status=s;[...segs.children].forEach(b=>b.setAttribute('aria-pressed',String(b===e.currentTarget)));}},tv(STATUS_T,s))));
    const now=()=>({title:ti.value,body:bo.value,receivedOn:da.value,notes:no.value}), was=JSON.stringify(now()), drop=holdDraft(dk,()=>(old||JSON.stringify(now())!==was)&&now());
    let dc=false; const delB=p?h('button',{class:'btn full',style:'color:var(--red)',onclick:()=>{ if(!dc){dc=true;delB.textContent=t('resetQ');return;} S.plans=S.plans.filter(x=>x!==p); Object.values(S.days).forEach(d=>{if(String(d.applied)===String(p.id))d.applied='';}); save(); sh.close(); paint(); }},t('del')):null;
    sh=sheet(p?t('editPlan'):t('addPlan'),h('div',{},
      h('label',{class:'fld'},h('span',{},t('planTitle')),ti),h('label',{class:'fld'},h('span',{},t('planBody')),bo),
      h('label',{class:'fld'},h('span',{},t('planDate')),da),h('div',{class:'fld'},h('span',{},t('status')),segs),
      h('label',{class:'fld'},h('span',{},t('planNotes')),no),
      h('div',{style:'display:grid;gap:8px'},h('button',{class:'btn pri full',onclick:()=>{ const title=ti.value.trim(); if(!title){ti.focus();return;}
        Object.assign(D,{title,body:bo.value.trim(),receivedOn:da.value||todayKey(),notes:no.value.trim()}); if(p) Object.assign(p,D); else S.plans.unshift(D); save(); sh.close(); paint(); toast(t('saved')); }},t('savePlan')),delB)),{guard:old?'now':true,onClose:drop});
  }
  paint();
}

/* ============ monthly reflection ============ */
function monthRefl(){
  const mk=`${calY}-${pad(calM+1)}`; const m=Object.assign({intention:'',challenge:'',gratitude:'',reflection:''},S.months[mk]||{});
  const f=(k,l)=>{ const x=h('textarea',{class:'inp',style:'min-height:60px'}); x.value=m[k]; x.addEventListener('change',()=>{if(x.value.trim()===m[k])return;m[k]=x.value.trim();S.months[mk]=m;save();toast(t('saved'));}); return h('label',{class:'fld'},h('span',{},t(l)),x); };
  return h('div',{style:'padding:0 14px 20px'},h('div',{class:'secttl',style:'padding:16px 0 8px'},t('monthRefl')),f('intention','mr1'),f('challenge','mr2'),f('gratitude','mr3'),f('reflection','mr4'));
}

/* ============ search ============ */
function openSearch(){
  let mood=''; const inp=h('input',{class:'inp',type:'search',placeholder:t('searchPh')}); const res=h('div',{}); let sh;
  const norm=s=>String(s||'').toLowerCase().replace(/[ً-ْـ]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').normalize('NFD').replace(/[\u0300-\u036f]/g,'') /* run 36: "ecole" finds "école" */;
  const chips=h('div',{class:'chipsrow',style:'padding:8px 0'}); let max=60;
  const paint=()=>{ const q=norm(inp.value.trim());
    chips.replaceChildren(...['',...MOODS].map(m=>h('button',{class:'chip press','aria-pressed':String(mood===m),onclick:()=>{mood=m;max=60;paint();}},m?tv(MOOD_T,m):t('catAll'))));
    const L=logged().filter(k=>{const d=S.days[k]; if(mood&&d.mood!==mood)return false; if(!q)return true; return norm([d.situation,noteOf(d),...d.good,d.why,planLabel(d.applied),...(d.tags||[]).map(x=>tv(TAGS,x))].join(' ')).includes(q);});
    res.replaceChildren(h('p',{class:'sec',style:'margin:4px 0 8px;font-size:.8rem'},L.length?t('results',L.length):t('noResults')),
      ...L.slice(0,max).map(k=>{const d=S.days[k];return h('button',{class:'srow press',onclick:()=>{sh.close();setTimeout(()=>openDay(k),200);}},
        h('span',{class:'sq mood-'+(MOOD_KEY[d.mood]||'none')},d.mood?face(d.mood):null),
        h('span',{style:'flex:1;min-width:0'},h('b',{},fmt(k,{weekday:'short',day:'numeric',month:'short',year:'numeric'})),h('small',{},d.situation||d.good.filter(Boolean).join(' · ')||noteOf(d)||'—')));}),
      /* run 37: "120 days found" showed only the newest 60, with no way to the others */
      L.length>max?h('button',{class:'btn full',style:'margin-top:8px',onclick:()=>{ const n=max; max+=60; paint(); const r=res.querySelectorAll('.srow')[n]; r&&r.focus({preventScroll:true}); }},t('olderDays')):null);
  };
  inp.addEventListener('input',()=>{ max=60; paint(); });
  sh=sheet(t('search'),h('div',{},inp,chips,res)); paint(); setTimeout(()=>inp.focus(),350);
}

/* ============ passcode lock ============ */
const PINK='masahat_v3_pin'; let unlocked=false, hiddenAt=0;
async function hashPin(p){ const s='masahat-aman:'+p; try{ const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)); return 's:'+[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join(''); }catch(e){ let x=5381; for(const c of s) x=((x<<5)+x+c.charCodeAt(0))|0; return 'd:'+(x>>>0).toString(16); } }
const pinSet=()=>!!lsRaw(PINK);
function pinPad(title,onDone,extra){
  let v=''; const dots=h('div',{class:'pdots'},...[0,1,2,3].map(()=>h('i',{}))); const msg=h('p',{class:'pmsg'},title);
  const paint=()=>[...dots.children].forEach((d,i)=>d.classList.toggle('on',i<v.length));
  const press=d=>{ if(v.length>=4)return; v+=d; vib(); paint(); if(v.length===4){ const val=v; setTimeout(async()=>{ const r=await onDone(val); if(r===false){ dots.classList.remove('shake'); void dots.offsetWidth; dots.classList.add('shake'); v=''; paint(); } },120);} };
  const keys=['1','2','3','4','5','6','7','8','9',extra||'','0','⌫'];
  const pad=h('div',{class:'keypad',dir:'ltr'},...keys.map(k=>k===''?h('span'):k instanceof Node?k:h('button',{class:'press','aria-label':k==='⌫'?t('del'):k,onclick:()=>{ if(k==='⌫'){v=v.slice(0,-1);paint();} else press(k); }},k)));
  const node=h('div',{class:'pinbox'},h('img',{src:LOGO,alt:'',class:'plogo'}),msg,dots,pad);
  node.addEventListener('keydown',e=>{ if(/^\d$/.test(e.key))press(e.key); if(e.key==='Backspace'){v=v.slice(0,-1);paint();} });
  return {node,setMsg:s=>{msg.textContent=s;},reset:()=>{v='';paint();}};
}
function showLock(){
  if(!pinSet()||$('#lock')) return;
  let fc=false; const forgot=h('button',{class:'link',style:'font-size:.8rem',onclick:()=>{ if(!fc){fc=true;p.setMsg(t('forgotQ'));return;} lock.remove(); unlocked=true; wipe(); }},t('forgot'));
  const p=pinPad(t('enterPin'),async val=>{ if(await hashPin(val)===lsRaw(PINK)){ unlocked=true; if($('#teenv')) closeTeen(); lock.classList.add('out'); shield(); setTimeout(()=>lock.remove(),250); document.body.style.overflow=stack.length?'hidden':''; return true; } p.setMsg(t('pinWrong')); return false; },forgot);
  const lock=h('div',{class:'lockscr',id:'lock',tabindex:'-1'},p.node,h('button',{class:'btn teenb',onclick:()=>{ lock.remove(); if($('#teenv')){ shield(); $('#teenv').focus({preventScroll:true}); } else openTeen(); }},h('img',{src:avatar('teen'),alt:''}),t('iAm',tName())));
  document.body.append(lock); document.body.style.overflow='hidden'; shield(); setTimeout(()=>lock.focus(),50);
}
document.addEventListener('visibilitychange',()=>{ if(document.hidden) hiddenAt=Date.now(); else if(pinSet()&&hiddenAt&&Date.now()-hiddenAt>60000){ unlocked=false; showLock(); } });
function setupPin(onDone){
  let first=null, sh;
  const p=pinPad(t('newPin'),async val=>{ if(first==null){ first=val; p.setMsg(t('confirmPin')); p.reset(); return true; }
    if(val!==first){ first=null; p.setMsg(t('pinMismatch')); return false; }
    const code=await hashPin(val); try{ localStorage.setItem(PINK,code); }catch(e){} if(lsRaw(PINK)!==code){ sh.close(); saveFail(); return true; } unlocked=true; sh.close(); toast(t('pinOn')); onDone&&onDone(true); return true; });
  sh=sheet(t('lockT'),p.node,{onClose:()=>{ if(!pinSet()) onDone&&onDone(false); }});
}

/* ============ badges ============ */
function badgeList(){ const ids=Object.keys(PLAY.done);
  return [['b1','medal',ids.length>=1],['b2','trophy',GAMES.every(g=>PLAY.done[g.id])],['b3','gem',PLAY.points>=100],['b4','memo',logged().length>=7],['b5','cal',logged().length>=30]]; }
function badgesRow(){ return h('div',{class:'badges'},...badgeList().map(([l,i,on])=>h('div',{class:'bdg'+(on?' on':'')},h('span',{},art(i)),h('small',{},t(l))))); }


/* ============ teen mode ============ */
const TEENK='masahat_v3_teen', TMODEK='masahat_v3_teenmode';
// days: the daily check-in, seen by the parent (a private message shows only as "private");
// notes: the teen's own notebook, never shown in a parent screen, a report or the backup file; wins: small wins, shown to the parent only when the teen chooses
const loadTeen=()=>{ const o=Object.assign({days:{}},lsGet(TEENK,{})); if(!o.days||typeof o.days!=='object') o.days={}; if(!Array.isArray(o.notes)) o.notes=[]; if(!Array.isArray(o.wins)) o.wins=[]; if(!Array.isArray(o.kept)) o.kept=[]; if(!o.letter||typeof o.letter!=='object') o.letter=null; return o; };
let TEEN=loadTeen();
const saveTeen=()=>lsSet(TEENK,TEEN)||saveFail();
// what may leave the teen space. F81: a message the teen marked private keeps its mood and need, but its words stay on this phone (not in the backup file)
const teenShared=()=>{ const days={}; for(const k in TEEN.days){ const d=TEEN.days[k]; days[k]=d&&d.priv&&d.msg?Object.assign({},d,{msg:''}):d; } return {days,wins:TEEN.wins.filter(w=>w.share)}; };
let teenOpen=false, teenNewDay=null;
function teenLine(k){ const d=TEEN.days[k], wins=TEEN.wins.filter(w=>w.share&&w.day===k); if(!d&&!wins.length) return null;
  const parts=d?[d.mood?tv(MOOD_T,d.mood):'', d.need?t('needs')+col()+' '+tv(NEEDS,d.need):''].filter(Boolean).join(' · '):'';
  return h('div',{class:'teenl'},h('img',{src:avatar('teen'),alt:''}),h('div',{},h('b',{},t('teenSaid',tName())),parts?h('span',{},parts):null,
    d&&d.msg?(d.priv?h('em',{},t('privMsg')):h('q',{},d.msg)):null,
    wins.length?h('span',{class:'twinl'},ic('star'),t('tWinOf')+col()+' '+wins.map(w=>w.txt).join(' · ')):null)); }
/* run 36: the parent's open layers (a day being written, a sheet) wait out of reach while the teen space is open from the passcode screen, and come back with their text after the code */
let held=[];
function holdParent(){ if(SV) closeStory(); if(!stack.length) return; STT.stop(); held=stack.splice(0); held.forEach(x=>{ x.node.inert=true; x.node.style.display='none'; }); }
function freeParent(){ const b=held.filter(x=>!x.closed); held=[]; b.forEach(x=>{ x.node.style.display=''; }); stack.unshift(...b); }
function openTeen(){
  if($('#teenv')) return; holdParent(); teenOpen=true; lsSetRaw(TMODEK,'1'); zTop=Math.max(zTop,190);
  const body=h('div',{class:'tbody'}); let editing=false, tt='today';
  /* run 37: words typed but not kept yet stay in their box from one tab to the other (in memory only), and "Back" asks before they are lost */
  const dr={note:'',win:'',worry:'',d:null}, msgNew=()=>{ const c=TEEN.days[todayKey()]; return !!dr.d&&!!dr.d.msg.trim()&&dr.d.msg.trim()!==((c&&c.msg)||''); };
  teenAsk=askLeave(()=>!!(dr.note.trim()||dr.win.trim()||msgNew()),leaveTeen);
  const exitB=h('button',{class:'btn sm',onclick:exitTeen},ic('back','flipx'),t('back2'));
  const node=h('div',{class:'teenv',id:'teenv',role:'dialog','aria-modal':'true','aria-label':t('teenSpace',tName())},
    h('div',{class:'thead'},h('button',{class:'press','aria-label':t('avT'),onclick:e=>{const i=e.currentTarget.firstChild;openAvatar('teen',()=>{i.src=avatar('teen');},true);}},h('img',{src:avatar('teen'),alt:''})),h('b',{},t('teenSpace',tName())),h('span',{style:'flex:1'}),exitB),body);
  const tabs=[['today','tToday','smile'],['notes','tNotes','lock'],['wins','tWins','star'],['letgo','twTab','wind']];
  const seg=()=>h('div',{class:'tsegs',role:'tablist'},...tabs.map(([id,l,i])=>h('button',{role:'tab','aria-selected':String(tt===id),class:'press',onclick:()=>{tt=id;if(!msgNew()){editing=false;if(TEEN.days[todayKey()])dr.d=null;}paint();body.scrollTop=0;}},ic(i),t(l))));
  // the orb at the top takes the colour of the teen's mood of the day
  const hero=(cur,mk)=>{ LIVE.mood(mk||''); return h('div',{class:'thero'},h('div',{class:'torb'},LIVE.orb()),h('div',{class:'ttxt'},h('p',{},t('tHi',tName())),h('b',{},cur&&cur.mood?tv(MOOD_T,cur.mood):t('tq1')))); };
  const gamesEl=()=>{ const games=['emo','tri','reframe','box','talk','words'].map(id=>GAMES.find(g=>g.id===id)).filter(Boolean);
    return h('div',{},h('div',{class:'gsec',style:'padding:18px 0 8px'},t('tGames')),h('div',{class:'ggrid',style:'padding:0'},...games.map(g=>h('button',{class:'gcard press '+g.c,style:'min-height:130px',onclick:()=>openGame(g.id)},art(g.id),h('b',{},tx(g.t)))))); };
  const delL=x=>t('del')+' · '+String(x||'').slice(0,40) /* run 22: each delete button says what it deletes */;
  const sure=(btn,go)=>{ let arm=false; const lab=btn.getAttribute('aria-label'); btn.onclick=()=>{ if(!arm){ arm=true; btn.classList.add('arm'); btn.lastChild.textContent=t('tSure'); btn.setAttribute('aria-label',t('tSure')); setTimeout(()=>{ if(btn.isConnected){ arm=false; btn.classList.remove('arm'); btn.lastChild.textContent=t('del'); if(lab) btn.setAttribute('aria-label',lab); } },3000); return; } go(); }; return btn; };
  // the teen's mood garden: one flower for each check-in this month, in the colour of the mood; days without a check-in leave no gap
  const GCOL={calm:'#4FF0B0',hopeful:'#FFCB57',tired:'#B0A2FF',anxious:'#55C8FF',angry:'#FF7C6C',sad:'#86AAFF'};
  function garden(){
    const m=todayKey().slice(0,7), ks=Object.keys(TEEN.days).filter(k=>k.startsWith(m)).sort(); if(!ks.length) return null;
    const NS='http://www.w3.org/2000/svg', el=(tg,a)=>{ const n=document.createElementNS(NS,tg); for(const x in a) n.setAttribute(x,a[x]); return n; };
    const bed=h('div',{class:'gbed'},...ks.map((k,i)=>{ const d=TEEN.days[k], mk=MOOD_KEY[d.mood]||'', c=GCOL[mk]||'#FFB3D9', n=+k.slice(8), tall=34+((n*37)%16), sway=((n*13)%7-3)*.4;
      const svg=el('svg',{viewBox:'0 0 30 64','aria-hidden':'true'}); const top=64-tall;
      svg.append(el('path',{class:'gstem',d:`M15 64 Q${15+sway*4} ${64-tall/2} 15 ${top+6}`}),el('path',{class:'gleaf',d:`M15 ${64-tall*.4} q-8 -2 -10 -8 q8 0 10 8z`}));
      const fl=el('g',{class:'gflower'}); for(let p=0;p<5;p++){ const a=p/5*Math.PI*2; fl.append(el('circle',{cx:(15+5.2*Math.sin(a)).toFixed(1),cy:(top+6-5.2*Math.cos(a)).toFixed(1),r:4.4,fill:c})); }
      fl.append(el('circle',{cx:15,cy:top+6,r:3,class:'gheart'})); svg.append(fl);
      return h('span',{class:'gplant',role:'img','aria-label':fmt(k,{day:'numeric',month:'long'})+(d.mood?' · '+tv(MOOD_T,d.mood):''),style:`--d:${(i%8)*.35}s;--c:${c}`},svg); }));
    return h('div',{class:'tgarden'},h('div',{class:'tgh'},h('b',{},t('tgT')),h('small',{},t('tgN',ks.length))),bed,h('p',{class:'note'},t('tgS')));
  }
  function today(k,cur){
    if(cur&&!editing) return [h('div',{class:'tdone mood-'+(MOOD_KEY[cur.mood]||'none')},cur.mood?face(cur.mood):ic('check'),h('b',{},t('tSent')),
        h('span',{},[cur.mood?tv(MOOD_T,cur.mood):'',cur.need?tv(NEEDS,cur.need):''].filter(Boolean).join(' · ')),
        h('small',{},t('tDaysN',Object.keys(TEEN.days).length))),
      h('button',{class:'btn full',style:'margin-top:10px',onclick:()=>{editing=true;dr.d=null;paint();}},ic('edit'),t('tAgain')),garden(),gamesEl()];
    const D=dr.d||(dr.d=Object.assign({mood:'',need:'',msg:'',priv:false},cur||{})); if(D.mood) setTimeout(()=>{ if(moods.isConnected){ LIVE.mood(MOOD_KEY[D.mood]); $('.ttxt b',node).textContent=tv(MOOD_T,D.mood); } });
    const moods=h('div',{class:'moods'}); const needs=h('div',{class:'opts'});
    const pm=()=>moods.replaceChildren(...MOODS.map(m=>h('button',{class:'mo press mood-'+MOOD_KEY[m],'aria-pressed':String(D.mood===m),onclick:()=>{D.mood=m;vib();LIVE.mood(MOOD_KEY[m]);$('.ttxt b',node).textContent=tv(MOOD_T,m);pm();}},face(m),tv(MOOD_T,m))));
    const pn=()=>needs.replaceChildren(...Object.keys(NEEDS).map(n=>h('button',{class:'opt press','aria-pressed':String(D.need===n),onclick:()=>{D.need=D.need===n?'':n;pn();}},tv(NEEDS,n))));
    const ta=h('textarea',{class:'inp',style:'min-height:90px',placeholder:t('tq3ph'),maxlength:'400'}); ta.value=D.msg; ta.addEventListener('input',()=>D.msg=ta.value); const tmic=micFor(ta);
    const sw=h('button',{class:'sw',role:'switch','aria-checked':String(!!D.priv),'aria-label':t('priv'),onclick:()=>{D.priv=!D.priv;sw.setAttribute('aria-checked',String(D.priv));}});
    pm(); pn();
    moods.setAttribute('role','group'); moods.setAttribute('aria-label',t('tq1'));
    return [moods,h('p',{class:'bigq',style:'margin-top:20px'},t('tq2')),needs,
      h('p',{class:'bigq'},t('tq3')),ta,h('div',{class:'vrow',style:'margin-top:8px'},tmic),h('div',{class:'toggle',style:'margin-top:10px'},h('span',{style:'flex:1;font-size:.88rem'},t('priv')),sw),
      h('button',{class:'btn brand full',style:'margin-top:16px;min-height:48px',onclick:()=>{ if(!D.mood){ /* F79: say why nothing was sent */ moods.scrollIntoView({behavior:'smooth'}); toast(t('tq1')); const m=moods.querySelector('button'); m&&m.focus({preventScroll:true}); return;}
        TEEN.days[k]={mood:D.mood,need:D.need,msg:D.msg.trim(),priv:!!D.priv,at:new Date().toISOString()}; saveTeen(); editing=false; dr.d=null; vib(); dirty.add('home'); dirty.add('cal'); paint(); }},t('tSend')),gamesEl()];
  }
  // a notebook that stays in the teen space: no parent screen, report, recap or backup file reads TEEN.notes
  function notes(){
    const ta=h('textarea',{class:'inp',style:'min-height:120px',placeholder:t('tNotePh'),maxlength:'2000','aria-label':t('tNotes')}); ta.value=dr.note; ta.addEventListener('input',()=>{dr.note=ta.value;}); const list=h('div',{class:'tnotes'});
    const pl=()=>list.replaceChildren(...(TEEN.notes.length?TEEN.notes.slice().reverse().map(n=>h('article',{class:'tnote'},
        h('div',{class:'tnh'},h('small',{},rel(n.day)),sure(h('button',{class:'tdel press','aria-label':delL(n.txt)},ic('trash'),h('span',{},t('del'))),()=>{TEEN.notes=TEEN.notes.filter(x=>x.id!==n.id);saveTeen();pl();})),
        h('p',{},n.txt))):[h('p',{class:'tempty'},t('tNoNotes'))]));
    pl();
    return [h('div',{class:'tlock'},ic('lock'),h('p',{},t('tNotesPriv'))),ta,h('div',{class:'vrow',style:'margin-top:8px'},micFor(ta)),
      h('button',{class:'btn brand full',style:'margin-top:12px;min-height:48px',onclick:()=>{ const v=ta.value.trim(); if(!v){ta.focus();return;} TEEN.notes.push({id:uid('n'),day:todayKey(),txt:v}); saveTeen(); ta.value=dr.note=''; vib(); toast(t('saved')); pl(); }},ic('lock'),t('tKeep')),list,keptList()];
  }
  // notes from the parent that the teen chose to keep
  function keptList(){
    if(!TEEN.kept.length) return null; const box=h('div',{class:'tkept'}); let all=false; // the five newest, then "Show all"
    const pk=()=>{ if(!TEEN.kept.length){ box.remove(); return; } const L=TEEN.kept.slice().reverse(), more=!all&&L.length>5;
      box.replaceChildren(h('h3',{},ic('heart'),t('lnKept')),...(more?L.slice(0,5):L).map(n=>h('article',{class:'tnote lnk'},
      h('div',{class:'tnh'},h('small',{},t('lnFrom',pName())+' · '+rel(n.day)),sure(h('button',{class:'tdel press','aria-label':delL(n.txt)},ic('trash'),h('span',{},t('del'))),()=>{TEEN.kept=TEEN.kept.filter(x=>x.id!==n.id);saveTeen();pk();})),
      h('p',{},n.txt))),more?h('button',{class:'btn full',onclick:()=>{ all=true; pk(); const a=box.querySelectorAll('article')[5]; a&&a.querySelector('button')&&a.querySelector('button').focus(); }},t('showMore')+' ('+L.length+')'):null); };
    pk(); return box;
  }
  // a note the parent left: an envelope at the top of the teen space; the teen keeps it or lets it go, the parent only learns it was found
  function letterCard(){
    const L=TEEN.letter; if(!L||!L.txt||L.seen) return null; let open=false; const box=h('div',{class:'tletter'});
    const done=keep=>{ if(keep){ TEEN.kept.push({id:uid('k'),day:L.day,txt:L.txt}); }
      TEEN.letter={day:L.day,seen:true}; saveTeen(); dirty.add('home'); vib(); if(keep) toast(t('saved')); paint(); };
    const pb=()=>{ box.classList.toggle('open',open); box.replaceChildren(...(open
      ?[h('small',{},t('lnFor',pName())),h('p',{class:'tlp'},L.txt),h('small',{class:'tlpriv'},t('lnPriv',pName())),
        h('div',{class:'tlb'},h('button',{class:'btn brand',onclick:()=>done(true)},ic('heart'),t('lnKeep')),h('button',{class:'btn',onclick:()=>done(false)},t('lnLet')))]
      :[h('span',{class:'tlenv','aria-hidden':'true'},art('memo')),h('div',{class:'tlt'},h('b',{},t('lnFor',pName())),h('small',{},rel(L.day))),
        h('button',{class:'btn brand',onclick:()=>{ open=true; vib(); pb(); const p=box.querySelector('.tlp'); p&&p.focus&&p.setAttribute('tabindex','-1'); p&&p.focus({preventScroll:true}); }},t('lnOpen'))])); };
    pb(); return box;
  }
  // small wins: a jar that fills with light; no goal, no count of days in a row
  function wins(){
    const inp=h('input',{class:'inp',placeholder:t('tWinPh'),maxlength:'140','aria-label':t('tWinPh')}); let share=false; inp.value=dr.win; inp.addEventListener('input',()=>{dr.win=inp.value;});
    const sw=h('button',{class:'sw',role:'switch','aria-checked':'false','aria-label':t('tWinShare',pName()),onclick:()=>{share=!share;sw.setAttribute('aria-checked',String(share));}});
    const jar=h('div',{class:'tjar','aria-hidden':'true'}), count=h('p',{class:'tjarn'}), list=h('div',{class:'twins'});
    const pj=fresh=>{ const n=TEEN.wins.length; jar.replaceChildren(...TEEN.wins.slice(-80).map((w,i)=>{ const j=Math.min(i,62), row=Math.floor(j/7), col=j%7, z=Math.sin(i*12.9898)*43758.5453%1;
        return h('i',{class:(w.share?'sh':'')+(fresh&&i===Math.min(n,80)-1?' new':''),style:`left:${17+col*11+(row%2)*5.5+z*3}%;top:${88-row*10.5+z*2}%;--d:${(i%12)*.07}s`}); }));
      count.textContent=n?t('tWinsN',n):t('tWinsNone'); };
    const pl=()=>list.replaceChildren(...TEEN.wins.slice().reverse().slice(0,30).map(w=>h('div',{class:'twin'},ic('star'),h('div',{},h('p',{},w.txt),h('small',{},rel(w.day)+(w.share?' · '+t('tWinSeen',pName()):''))),
        h('button',{class:'tshare press','aria-pressed':String(!!w.share),'aria-label':t('tWinShare',pName()),onclick:()=>{w.share=!w.share;saveTeen();dirty.add('home');dirty.add('cal');pj();pl();}},ic('heart')),
        sure(h('button',{class:'tdel press','aria-label':delL(w.txt)},ic('trash'),h('span',{},t('del'))),()=>{TEEN.wins=TEEN.wins.filter(x=>x.id!==w.id);saveTeen();dirty.add('home');pj();pl();}))));
    const add=()=>{ const v=inp.value.trim(); if(!v){inp.focus();return;} TEEN.wins.push({id:uid('w'),day:todayKey(),txt:v,share}); saveTeen(); inp.value=dr.win=''; vib(); celebrate(); dirty.add('home'); dirty.add('cal'); pj(true); pl(); };
    inp.addEventListener('keydown',e=>{ if(e.key==='Enter'){e.preventDefault();add();} });
    pj(); pl();
    return [h('div',{class:'tjarw'},h('span',{class:'tlid','aria-hidden':'true'}),jar,count),h('p',{class:'bigq'},t('tWinQ')),inp,
      h('div',{class:'tideas'},...TEEN_WINS.map(x=>h('button',{class:'opt press',onclick:()=>{inp.value=dr.win=tx(x);inp.focus();}},tx(x)))),
      h('div',{class:'toggle',style:'margin-top:10px'},h('span',{style:'flex:1;font-size:.88rem'},t('tWinShare',pName())),sw),
      h('button',{class:'btn brand full',style:'margin-top:12px;min-height:48px',onclick:add},ic('star'),t('tWinAdd')),list];
  }
  // let a worry go: the words fly up into a small night sky and stay there as stars until the space closes; nothing is saved
  const wstars=[];
  function letgo(){
    const ta=h('textarea',{class:'inp',style:'min-height:96px',placeholder:t('twPh'),maxlength:'280','aria-label':t('twT')}); ta.value=dr.worry; ta.addEventListener('input',()=>{dr.worry=ta.value;});
    const sky=h('div',{class:'twsky','aria-hidden':'true'},...wstars.map(p=>h('i',{style:`left:${p[0]}%;top:${p[1]}%`})));
    const msg=h('p',{class:'twmsg',role:'status'}), card=h('div',{class:'twcard'});
    const go=()=>{ const v=ta.value.trim(); if(!v){ta.focus();return;}
      const c=card.getBoundingClientRect(), r=ta.getBoundingClientRect(), s=sky.getBoundingClientRect(), cs=getComputedStyle(ta), still=matchMedia('(prefers-reduced-motion: reduce)').matches;
      const fly=h('div',{class:'twfly',style:`left:${r.left-c.left}px;top:${r.top-c.top}px;width:${r.width}px;padding:${cs.padding};font:${cs.font};line-height:${cs.lineHeight}`});
      const words=v.split(/\s+/).slice(0,40); fly.append(...words.map(w=>h('span',{},w+' '))); card.append(fly); const ph=ta.placeholder; ta.placeholder=''; ta.value=dr.worry=''; msg.textContent=''; vib();
      [...fly.children].forEach((sp,i)=>{ const b=sp.getBoundingClientRect(), x=8+Math.random()*84, y=10+Math.random()*75; wstars.push([x,y]);
        sp.style.setProperty('--dx',(s.left+s.width*x/100-b.left-b.width/2)+'px'); sp.style.setProperty('--dy',(s.top+s.height*y/100-b.top-b.height/2)+'px');
        sp.style.setProperty('--rt',(Math.random()*80-40)+'deg'); sp.style.animationDelay=(still?0:i*70)+'ms';
        setTimeout(()=>sky.append(h('i',{class:'new',style:`left:${x}%;top:${y}%`})),still?0:i*70+1300); });
      setTimeout(()=>{ fly.remove(); ta.placeholder=ph; msg.textContent=t('twGone'); },still?50:words.length*70+1500); };
    card.append(sky,h('b',{class:'twt'},t('twT')),h('p',{class:'twsub'},t('twS')),ta,h('button',{class:'btn brand full',style:'margin-top:12px;min-height:48px',onclick:go},ic('wind'),t('twGo')),msg);
    return [card];
  }
  const paint=()=>{
    const k=todayKey(); const cur=TEEN.days[k];
    body.replaceChildren(hero(cur,cur&&MOOD_KEY[cur.mood]),letterCard(),seg(),h('div',{class:'tpane',role:'tabpanel'},...(tt==='notes'?notes():tt==='wins'?wins():tt==='letgo'?letgo():today(k,cur))));
  };
  /* run 34: a teen space left open past midnight moves to the new day, unless words are being typed */
  teenNewDay=()=>{ if(node.isConnected&&!editing&&![...node.querySelectorAll('textarea,input')].some(x=>x.value.trim())){ if(!msgNew()) dr.d=null; paint(); } };
  document.body.append(node); document.body.style.overflow='hidden'; paint(); shield(); holdFocus(node);
  requestAnimationFrame(()=>node.classList.add('on'));
}
function closeTeen(){ const n=$('#teenv'); if(!n) return; teenOpen=false; freeParent(); try{localStorage.removeItem(TMODEK);}catch(e){} n.classList.remove('on'); setTimeout(()=>n.remove(),250); document.body.style.overflow=stack.length?'hidden':''; n.inert=true; shield(); refreshAll(); }
let teenAsk=null;
function leaveTeen(){ if(pinSet()){ unlocked=false; showLock(); } else closeTeen(); }
function exitTeen(){ teenAsk?teenAsk():leaveTeen(); }

/* ============ conversation cards ============ */
function talkGame(g){
  /* packs of cards; each pack remembers which cards were seen (PLAY.talkSeen), so new cards come first. No goal, no count of days. */
  const sh=gameShell(g), C=['g3','g1','g2','g0','g4','g5']; let lv=0, i=0, seenN=0;
  const seen=PLAY.talkSeen=PLAY.talkSeen||{}, S=n=>seen[n]=seen[n]||[];
  const deck=n=>{ const s=S(n), all=TALK[n].map((_,k)=>k); return [...shuffle(all.filter(k=>!s.includes(k))),...shuffle(all.filter(k=>s.includes(k)))]; };
  /* favourites (I45): PLAY.talkFav holds "pack:card" ids the family starred (at most 60); the last tab shows them again */
  const F=TALK.length, favs=()=>PLAY.talkFav=(PLAY.talkFav||[]).filter(x=>{ const [n,k]=String(x).split(':').map(Number); return TALK[n]&&TALK[n][k]; });
  const isFav=(n,k)=>favs().includes(n+':'+k), toggleFav=(n,k)=>{ const id=n+':'+k, f=favs(); PLAY.talkFav=f.includes(id)?f.filter(x=>x!==id):[...f,id]; savePlay(); };
  const order=[...TALK.map((_,n)=>deck(n)),shuffle(favs())];
  const tabs=h('div',{class:'segs tpacks',role:'group','aria-label':t('talkT')});
  const stage=h('div',{class:'tstage'}); const info=h('p',{class:'sec',style:'text-align:center;font-size:.8rem;margin:10px 0 0'});
  const nextB=h('button',{class:'btn pri full'},t('next'));
  const paintTabs=()=>{ const nf=favs().length;
    tabs.replaceChildren(...TALK.map((_,n)=>{ const left=TALK[n].length-S(n).length;
      return h('button',{'aria-pressed':String(lv===n),style:'--seen:'+(S(n).length/TALK[n].length).toFixed(3),onclick:()=>{lv=n;i=0;order[n]=deck(n);show(1);}},
        h('i',{class:'tdot '+C[n%C.length],'aria-hidden':'true'}),h('span',{},t('lv'+(n+1))),left?h('em',{},t('newN',left)):null); }),
      nf||lv===F?h('button',{class:'tfavtab','aria-pressed':String(lv===F),onclick:()=>{lv=F;i=0;order[F]=shuffle(favs());show(1);}},ic('star'),h('span',{},t('favT')),nf?h('em',{},String(nf)):null):null);
    const cur=tabs.children[lv]; if(cur&&tabs.isConnected) cur.scrollIntoView({inline:'center',block:'nearest'}); };
  const show=dir=>{ let n=lv,k,fresh=false; const L=order[lv];
    if(lv===F){ if(!L.length){ stage.replaceChildren(h('p',{class:'tfavempty'},t('favEmpty'))); info.textContent=''; nextB.disabled=true; paintTabs(); return; } [n,k]=String(L[i%L.length]).split(':').map(Number); }
    else { k=L[i%L.length]; const s=S(lv); fresh=!s.includes(k); if(fresh){ s.push(k); savePlay(); } }
    nextB.disabled=false; const q=TALK[n][k];
    const star=h('button',{class:'tfav press','aria-pressed':String(isFav(n,k)),'aria-label':t('favAdd'),onpointerdown:e=>e.stopPropagation(),
      onclick:e=>{ e.stopPropagation(); toggleFav(n,k); const on=isFav(n,k); star.setAttribute('aria-pressed',String(on)); vib(); if(on){ star.classList.remove('pop'); void star.offsetWidth; star.classList.add('pop'); } paintTabs(); }},ic('star'));
    const card=h('div',{class:'tcard '+C[n%C.length]+(dir?' in':'')},star,h('small',{},t('lv'+(n+1))),h('p',{},tx(q)),ic('chat','',1.6));
    let x0=null; card.addEventListener('pointerdown',e=>{x0=e.clientX;card.setPointerCapture(e.pointerId);card.style.transition='none';});
    card.addEventListener('pointermove',e=>{ if(x0==null)return; const dx=e.clientX-x0; card.style.transform=`translateX(${dx}px) rotate(${dx/20}deg)`; });
    const up=e=>{ if(x0==null)return; const dx=e.type==='pointercancel'?0:e.clientX-x0 /* run 37: scrolling the page over the card is not a swipe */; x0=null; card.style.transition=''; if(Math.abs(dx)>80){ card.style.transform=`translateX(${dx>0?600:-600}px) rotate(${dx/10}deg)`; setTimeout(next,180);} else card.style.transform=''; };
    card.addEventListener('pointerup',up); card.addEventListener('pointercancel',up);
    const s=lv===F?null:S(lv);
    stage.replaceChildren(card); info.textContent=t('cardN',(i%L.length)+1,L.length)+' · '+(lv===F?t('favHint'):(!fresh&&s.length===L.length?t('seenAll'):t('swipeHint')));
    paintTabs(); };
  const next=()=>{ i++; seenN++; vib(); if(seenN===5){ const gift=closing('talk'); if(!PLAY.done.talk) celebrate(); PLAY.points+=25; PLAY.done.talk=1; savePlay(); if(gift) sheet(null,chapterGift(gift)); else toast(t('ptsPlus',25)); } show(1); };
  nextB.onclick=next;
  sh.body.replaceChildren(tabs,stage,info); sh.foot.replaceChildren(nextB); show(0);
}

/* ============ monthly recap story ============ */
function wrapStory(y,m){
  // the monthly story: an animated recap made only from the days logged in that month (pictures in js/month.js)
  const pre=`${y}-${pad(m+1)}-`; const ks=logged().filter(k=>k.startsWith(pre)).sort(); if(!ks.length) return null;
  const first=new Date(y,m,1), nd=new Date(y,m+1,0).getDate(), off=(first.getDay()+6)%7, lk=likes(), mon=d=>dfmt(d,{calendar:'gregory',month:'short'}).replace('.','');
  const name=dfmt(first,{calendar:'gregory',month:'long',year:'numeric'}), long=dfmt(first,{calendar:'gregory',month:'long'});
  const days=Array.from({length:nd},(_,i)=>{ const D=S.days[pre+pad(i+1)]; return hasDay(D)?{mood:MOOD_KEY[D.mood]||'',good:D.good.filter(Boolean).length}:null; });
  const mc={}; ks.forEach(k=>{const md=S.days[k].mood; if(md) mc[md]=(mc[md]||0)+1;}); const mlist=Object.entries(mc).sort((a,b)=>b[1]-a[1]); const top=mlist[0];
  const goods=ks.flatMap(k=>S.days[k].good.filter(Boolean).map(g=>[k,g])); const best=[...goods.filter(([k])=>lk.has(k)),...goods.filter(([k])=>!lk.has(k))].filter((x,i,a)=>a.findIndex(y=>y[1].toLowerCase()===x[1].toLowerCase())===i);
  const pc={}; ks.forEach(k=>{const a=S.days[k].applied; if(a) pc[a]=(pc[a]||0)+1;}); const tp=Object.entries(pc).sort((a,b)=>b[1]-a[1])[0];
  // what often came with the good days: a topic present on at least two good days and on more good days than hard ones
  const tg={}; ks.forEach(k=>{ const D=S.days[k], ok=GOOD_MOODS.includes(D.mood); new Set(D.tags||[]).forEach(x=>{ const o=tg[x]||(tg[x]={n:0,g:0}); o.n++; if(ok)o.g++; }); });
  const help=Object.entries(tg).filter(([x,o])=>TAGS[x]&&o.g>=2&&o.g*2>o.n).sort((a,b)=>b[1].g-a[1].g||a[1].n-b[1].n)[0];
  // a step forward, never a step back: shown only when this month has more good moments than the month before
  const pm=new Date(y,m-1,1), ppre=`${pm.getFullYear()}-${pad(pm.getMonth()+1)}-`, pks=logged().filter(k=>k.startsWith(ppre));
  const pg=pks.reduce((s,k)=>s+S.days[k].good.filter(Boolean).length,0), more=pks.length&&goods.length>pg?goods.length-pg:0;
  const tn=Object.keys(TEEN.days).filter(k=>k.startsWith(pre)).length; // only how many days, never what the teen wrote
  const c1=MV.col(top?MOOD_KEY[top[0]]:''), c2=MV.col(mlist[1]?MOOD_KEY[mlist[1][0]]:'calm');
  const sl=(k,txt,o)=>Object.assign({bg:'mvs',ab:[c1,c2],k,txt},o||{});
  const slides=[
    sl(t('wrapIntro'),name,{viz:()=>MV.grid(days,off),sub:t('mvIntroS'),dur:6500}),
    sl(name,t('wrapDays',ks.length),{viz:()=>MV.count(ks.length),sub:t('wrapGood',goods.length)}),
    sl(t('mvColors'),long,{viz:()=>MV.ribbon(days,mlist.map(([md,n])=>[MOOD_KEY[md],n])),sub:t('mvColorsS'),dur:7000})];
  if(top) slides.push(sl(t('wrapMood'),tv(MOOD_T,top[0]),{ab:[c1,c1],viz:()=>MV.orb(MOOD_KEY[top[0]]),sub:t('mvTimes',top[1])}));
  if(best.length) slides.push(sl(t('mvMoments'),'',{viz:()=>MV.bubbles(best.slice(0,3).map(([k,g],i,a)=>[g,fmt(k,{day:'numeric',month:'long'}),a.findIndex(x=>x[0]===k)===i&&S.days[k].why?t('whyL')+col()+' '+S.days[k].why:''])),dur:Math.max(8000,2500+80*best.slice(0,3).reduce((n,x)=>n+x[1].length,0))}));
  if(help) slides.push(sl(t('mvHelp'),tv(TAGS,help[0]),{ab:[MV.col('calm'),MV.col('hopeful')],viz:()=>MV.orb('calm'),sub:t('mvHelpN',help[1].g,help[1].n)}));
  if(more) slides.push(sl(t('mvStep'),t('mvMore',more),{viz:()=>MV.rise(pg,goods.length,mon(pm),mon(first))}));
  if(tn) slides.push(sl(t('mvTeenK',tName()),t('mvTeen',tName(),tn),{viz:()=>h('div',{class:'mvpair'},h('img',{src:avatar('teen'),alt:''}))}));
  if(tp) slides.push(sl(t('wrapPlan'),planLabel(tp[0]),{sub:t('appliedDays',tp[1])}));
  const txt=[t('wrapT',name),t('wrapDays',ks.length),t('wrapGood',goods.length),top?t('wrapMood')+col()+' '+tv(MOOD_T,top[0])+' ×'+top[1]:'',best.length?t('wrapBest')+col()+' '+best[0][1]:'',help?t('mvHelp')+col()+' '+tv(TAGS,help[0])+' ('+t('mvHelpN',help[1].g,help[1].n)+')':'',more?t('mvMore',more):'',tp?t('wrapPlan')+col()+' '+planLabel(tp[0]):''].filter(Boolean).join('\n');
  slides.push(sl(pName()+' & '+tName(),t('wrapEnd'),{viz:()=>h('div',{class:'mvpair'},h('img',{src:avatar('parent'),alt:''}),h('img',{src:avatar('teen'),alt:''})),btn:[t('wrapShare'),()=>{closeStory();shareText(t('wrapT',name),txt);}],dur:9000}));
  return {id:'wrap'+y+m,title:t('wrapT',long),c:'g5',icn:'sparkle',slides};
}
function shareText(title,txt){ sheet(title,h('div',{},h('pre',{class:'inp',style:'white-space:pre-wrap;font:inherit;min-height:0'},txt),
  h('div',{style:'display:grid;gap:8px;margin-top:12px'},h('a',{class:'btn pri full',href:wa(txt),target:'_blank',rel:'noopener'},ic('send'),t('sendWa')),h('button',{class:'btn full',onclick:()=>copyText(txt)},ic('copy'),t('copy'))))); }

/* ============ onboarding ============ */
function onboarding(){
  const a=h('input',{class:'inp',placeholder:t('parentName'),maxlength:'40'}); const b=h('input',{class:'inp',placeholder:t('teenName'),maxlength:'40'}); a.value=S.names.parent; b.value=S.names.teen;
  const oart=h('div',{class:'oart'}); const po=()=>oart.replaceChildren(LIVE.orb(),h('button',{class:'press',onclick:()=>openAvatar('parent',po)},pair(),h('small',{},t('avTap')))); po();
  const langs=h('div',{class:'segs'},...[['ar','العربية'],['fr','Français'],['en','English']].map(([v,l])=>h('button',{'aria-pressed':String(LANG===v),onclick:()=>{S.names.parent=a.value;S.names.teen=b.value; /* run 37: names typed before the language stay */ LANG=v;lsSetRaw(LANGK,v);applyLang();boot();}},l)));
  const go1=h('button',{class:'btn brand full',style:'min-height:48px;font-size:1rem',onclick:()=>{S.names.parent=a.value.trim();S.names.teen=b.value.trim();S.onboarded=true;S.startedOn=S.startedOn||todayKey();save();boot();}},t('start'));
  $('#app').replaceChildren(h('div',{class:'onb'},oart,h('h1',{},t('appName')),h('p',{},t('welcomeS')),langs,a,b,go1));
  $('#tabs').replaceChildren(); $('#tabs').hidden=true; document.body.classList.remove('navon');
}

/* ============ boot ============ */
function applyLang(){ const r=document.documentElement; r.lang=LANG; r.dir=LANG==='ar'?'rtl':'ltr'; document.title=t('appName')+' | '+t('tagline'); }
function applyTheme(){ const dark=THEME==='dark'||(THEME==='auto'&&matchMedia('(prefers-color-scheme: dark)').matches); document.documentElement.setAttribute('data-mode',dark?'dark':'light'); const m=$('meta[name="theme-color"]'); if(m)m.setAttribute('content',dark?'#05151B':'#E6EFF3'); }
try{ const mq=matchMedia('(prefers-color-scheme: dark)'); if(mq.addEventListener) mq.addEventListener('change',applyTheme); else mq.addListener(applyTheme); }catch(e){} // run 26: addListener for iOS before 14
let drafted=false;
function boot(){
  applyLang(); applyTheme(); shield();
  if(!S.onboarded){ onboarding(); return; }
  $('#tabs').hidden=false; document.body.classList.add('navon'); // run 26: the wide layout makes room for the side menu by this class (no :has, which older browsers skip)
  $('#app').replaceChildren(h('header',{class:'top',id:'top'}),...VIEWS.map(v=>h('main',{class:'view',id:'v-'+v,hidden:v!==view?true:null})));
  VIEWS.forEach(v=>dirty.add(v)); render(view); renderTop(); renderTabs();
  if(!drafted){ drafted=true; openDraft(); }
  if(lsRaw('masahat_v3_teenmode')==='1') openTeen();
  if(pinSet()&&!unlocked) showLock();
}
STT.init().then(()=>{}); VN.init().then(()=>{ VIEWS.forEach(v=>dirty.add(v)); if(S.onboarded&&$('#v-'+view)){ const y=window.scrollY; render(view); window.scrollTo(0,y);} });
/* run 34: an app left open past midnight showed the day before ("How was today", the week, the ideas of the day); it now moves to the new day when nothing is open over the page */
let shownDay=todayKey();
const newDay=()=>{ if(document.hidden||todayKey()===shownDay||!S.onboarded||stack.length||SV) return; const was=shownDay; shownDay=todayKey();
  const [y,m]=was.split('-').map(Number); if(calY===y&&calM===m-1){ calY=+shownDay.slice(0,4); calM=+shownDay.slice(5,7)-1; }
  const at=window.scrollY; flushBox(); refreshAll(); window.scrollTo(0,at); if(teenOpen&&teenNewDay) teenNewDay(); };
document.addEventListener('visibilitychange',newDay); addEventListener('focus',newDay); setInterval(newDay,30000);
/* run 34: the games and family cards too follow a change made in a second window, so the older window does not write over it */
window.addEventListener('storage',e=>{ if(e.key===PLAYK&&e.newValue&&!stack.length&&!SV){ PLAY=Object.assign(PLAY,lsGet(PLAYK,{})); refreshAll(); } if(e.key===KEY){ S=fill(lsGet(KEY,null)); refreshAll(); } if(e.key===TEENK){ TEEN=loadTeen(); refreshAll(); } });
boot();
})();

