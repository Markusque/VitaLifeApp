'use strict';
/* ============================================================
   SCHERMATE
   ============================================================ */
const $=s=>document.querySelector(s);
const IC={
 spark:'<path d="M12 2.5l2.2 6.3 6.3 2.2-6.3 2.2L12 19.5l-2.2-6.3L3.5 11l6.3-2.2z"/>',
 bell:'<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>',
 calendar:'<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
 clock:'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
 chat:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
 check:'<polyline points="20 6 9 17 4 12"/>',
 checksq:'<polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
 dots:'<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
 users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
 user:'<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
 userplus:'<path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/>',
 mic:'<path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/>',
 send:'<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
 clip:'<path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/>',
 camera:'<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
 file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
 doc:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>',
 right:'<polyline points="9 18 15 12 9 6"/>',left:'<polyline points="15 18 9 12 15 6"/>',
 down:'<polyline points="6 9 12 15 18 9"/>',up:'<polyline points="18 15 12 9 6 15"/>',
 plus:'<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
 x:'<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
 alert:'<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
 search:'<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
 pin:'<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
 nav:'<polygon points="3 11 22 2 13 21 11 13 3 11"/>',
 phone:'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
 eye:'<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
 eyeoff:'<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>',
 lock:'<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
 link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
 tool:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
 box:'<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/>',
 truck:'<rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
 euro:'<path d="M18 7a7 7 0 1 0 0 10"/><line x1="3" y1="10" x2="14" y2="10"/><line x1="3" y1="14" x2="14" y2="14"/>',
 shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
 activity:'<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>',
 image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/>',
 home:'<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
 sun:'<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>',
 sliders:'<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
 grid:'<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>',
 scan:'<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><line x1="7" y1="12" x2="17" y2="12"/>',
 play:'<polygon points="6 4 20 12 6 20 6 4"/>',
 list:'<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>',
 mega:'<path d="M3 11v2a1 1 0 0 0 1 1h3l7 4V6L7 10H4a1 1 0 0 0-1 1z"/><path d="M18 8a5 5 0 0 1 0 8"/>',
 chart:'<line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/>',
 mail:'<path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><polyline points="22,6 12,13 2,6"/>',
 edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/>',
 refresh:'<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>',
 globe:'<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>'
};
function ic(n,s,sp){s=s||20;return `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="${n==='spark'?'currentColor':'none'}" stroke="currentColor" stroke-width="${sp||2}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]||''}</svg>`}
const av=(id,s)=>{s=s||30;const p=P[id];return `<span class="av" title="${esc(p.n)}" style="width:${s}px;height:${s}px;background:${p.c};font-size:${Math.round(s*.37)}px">${p.i}</span>`};
const avs=(ids,s)=>`<span class="avs">${ids.map(i=>av(i,s||26)).join('')}</span>`;
const names=ids=>ids.map(i=>P[i].f).join(' + ');
const fmtH=x=>Number.isInteger(x)?String(x):x.toFixed(1).replace('.',',');
const cur=()=>STATE.stack[STATE.stack.length-1];
const initials=n=>n.split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0]).join('').toUpperCase();

/* ---------- navigazione / struttura ---------- */
const TITLES={oggi:'Oggi',chat:'Chat',task:'Task',agenda:'Agenda',altro:'Altro',clienti:'Clienti',interventi:'Interventi',team:'Team',audit:'Attività AI',pers:'Personalizza app'};
const viewTitle=f=>{
  if(f.v==='chatDetail')return chatById(f.id).n;
  if(f.v==='taskDetail')return 'Task';
  if(f.v==='subDetail')return 'Subtask';
  if(f.v==='intDetail')return 'Intervento';
  if(f.v==='clienteDetail')return 'Contatto';
  if(f.v==='soon')return MODS[f.id].n;
  return TITLES[f.v]||'Indietro';
};
const barMods=()=>STATE.mods.filter(m=>m.on&&!MODS[m.id].soon&&!locked(m.id)).slice(0,4).map(m=>m.id);
const activeTab=()=>{const r=STATE.stack[0].v;return barMods().includes(r)?r:'altro'};
const unreadAll=()=>chats.filter(chatVisible).reduce((a,c)=>a+(c.unread||0),0);
const unreadCl=()=>chats.filter(c=>c.k==='cl'&&chatVisible(c)).reduce((a,c)=>a+(c.unread||0),0);
const unreadTm=()=>chats.filter(c=>c.k==='tm'&&chatVisible(c)).reduce((a,c)=>a+(c.unread||0),0);

function buildNotifs(){
  const r=role(),L=[];
  if(r!=='tecnico'){
    const c1=chatById('c1');
    if(c1.unread)L.push({k:'n1',ic:'chat',t:'Nuovo messaggio da Giorgio Rossi',s:'«Potete passare domani pomeriggio?»',a:'chat:c1'});
    const cf=ints.filter(i=>intConflicts(i).length&&intStatus(i)==='Da riassegnare');
    if(cf.length)L.push({k:'n2',ic:'sun',c:'wn',t:'Conflitto per ferie',s:`${P[cf[0].p[0]].f} non è disponibile per «${cf[0].t}» di domani`,a:'int:'+cf[0].id});
    L.push({k:'n3',ic:'clock',c:'wn',t:'Attività in scadenza',s:`${dueSoon().length} attività scadono oggi o domani`,a:'tab:task'});
  } else {
    L.push({k:'n4',ic:'check',t:'Nuova subtask assegnata',s:'Marco ti ha assegnato «Fotografare quadro finale»',a:'sub:t3:s4'});
    L.push({k:'n5',ic:'clock',c:'wn',t:'Scade alle 13:00',s:'«Preparare materiale» · mancano cavo 6 mm ed etichette',a:'sub:t1:s3'});
  }
  if(chatById('g0').unread&&chatVisible(chatById('g0')))L.push({k:'n6',ic:'mega',t:'Annuncio dal titolare',s:'Da domani Paolo è in ferie…',a:'chat:g0'});
  return L.filter(n=>!STATE.readNotif[n.k]);
}
const dueSoon=()=>tasks.filter(t=>!tDone(t)&&['orange','red'].includes(sev(t.d,t.tm)));

/* ---------- render principale ---------- */
let lastKey='',lastAI='';
function render(){
  const v=cur(),m=$('#main'),st=m.scrollTop;
  $('#topbar').innerHTML=topbar();
  m.className='main'+(v.v==='chatDetail'?' nopad':'');
  m.innerHTML=body();
  const key=JSON.stringify(v)+STATE.me;
  m.scrollTop=key!==lastKey?0:st;lastKey=key;
  renderAI();renderTabs();
  if(v.v==='chatDetail'){const ms=$('#msgs');if(ms)ms.scrollTop=ms.scrollHeight}
}
function body(){
  const v=cur();
  switch(v.v){
    case 'oggi':return vOggi();
    case 'chat':return vChatList();
    case 'chatDetail':return vChatDetail();
    case 'task':return vTask();
    case 'taskDetail':return vTaskDetail();
    case 'subDetail':return vSubDetail();
    case 'agenda':return vAgenda();
    case 'altro':return vAltro();
    case 'clienti':return vClienti();
    case 'clienteDetail':return vClienteDetail();
    case 'interventi':return vInterventi();
    case 'intDetail':return vIntDetail();
    case 'team':return vTeam();
    case 'audit':return vAudit();
    case 'pers':return vPers();
    case 'soon':return vSoon();
  }
  return '';
}
function topbar(){
  const v=cur(),root=STATE.stack.length===1;
  const nn=buildNotifs().length;
  const right=`<button class="ib" data-a="bell" aria-label="Notifiche">${ic('bell')}${nn?'<i class="dot"></i>':''}</button><button class="avb" data-a="roles" aria-label="Cambia profilo">${av(STATE.me,34)}</button>`;
  if(v.v==='chatDetail'){
    const c=chatById(v.id);
    return `<div class="chhead"><button class="back" data-a="back" aria-label="Indietro">${ic('left',22)}</button>${chAvatar(c,40)}<div class="g"><b>${esc(c.n)}</b><span class="mu sm">${esc(c.sub)}</span></div><button class="aib" data-a="chAI">${ic('spark',15)} AI</button></div>`;
  }
  if(v.v==='oggi')return `<div class="tb"><button class="co" data-a="spaces"><span>${ic('spark',22)}</span>ElettroService${ic('down',15)}</button><span class="demo">DEMO</span><span class="sp"></span>${right}</div>`;
  if(root)return `<div class="tb"><h2>${esc(TITLES[v.v]||MODS[v.id]&&MODS[v.id].n||'')}${v.v==='soon'?esc(MODS[v.id].n):''}</h2>${right}</div>`;
  const prev=STATE.stack[STATE.stack.length-2];
  const aiBtn=['taskDetail','subDetail','intDetail'].includes(v.v)?`<button class="aib" data-a="aiCtx">${ic('spark',15)} AI</button>`:'';
  return `<div class="tb"><button class="back" data-a="back">${ic('left',20)}<span>${esc(viewTitle(prev))}</span></button><span class="sp"></span>${aiBtn}</div>`;
}
function renderTabs(){
  const t=$('#tabs'),v=cur().v;
  t.style.display=v==='chatDetail'?'none':'';
  const act=activeTab(),bar=barMods();
  const b=id=>{
    const m=MODS[id],badge=id==='chat'&&unreadAll()?`<span class="bd">${unreadAll()}</span>`:'';
    return `<button class="${act===id?'on':''}" data-a="tab" data-v="${id}">${ic(m.ic,22)}${badge}<span>${m.n}</span></button>`;
  };
  t.innerHTML=bar.map(b).join('')+`<button class="${act==='altro'?'on':''}" data-a="tab" data-v="altro">${ic('dots',22)}<span>Altro</span></button>`;
}
function renderAI(){
  const el=$('#aibar'),v=cur().v;
  if(v==='chatDetail'){el.style.display='none';lastAI='';return}
  el.style.display='';
  const key=v+(v==='oggi'?STATE.me:'');
  if(key===lastAI)return;lastAI=key;
  const chips=v==='oggi'?(role()==='tecnico'?['Cosa manca per Preparare materiale?','Mostrami le mie attività di oggi']:["Chi può fare l'intervento Rossi domani?",'Riorganizza le attività di Paolo','Cosa rischiamo di non completare oggi?']):[];
  el.innerHTML=(chips.length?`<div class="aichips">${chips.map(c=>`<button class="aichip" type="button" data-a="aiChip" data-q="${esc(c)}">${esc(c)}</button>`).join('')}</div>`:'')+
  `<form class="aiin" id="aiform"><span class="s" style="color:var(--p)">${ic('spark',20)}</span><input id="aiq" placeholder="Scrivi o detta una richiesta…" maxlength="140" autocomplete="off" aria-label="Chiedi all'assistente AI"><button type="button" class="rb lt" data-a="aiMic" aria-label="Detta a voce">${ic('mic',18)}</button><button class="rb" aria-label="Invia">${ic('send',16)}</button></form>`;
}

