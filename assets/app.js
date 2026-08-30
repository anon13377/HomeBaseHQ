/* Home Base HQ — shared app logic: storage, weekly auto-reset, rendering, timer. */

const KEY = "hbhq-v3";

/* ---------- ISO week key, so the board wipes itself every Monday ---------- */
function isoWeekKey(d){
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  // Thursday of this week decides the year
  t.setUTCDate(t.getUTCDate() + 4 - (t.getUTCDay() || 7));
  const yStart = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
  const wk = Math.ceil(((t - yStart) / 86400000 + 1) / 7);
  return t.getUTCFullYear() + "-W" + String(wk).padStart(2, "0");
}
function mondayOf(d){
  const x = new Date(d);
  x.setDate(x.getDate() - ((x.getDay() + 6) % 7));
  x.setHours(0,0,0,0);
  return x;
}
function weekLabel(d){
  const mon = mondayOf(d), fri = new Date(mon); fri.setDate(fri.getDate() + 4);
  const f = x => x.toLocaleDateString(undefined, {month:"short", day:"numeric"});
  return f(mon) + " to " + f(fri);
}

/* ---------- storage with automatic weekly reset ---------- */
let store = {week:"", data:{}};
(function load(){
  try { store = JSON.parse(localStorage.getItem(KEY)) || {week:"", data:{}}; } catch(e){}
  if(!store.data) store.data = {};
  const now = isoWeekKey(new Date());
  if(store.week !== now){          // new week: wipe the board, keep nothing
    store = {week: now, data:{}};
    save();
  }
})();
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(store)); }catch(e){} }
const S = {
  get: k => !!store.data[k],
  set: (k,v) => { if(v) store.data[k]=1; else delete store.data[k]; save(); },
  toggle: k => { S.set(k, !S.get(k)); return S.get(k); }
};
function resetWeek(msg){
  if(!confirm(msg || "Clear every checkbox for the whole week?")) return;
  store = {week: isoWeekKey(new Date()), data:{}};
  save();
  location.reload();
}

/* ---------- points ---------- */
function scores(){
  let e = 0, m = 0;
  DAYS.forEach(d=>{
    if(S.get(d.id+"-e1-self")) e += 20;   // E: points land on Self check
    if(S.get(d.id+"-e2-self")) e += 20;
    if(S.get(d.id+"-m1-ver"))  m += 20;   // M: points land on Verified
    if(S.get(d.id+"-m2-ver"))  m += 20;
    if(S.get(d.id+"-kc")){ e += 10; m += 10; }
    (d.bonuses||[]).forEach(b=>{
      if(S.get(d.id+"-"+b.id)){
        if(b.kid === "team"){ e += b.pts; m += b.pts; }
        else if(b.kid === "e") e += b.pts;
        else m += b.pts;
      }
    });
  });
  return {e, m};
}
function dayProgress(d){
  const ids = []
    .concat(d.e.map((_,i)=>d.id+"-e1-"+i), d.e2.map((_,i)=>d.id+"-e2-"+i))
    .concat(d.m.map((_,i)=>d.id+"-m1-"+i), d.m2.map((_,i)=>d.id+"-m2-"+i));
  const done = ids.filter(S.get).length;
  return {done, total: ids.length, pct: ids.length ? Math.round(done/ids.length*100) : 0};
}

/* ---------- shared chrome ---------- */
const PAGES = [
  {href:"index.html",    label:"Home"},
  {href:"everyday.html", label:"Every Day"},
  {href:"mon.html",      label:"Mon"},
  {href:"tue.html",      label:"Tue"},
  {href:"wed.html",      label:"Wed"},
  {href:"thu.html",      label:"Thu"},
  {href:"fri.html",      label:"Fri"},
  {href:"mroom.html",    label:"M's Room 💜"},
  {href:"totedump.html", label:"Tote Dump 🎲"},
  {href:"method.html",   label:"How To Clean"},
  {href:"validate.html", label:"Checking It"},
  {href:"points.html",   label:"Points"},
  {href:"cards.html",    label:"Print 🖨️"}
];
function renderNav(current){
  document.write('<nav>' + PAGES.map(p =>
    '<a href="'+p.href+'"'+(p.href===current?' class="on"':'')+'>'+p.label+'</a>').join('') + '</nav>');
}
function renderScorebar(opts){
  opts = opts || {};
  const s = scores();
  const el = document.getElementById("scorebar");
  if(!el) return;
  el.innerHTML =
    '<span class="score e">E: <span id="scoreE">'+s.e+'</span> pts</span>' +
    '<span class="score m">M: <span id="scoreM">'+s.m+'</span> pts</span>' +
    '<span class="weekof">Week of <strong>'+weekLabel(new Date())+'</strong> · resets Monday</span>' +
    (opts.hideJump ? '' : '<button class="ghost" onclick="goToday()">Go to today</button>') +
    '<button class="ghost" onclick="resetWeek()">Clear the week</button>';
}
function refreshScores(){
  const s = scores();
  const e = document.getElementById("scoreE"), m = document.getElementById("scoreM");
  if(e) e.textContent = s.e;
  if(m) m.textContent = s.m;
}
function todayId(){
  return ({1:"mon",2:"tue",3:"wed",4:"thu",5:"fri"})[new Date().getDay()] || null;
}
function goToday(){ location.href = (todayId() || "mon") + ".html"; }

