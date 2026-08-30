/* Home Base HQ. Shared app logic: storage, weekly auto-reset, who-filter, rendering, timer. */

const KEY = "hbhq-v4";
const WHO_KEY = "hbhq-who";      // survives the weekly wipe on purpose

/* ---------- Sunday-based week, so the board wipes itself every Sunday ----------
   The house week runs Sunday to Saturday. Missions are Mon-Fri inside it. */
function sundayOf(d){
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  x.setDate(x.getDate() - x.getDay());   // getDay(): 0 = Sunday
  return x;
}
function ymd(d){
  return d.getFullYear() + "-" + String(d.getMonth()+1).padStart(2,"0") + "-" + String(d.getDate()).padStart(2,"0");
}
function weekKey(d){ return "W" + ymd(sundayOf(d)); }
function weekLabel(d){
  const sun = sundayOf(d), sat = new Date(sun); sat.setDate(sat.getDate() + 6);
  const f = x => x.toLocaleDateString(undefined, {month:"short", day:"numeric"});
  return "Sun " + f(sun) + " to Sat " + f(sat);
}
/* which Sunday of its own month a date falls on: 1st, 2nd, 3rd, 4th or 5th */
function nthSundayOfMonth(d){
  const sun = sundayOf(d);
  return Math.floor((sun.getDate() - 1) / 7) + 1;
}
/* every Sunday in the month containing d, as Date objects */
function sundaysInMonth(d){
  const first = new Date(d.getFullYear(), d.getMonth(), 1);
  const out = [];
  const c = new Date(first);
  c.setDate(1 + ((7 - first.getDay()) % 7));   // first Sunday
  while(c.getMonth() === first.getMonth()){
    out.push(new Date(c));
    c.setDate(c.getDate() + 7);
  }
  return out;
}

/* ---------- storage with automatic weekly reset ---------- */
let store = {week:"", data:{}};
(function load(){
  try {
    const raw = JSON.parse(localStorage.getItem(KEY));
    if(raw && typeof raw === "object" && !Array.isArray(raw)) store = raw;
  } catch(e){}
  if(!store || typeof store !== "object") store = {week:"", data:{}};
  if(!store.data || typeof store.data !== "object") store.data = {};
  const now = weekKey(new Date());
  if(store.week !== now){ store = {week: now, data:{}}; save(); }
})();
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(store)); }catch(e){} }
const S = {
  get: k => !!store.data[k],
  set: (k,v) => { if(v) store.data[k]=1; else delete store.data[k]; save(); },
  toggle: k => { S.set(k, !S.get(k)); return S.get(k); }
};
function resetWeek(msg){
  if(!confirm(msg || "Clear every checkbox for the whole week?")) return;
  store = {week: weekKey(new Date()), data:{}};
  save();
  location.reload();
}