/* ---------- componenti ---------- */
function dueHTML(d,tm,done,pre){
  if(done)return `<span class="due green">${ic('check',14)} Completata</span>`;
  const s=sev(d,tm);
  return `<span class="due ${s}">${ic('clock',14)} ${s==='red'?'Scaduta · ':(pre||'')}${dueTxt(d,tm)}</span>`;
}
const intCls={'Confermato':'ok','Completato':'gr','In corso':'wn','Programmato':'','Da riassegnare':'er'};
function chAvatar(c,s){
  s=s||46;
  if(c.ic)return `<span class="chav sq" style="background:${c.col};width:${s}px;height:${s}px">${ic(c.ic,Math.round(s*.46))}</span>`;
  return `<span class="chav ${c.k==='cl'?'':'sq'}" style="background:${c.col};width:${s}px;height:${s}px;font-size:${Math.round(s*.33)}px">${c.ini}</span>`;
}
function tStatusPill(t){
  if(tDone(t))return `<span class="pill ok">Completata</span>`;
  if(tpct(t)===0)return `<span class="pill gr">Da fare</span>`;
  return `<span class="pill wn">In corso</span>`;
}
function tCard(t){
  const p=tpct(t),done=tDone(t),conf=taskConflicts(t).length;
  const sd=t.subs.filter(s=>spct(s)>=100).length;
  const only=!t.p.includes(STATE.me)&&t.subs.some(s=>s.p.includes(STATE.me));
  return `<button class="card tap" data-a="openTask" data-id="${t.id}">
    <div class="row"><span class="lbl g">${esc(t.cx)}</span>${conf?`<span class="pill er">${ic('alert',12)} Conflitto</span>`:tStatusPill(t)}</div>
    <div class="row" style="margin-top:6px"><span class="ttl g" style="font-size:16px">${esc(t.t)}</span><b class="pct">${p}%</b></div>
    <div class="bar ${done?'ok':''}" style="margin:9px 0"><i style="width:${p}%"></i></div>
    <div class="row wr">${dueHTML(t.d,t.tm,done)}${only?'<span class="pill gr">Hai una subtask</span>':''}<span class="g"></span>${avs(t.p,26)}</div>
    <div class="meta" style="margin-top:9px"><span>${ic('checksq',13)} ${sd}/${t.subs.length} subtask</span><span>${ic('chat',13)} ${allCom(t).length}</span><span>${ic('clip',13)} ${allFiles(t).length}</span><span>Resp. ${P[t.resp].f}</span></div>
  </button>`;
}
function iCard(i){
  const s=intStatus(i);
  return `<button class="card tap" data-a="openInt" data-id="${i.id}">
    <div class="row"><span class="meta g"><span>${ic('clock',13)} ${fh(i.s)} – ${fh(i.e)}</span></span><span class="pill ${intCls[s]||''}">${s}</span></div>
    <div class="ttl" style="margin:6px 0 2px;font-size:15.5px">${esc(i.t)}</div>
    <div class="mu">${esc(i.cl)} · ${esc(i.ad)}</div>
    <div class="row" style="margin-top:9px">${avs(i.p,26)}<span class="mu sm">${names(i.p)}</span></div>
  </button>`;
}
function subCard(t,s){
  const p=spct(s);
  return `<button class="card tap" data-a="openSub" data-tid="${t.id}" data-sid="${s.id}">
    <div class="row"><span class="ttl g" style="font-size:15.5px">${esc(s.t)}</span><span class="pill gr">Subtask</span></div>
    <div class="mu sm" style="margin:3px 0 6px">${esc(t.t)}</div>
    <div class="row"><div class="bar g"><i style="width:${p}%"></i></div><b class="pct">${p}%</b></div>
    <div class="row" style="margin-top:8px">${dueHTML(s.d,s.tm,p>=100,'Scade ')}<span class="g"></span>${avs(s.p,24)}</div>
    <div class="meta" style="margin-top:8px"><span>${s.p.length} assegnatari</span><span>${s.files.filter(f=>f.k==='photo').length} foto</span><span>${s.files.filter(f=>f.k==='doc').length} documenti</span><span>${s.com.length} commenti</span></div>
  </button>`;
}
const sec=(h,link)=>`<div class="sec"><h3>${h}</h3>${link||''}</div>`;
const lnk=(t,a,x)=>`<button data-a="${a}" ${x||''}>${t}${ic('right',14)}</button>`;