/* ---------- checkbox + verify rendering ---------- */
function chk(id, text, kid){
  return '<label class="chk '+kid+'"><input type="checkbox" data-id="'+id+'"'+
         (S.get(id)?' checked':'')+'><span>'+text+'</span></label>';
}
function verifyRow(mid, kid){
  return '<div class="verify">' +
    '<button class="vbtn'+(S.get(mid+'-self')?' on':'')+'" data-v="'+mid+'-self">Self ✓</button>' +
    '<button class="vbtn'+(S.get(mid+'-ver')?' von':'')+'" data-v="'+mid+'-ver">Verified ✓</button>' +
    '<span style="font-size:12px;color:#789">'+
      (kid==='m' ? 'M: points land on Verified' : 'E: points land on Self ✓') +
    '</span></div>';
}
function wireChecks(root){
  (root||document).querySelectorAll('input[type=checkbox][data-id]').forEach(cb=>{
    cb.addEventListener('change', ()=>{ S.set(cb.dataset.id, cb.checked); refreshScores(); refreshProg(); });
  });
  (root||document).querySelectorAll('.vbtn[data-v]').forEach(b=>{
    b.addEventListener('click', ()=>{
      const on = S.toggle(b.dataset.v);
      b.classList.toggle(b.dataset.v.endsWith('-ver') ? 'von' : 'on', on);
      refreshScores();
    });
  });
}
function refreshProg(){
  document.querySelectorAll('[data-prog]').forEach(el=>{
    const d = DAYS.find(x=>x.id===el.dataset.prog);
    if(!d) return;
    const p = dayProgress(d);
    const bar = el.querySelector('i'); if(bar) bar.style.width = p.pct+'%';
    const lbl = el.parentElement.querySelector('[data-progtext]');
    if(lbl) lbl.textContent = p.done+' of '+p.total+' done';
  });
}