/* ---------- who is looking: both / E / M ---------- */
function getWho(){
  try { return localStorage.getItem(WHO_KEY) || "both"; } catch(e){ return "both"; }
}
function setWho(w){
  try { localStorage.setItem(WHO_KEY, w); } catch(e){}
  applyWho();
  document.querySelectorAll("[data-who]").forEach(b=>
    b.classList.toggle("on", b.dataset.who === w));
}
function applyWho(){
  const w = getWho();
  document.body.classList.toggle("only-e", w === "e");
  document.body.classList.toggle("only-m", w === "m");
}
function whoToggleHTML(){
  const w = getWho();
  return '<span class="whobar">' +
    '<button class="wbtn'+(w==="both"?" on":"")+'" data-who="both" onclick="setWho(\'both\')">Both</button>' +
    '<button class="wbtn e'+(w==="e"?" on":"")+'" data-who="e" onclick="setWho(\'e\')">E only</button>' +
    '<button class="wbtn m'+(w==="m"?" on":"")+'" data-who="m" onclick="setWho(\'m\')">M only</button>' +
    '</span>';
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
/* points earned on one specific day, same rules as scores() */
function dayScore(d){
  let e=0, m=0;
  if(S.get(d.id+"-e1-self")) e+=20;
  if(S.get(d.id+"-e2-self")) e+=20;
  if(S.get(d.id+"-m1-ver"))  m+=20;
  if(S.get(d.id+"-m2-ver"))  m+=20;
  if(S.get(d.id+"-kc")){ e+=10; m+=10; }
  (d.bonuses||[]).forEach(b=>{
    if(S.get(d.id+"-"+b.id)){
      if(b.kid==="team"){ e+=b.pts; m+=b.pts; }
      else if(b.kid==="e") e+=b.pts; else m+=b.pts;
    }
  });
  return {e, m};
}
/* the biggest score a given day can produce, for the "out of" column */
function dayMax(d){
  let e=40+10, m=40+10;
  (d.bonuses||[]).forEach(b=>{
    if(b.kid==="team"){ e+=b.pts; m+=b.pts; }
    else if(b.kid==="e") e+=b.pts; else m+=b.pts;
  });
  return {e, m};
}
function dayProgress(d){
  const w = getWho();
  let ids = [];
  if(w !== "m") ids = ids.concat(d.e.map((_,i)=>d.id+"-e1-"+i), d.e2.map((_,i)=>d.id+"-e2-"+i));
  if(w !== "e") ids = ids.concat(d.m.map((_,i)=>d.id+"-m1-"+i), d.m2.map((_,i)=>d.id+"-m2-"+i));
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
  {href:"doortest.html", label:"Door Test 🚪"},
  {href:"mroom.html",    label:"M's Room 💜"},
  {href:"totedump.html", label:"Tote Dump 🎲"},
  {href:"method.html",   label:"How To Clean"},
  {href:"validate.html", label:"Checking It"},
  {href:"monthly.html",  label:"Weekend + Monthly"},
  {href:"points.html",   label:"Points"},
  {href:"cards.html",    label:"Print 🖨️"}
];
const M_ONLY_PAGES = ["mroom.html","totedump.html","doortest.html"];
function renderNav(current){
  document.write('<nav>' + PAGES.map(p => {
    const cls = (p.href===current ? ' on' : '') + (M_ONLY_PAGES.indexOf(p.href) >= 0 ? ' mpage' : '');
    return '<a href="'+p.href+'"'+(cls?' class="'+cls.trim()+'"':'')+'>'+p.label+'</a>';
  }).join('') + '</nav>');
}
function renderScorebar(opts){
  opts = opts || {};
  const s = scores();
  const el = document.getElementById("scorebar");
  if(!el) return;
  el.innerHTML =
    '<span class="score e">E: <span id="scoreE">'+s.e+'</span> pts</span>' +
    '<span class="score m">M: <span id="scoreM">'+s.m+'</span> pts</span>' +
    whoToggleHTML() +
    '<span class="weekof">Week of <strong>'+weekLabel(new Date())+'</strong> · clears Sunday</span>' +
    (opts.hideJump ? '' : '<button class="ghost" onclick="goToday()">Go to today</button>') +
    '<button class="ghost" onclick="resetWeek()">Clear the week</button>';
  applyWho();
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
    const lbl = document.querySelector('[data-progtext="'+d.id+'"]');
    if(lbl) lbl.textContent = p.done+' of '+p.total+' done';
  });
}

/* ---------- render one full day page ---------- */
function renderDay(id){
  const d = DAYS.find(x=>x.id===id);
  const host = document.getElementById("day");
  if(!d || !host) return;

  let h = '';

  /* the room, right at the top */
  h += '<div class="roombanner"><span class="rlabel">TODAY\'S ROOM</span>' +
       '<span class="rname">'+d.zone+'</span>' +
       '<span class="rsub">'+d.room+'</span></div>';

  h += '<div class="alert" style="margin-top:0"><strong>'+d.rule+'</strong></div>';

  /* dishwasher alternation for this day */
  h += '<div class="dishbar"><b>🍽️ Dishwasher today:</b> ' +
       '<span class="tag e">E</span> unloads the <b>'+d.dish.am.e+'</b> this morning, ' +
       'loads the <b>'+d.dish.pm.e+'</b> after dinner. &nbsp; ' +
       '<span class="tag m">M</span> unloads the <b>'+d.dish.am.m+'</b> this morning, ' +
       'loads the <b>'+d.dish.pm.m+'</b> after dinner.</div>';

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
       '<div class="onlym">'+chk(d.id+'-door','🚪 M passed the <a href="doortest.html">Door Test</a> today','m')+'</div>'+
       chk(d.id+'-kc','🍽️ Kitchen Shutdown done with no reminder (+10 each)','e')+
       '<div style="font-size:13px;color:#678;margin-top:8px">The full daily routine lives on '+
       '<a href="everyday.html">Every Day</a>.</div></div></div>';

  if(d.bonuses){
    h += '<div class="good"><strong>Friday bonuses</strong>';
    d.bonuses.forEach(b=>{
      const wrap = (b.kid === 'team') ? '' : 'only' + b.kid;
      const row  = chk(d.id+'-'+b.id, b.label+' (+'+b.pts+(b.kid==='team'?' each':'')+')', b.kid==='e'?'e':'m');
      h += wrap ? '<div class="'+wrap+'">'+row+'</div>' : row;
    });
    h += '</div>';
  }

  const i = DAYS.findIndex(x=>x.id===id);
  h += '<div class="daynav">' +
    (i>0 ? '<a class="reslink" href="'+DAYS[i-1].id+'.html" style="max-width:250px"><b>← '+DAYS[i-1].name+'</b><span>'+DAYS[i-1].zone+'</span></a>' : '<span></span>') +
    (i<DAYS.length-1 ? '<a class="reslink" href="'+DAYS[i+1].id+'.html" style="max-width:250px;text-align:right"><b>'+DAYS[i+1].name+' →</b><span>'+DAYS[i+1].zone+'</span></a>' : '<span></span>') +
    '</div>';

  host.innerHTML = h;
  wireChecks(host);
  refreshScores();
  applyWho();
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