/* ---------- OGGI ---------- */
function vOggi(){
  const me=STATE.me,r=role();
  const todayInts=ints.filter(i=>i.d===0&&(r!=='tecnico'||i.p.includes(me)));
  const openSubs=[];tasks.forEach(t=>t.subs.forEach(s=>{if(spct(s)<100&&s.d>=0)openSubs.push({t,s})}));
  const mineSubs=openSubs.filter(x=>x.s.p.includes(me));
  const soon=dueSoon();
  let tiles;
  if(r==='tecnico'){
    tiles=[['b1','calendar',todayInts.length,'I miei interventi','interventi'],['b2','checksq',tasks.filter(t=>mineTask(t,me)&&!tDone(t)).length,'Le mie task','task'],['b3','clock',mineSubs.filter(x=>['orange','red'].includes(sev(x.s.d,x.s.tm))).length,'Subtask in scadenza','task'],['b1','chat',unreadTm(),'Messaggi team','chat']];
  } else {
    tiles=[['b1','calendar',todayInts.length,'Interventi oggi','agenda'],['b2','users',TECH.filter(p=>stt(p,0)!=='ferie').length,'Tecnici disponibili','team'],['b3','clock',soon.length,'Attività in scadenza','task'],['b1','chat',chats.filter(c=>c.k==='cl'&&chatVisible(c)&&c.unread>0).length,'Richieste clienti','chat']];
  }
  const tileH=tiles.map(t=>`<button class="tile" data-a="tab" data-v="${t[4]}"><span class="ti ${t[0]}">${ic(t[1],20)}</span><span><b>${t[2]}</b><span class="t">${t[3]}</span></span></button>`).join('');
  /* scheda AI */
  let ai='';
  const cf=ints.filter(i=>intStatus(i)==='Da riassegnare');
  if(r==='tecnico'){
    ai=`<div class="aicard"><div class="hd">${ic('spark',20)} Il tuo assistente AI</div><p>«Preparare materiale» scade oggi alle 13:00. Mancano ancora cavo 6 mm ed etichette.</p><p style="margin-top:3px">Nel vocale delle 11:52 hai detto che li ritiri in magazzino.</p><div class="row" style="margin-top:11px"><button class="btn" data-a="openSub" data-tid="t1" data-sid="s3">Apri subtask</button><button class="btn sec2" data-a="aiSub" data-tid="t1" data-sid="s3">Cosa manca?</button></div></div>`;
  } else if(cf.length){
    const i=cf[0],who=P[i.p.find(p=>stt(p,i.d)==='ferie')],sb=substitute(i,i.p);
    ai=`<div class="aicard"><div class="hd">${ic('spark',20)} Il tuo assistente AI</div><p>${who.f} sarà in ferie ${i.d===1?'domani':DAYS[i.d].f}. ${cf.length>1?cf.length+' interventi richiedono':'Un intervento richiede'} un sostituto.</p>${sb.best?`<p style="margin-top:3px">${P[sb.best].f} ha uno slot disponibile.</p>`:''}<div class="row" style="margin-top:11px"><button class="btn" data-a="subst" data-id="${i.id}">Valuta sostituzione</button><button class="btn sec2" data-a="openInt" data-id="${i.id}">Dettagli</button></div></div>`;
  } else if(unreadCl()){
    ai=`<div class="aicard"><div class="hd">${ic('spark',20)} Il tuo assistente AI</div><p>Giorgio Rossi chiede un controllo per domani pomeriggio. Posso preparare intervento, tecnico e risposta.</p><div class="row" style="margin-top:11px"><button class="btn" data-a="aiDo" data-k="intervento" data-c="c1">Prepara intervento</button><button class="btn sec2" data-a="openChat" data-id="c1">Apri chat</button></div></div>`;
  } else {
    ai=`<div class="aicard"><div class="hd">${ic('spark',20)} Il tuo assistente AI</div><p>Tutto sotto controllo: nessun conflitto di ferie e nessuna richiesta in sospeso.</p></div>`;
  }
  /* prossimo intervento */
  const cand=ints.filter(i=>(i.d>0||(i.d===0&&i.s*60>=STATE.now))&&(r!=='tecnico'||i.p.includes(me))&&i.st!=='Completato').sort((a,b)=>a.d-b.d||a.s-b.s)[0];
  const next=cand?`<div class="card" style="padding:0"><button class="tap" style="width:100%;text-align:left;padding:14px 14px 10px" data-a="openInt" data-id="${cand.id}">
    <div class="row"><span class="meta g"><span>${ic('calendar',15)} ${cand.d===0?'':(cand.d===1?'Domani · ':DAYS[cand.d].s+' · ')}${fh(cand.s)} – ${fh(cand.e)}</span></span><span class="pill ${intCls[intStatus(cand)]||''}">${intStatus(cand)}</span></div>
    <div class="ttl" style="font-size:17px;margin:7px 0 2px">${esc(cand.t)}</div><div class="mu">${esc(cand.cl)} · ${esc(cand.ad)}</div>
    <div class="row" style="margin-top:10px">${avs(cand.p,28)}<span class="mu">${names(cand.p).replace(' + ',' e ')}</span></div></button>
    <div class="row" style="border-top:1px solid var(--ln);padding:10px 14px"><button class="row g" style="color:var(--p);font-weight:700" data-a="navTo" data-id="${cand.id}">${ic('nav',16)} Apri intervento</button>${ic('right',16)}</div></div>`:`<div class="card empty">Nessun intervento in programma.</div>`;
  /* attività da seguire */
  const watch=(r==='tecnico'?mineSubs:openSubs).sort((a,b)=>(a.s.d*1440+toMin(a.s.tm))-(b.s.d*1440+toMin(b.s.tm))).slice(0,2);
  const watchH=watch.map(x=>{const s=x.s,p=spct(s);return `<button class="card tap" data-a="openSub" data-tid="${x.t.id}" data-sid="${s.id}">
    <div class="row"><span class="check" style="border-radius:8px;width:24px;height:24px"></span><div class="g"><div class="ttl">${esc(s.t)}</div><div class="mu sm">${esc(x.t.cx.startsWith('Intervento')?x.t.t.replace('Installazione nuovo quadro','Impianto negozio Rossi'):x.t.t)}</div></div></div>
    <div class="row" style="margin:9px 0 6px"><div class="bar g"><i style="width:${p}%"></i></div><b class="pct" style="font-size:13px">${p}%</b></div>
    ${dueHTML(s.d,s.tm,false,'Scade ')}
    <div class="row" style="margin-top:9px">${avs(s.p,24)}<span class="meta"><span>${s.p.length} assegnatari</span><span>${s.files.filter(f=>f.k==='photo').length} foto</span><span>${s.files.filter(f=>f.k==='doc').length} documenti</span><span>${s.com.length} commenti</span></span></div></button>`}).join('');
  const g0=chatById('g0');
  const teamStrip=chatVisible(g0)&&r!=='tecnico'||r==='tecnico'?`<button class="card tap" data-a="openChat" data-id="g0"><div class="row"><span class="ico" style="width:38px;height:38px;border-radius:12px;background:var(--ps);color:var(--p);display:grid;place-items:center">${ic('mega',19)}</span><div class="g"><div class="ttl">Chat del team${unreadTm()?` · ${unreadTm()} nuovi`:''}</div><div class="mu sm" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">Marco: Da domani Paolo è in ferie fino a venerdì 18…</div></div>${ic('right',16)}</div></button>`:'';
  return `<div class="stack">
    <div><h1 class="h1">Buongiorno, ${P[me].f}</h1><p class="mu" style="margin-top:2px">${r==='tecnico'?'Ecco la tua giornata':'Ecco la giornata del tuo team'} · ${DAYS[0].f}</p></div>
    <div class="tiles">${tileH}</div>${ai}
    ${sec('Prossimo intervento',lnk('Agenda','tab','data-v="agenda"'))}${next}
    ${sec('Attività da seguire',lnk('Tutte','tab','data-v="task"'))}${watchH||'<div class="card empty">Nessuna attività aperta.</div>'}
    ${teamStrip}
  </div>`;
}