/* ---------- render one full day page ---------- */
function renderDay(id){
  const d = DAYS.find(x=>x.id===id);
  const host = document.getElementById("day");
  if(!d || !host) return;

  let h = '';
  h += '<div class="alert" style="margin-top:0"><strong>'+d.rule+'</strong></div>';
  h += '<div class="grid2">';

  h += '<div class="kidcard e"><div class="kidname">E · MISSION 1 <span class="tag e">20 pts</span></div>';
  d.e.forEach((t,i)=> h += chk(d.id+'-e1-'+i, t, 'e'));
  h += verifyRow(d.id+'-e1','e');
  h += '<div class="kidname" style="margin-top:16px">E · MISSION 2 <span class="tag e">20 pts</span></div>';
  h += '<div style="font-size:13.5px;color:#567;margin-bottom:4px">'+d.e2t+'</div>';
  d.e2.forEach((t,i)=> h += chk(d.id+'-e2-'+i, t, 'e'));
  h += verifyRow(d.id+'-e2','e');
  h += '</div>';

  h += '<div class="kidcard m"><div class="kidname">M · MISSION 1 <span class="tag m">20 pts</span></div>';
  d.m.forEach((t,i)=> h += chk(d.id+'-m1-'+i, t, 'm'));
  h += verifyRow(d.id+'-m1','m');
  h += '<div class="kidname" style="margin-top:16px">M · MISSION 2 <span class="tag m">20 pts</span></div>';
  h += '<div style="font-size:13.5px;color:#567;margin-bottom:4px">'+d.m2t+'</div>';
  d.m2.forEach((t,i)=> h += chk(d.id+'-m2-'+i, t, 'm'));
  h += verifyRow(d.id+'-m2','m');
  h += '</div></div>';

  (d.notes||[]).forEach(n=>{
    h += '<div class="'+n.t+'"><strong>'+n.h+'</strong> '+n.b+'</div>';
  });

  h += '<div class="block"><div class="bhead"><span class="btitle">Every day, no matter what</span>'+
       '<span class="tag free">0 pts</span></div><div class="bbody">'+
       chk(d.id+'-door','🚪 M passed the Door Test today','m')+
       chk(d.id+'-kc','🍽️ Kitchen Shutdown done with no reminder (+10 each)','e')+
       '<div style="font-size:13px;color:#678;margin-top:8px">The full daily routine lives on '+
       '<a href="everyday.html">Every Day</a>.</div></div></div>';

  if(d.bonuses){
    h += '<div class="good"><strong>Friday bonuses</strong>';
    d.bonuses.forEach(b=> h += chk(d.id+'-'+b.id, b.label+' (+'+b.pts+(b.kid==='team'?' each':'')+')', 'm'));
    h += '</div>';
  }

  if(d.monthly){
    h += '<div class="alert"><span class="tag mon">MONTHLY</span> <strong>First Saturday:</strong> '+d.monthly+'</div>';
  }

  const i = DAYS.findIndex(x=>x.id===id);
  h += '<div class="daynav">' +
    (i>0 ? '<a class="reslink" href="'+DAYS[i-1].id+'.html" style="max-width:240px"><b>← '+DAYS[i-1].name+'</b><span>'+DAYS[i-1].zone+'</span></a>' : '<span></span>') +
    (i<DAYS.length-1 ? '<a class="reslink" href="'+DAYS[i+1].id+'.html" style="max-width:240px;text-align:right"><b>'+DAYS[i+1].name+' →</b><span>'+DAYS[i+1].zone+'</span></a>' : '<span></span>') +
    '</div>';

  host.innerHTML = h;
  wireChecks(host);
  refreshScores();
}

/* ---------- timer ---------- */
function initTimer(defaultMin){
  const clockEl = document.getElementById("clock");
  if(!clockEl) return;
  let total = (defaultMin||15)*60, left = total, handle = null, running = false;
  const btn = document.getElementById("tStart");
  const paint = ()=>{
    clockEl.textContent = String(Math.floor(left/60)).padStart(2,"0")+":"+String(left%60).padStart(2,"0");
    clockEl.classList.toggle("warn", left<=60 && left>0);
    clockEl.classList.toggle("done", left===0);
  };
  const stop = ()=>{ running=false; btn.textContent="Start"; if(handle){clearInterval(handle);handle=null;} };
  const tick = ()=>{
    if(left>0){ left--; paint(); }
    if(left===0){ stop(); beep(); clockEl.textContent="TIME!"; clockEl.classList.add("done"); }
  };
  btn.addEventListener("click", ()=>{
    if(running){ stop(); return; }
    if(left===0) left = total;
    running = true; btn.textContent = "Pause"; handle = setInterval(tick, 1000);
  });
  document.getElementById("tReset").addEventListener("click", ()=>{ stop(); left = total; paint(); });
  document.querySelectorAll("#presets button").forEach(b=>{
    b.addEventListener("click", ()=>{
      document.querySelectorAll("#presets button").forEach(x=>x.classList.remove("on"));
      b.classList.add("on"); stop(); total = parseInt(b.dataset.min,10)*60; left = total; paint();
    });
  });
  paint();
}
function beep(){
  try{
    const c = new (window.AudioContext||window.webkitAudioContext)();
    [0,.25,.5].forEach(t=>{
      const o=c.createOscillator(), g=c.createGain();
      o.connect(g); g.connect(c.destination);
      o.frequency.value=880; o.type="sine";
      g.gain.setValueAtTime(.001, c.currentTime+t);
      g.gain.exponentialRampToValueAtTime(.3, c.currentTime+t+.02);
      g.gain.exponentialRampToValueAtTime(.001, c.currentTime+t+.2);
      o.start(c.currentTime+t); o.stop(c.currentTime+t+.22);
    });
  }catch(e){}
}

/* ---------- tote spinner ---------- */
function spinTote(){
  const out = document.getElementById("spinOut");
  if(!out) return;
  let n = 0;
  const iv = setInterval(()=>{
    out.textContent = TOTES[Math.floor(Math.random()*TOTES.length)];
    if(++n > 16){ clearInterval(iv); out.textContent = "🎲 " + TOTES[Math.floor(Math.random()*TOTES.length)]; }
  }, 70);
}