/* ---------- CHAT ---------- */
function lastPreview(c){
  const ms=chatMsgs(c),m=ms[ms.length-1];if(!m)return 'Nessun messaggio';
  const who=m.f==='cl'?'':(m.f===STATE.me?'Tu: ':(c.k==='tm'&&m.f!=='sys'?P[m.f].f+': ':''));
  if(m.t==='voice')return who+'🎤 Messaggio vocale';
  if(m.t==='photo')return who+'📷 Foto';
  if(m.t==='card')return who+'Subtask: '+m.x;
  if(m.t==='doc')return who+'📄 '+m.x;
  if(m.t==='loc')return who+'📍 Posizione';
  return who+m.x;
}
function lastTime(c){const ms=chatMsgs(c),m=ms[ms.length-1];return m?m.w.replace(/^(Oggi|Ieri) /,'$1 '):''}
function vChatList(){
  const vis=chats.filter(chatVisible),cl=vis.filter(c=>c.k==='cl'),tm=vis.filter(c=>c.k==='tm');
  const list=STATE.chatSeg==='cl'?cl:tm;
  const row=c=>`<button class="li" data-a="openChat" data-id="${c.id}">${chAvatar(c)}<span class="g"><span class="row"><span class="ttl g" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(c.n)}</span><span class="mu sm">${esc(lastTime(c))}</span></span><span class="row" style="margin-top:2px"><span class="mu g" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:13px">${esc(lastPreview(c))}</span>${c.unread?`<span class="unr">${c.unread}</span>`:''}</span></span></button>`;
  return `<div class="stack">
    <div class="seg"><button class="${STATE.chatSeg==='cl'?'on':''}" data-a="chatSeg" data-k="cl">Clienti${unreadCl()?` · ${unreadCl()}`:''}</button><button class="${STATE.chatSeg==='tm'?'on':''}" data-a="chatSeg" data-k="tm">Team${unreadTm()?` · ${unreadTm()}`:''}</button></div>
    <div class="${STATE.chatSeg==='cl'?'warnbox':'okbox'}" style="${STATE.chatSeg==='cl'?'background:var(--wns);border-color:#f3d9ae;color:#8a5000':''}">${ic(STATE.chatSeg==='cl'?'eye':'lock',17)}<span>${STATE.chatSeg==='cl'?'Conversazioni con i clienti: i messaggi sono visibili al cliente.':'Chat interne del team: il cliente non le vede mai.'}</span></div>
    <div class="card chlist" style="padding:2px 14px">${list.length?list.map(row).join(''):'<div class="empty">Nessuna conversazione disponibile per il tuo profilo.</div>'}</div>
    ${STATE.chatSeg==='cl'?`<button class="btn sec2 full" data-a="invite">${ic('link',16)} Invita un cliente con link o QR</button>`:`<button class="btn sec2 full" data-a="newGroup">${ic('plus',16)} Nuovo gruppo o messaggio diretto</button>`}
  </div>`;
}
const WAVE=[8,14,10,20,12,16,22,9,15,19,11,17,8,13,18,10,14,21,9,12];
function msgHTML(m,c){
  if(m.t==='sys')return `<div class="sysm">${esc(m.x)}</div>`;
  if(m.t==='annc'){
    const rd=Object.keys(m.read||{}).length+(c.id==='g0'?1:0);
    const mine=m.read&&m.read[STATE.me];
    return `<div class="annc"><div class="row" style="color:var(--p);font-weight:800;font-size:12px">${ic('mega',15)} ANNUNCIO · ${P[m.f].f.toUpperCase()}<span class="g"></span><span class="mu">${m.w}</span></div><p style="margin:6px 0 9px;line-height:1.4">${esc(m.x)}</p><div class="row"><span class="mu sm g">Letto da ${rd} su 5</span>${m.f===STATE.me||mine?`<span class="pill ok">${ic('check',12)} Letto</span>`:`<button class="btn sm" data-a="readAnnc">Segna come letto</button>`}</div></div>`;
  }
  const me=m.f===STATE.me,nm=m.f==='cl'?c.n:P[m.f].n;
  let inner='';
  if(m.t==='photo')inner=`<div class="mphoto" style="background:${grad(m.s)}">${ic('image',36)}</div>${m.x?`<span style="font-size:13px">${esc(m.x)}</span>`:''}`;
  else if(m.t==='voice')inner=`<div class="voice"><span class="pl">${ic('play',14)}</span><span class="wave">${WAVE.map(h=>`<i style="height:${h}px"></i>`).join('')}</span><span style="font-size:12px;font-weight:700">${m.dur}</span></div>${m.tr?`<div class="trs">✨ Trascrizione: «${esc(m.tr)}»</div>`:''}`;
  else if(m.t==='card'){const s=findSub(m.tid,m.sid);inner=`<span style="font-size:12px;opacity:.8">Scheda collegata</span><button class="mcard" data-a="openSub" data-tid="${m.tid}" data-sid="${m.sid}"><span class="ico" style="width:34px;height:34px;border-radius:10px;background:var(--ps);color:var(--p);display:grid;place-items:center">${ic('checksq',17)}</span><span class="g"><b style="display:block;font-size:13.5px">${esc(s.t)}</b><span class="mu sm">${spct(s)}% · ${dueTxt(s.d,s.tm)}</span></span>${ic('right',15)}</button>`}
  else if(m.t==='doc')inner=`<button class="mcard" data-a="toast" data-m="Anteprima documento"><span class="ico" style="width:34px;height:34px;border-radius:10px;background:var(--ps);color:var(--p);display:grid;place-items:center">${ic('doc',17)}</span><span class="g"><b style="font-size:13px">${esc(m.x)}</b></span></button>`;
  else if(m.t==='loc')inner=`<div class="map">${ic('pin',30)}</div><span style="font-size:13px">${esc(m.x||'Posizione condivisa')}</span>`;
  else inner=esc(m.x).replace(/\n/g,'<br>');
  return `<div class="mg ${me?'me':''} ${STATE.newIds[m.w+m.x]?'new':''}"><span class="nm">${esc(nm)}</span>${inner}<span class="tm">${esc(m.w)}${me&&c.k==='cl'?' ✓✓':''}</span></div>`;
}
const msgsHTML=c=>chatMsgs(c).length?chatMsgs(c).map(m=>msgHTML(m,c)).join(''):'<div class="sysm">Nessun messaggio in questo argomento</div>';
function vChatDetail(){
  const c=chatById(cur().id);
  const topics=c.topics?`<div class="topicbar">${Object.keys(c.topics).map(t=>`<button class="chip ${c.topic===t?'on':''}" data-a="chTopic" data-t="${esc(t)}">${esc(t)}</button>`).join('')}<button class="chip" data-a="newTopic" style="color:var(--p);border-style:dashed">${ic('plus',13)} Argomento</button></div>`:'';
  const vis=c.k==='cl'?`<div class="vis cl">${ic('eye',14)} Messaggio visibile al cliente</div>`:`<div class="vis in">${ic('lock',14)} Solo interno · il cliente non vede questa chat</div>`;
  const canWrite=!c.annc||role()==='titolare';
  const comp=canWrite?`<div class="chcomp"><button class="rb lt" data-a="chAttach" aria-label="Allega">${ic('clip',18)}</button><textarea id="chin" rows="1" placeholder="${c.k==='cl'?'Scrivi al cliente…':'Scrivi al team…'}" aria-label="Messaggio"></textarea><button class="rb lt" data-a="chMic" aria-label="Messaggio vocale">${ic('mic',18)}</button><button class="rb" data-a="chSend" aria-label="Invia">${ic('send',16)}</button></div>`:`<div class="chcomp" style="justify-content:center;color:var(--mu);font-size:13px">${ic('lock',14)}&nbsp;Solo i responsabili possono scrivere negli annunci</div>`;
  return `${topics}${vis}<div class="msgs" id="msgs">${msgsHTML(c)}</div>${comp}`;
}

/* ---------- TASK ---------- */
function visibleTasks(){return tasks.filter(t=>role()==='tecnico'?mineTask(t,STATE.me):true)}
function vTask(){
  const f=STATE.taskFilter;
  const seg=`<div class="seg"><button class="${STATE.taskView==='tasks'?'on':''}" data-a="taskView" data-k="tasks">Task</button><button class="${STATE.taskView==='mine'?'on':''}" data-a="taskView" data-k="mine">Le mie attività</button></div>`;
  if(STATE.taskView==='mine')return `<div class="stack">${seg}${vMine()}</div>`;
  let list=visibleTasks();
  const late=list.filter(t=>!tDone(t)&&sev(t.d,t.tm)==='red').length;
  if(f==='today')list=list.filter(t=>!tDone(t)&&t.d===0);
  if(f==='late')list=list.filter(t=>!tDone(t)&&sev(t.d,t.tm)==='red');
  if(f==='done')list=list.filter(tDone);
  if(f==='all')list=list.filter(t=>!tDone(t)).concat(list.filter(tDone));
  const chip=(k,l)=>`<button class="chip ${f===k?'on':''}" data-a="taskFilter" data-k="${k}">${l}</button>`;
  return `<div class="stack">${seg}
    <div class="chips">${chip('all','Tutte')}${chip('today','Oggi')}${chip('late','In ritardo'+(late?` <span class="n">${late}</span>`:''))}${chip('done','Completate')}</div>
    ${list.length?list.map(tCard).join(''):`<div class="card empty">${f==='late'?'Nessuna attività in ritardo 🎉':'Nessuna attività in questa vista.'}</div>`}
    <button class="btn sec2 full" data-a="newTask">${ic('plus',16)} Nuova task</button></div>`;
}
function vMine(){
  const me=STATE.me,items=[];
  tasks.forEach(t=>{
    if(t.p.includes(me)&&!tDone(t))items.push({ty:'t',t,d:t.d,tm:t.tm});
    t.subs.forEach(s=>{if(s.p.includes(me)&&spct(s)<100)items.push({ty:'s',t,s,d:s.d,tm:s.tm})});
  });
  const done=[];tasks.forEach(t=>t.subs.forEach(s=>{if(s.p.includes(me)&&spct(s)>=100)done.push({t,s})}));
  const grp=(title,arr)=>arr.length?`${sec(title)}${arr.map(x=>x.ty==='t'?tCard(x.t):subCard(x.t,x.s)).join('')}`:'';
  const todayA=items.filter(x=>x.d===0),laterA=items.filter(x=>x.d>0);
  const n1=items.filter(x=>x.ty==='t').length,n2=items.filter(x=>x.ty==='s').length;
  return `<div class="infobox">${ic('user',17)}<span>Vista di <b>${esc(P[me].n)}</b>: ${n1} task e ${n2} subtask assegnate a te, anche se non sei assegnato alla task principale.</span></div>
   ${grp('Oggi',todayA)}${grp('Prossimi giorni',laterA)}
   ${done.length?`${sec('Completate')}<div class="card" style="padding:2px 14px">${done.map(x=>`<button class="li" data-a="openSub" data-tid="${x.t.id}" data-sid="${x.s.id}"><span class="check on">${ic('check',15)}</span><span class="g"><span class="ttl">${esc(x.s.t)}</span><span class="mu sm" style="display:block">${esc(x.t.t)}</span></span></button>`).join('')}</div>`:''}
   ${!items.length&&!done.length?'<div class="card empty">Nessuna attività assegnata.</div>':''}`;
}
/* controllo avanzamento (barra interattiva) */
function progCtl(o){
  const toggle=o.canAuto?`<div class="seg" style="width:152px"><button class="${o.auto?'on':''}" data-a="${o.kind}Mode" data-k="auto" ${o.ids}>Auto</button><button class="${!o.auto?'on':''}" data-a="${o.kind}Mode" data-k="man" ${o.ids}>Manuale</button></div>`:'';
  const bar=o.auto&&o.kind==='t'?`<button class="bar g" style="height:12px" data-a="taskTab" data-k="subs" aria-label="Vedi le subtask che determinano la percentuale"><i style="width:${o.pct}%"></i></button>`:`<div class="bar g" id="pbar" style="height:12px"><i style="width:${o.pct}%"></i></div>`;
  return `<div class="row" style="margin-top:14px"><span class="lbl g">Avanzamento</span>${toggle}</div>
   <div class="row" style="margin-top:8px">${bar}<b class="pct" id="pctv" style="font-size:18px">${o.pct}%</b></div>
   ${o.auto?`<p class="mu sm" style="margin-top:6px">${o.hint}</p>`:`<input type="range" min="0" max="100" step="5" value="${o.pct}" data-in="${o.kind}pct" ${o.ids} aria-label="Percentuale di completamento">`}`;
}
function whoBlock(resp,people,editAttr){
  return `<div class="sep"></div><div class="row"><div class="g"><div class="lbl">Responsabile</div><div class="row" style="margin-top:5px">${av(resp,28)}<b style="font-size:13.5px">${P[resp].n}</b></div></div><div class="g"><div class="lbl">Assegnati</div><div class="row" style="margin-top:5px">${avs(people,28)}</div></div><button class="btn sec2 sm" ${editAttr}>${ic('edit',13)} Modifica</button></div>`;
}
function vTaskDetail(){
  const t=findTask(cur().id),p=tpct(t),done=tDone(t),conf=taskConflicts(t);
  const sd=t.subs.filter(s=>spct(s)>=100).length;
  const tab=STATE.taskTab,nf=allFiles(t).length,nc=allCom(t).length;
  const tabs=`<div class="chips"><button class="chip ${tab==='subs'?'on':''}" data-a="taskTab" data-k="subs">Subtask · ${t.subs.length}</button><button class="chip ${tab==='files'?'on':''}" data-a="taskTab" data-k="files">Foto e documenti · ${nf}</button><button class="chip ${tab==='com'?'on':''}" data-a="taskTab" data-k="com">Commenti · ${nc}</button></div>`;
  let content='';
  if(tab==='subs')content=`<div class="card" style="padding:4px 14px 12px">${t.subs.map(s=>sRow(t,s)).join('')}<button class="btn sec2 full" style="margin-top:6px" data-a="addSub" data-tid="${t.id}">${ic('plus',16)} Aggiungi subtask</button></div>`;
  if(tab==='files')content=filesBlock(t,null);
  if(tab==='com')content=comBlock(t,null);
  return `<div class="stack">
   <section class="card">
    <div class="lbl">${esc(t.cx)}</div>
    <h3 style="font-size:20px;font-weight:800;margin:4px 0 9px">${esc(t.t)}</h3>
    <div class="row wr">${conf.length?`<span class="pill er">${ic('alert',12)} Conflitto</span>`:tStatusPill(t)}<span class="pill ${t.pr==='Alta'?'er':t.pr==='Media'?'yl':'gr'}">Priorità ${t.pr.toLowerCase()}</span>${dueHTML(t.d,t.tm,done)}</div>
    ${progCtl({kind:'t',pct:p,auto:t.mode==='auto'&&t.subs.length>0,canAuto:t.subs.length>0,ids:`data-tid="${t.id}"`,hint:`Calcolata da ${t.subs.length} subtask (${sd} completate). Tocca la barra per vederle.`})}
    ${whoBlock(t.resp,t.p,`data-a="assign" data-tid="${t.id}"`)}
    <div class="sep"></div><p style="font-size:13.5px;line-height:1.45">${esc(t.desc)}</p>
    ${t.est?`<p class="mu sm" style="margin-top:8px">${ic('clock',12)} Durata stimata: ${t.est}</p>`:''}
   </section>
   ${conf.length?`<div class="warnbox">${ic('alert',19)}<div class="g"><b>Conflitto di disponibilità</b><br>${conf.map(c=>`${P[c.p].f} non è disponibile per «${esc(c.s.t)}» (${dueTxt(c.s.d,c.s.tm)}): ferie ${ferieRange(c.p)}.`).join('<br>')}<div class="row" style="margin-top:9px"><button class="btn sm" data-a="fixTask" data-tid="${t.id}">${ic('spark',13)} Riassegna con AI</button></div></div></div>`:''}
   ${tabs}${content}
   <button class="aicard" style="text-align:left;width:100%" data-a="aiCtx"><div class="hd">${ic('spark',19)} AI di questa task</div><p class="mu">Riassumi avanzamento, trova criticità, genera subtask, scrivi agli assegnatari.</p></button>
  </div>`;
}
function sRow(t,s){
  const p=spct(s),done=p>=100,conf=!done&&s.d>=0&&s.p.some(x=>stt(x,s.d)==='ferie');
  return `<button class="li" data-a="openSub" data-tid="${t.id}" data-sid="${s.id}"><span class="check ${done?'on':''}">${done?ic('check',15):''}</span><span class="g"><span class="ttl" style="display:block">${esc(s.t)}</span><span class="mu sm">${names(s.p)} · ${done?'completata':dueTxt(s.d,s.tm)}</span></span>${conf?`<span class="pill er">Conflitto</span>`:''}<b style="font-size:13px">${p}%</b>${ic('right',16)}</button>`;
}
/* allegati / commenti (task = aggregati, subtask = propri) */
function filterChips(t){
  if(!t)return '';
  const f=STATE.tf;
  const c=(k,l)=>`<button class="chip ${f===k?'on':''}" data-a="tf" data-k="${k}">${esc(l)}</button>`;
  return `<div class="chips">${c('all','Tutti')}${c('own','Task principale')}${t.subs.map(s=>c(s.id,s.t)).join('')}</div>`;
}
STATE.tf='all';
function collect(t,s,kind){
  if(s)return s[kind].map((f,i)=>({f,i,sid:s.id,src:s.t}));
  const out=[];
  if(STATE.tf==='all'||STATE.tf==='own')t[kind].forEach((f,i)=>out.push({f,i,sid:'',src:'Task principale'}));
  t.subs.forEach(x=>{if(STATE.tf==='all'||STATE.tf===x.id)x[kind].forEach((f,i)=>out.push({f,i,sid:x.id,src:x.t}))});
  return out;
}
function filesBlock(t,s){
  const items=collect(t,s,'files'),ph=items.filter(x=>x.f.k==='photo'),dc=items.filter(x=>x.f.k==='doc');
  const ctx=s?s.t:t.t,tid=t.id,sid=s?s.id:'';
  return `<div class="card"><div class="lbl" style="margin-bottom:9px">${esc(ctx)} · foto e documenti</div>
   <div class="attach3"><button data-a="addFile" data-k="photo" data-tid="${tid}" data-sid="${sid}">${ic('camera',20)}Scatta foto</button><button data-a="addFile" data-k="scan" data-tid="${tid}" data-sid="${sid}">${ic('scan',20)}Scansiona</button><button data-a="addFile" data-k="doc" data-tid="${tid}" data-sid="${sid}">${ic('doc',20)}Documento</button></div>
   ${!s?`<div style="margin-top:11px">${filterChips(t)}</div>`:''}
   ${ph.length?`<div class="thumbs" style="margin-top:11px">${ph.map(x=>`<button class="th" style="background:${grad(x.f.s)}" data-a="openFile" data-tid="${tid}" data-sid="${x.sid}" data-i="${x.i}">${ic('image',26)}<small>${esc(x.f.n)}</small></button>`).join('')}</div>`:''}
   ${dc.length?`<div style="display:flex;flex-direction:column;gap:7px;margin-top:11px">${dc.map(x=>`<button class="file" data-a="openFile" data-tid="${tid}" data-sid="${x.sid}" data-i="${x.i}"><span class="ico" style="width:34px;height:34px;border-radius:10px;background:var(--ps);color:var(--p);display:grid;place-items:center">${ic('doc',17)}</span><span class="g"><b style="font-size:13.5px;display:block">${esc(x.f.n)}</b><span class="mu sm">${P[x.f.by].f} · ${esc(x.f.w)}${!s?' · '+esc(x.src):''}</span></span></button>`).join('')}</div>`:''}
   ${!ph.length&&!dc.length?'<p class="empty">Nessun allegato. Aggiungi una foto o un documento.</p>':''}</div>`;
}
function comBlock(t,s){
  const items=collect(t,s,'com'),ctx=s?s.t:t.t;
  return `<div class="card"><div class="lbl" style="margin-bottom:9px">${esc(ctx)} · commenti</div>
   ${!s?`<div style="margin-bottom:10px">${filterChips(t)}</div>`:''}
   <div style="display:flex;flex-direction:column;gap:8px" id="cmlist">${items.length?items.map(x=>`<div class="cm ${x.f.by===STATE.me?'me':''}"><b>${P[x.f.by].f}</b><span class="w">${esc(x.f.w)}${!s&&x.sid?' · '+esc(x.src):''}</span><p>${esc(x.f.x)}</p></div>`).join(''):'<p class="empty">Ancora nessun commento.</p>'}</div>
   <form class="compose" style="margin-top:10px" data-form="cm" data-tid="${t.id}" data-sid="${s?s.id:''}"><input placeholder="Scrivi un commento…" maxlength="300" aria-label="Commento"><button class="rb" aria-label="Invia commento">${ic('send',16)}</button></form></div>`;
}
function vSubDetail(){
  const v=cur(),t=findTask(v.tid),s=findSub(v.tid,v.sid);
  const p=spct(s),done=p>=100,hasCl=s.cl&&s.cl.length;
  const conf=!done&&s.d>=0&&s.p.some(x=>stt(x,s.d)==='ferie');
  const tab=STATE.subTab;
  const tabs=`<div class="chips"><button class="chip ${tab==='files'?'on':''}" data-a="subTab" data-k="files">Foto e documenti · ${s.files.length}</button><button class="chip ${tab==='com'?'on':''}" data-a="subTab" data-k="com">Commenti · ${s.com.length}</button></div>`;
  const cl=hasCl?`<section class="card"><div class="row"><span class="lbl g">Checklist</span><span class="mu sm">${s.cl.filter(c=>c.v).length}/${s.cl.length}</span></div>${s.cl.map((c,i)=>`<button class="cl ${c.v?'done':''}" data-a="chk" data-tid="${t.id}" data-sid="${s.id}" data-i="${i}"><span class="check ${c.v?'on':''}">${c.v?ic('check',15):''}</span><span class="g"><span class="t1" style="font-size:14px;display:block">${esc(c.x)}</span>${c.n?`<span class="mu sm">${esc(c.n)}</span>`:''}</span></button>`).join('')}</section>`:'';
  return `<div class="stack">
   <section class="card">
    <div class="lbl">Subtask · ${esc(t.t)}</div>
    <h3 style="font-size:20px;font-weight:800;margin:4px 0 9px">${esc(s.t)}</h3>
    <div class="row wr">${conf?`<span class="pill er">${ic('alert',12)} Conflitto</span>`:`<span class="pill ${done?'ok':p>0?'wn':'gr'}">${sStatus(s)}</span>`}<span class="pill ${s.pr==='Alta'?'er':s.pr==='Media'?'yl':'gr'}">Priorità ${s.pr.toLowerCase()}</span>${dueHTML(s.d,s.tm,done)}</div>
    ${progCtl({kind:'s',pct:p,auto:!!hasCl&&s.mode==='auto',canAuto:!!hasCl,ids:`data-tid="${t.id}" data-sid="${s.id}"`,hint:`Calcolata dalla checklist (${hasCl?s.cl.filter(c=>c.v).length:0}/${hasCl?s.cl.length:0}). Passa a Manuale per impostarla tu.`})}
    ${whoBlock(s.resp,s.p,`data-a="assign" data-tid="${t.id}" data-sid="${s.id}"`)}
    <div class="sep"></div><p style="font-size:13.5px;line-height:1.45">${esc(s.desc||'Nessuna descrizione.')}</p>
    <p class="mu sm" style="margin-top:8px">${ic('clock',12)} Durata stimata: ${fmtH(s.est)} h</p>
   </section>
   ${conf?`<div class="warnbox">${ic('alert',19)}<div class="g"><b>Conflitto di disponibilità</b><br>${s.p.filter(x=>stt(x,s.d)==='ferie').map(x=>`${P[x].f} non sarà disponibile il ${DAYS[s.d].f}: ferie ${ferieRange(x)}.`).join('<br>')}<div class="row" style="margin-top:9px"><button class="btn sm" data-a="fixSub" data-tid="${t.id}" data-sid="${s.id}">${ic('spark',13)} Proponi soluzione</button></div></div></div>`:''}
   ${cl}${tabs}${tab==='files'?filesBlock(t,s):comBlock(t,s)}
   <button class="aicard" style="text-align:left;width:100%" data-a="aiCtx"><div class="hd">${ic('spark',19)} AI di questa subtask</div><p class="mu">«Cosa manca per completarla?», analizza foto e documenti, scrivi agli assegnatari.</p></button>
  </div>`;
}

/* ---------- AGENDA / TEAM ---------- */
function matrix(){
  const head=DAYS.map(d=>`<th>${d.s}<br>${d.n}</th>`).join('');
  const rows=TECH.map(p=>`<tr><td class="nm">${av(p,24)} ${P[p].f}</td>${DAYS.map((_,d)=>{
    const s=stt(p,d),c=capOf(p,d),l=loadOf(p,d);
    let cls,tx;
    if(s==='ferie'){cls='ferie';tx='Ferie'}else{const r=l/c;cls=l>c?'over':r>=.85?'hi':r>=.5?'mid':'ok';tx=fmtH(l)+'/'+c+'h'}
    return `<td><button class="mxc ${cls}" data-a="cell" data-p="${p}" data-d="${d}">${tx}</button></td>`}).join('')}</tr>`).join('');
  return `<table class="mx"><thead><tr><th></th>${head}</tr></thead><tbody>${rows}</tbody></table>
  <div class="row wr" style="margin-top:8px;font-size:11px;color:var(--mu)"><span class="pill ok">Libero</span><span class="pill yl">Medio</span><span class="pill wn">Quasi pieno</span><span class="pill er">Oltre capacità</span><span class="pill gr">Ferie</span></div>`;
}
function vAgenda(){
  const seg=`<div class="seg"><button class="${STATE.agSeg==='day'?'on':''}" data-a="agSeg" data-k="day">Giorno</button><button class="${STATE.agSeg==='team'?'on':''}" data-a="agSeg" data-k="team">Team</button></div>`;
  if(STATE.agSeg==='team')return `<div class="stack">${seg}<div class="card"><div class="lbl" style="margin-bottom:6px">Carico di lavoro · settimana 14–18 dicembre</div>${matrix()}</div><div class="infobox">${ic('spark',17)}<span>Tocca una cella per vedere gli interventi. Le ferie bloccano l'assegnazione automatica.</span></div></div>`;
  const d=STATE.agDay;
  const strip=`<div class="daystrip">${DAYS.map((x,i)=>{const has=ints.some(n=>n.d===i),fe=TECH.some(p=>stt(p,i)==='ferie');return `<button class="dayb ${i===d?'on':''}" data-a="agDay" data-i="${i}"><span>${x.s}</span><b>${x.n}</b><i style="visibility:${has||fe?'visible':'hidden'}"></i></button>`}).join('')}</div>`;
  let list=ints.filter(i=>i.d===d).sort((a,b)=>a.s-b.s);
  if(role()==='tecnico')list=list.filter(i=>i.p.includes(STATE.me));
  const off=TECH.filter(p=>stt(p,d)==='ferie');
  return `<div class="stack">${seg}${strip}<div class="row"><b style="font-size:15px" class="g">${DAYS[d].f}</b><span class="mu sm">${list.length} interventi</span></div>
   ${off.length?`<div class="infobox">${ic('sun',17)}<span><b>${off.map(p=>P[p].f).join(', ')}</b> in ferie</span></div>`:''}
   ${list.map(iCard).join('')||'<div class="card empty">Giornata libera 🎉</div>'}
   ${role()!=='tecnico'?`<button class="btn sec2 full" data-a="newInt">${ic('plus',16)} Nuovo intervento</button>`:''}</div>`;
}
function vInterventi(){
  const f=STATE.intFilter;
  let list=ints.filter(i=>role()!=='tecnico'||i.p.includes(STATE.me));
  if(f==='today')list=list.filter(i=>i.d===0);if(f==='tomorrow')list=list.filter(i=>i.d===1);
  if(f==='issue')list=list.filter(i=>intStatus(i)==='Da riassegnare');
  list.sort((a,b)=>a.d-b.d||a.s-b.s);
  const chip=(k,l)=>`<button class="chip ${f===k?'on':''}" data-a="intFilter" data-k="${k}">${l}</button>`;
  const nIssue=ints.filter(i=>intStatus(i)==='Da riassegnare').length;
  let out='',last=-1;
  list.forEach(i=>{if(i.d!==last){out+=`<div class="sec"><h3>${DAYS[i.d].f}</h3></div>`;last=i.d}out+=iCard(i)});
  return `<div class="stack"><div class="chips">${chip('all','Tutti')}${chip('today','Oggi')}${chip('tomorrow','Domani')}${chip('issue','Da riassegnare'+(nIssue?` <span class="n">${nIssue}</span>`:''))}</div>${out||'<div class="card empty">Nessun intervento.</div>'}</div>`;
}
function vIntDetail(){
  const i=ints.find(x=>x.id===cur().id);if(!i.ph)i.ph={prima:[],dopo:[]};
  const s=intStatus(i),cf=intConflicts(i);
  const t=i.task&&findTask(i.task),chat=i.id==='i5'?'g2':null;
  const people=i.p.map(p=>{const st=stt(p,i.d);return `<div class="li" style="padding:8px 0">${av(p,34)}<div class="g"><b style="font-size:14px">${P[p].n}</b><div class="mu sm">${P[p].r} · ${P[p].sk.join(', ')||'—'}</div></div><span class="pill ${st==='ferie'?'er':st==='half'?'yl':'ok'}">${st==='ferie'?'In ferie':st==='half'?'Mezza giornata':'Disponibile'}</span></div>`}).join('');
  const ph=(k,l)=>`<div class="g"><div class="lbl" style="margin-bottom:6px">${l}</div><div style="display:flex;flex-direction:column;gap:7px">${i.ph[k].map(f=>`<div class="th" style="background:${grad(f.s)};aspect-ratio:4/3">${ic('image',24)}<small>${esc(f.n)}</small></div>`).join('')}<button class="attach3" style="display:block" data-a="intPhoto" data-id="${i.id}" data-k="${k}"><span style="border:1px dashed #b9c0ef;background:#f6f7ff;border-radius:14px;padding:12px 4px;color:var(--p);font-weight:700;font-size:12px;display:flex;flex-direction:column;align-items:center;gap:4px">${ic('camera',20)}Aggiungi</span></button></div></div>`;
  return `<div class="stack">
   <section class="card"><div class="row"><span class="meta g"><span>${ic('calendar',14)} ${DAYS[i.d].f}</span></span><span class="pill ${intCls[s]||''}">${s}</span></div>
    <h3 style="font-size:20px;font-weight:800;margin:6px 0 3px">${esc(i.t)}</h3>
    <div class="mu">${esc(i.cl)} · ${esc(i.ad)}</div>
    <div class="meta" style="margin-top:8px"><span>${ic('clock',13)} ${fh(i.s)} – ${fh(i.e)} (${fmtH(i.e-i.s)} h)</span>${i.sk?`<span>${ic('tool',13)} ${i.sk}</span>`:''}</div>
    <div class="row" style="margin-top:12px"><button class="btn sec2 sm g" data-a="navTo" data-id="${i.id}">${ic('nav',14)} Naviga</button><button class="btn sec2 sm g" data-a="toast" data-m="Chiamata al cliente">${ic('phone',14)} Chiama</button><button class="btn sec2 sm g" data-a="invite">${ic('link',14)} Link</button></div></section>
   ${cf.length?`<div class="warnbox">${ic('alert',19)}<div class="g"><b>${cf.map(p=>P[p].f).join(', ')} non disponibile</b><br>Ferie ${ferieRange(cf[0])}. L'intervento richiede un sostituto.<div class="row" style="margin-top:9px"><button class="btn sm" data-a="subst" data-id="${i.id}">${ic('spark',13)} Valuta sostituzione</button></div></div></div>`:''}
   <section class="card"><div class="lbl">Tecnici assegnati</div>${people}</section>
   ${t?`<div class="sec"><h3>Task collegata</h3></div>${tCard(t)}`:''}
   <section class="card"><div class="lbl" style="margin-bottom:9px">Foto prima / dopo</div><div class="row" style="align-items:flex-start;gap:10px">${ph('prima','Prima')}${ph('dopo','Dopo')}</div></section>
   <section class="card"><div class="row"><span class="lbl g">Rapportino con AI</span><span style="color:var(--p)">${ic('spark',16)}</span></div>
    <p class="mu sm" style="margin:5px 0 8px">Scrivi poche parole: l'AI prepara il rapporto, tu controlli e confermi.</p>
    <div class="field"><textarea id="rpt" rows="3" placeholder="Es. Sostituito differenziale 25A e verificato isolamento">${i.id==='i5'?'Sostituito quadro 24 moduli, installato differenziale 25A, verificato isolamento.':''}</textarea></div>
    <button class="btn full" style="margin-top:9px" data-a="genReport" data-id="${i.id}">${ic('spark',15)} Genera rapporto</button><div id="rptout"></div></section>
   ${chat&&chatVisible(chatById(chat))?`<button class="btn sec2 full" data-a="openChat" data-id="${chat}">${ic('chat',16)} Apri la chat dell'intervento</button>`:''}
  </div>`;
}
function vTeam(){
  const d=STATE.teamDay;
  const seg=`<div class="seg"><button class="${d===0?'on':''}" data-a="teamDay" data-k="0">Oggi</button><button class="${d===1?'on':''}" data-a="teamDay" data-k="1">Domani</button></div>`;
  const rows=TECH.concat(['elena']).map(p=>{
    if(p==='elena')return `<button class="li" data-a="person" data-p="elena" data-d="${d}">${av(p,40)}<span class="g"><span class="ttl">${P[p].n}</span><span class="mu sm" style="display:block">Segreteria · ufficio</span></span><span class="pill ok">Disponibile</span></button>`;
    const s=stt(p,d),c=capOf(p,d),l=loadOf(p,d),pc=c?Math.min(100,Math.round(l/c*100)):0;
    const lab=s==='ferie'?'In ferie':s==='half'?'Mezza giornata':l>=c?'Pieno':'Disponibile';
    const cls=s==='ferie'?'er':s==='half'||l>=c?'wn':'ok';
    return `<button class="li" data-a="person" data-p="${p}" data-d="${d}">${av(p,40)}<span class="g"><span class="row"><span class="ttl g">${P[p].n}</span><span class="pill ${cls}">${s==='ferie'?ic('sun',11):''} ${lab}</span></span><span class="mu sm" style="display:block;margin:2px 0 6px">${P[p].r} · ${P[p].sk.join(' · ')||'—'}</span>${s==='ferie'?`<span class="mu sm">Ferie ${ferieRange(p)}</span>`:`<span class="row"><span class="cap g ${l>c?'full':l/c>=.85?'hi':''}"><i style="width:${pc}%"></i></span><span class="mu sm">${fmtH(l)}/${c}h</span></span>`}</span></button>`}).join('');
  return `<div class="stack">${seg}<div class="card" style="padding:2px 14px">${rows}</div>
   <div class="card"><div class="lbl">Ferie e assenze</div><p class="mu" style="margin:5px 0 10px;font-size:13px">Ferie, malattia e permessi bloccano l'assegnazione: l'AI propone un sostituto prima del conflitto.</p><div class="row"><button class="btn g" data-a="ferie">${ic('sun',16)} Richiedi ferie</button><button class="btn sec2 g" data-a="tab" data-v="agenda">Vedi settimana</button></div></div></div>`;
}

/* ---------- CLIENTI ---------- */
const MATCH={k1:'Rossi',k2:'Bellini',k3:'Bianchi',k4:'Neri',k5:'Aurora',k6:'Verdi',k7:'Marchetti',k8:'Napoli',k10:'Rossi'};
const STOP=['di','con','il','la','lo','che','a','al','per','un','una','del','della','i','le','gli','cliente','clienti','chi','e','in','da','ha','sono','il','dei','delle','nel','nella'];
function searchContacts(q){
  const toks=q.toLowerCase().split(/[^a-zà-ú0-9]+/).filter(t=>t&&!STOP.includes(t));
  if(!toks.length)return contacts.slice();
  return contacts.map(c=>{
    const hay=(c.n+' '+c.ad+' '+c.tags.join(' ')+' '+c.note+' '+c.cat+' '+c.t).toLowerCase();
    let sc=0;toks.forEach(t=>{const st=t.length>5?t.slice(0,-1):t;if(hay.includes(st))sc+=hay.includes(t)?2:1});
    return {c,sc};
  }).filter(x=>x.sc>0).sort((a,b)=>b.sc-a.sc).map(x=>x.c);
}
const cAvatar=c=>`<span class="chav sq" style="width:42px;height:42px;font-size:14px;background:${c.cat==='Fornitore'?'#4d566f':GR[c.n.length%GR.length].match(/#[0-9a-f]{6}/)[0]}">${initials(c.n)}</span>`;
function clistHTML(q){
  const res=searchContacts(q);
  return res.length?res.map(c=>`<button class="li" data-a="openContact" data-id="${c.id}">${cAvatar(c)}<span class="g"><span class="ttl" style="display:block">${esc(c.n)}</span><span class="mu sm">${esc(c.cat)} · ${esc(c.ad)}</span></span><span class="mu sm">${esc(c.last)}</span></button>`).join(''):`<div class="empty">Nessun risultato per «${esc(q)}».</div>`;
}
function vClienti(){
  const det=(!STATE.contactSaved&&!STATE.contactIgnored)?`<div class="aicard"><div class="hd">${ic('spark',19)} Nuovo contatto rilevato</div><p><b>${NEW_CONTACT.n} ${NEW_CONTACT.c}</b> · ${NEW_CONTACT.ph}<br>${NEW_CONTACT.ru} · ${NEW_CONTACT.ad}</p><p class="mu sm" style="margin-top:4px">Origine: chat con Giorgio Rossi. Non viene salvato finché non premi <b>Salva</b>.</p><div class="row" style="margin-top:10px"><button class="btn" data-a="contactForm">Rivedi e salva</button><button class="btn sec2" data-a="ignoreContact">Ignora</button></div></div>`:'';
  return `<div class="stack">
   <label class="search">${ic('search',18)}<input id="cq" data-in="cq" placeholder="Es. cliente di via Roma con il salvavita" value="${esc(STATE.q)}" autocomplete="off" aria-label="Cerca nei contatti"></label>
   <div class="chips">${['via Roma salvavita','preventivo in attesa','fornitori di quadri','condominio'].map(q=>`<button class="chip" data-a="cqChip" data-q="${q}">${ic('spark',12)} ${q}</button>`).join('')}</div>
   ${det}
   <div class="card" style="padding:2px 14px" id="clist">${clistHTML(STATE.q)}</div></div>`;
}
function vClienteDetail(){
  const c=contacts.find(x=>x.id===cur().id),m=MATCH[c.id]||'§';
  const ii=ints.filter(i=>i.cl.includes(m)||(c.id==='k1'&&i.cl.includes('Rossi')));
  const tt=tasks.filter(t=>t.t.includes(m)||t.cx.includes(m));
  const chat=c.chat?chatById(c.chat):null;
  return `<div class="stack"><section class="card"><div class="row">${cAvatar(c)}<div class="g"><h3 style="font-size:19px;font-weight:800">${esc(c.n)}</h3><div class="row wr" style="margin-top:4px"><span class="pill">${esc(c.cat)}</span><span class="pill gr">${esc(c.t)}</span></div></div></div>
   <dl class="kv" style="margin:14px 0 0"><dt>Telefono</dt><dd>${esc(c.ph)}</dd><dt>Indirizzo</dt><dd>${esc(c.ad)}</dd>${c.az?`<dt>Azienda</dt><dd>${esc(c.az)}</dd>`:''}${c.ru?`<dt>Ruolo</dt><dd>${esc(c.ru)}</dd>`:''}<dt>Ultimo contatto</dt><dd>${esc(c.last)}</dd></dl>
   <div class="row wr" style="margin-top:11px">${c.tags.map(t=>`<span class="pill">${esc(t)}</span>`).join('')}</div>
   <div class="row" style="margin-top:12px"><button class="btn sec2 sm g" data-a="toast" data-m="Chiamata in corso">${ic('phone',14)} Chiama</button>${chat&&chatVisible(chat)?`<button class="btn sm g" data-a="openChat" data-id="${chat.id}">${ic('chat',14)} Chat</button>`:''}<button class="btn sec2 sm g" data-a="invite">${ic('link',14)} Link</button></div></section>
   <section class="card"><div class="lbl">Note</div><p style="font-size:13.5px;margin-top:5px;line-height:1.45">${esc(c.note)}</p></section>
   ${ii.length?`<div class="sec"><h3>Interventi</h3></div>${ii.slice(0,4).map(iCard).join('')}`:''}
   ${tt.length?`<div class="sec"><h3>Task collegate</h3></div>${tt.map(tCard).join('')}`:''}</div>`;
}

/* ---------- ALTRO / PERSONALIZZA / AUDIT / SOON ---------- */
function vAltro(){
  const bar=barMods(),r=role();
  const tiles=STATE.mods.filter(m=>m.on&&!bar.includes(m.id)).map(m=>{
    const M_=MODS[m.id],lk=locked(m.id);
    return `<button class="mtile ${lk?'lock':''}" data-a="openMod" data-id="${m.id}"><span class="ico">${ic(M_.ic,21)}</span><b>${M_.n}</b><small>${M_.d}</small>${lk?`<span class="lk">${ic('lock',15)}</span>`:M_.soon?'<span class="sn">PRESTO</span>':''}</button>`}).join('');
  const tool=(i,t,d,a,x)=>`<button class="li" data-a="${a}" ${x||''}><span class="ico">${ic(i,19)}</span><span class="g"><span class="ttl" style="display:block">${t}</span><span class="mu sm">${d}</span></span>${ic('right',16)}</button>`;
  return `<div class="stack">
   <section class="card"><div class="row">${av(STATE.me,46)}<div class="g"><b style="font-size:16px">${P[STATE.me].n}</b><div class="mu sm">${ROLE_LABEL[r]} · ElettroService</div></div><button class="btn sec2 sm" data-a="roles">Cambia vista</button></div>
    <p class="mu sm" style="margin-top:9px">${r==='titolare'?'Vedi tutto: team, clienti, interventi e attività.':r==='segreteria'?'Gestisci clienti, chat, calendario e interventi. Magazzino e costi non sono visibili.':'Vedi solo i tuoi interventi, le tue attività e le informazioni necessarie al lavoro.'}</p></section>
   ${tiles?`${sec('Moduli')}<div class="mgrid">${tiles}</div>`:''}
   ${sec('Strumenti')}<div class="card" style="padding:2px 14px">
    ${tool('link','Invita un cliente','Link o QR: il cliente chatta senza installare nulla','invite')}
    ${tool('activity','Attività dell\'AI','Chi ha fatto cosa e quando','openMod','data-id="audit"')}
    ${tool('sliders','Personalizza app','Ordina, nascondi e aggiungi moduli','openMod','data-id="pers"')}
    ${tool('refresh','Riavvia la demo','Riporta tutto allo stato iniziale','restart')}</div>
  </div>`;
}
function vPers(){
  const rows=STATE.mods.map((m,i)=>`<div class="mod ${m.on?'':'off'}"><span class="hdl">${ic('list',16)}</span><span class="ico">${ic(MODS[m.id].ic,18)}</span><span class="g"><b style="font-size:14px">${MODS[m.id].n}</b>${MODS[m.id].soon?' <span class="pill gr">Presto</span>':''}${locked(m.id)?` <span class="pill gr">${ic('lock',10)} Non autorizzato</span>`:''}</span><button class="ib" style="width:32px;height:32px" data-a="modMove" data-i="${i}" data-k="-1" aria-label="Sposta su" ${i===0?'disabled':''}>${ic('up',16)}</button><button class="ib" style="width:32px;height:32px" data-a="modMove" data-i="${i}" data-k="1" aria-label="Sposta giù" ${i===STATE.mods.length-1?'disabled':''}>${ic('down',16)}</button><button class="ib" style="width:32px;height:32px" data-a="modToggle" data-i="${i}" aria-label="${m.on?'Nascondi':'Mostra'}">${ic(m.on?'eye':'eyeoff',17)}</button></div>`).join('');
  const bar=barMods();
  return `<div class="stack"><div class="infobox">${ic('sliders',17)}<span>Le prime 4 voci visibili formano la barra in basso. Nascondere un modulo non cambia i permessi: un modulo non autorizzato resta bloccato.</span></div>
   <div class="mu sm">Barra in basso: <b>${bar.map(id=>MODS[id].n).join(' · ')}</b> · Altro</div>
   <div style="display:flex;flex-direction:column;gap:8px">${rows}</div><button class="btn full" data-a="modAdd">${ic('plus',16)} Aggiungi nuovo modulo</button></div>`;
}
function vAudit(){
  return `<div class="stack"><div class="infobox">${ic('shield',17)}<span>Ogni azione dell'AI è registrata: puoi sempre vedere cosa è stato proposto, chi l'ha approvato e quando.</span></div>
   <div class="card" style="padding:4px 14px">${audit.map(a=>`<div class="li" style="align-items:flex-start">${a.a==='ai'?`<span class="av" style="width:32px;height:32px;background:var(--p);border:0">${ic('spark',16)}</span>`:av(a.a,32)}<span class="g"><span style="font-size:13.5px"><b>${a.a==='ai'?'AI':P[a.a].f}</b> ${esc(a.x)}</span></span><span class="mu sm">${a.w}</span></div>`).join('')}</div></div>`;
}
function vSoon(){
  const m=MODS[cur().id];
  return `<div class="stack"><div class="card empty" style="padding:34px 18px"><span style="color:var(--p)">${ic(m.ic,44)}</span><h3 style="margin:12px 0 6px;font-size:18px;color:var(--tx)">${m.n}</h3><p>${m.d}</p><p style="margin-top:10px">Questo modulo fa parte del catalogo e non è ancora attivo in questa demo.</p></div></div>`;
}
