'use strict';
/* ============================================================
   AZIONI, SHEET, AI SIMULATA, VISTA CLIENTE
   ============================================================ */
let toastT;
function toast(m){const e=$('#toast');e.textContent=m;e.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('show'),2600)}
function sheet(title,html){
  const o=$('#overlay');
  o.innerHTML=`<div class="scrim" data-a="closeSheet"></div><div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(title.replace(/<[^>]+>/g,''))}"><div class="sh"><h3>${title}</h3><button class="xb" data-a="closeSheet" aria-label="Chiudi">${ic('x',18)}</button></div><div class="sb">${html}</div></div>`;
  o.classList.add('open');
}
const closeSheet=()=>{const o=$('#overlay');o.classList.remove('open');o.innerHTML=''};
const aiTitle=t=>`<span style="color:var(--p);display:inline-flex;vertical-align:-3px;margin-right:4px">${ic('spark',19)}</span>${t}`;
const setRes=h=>{const e=$('#airesult');if(e)e.innerHTML=h};
const nowStr=()=>String(Math.floor(STATE.clock/60)).padStart(2,'0')+':'+String(STATE.clock%60).padStart(2,'0');
const rnd=n=>Math.floor(Math.random()*n);
function setTab(v){STATE.stack=[{v}];closeSheet();render()}
function push(f){closeSheet();STATE.stack.push(f);render()}
function back(){if(STATE.stack.length>1){STATE.stack.pop();render()}}
const cap1=s=>s.charAt(0).toUpperCase()+s.slice(1);

/* ---------- navigazione da notifiche ---------- */
function navGo(s){
  const [k,a,b]=s.split(':');
  if(k==='tab')return setTab(a);
  if(k==='chat')return openChat(a);
  if(k==='int'){closeSheet();STATE.stack.push({v:'intDetail',id:a});return render()}
  if(k==='sub'){STATE.subTab='files';closeSheet();STATE.stack.push({v:'subDetail',tid:a,sid:b});return render()}
}
function openChat(id){
  const c=chatById(id);c.unread=0;
  if(c.k==='cl')STATE.chatSeg='cl';else STATE.chatSeg='tm';
  closeSheet();STATE.stack.push({v:'chatDetail',id});render();
}

/* ---------- sheet: notifiche, spazi, profili ---------- */
function openBell(){
  const L=buildNotifs();
  sheet('Notifiche',L.length?L.map(n=>`<button class="act" data-a="notif" data-k="${n.k}" data-go="${n.a}"><span class="ai" ${n.c==='wn'?'style="background:var(--wns);color:var(--wn)"':''}>${ic(n.ic,17)}</span><span class="g"><b style="display:block;font-size:14px">${esc(n.t)}</b><span class="mu sm">${esc(n.s)}</span></span>${ic('right',15)}</button>`).join('')+`<button class="btn ghost" data-a="readAll">Segna tutte come lette</button>`:'<p class="empty">Nessuna nuova notifica 🎉</p>');
}
function openRoles(){
  const d={marco:'Titolare · vede tutto',elena:'Segreteria · clienti, chat e calendario',andrea:'Tecnico · vede solo le sue attività'};
  sheet('Visualizza l\'app come',`<p class="mu" style="font-size:13px">Ogni persona vede soltanto ciò che il suo ruolo consente. Le attività assegnate compaiono automaticamente nel suo account.</p>`+['marco','elena','andrea'].map(p=>`<button class="act" data-a="setRole" data-p="${p}" style="${STATE.me===p?'border-color:var(--p);background:var(--ps)':''}">${av(p,36)}<span class="g"><b style="display:block">${P[p].n}</b><span class="mu sm">${d[p]}</span></span>${STATE.me===p?ic('check',18):''}</button>`).join(''));
}
function openSpaces(){
  sheet('Spazi di lavoro',`<button class="act" style="border-color:var(--p);background:var(--ps)"><span class="ai">${ic('tool',17)}</span><span class="g"><b style="display:block">ElettroService</b><span class="mu sm">Azienda · 5 persone</span></span>${ic('check',18)}</button>
   <p class="mu" style="font-size:13px">Nella versione completa lo stesso account può avere anche uno spazio personale e uno familiare, completamente separati dai dati dell'azienda.</p>`);
}

/* ---------- AI: sostituzione per ferie ---------- */
function openSubst(id){
  const i=ints.find(x=>x.id===id),cf=intConflicts(i);
  if(!cf.length){sheet(aiTitle('Sostituzione'),'<div class="okbox">'+ic('check',18)+'<span>Nessun conflitto: tutti i tecnici assegnati sono disponibili.</span></div>');return}
  const sb=substitute(i,cf),mv=findMoveDay(i);
  const lines=sb.lines.map(l=>`<div class="row" style="align-items:flex-start;gap:8px;font-size:13.5px"><span style="color:${l.ok?'var(--ok)':'var(--er)'};margin-top:1px">${ic(l.ok?'check':'x',16,2.4)}</span><span>${esc(l.x)}</span></div>`).join('');
  const isT=role()==='titolare';
  sheet(aiTitle('Sostituzione per ferie'),`
   <div class="warnbox">${ic('alert',19)}<div><b>${esc(cf.map(p=>P[p].f).join(', '))} non è disponibile</b><br>«${esc(i.t)}» · ${esc(i.cl)}<br>${DAYS[i.d].f}, ${fh(i.s)}–${fh(i.e)}</div></div>
   <div class="card"><div class="lbl" style="margin-bottom:8px">Verifiche dell'AI</div><div style="display:flex;flex-direction:column;gap:8px">${lines}</div></div>
   ${sb.best?`<div class="aicard"><div class="hd">${ic('spark',18)} Scelta migliore: ${P[sb.best].n}</div><p>Disponibile, con le competenze richieste e carico più basso del team.</p></div>`:`<div class="infobox">${ic('alert',17)}<span>Nessun sostituto disponibile in quella fascia: valuta di cambiare data.</span></div>`}
   <div style="display:flex;flex-direction:column;gap:8px">
    ${sb.best?`<button class="btn full" data-a="doSubst" data-id="${i.id}" data-to="${sb.best}">${isT?`Riassegna ad ${P[sb.best].f}`:`Chiedi approvazione per ${P[sb.best].f}`}</button>`:''}
    ${mv!==null?`<button class="btn sec2 full" data-a="moveInt" data-id="${i.id}" data-d="${mv}">Sposta a ${DAYS[mv].f}</button>`:''}
    <button class="btn ghost full" data-a="closeSheet">Decido io più tardi</button></div>`);
}
function findMoveDay(i){
  for(let d=0;d<5;d++){
    if(d===i.d)continue;
    const t={...i,d};
    if(i.p.every(p=>stt(p,d)!=='ferie'&&!busyWith(p,t)&&loadOf(p,d)+(i.e-i.s)<=capOf(p,d)))return d;
  }
  return null;
}
function reassignTask(t,to){
  t.subs.forEach(s=>{
    if(spct(s)>=100)return;
    const bad=s.p.filter(p=>s.d>=0&&stt(p,s.d)==='ferie');if(!bad.length)return;
    s.p=s.p.map(p=>bad.includes(p)?to:p).filter((p,k,a)=>a.indexOf(p)===k);
    if(bad.includes(s.resp))s.resp=to;
  });
  if(!t.p.includes(to))t.p.push(to);
  if(t.d>=0&&stt(t.resp,t.d)==='ferie')t.resp=to;
}
function doSubst(id,to){
  const i=ints.find(x=>x.id===id);
  if(role()!=='titolare'){log(STATE.me,`ha chiesto l'approvazione per riassegnare «${i.t}» ad ${P[to].f}`);closeSheet();toast('Richiesta inviata a Marco per l\'approvazione');return}
  const old=intConflicts(i);
  i.p=i.p.map(p=>old.includes(p)?to:p).filter((p,k,a)=>a.indexOf(p)===k);
  if(i.task)reassignTask(findTask(i.task),to);
  log('ai',`ha proposto ${P[to].f} al posto di ${old.map(p=>P[p].f).join(', ')} per «${i.t}»`);
  log(STATE.me,`ha approvato la riassegnazione ad ${P[to].f}`);
  closeSheet();toast(`✅ Intervento riassegnato a ${P[to].f}. ${P[to].f} è stato avvisato.`);render();
}
function moveInt(id,d){
  const i=ints.find(x=>x.id===id);i.d=d;
  log(STATE.me,`ha spostato «${i.t}» a ${DAYS[d].f}`);closeSheet();toast('📅 Intervento spostato');render();
}

/* ---------- AI: nuovo intervento da chat ---------- */
const PROP={d:1,s:15,e:16.5,sk:'Quadri'};
function proposalInt(){return {id:'new',t:'Controllo salvavita magazzino',cl:'Cliente Rossi',ad:'Via Roma 24 (magazzino)',d:PROP.d,s:PROP.s,e:PROP.e,p:[],sk:PROP.sk,st:'Programmato'}}
function openIntProposal(){
  const i0=proposalInt(),sb=substitute(i0,['paolo']),best=sb.best;
  if(!best){sheet(aiTitle('Nuovo intervento'),'<p>Nessun tecnico disponibile domani pomeriggio.</p>');return}
  const lines=sb.lines.map(l=>`<div class="row" style="align-items:flex-start;gap:8px;font-size:13px"><span style="color:${l.ok?'var(--ok)':'var(--er)'}">${ic(l.ok?'check':'x',15,2.4)}</span><span>${esc(l.x)}</span></div>`).join('');
  sheet(aiTitle('Proposta: nuovo intervento'),`
   <dl class="kv card" style="margin:0"><dt>Cliente</dt><dd>Giorgio Rossi · Rossi Market</dd><dt>Sede</dt><dd>Via Roma 24 · magazzino</dd><dt>Problema</dt><dd>Il salvavita scatta con la cella frigo</dd><dt>Quando</dt><dd>${DAYS[1].f}, 15:00–16:30</dd><dt>Tecnico</dt><dd>${av(best,22)} ${P[best].n}</dd></dl>
   <div class="card"><div class="lbl" style="margin-bottom:8px">Perché ${P[best].f}</div><div style="display:flex;flex-direction:column;gap:7px">${lines}</div></div>
   <div class="card"><div class="lbl" style="margin-bottom:6px">Task e subtask che creerò</div><div style="font-size:13.5px;line-height:1.6"><b>Controllo salvavita magazzino</b><br>☐ Sopralluogo e diagnosi<br>☐ Eventuale sostituzione componenti<br>☐ Rapporto e foto</div></div>
   <button class="btn full" data-a="doIntervento" data-to="${best}">Crea intervento, task e subtask</button>
   <button class="btn ghost full" data-a="closeSheet">Annulla</button>`);
}
function doIntervento(to){
  const n='n'+(ints.length+1);
  const tid='t'+(tasks.length+1);
  ints.push({id:n,t:'Controllo salvavita magazzino',cl:'Cliente Rossi',ad:'Via Roma 24 (magazzino)',d:1,s:15,e:16.5,p:[to],st:'Programmato',sk:'Quadri',task:tid});
  tasks.push({id:tid,cx:'Intervento Rossi · domani',t:'Controllo salvavita magazzino',d:1,tm:'16:30',pr:'Media',resp:to,p:[to],mode:'auto',man:0,est:'2h 30m',int:n,desc:'Il salvavita del magazzino scatta quando si accende la cella frigo. Verificare impianto e differenziale.',files:[{k:'photo',n:'quadro-magazzino.jpg',by:'marco',w:'Oggi 10:05',s:5}],com:[],
    subs:[mkS({id:'s1',t:'Sopralluogo e diagnosi',d:1,tm:'15:45',p:[to],resp:to,est:1}),mkS({id:'s2',t:'Eventuale sostituzione componenti',d:1,tm:'16:15',p:[to],resp:to,est:.5}),mkS({id:'s3',t:'Rapporto e foto',d:1,tm:'16:30',p:[to],resp:to,est:.5})]});
  log('ai',`ha creato l'intervento «Controllo salvavita magazzino» e la task collegata con 3 subtask`);
  log(STATE.me,`ha approvato la proposta: tecnico ${P[to].f}`);
  sheet(aiTitle('Intervento creato'),`<div class="okbox">${ic('check',18)}<span><b>Fatto.</b> ${P[to].f} è stato assegnato e riceverà la notifica. Il cliente non vede ancora nulla.</span></div>
   <button class="btn full" data-a="aiDo" data-k="reply" data-c="c1">${ic('spark',15)} Prepara risposta a Giorgio</button>
   <button class="btn sec2 full" data-a="goInt" data-id="${n}">Apri l'intervento</button>`);
  render();
}

/* ---------- AI nelle chat ---------- */
function chatActions(c){
  const A_=(k,i,t)=>`<button class="act" data-a="aiDo" data-k="${k}" data-c="${c.id}"><span class="ai">${ic(i,16)}</span>${t}</button>`;
  if(c.k==='cl'){
    let h=A_('sum','list','Riassumi la conversazione')+A_('reply','edit','Prepara una risposta');
    if(c.id==='c1')h+=A_('intervento','calendar','Trova tecnico e crea intervento')+A_('contatto','userplus','Prepara il contatto di Giorgio Rossi')+A_('argomento','chat','Crea l\'argomento «Salvavita magazzino»')+A_('miss','search','Cosa manca per la diagnosi?');
    if(c.id==='c2')h+=A_('verbale','file','Trova e allega il verbale')+A_('taskc2','checksq','Crea task «Inviare verbale entro mercoledì»')+A_('miss','search','Cosa manca?');
    if(c.id==='c3')h+=A_('preventivo','euro','Prepara bozza di preventivo')+A_('miss','search','Cosa serve dopo il sopralluogo?');
    return h;
  }
  let h=A_('sum','list',c.id==='g0'?'Riassumi l\'annuncio':'Cosa mi sono perso?');
  if(c.id==='g2')h+=A_('voiceTask','mic','Trasforma il vocale in task')+A_('disp','users','Controlla la disponibilità del team')+A_('miss','search','Cosa manca per l\'intervento?');
  if(c.id==='g1'||c.id==='g4')h+=A_('disp','users','Controlla la disponibilità del team');
  if(c.id==='g3')h+=A_('miss','search','Ci sono azioni da fare?');
  return h;
}
function openChatAI(){
  const c=chatById(cur().id);
  const facts=c.facts?`<div class="card"><div class="lbl" style="margin-bottom:8px">Informazioni rilevate</div><dl class="kv" style="margin:0">${c.facts.map(f=>`<dt>${esc(f[0])}</dt><dd>${esc(f[1])}</dd>`).join('')}</dl></div>`:'';
  sheet(aiTitle('AI · questa chat'),`<div class="infobox">${ic('lock',16)}<span>Leggo solo la conversazione aperta${c.topics?` (argomento «${esc(c.topic)}»)`:''}. Non invio nulla senza la tua conferma.</span></div>${facts}<div style="display:flex;flex-direction:column;gap:8px">${chatActions(c)}</div><div id="airesult"></div>`);
}
const DRAFT={
  c1:'Buongiorno Giorgio, grazie della segnalazione e della foto. Oggi alle 14:30 siamo da voi per il quadro; domani alle 15:00 passerà Andrea per controllare il salvavita del magazzino. Va bene per voi?',
  c2:'Buongiorno, certo: vi inviamo il verbale della manutenzione entro mercoledì, in tempo per l\'assemblea di giovedì. Grazie!',
  c3:'Buongiorno! Confermiamo il sopralluogo di oggi, in corso fino alle 14:00. Subito dopo prepareremo il preventivo e ve lo invieremo in chat.'
};
function aiDo(k,cid){
  const c=chatById(cid),res=h=>{if($('#airesult'))setRes(h);else{sheet(aiTitle('AI'),h)}};
  const box=h=>`<div class="card" style="background:var(--ps);border:0">${h}</div>`;
  switch(k){
    case 'sum':return res(box(`<div class="lbl" style="margin-bottom:5px">Riepilogo</div><p style="font-size:14px;line-height:1.45">${esc(c.sum)}</p>`));
    case 'miss':return res(box(`<div class="lbl" style="margin-bottom:5px">Cosa manca</div><p style="font-size:14px;line-height:1.45">${esc(c.miss)}</p>`));
    case 'reply':{
      sheet(aiTitle('Risposta suggerita'),`<div class="vis cl" style="border-radius:10px">${ic('eye',14)} Verrà inviata al cliente solo dopo la tua conferma</div><div class="field"><label>Bozza (puoi modificarla)</label><textarea id="draft" rows="6">${esc(DRAFT[cid]||'')}</textarea></div><button class="btn full" data-a="useDraft" data-c="${cid}">Inserisci nel messaggio</button><button class="btn ghost full" data-a="closeSheet">Annulla</button>`);return;
    }
    case 'intervento':return openIntProposal();
    case 'contatto':return contactForm();
    case 'argomento':
      return sheet(aiTitle('Nuovo argomento'),`<p style="font-size:14px">Creo l'argomento <b>«Salvavita magazzino»</b> e ci sposto gli ultimi 2 messaggi del cliente (foto e richiesta). Il cliente continua a vedere una sola conversazione.</p><button class="btn full" data-a="doTopic">Crea argomento e sposta i messaggi</button><button class="btn ghost full" data-a="closeSheet">Annulla</button>`);
    case 'verbale':{
      const s=findSub('t3','s3');
      return res(box(`<div class="row"><span class="ico" style="width:38px;height:38px;border-radius:12px;background:#fff;color:var(--p);display:grid;place-items:center">${ic('doc',18)}</span><div class="g"><b style="font-size:14px">verbale-manutenzione-bellini.pdf</b><div class="mu sm">Trovato in «Manutenzione Condominio Bellini» · bozza ${spct(s)}%</div></div></div><div class="warnbox" style="margin-top:10px">${ic('alert',17)}<span>Il verbale non è ancora completo. Conviene finirlo prima di inviarlo.</span></div><div class="row" style="margin-top:10px"><button class="btn sm" data-a="sendVerbale">Allega comunque</button><button class="btn sec2 sm" data-a="openSub" data-tid="t3" data-sid="s3">Apri subtask</button></div>`));
    }
    case 'taskc2':{
      const id='t'+(tasks.length+1);
      tasks.push({id,cx:'Condominio Bellini',t:'Inviare verbale entro mercoledì',d:2,tm:'12:00',pr:'Media',resp:'elena',p:['elena'],mode:'man',man:0,est:'30m',desc:'Inviare il verbale di manutenzione all\'amministratrice per l\'assemblea di giovedì.',files:[],com:[],subs:[]});
      log('ai',`ha creato la task «Inviare verbale entro mercoledì» dalla chat Bellini`);
      closeSheet();toast('✅ Task creata e assegnata a Elena');return;
    }
    case 'preventivo':return openQuote();
    case 'voiceTask':
      return sheet(aiTitle('Dal vocale a una task'),`<div class="card"><div class="lbl" style="margin-bottom:5px">Trascrizione</div><p style="font-size:13.5px;font-style:italic">«…il cavo da sei millimetri è finito. Passo dal magazzino prima di arrivare dal cliente e prendo anche le etichette.»</p></div>
        <dl class="kv card" style="margin:0"><dt>Task</dt><dd>Ritirare cavo 6 mm ed etichette</dd><dt>Assegnata a</dt><dd>${av('andrea',22)} Andrea</dd><dt>Scadenza</dt><dd>Oggi 13:00</dd><dt>Collegata a</dt><dd>Preparare materiale</dd></dl>
        <button class="btn full" data-a="doVoiceTask">Crea e collega</button><button class="btn ghost full" data-a="closeSheet">Annulla</button>`);
    case 'disp':{
      const rows=TECH.map(p=>{const s=stt(p,1),l=loadOf(p,1),cp=capOf(p,1);return `<div class="row">${av(p,26)}<b class="g" style="font-size:13.5px">${P[p].f}</b>${s==='ferie'?'<span class="pill er">In ferie</span>':`<span class="pill ${l/cp>=.85?'wn':'ok'}">${fmtH(l)}/${cp}h</span>`}</div>`}).join('');
      return res(box(`<div class="lbl" style="margin-bottom:8px">Disponibilità di domani</div><div style="display:flex;flex-direction:column;gap:9px">${rows}</div><p class="mu sm" style="margin-top:9px">Paolo è in ferie: per nuove attività suggerisco Andrea.</p>`));
    }
  }
}
function doVoiceTask(){
  const id='t'+(tasks.length+1);
  tasks.push({id,cx:'Intervento Rossi',t:'Ritirare cavo 6 mm ed etichette',d:0,tm:'13:00',pr:'Alta',resp:'andrea',p:['andrea'],mode:'man',man:0,est:'30m',desc:'Creata dal messaggio vocale di Andrea nella chat «Intervento Rossi».',files:[],com:[],subs:[]});
  log('ai',`ha trasformato il vocale di Andrea nella task «Ritirare cavo 6 mm ed etichette»`);
  log(STATE.me,'ha approvato la creazione della task');
  closeSheet();toast('✅ Task creata e assegnata ad Andrea');render();
}
function doTopic(){
  const c=chatById('c1'),g=c.topics['Generale'],moved=g.filter(m=>m.salv);
  c.topics['Generale']=g.filter(m=>!m.salv);
  c.topics['Salvavita magazzino']=moved;c.topic='Salvavita magazzino';
  log('ai','ha creato l\'argomento «Salvavita magazzino» in chat Rossi');
  closeSheet();toast('🧵 Argomento creato');render();
}
function sendVerbale(){
  const c=chatById('c2');c.topics['Generale'].push(M(STATE.me,'verbale-manutenzione-bellini.pdf',nowStr(),{t:'doc'}));
  log(STATE.me,'ha allegato il verbale nella chat Condominio Bellini');closeSheet();toast('📎 Verbale allegato');render();
}
function useDraft(cid){
  const v=($('#draft')||{}).value||'';closeSheet();
  if(!(cur().v==='chatDetail'&&cur().id===cid))openChat(cid);
  const i=$('#chin');if(i){i.value=v;i.focus();i.style.height='auto';i.style.height=Math.min(90,i.scrollHeight)+'px'}
  toast('Bozza inserita: controlla e premi invio');
}
function openQuote(){
  const rows=[['Quadro elettrico 24 moduli',320],['Interruttore differenziale 25A',95],['Cablaggio e materiale di consumo',140],['Manodopera (6 h × 45 €)',270]];
  const tot=rows.reduce((a,r)=>a+r[1],0),iva=Math.round(tot*10)/100,fm=x=>x.toLocaleString('it-IT',{minimumFractionDigits:2,maximumFractionDigits:2})+' €';
  sheet(aiTitle('Bozza di preventivo'),`<div class="card"><div class="lbl" style="margin-bottom:6px">Preventivo n. 1249 · Famiglia Bianchi</div><table class="tbl">${rows.map(r=>`<tr><td>${r[0]}</td><td>${fm(r[1])}</td></tr>`).join('')}<tr><td>Imponibile</td><td>${fm(tot)}</td></tr><tr><td>IVA 10%</td><td>${fm(iva)}</td></tr><tr class="tot"><td>Totale</td><td>${fm(tot+iva)}</td></tr></table></div>
   <div class="infobox">${ic('spark',16)}<span>Bozza basata sulla chat. Le voci sono stime da confermare dopo il sopralluogo.</span></div>
   <button class="btn full" data-a="sendQuote">Approva e invia in chat</button><button class="btn sec2 full" data-a="toast" data-m="Modifica voci">Modifica voci</button>`);
}
function sendQuote(){
  const c=chatById('c3');c.topics['Preventivo'].push(M(STATE.me,'Preventivo n. 1249.pdf',nowStr(),{t:'doc'}));c.topic='Preventivo';
  log('ai','ha preparato la bozza del preventivo n. 1249');log(STATE.me,'ha approvato e inviato il preventivo n. 1249');
  closeSheet();toast('📨 Preventivo inviato al cliente');render();
}

/* ---------- contatto (Salva solo con conferma) ---------- */
function contactForm(){
  const f=NEW_CONTACT,fld=(id,l,v)=>`<div class="field"><label for="${id}">${l}</label><input id="${id}" value="${esc(v)}"></div>`;
  sheet(aiTitle('Nuovo contatto'),`<div class="infobox">${ic('userplus',16)}<span>Ho compilato i campi dalla chat. Controlla, modifica e premi <b>Salva</b>: senza il tuo tocco non viene salvato nulla.</span></div>
   <div class="okbox">${ic('check',17)}<span>Esiste già l'azienda <b>Rossi Market</b>: il contatto verrà collegato.</span></div>
   <div class="grid2">${fld('cf_n','Nome',f.n)}${fld('cf_c','Cognome',f.c)}</div>
   <div class="grid2">${fld('cf_ph','Telefono',f.ph)}${fld('cf_az','Azienda',f.az)}</div>
   ${fld('cf_ru','Ruolo',f.ru)}${fld('cf_ad','Indirizzo',f.ad)}
   <div class="grid2">${fld('cf_cat','Categoria',f.cat)}${fld('cf_or','Origine',f.or)}</div>${fld('cf_tg','Tag',f.tags)}
   <button class="btn full" data-a="contactSave">Salva</button><button class="btn ghost full" data-a="closeSheet">Annulla</button>`);
}
function contactSave(){
  const v=id=>($('#'+id)||{value:''}).value.trim();
  if(!v('cf_n')){toast('Inserisci almeno il nome');return}
  contacts.unshift({id:'k10',n:(v('cf_n')+' '+v('cf_c')).trim(),t:'Persona',cat:v('cf_cat')||'Cliente',ad:v('cf_ad'),ph:v('cf_ph'),az:v('cf_az'),ru:v('cf_ru'),tags:v('cf_tg').split(',').map(x=>x.trim()).filter(Boolean),note:`Referente di ${v('cf_az')||'—'}. Creato da chat: salvavita magazzino.`,last:'Oggi',chat:'c1'});
  STATE.contactSaved=true;log(STATE.me,`ha salvato il contatto ${v('cf_n')} ${v('cf_c')} (compilato dall'AI)`);
  closeSheet();toast('✅ Contatto salvato');render();
}

/* ---------- AI contestuale: task / subtask / intervento ---------- */
function openCtxAI(){
  const v=cur();
  if(v.v==='taskDetail'){
    const t=findTask(v.id);
    return sheet(aiTitle('AI · '+esc(t.t)),`<div class="infobox">${ic('lock',16)}<span>Uso solo i dati di questa task: descrizione, subtask, commenti e allegati.</span></div>
     <button class="act" data-a="aiT" data-k="sum" data-tid="${t.id}"><span class="ai">${ic('list',16)}</span>Riassumi avanzamento e criticità</button>
     <button class="act" data-a="aiT" data-k="gen" data-tid="${t.id}"><span class="ai">${ic('plus',16)}</span>Suggerisci nuove subtask</button>
     <button class="act" data-a="aiT" data-k="msg" data-tid="${t.id}"><span class="ai">${ic('send',16)}</span>Scrivi agli assegnatari</button><div id="airesult"></div>`);
  }
  if(v.v==='subDetail')return openSubAI(v.tid,v.sid);
  if(v.v==='intDetail'){
    const i=ints.find(x=>x.id===v.id);
    return sheet(aiTitle('AI · intervento'),`<button class="act" data-a="aiI" data-k="sum" data-id="${i.id}"><span class="ai">${ic('list',16)}</span>Riassumi l'intervento</button>
     <button class="act" data-a="aiI" data-k="msg" data-id="${i.id}"><span class="ai">${ic('send',16)}</span>Avvisa il cliente dell'orario</button>
     ${intConflicts(i).length?`<button class="act" data-a="subst" data-id="${i.id}"><span class="ai">${ic('sun',16)}</span>Valuta sostituzione per ferie</button>`:''}<div id="airesult"></div>`);
  }
}
function openSubAI(tid,sid,auto){
  const s=findSub(tid,sid);
  sheet(aiTitle('AI · '+esc(s.t)),`<div class="infobox">${ic('lock',16)}<span>Uso solo descrizione, checklist, commenti e allegati di questa subtask.</span></div>
   <button class="act" data-a="aiS" data-k="miss" data-tid="${tid}" data-sid="${sid}"><span class="ai">${ic('search',16)}</span>Cosa manca per completarla?</button>
   <button class="act" data-a="aiS" data-k="files" data-tid="${tid}" data-sid="${sid}"><span class="ai">${ic('image',16)}</span>Analizza foto e documenti</button>
   <button class="act" data-a="aiS" data-k="msg" data-tid="${tid}" data-sid="${sid}"><span class="ai">${ic('send',16)}</span>Scrivi agli assegnatari</button><div id="airesult"></div>`);
  if(auto)aiS(auto,tid,sid);
}
const box=h=>`<div class="card" style="background:var(--ps);border:0">${h}</div>`;
function aiT(k,tid){
  const t=findTask(tid),p=tpct(t);
  if(k==='sum'){
    const open=t.subs.filter(s=>spct(s)<100),late=open.filter(s=>['orange','red'].includes(sev(s.d,s.tm)));
    const cf=taskConflicts(t);
    return setRes(box(`<div class="lbl" style="margin-bottom:5px">Riepilogo</div><p style="font-size:14px;line-height:1.5"><b>${p}% completata</b>, scadenza ${dueTxt(t.d,t.tm).toLowerCase()}. ${t.subs.length-open.length} subtask su ${t.subs.length} concluse.${late.length?`<br>⚠️ In scadenza: ${late.map(s=>`«${esc(s.t)}» (${dueTxt(s.d,s.tm).toLowerCase()})`).join(', ')}.`:''}${cf.length?`<br>🔴 Conflitto ferie: ${cf.map(c=>P[c.p].f+' per «'+esc(c.s.t)+'»').join(', ')}.`:''}${t.id==='t1'?'<br>📌 Dai commenti: il differenziale ABB è stato trovato; mancano ancora cavo 6 mm ed etichette.':''}</p>`));
  }
  if(k==='gen'){
    const base=['Confermare orario con il cliente','Caricare il materiale sul furgone','Fotografare il lavoro completato'].filter(x=>!t.subs.some(s=>s.t===x));
    if(!base.length)return setRes(box('<p>Le subtask esistenti coprono già tutto il lavoro.</p>'));
    return setRes(box(`<div class="lbl" style="margin-bottom:6px">Subtask suggerite</div>${base.map(x=>`<div class="row" style="padding:4px 0">${ic('plus',14)} <span style="font-size:14px">${esc(x)}</span></div>`).join('')}<button class="btn full" style="margin-top:10px" data-a="aiTCreate" data-tid="${t.id}">Crea ${base.length} subtask</button>`));
  }
  if(k==='msg'){
    const msg=`Ciao, aggiornamento su «${t.t}»: siamo al ${p}%. Scadenza ${dueTxt(t.d,t.tm).toLowerCase()}. Segnalate subito eventuali blocchi.`;
    return setRes(box(`<div class="lbl" style="margin-bottom:6px">Bozza per ${names(t.p)}</div><p style="font-size:13.5px;line-height:1.45">${esc(msg)}</p><button class="btn full" style="margin-top:10px" data-a="aiSend" data-tid="${t.id}">Invia nella chat del team</button>`));
  }
}
function aiTCreate(tid){
  const t=findTask(tid);
  ['Confermare orario con il cliente','Caricare il materiale sul furgone','Fotografare il lavoro completato'].filter(x=>!t.subs.some(s=>s.t===x)).forEach((x,k)=>{
    t.subs.push(mkS({id:'s'+(t.subs.length+1),t:x,d:Math.max(0,t.d),tm:t.tm>'12:00'?'12:00':t.tm,p:[t.resp],resp:t.resp,est:.5}));
  });
  log('ai',`ha aggiunto subtask a «${t.t}» (approvate da ${P[STATE.me].f})`);closeSheet();toast('✅ Subtask create');render();
}
function aiSend(tid){
  const t=findTask(tid),c=chatById('g2');
  if(tid==='t1'||t.int==='i5'){c.msgs.push(M(STATE.me,`Aggiornamento su «${t.t}»: siamo al ${tpct(t)}%. Scadenza ${dueTxt(t.d,t.tm).toLowerCase()}.`,nowStr()))}
  log('ai',`ha preparato un messaggio per ${names(t.p)}`);log(STATE.me,'ha approvato e inviato il messaggio al team');
  closeSheet();toast('📨 Messaggio inviato al team');render();
}
function aiS(k,tid,sid){
  const t=findTask(tid),s=findSub(tid,sid);
  if(k==='miss'){
    const miss=(s.cl||[]).filter(c=>!c.v);
    let h;
    if(s.cl&&s.cl.length){
      h=miss.length?`Mancano <b>${miss.length} elementi</b>: ${miss.map(c=>esc(c.x)).join(', ')}.`:'La checklist è completa: puoi chiudere la subtask.';
      const found=s.cl.find(c=>c.v&&c.n);if(found)h+=`<br>Dai commenti risulta invece che «${esc(found.x)}» è già stato recuperato (${esc(found.n.toLowerCase())}).`;
      if(s.com.some(c=>/cavo|etichett/i.test(c.x)))h+=`<br>Luca ha scritto che cavo ed etichette saranno pronti entro le 13:00.`;
    } else {
      h=`Non c'è una checklist. Avanzamento ${spct(s)}%: ${spct(s)<100?'restano attività da completare entro '+dueTxt(s.d,s.tm).toLowerCase()+'.':'tutto completato.'}`;
    }
    return setRes(box(`<div class="lbl" style="margin-bottom:5px">Risposta</div><p style="font-size:14px;line-height:1.5">${h}</p>`));
  }
  if(k==='files'){
    if(!s.files.length)return setRes(box('<p style="font-size:14px">Nessun allegato da analizzare. Aggiungi una foto o un documento.</p>'));
    return setRes(box(`<div class="lbl" style="margin-bottom:6px">Analisi allegati</div>${s.files.map(f=>`<div class="row" style="align-items:flex-start;padding:4px 0">${ic(f.k==='photo'?'image':'doc',15)}<span style="font-size:13px"><b>${esc(f.n)}</b><br><span class="mu">${analyse(f)}</span></span></div>`).join('')}`));
  }
  if(k==='msg'){
    const msg=`Ciao ${names(s.p).replace(' + ',' e ')}, come va con «${s.t}»? Scadenza ${dueTxt(s.d,s.tm).toLowerCase()}, siamo al ${spct(s)}%. Serve aiuto?`;
    return setRes(box(`<div class="lbl" style="margin-bottom:6px">Bozza</div><p style="font-size:13.5px;line-height:1.45">${esc(msg)}</p><button class="btn full" style="margin-top:10px" data-a="aiSend" data-tid="${tid}">Invia nella chat del team</button>`));
  }
}
function analyse(f){
  const n=f.n.toLowerCase();
  if(n.includes('differenziale'))return 'Interruttore differenziale ABB 25A, 30 mA, riconosciuto dall\'etichetta.';
  if(n.includes('furgone'))return 'Vano di carico con materiale elettrico; differenziale visibile nello scaffale.';
  if(n.includes('materiale'))return 'Quadro 24 moduli e cavi pronti. Cavo da 6 mm non visibile.';
  if(n.includes('distinta'))return 'Distinta con 4 voci: quadro, differenziale, cavo 6 mm, etichette.';
  if(n.includes('scheda'))return 'Scheda tecnica: 25 A, 30 mA, tipo A. Compatibile con il quadro.';
  if(n.includes('quadro'))return 'Quadro elettrico con 24 moduli; cavi non etichettati.';
  if(f.k==='photo')return 'Foto archiviata e associata alla task. Nessuna anomalia evidente.';
  return 'Documento letto: trovate date, importi e riferimenti da collegare.';
}
function aiI(k,id){
  const i=ints.find(x=>x.id===id);
  if(k==='sum')return setRes(box(`<p style="font-size:14px;line-height:1.5"><b>${esc(i.t)}</b> da ${esc(i.cl)}, ${DAYS[i.d].f.toLowerCase()} ${fh(i.s)}–${fh(i.e)}. Tecnici: ${names(i.p)}. Stato: ${intStatus(i)}.${i.task?`<br>Task collegata al ${tpct(findTask(i.task))}%.`:''}</p>`));
  const msg=`Buongiorno, confermiamo l'intervento «${i.t}» ${DAYS[i.d].f.toLowerCase()} dalle ${fh(i.s)}. Verrà ${i.p.length>1?'con':'da'} ${names(i.p).replace(' + ',' e ')}. A presto!`;
  setRes(box(`<div class="lbl" style="margin-bottom:6px">Messaggio per il cliente</div><p style="font-size:13.5px;line-height:1.45">${esc(msg)}</p><button class="btn full" style="margin-top:10px" data-a="toast" data-m="Messaggio pronto: conferma prima di inviare">Prepara per l'invio</button>`));
}

/* ---------- assegnazioni con controllo ferie/capacità ---------- */
let ASG=null;
function openAssign(tid,sid){
  const t=findTask(tid),s=sid?findSub(tid,sid):null;
  ASG={tid,sid,sel:(s||t).p.slice(),resp:(s||t).resp,warn:null};
  assignSheet();
}
function assignSheet(){
  const t=findTask(ASG.tid),s=ASG.sid?findSub(ASG.tid,ASG.sid):null,tgt=s||t;
  const d=s?s.d:t.d,est=s?s.est:0;
  const people=Object.keys(P).map(p=>{
    const on=ASG.sel.includes(p),ck=assignCheck(p,d,est);
    const badge=ck.lvl==='block'?`<span class="pill er">${ic('sun',11)} Ferie</span>`:ck.lvl==='warn'?`<span class="pill wn">Quasi pieno</span>`:p==='elena'?'':`<span class="pill ok">Disponibile</span>`;
    return `<button class="act" data-a="pickP" data-p="${p}" style="${on?'border-color:var(--p);background:var(--ps)':''}">${av(p,34)}<span class="g"><b style="display:block;font-size:14px">${P[p].n}</b><span class="mu sm">${P[p].r}</span></span>${badge}<span class="check ${on?'on':''}" style="${on?'':'border-color:#cdd2e4'}">${on?ic('check',15):''}</span></button>`;
  }).join('');
  let warn='';
  if(ASG.warn){
    const w=ASG.warn,alt=bestPerson(d,est,ASG.sel.concat([w.p])),mv=(s&&s.d>0&&stt(w.p,s.d-1)!=='ferie')?s.d-1:null;
    warn=`<div class="warnbox">${ic('alert',19)}<div class="g"><b>${w.lvl==='block'?esc(P[w.p].f+' non è disponibile'):'Attenzione alla capacità'}</b><br>${esc(w.msg)}<div class="row wr" style="margin-top:9px">${alt?`<button class="btn sm" data-a="asgAlt" data-p="${alt}" data-from="${w.p}">${ic('spark',13)} Usa ${P[alt].f}</button>`:''}${mv!==null?`<button class="btn sec2 sm" data-a="asgMove" data-d="${mv}" data-p="${w.p}">Sposta a ${DAYS[mv].s} ${DAYS[mv].n}</button>`:''}<button class="btn ghost sm" data-a="asgForce" data-p="${w.p}">Assegna comunque</button><button class="btn ghost sm" data-a="asgNo">Annulla</button></div></div></div>`;
  }
  const selOpts=ASG.sel.map(p=>`<option value="${p}" ${ASG.resp===p?'selected':''}>${P[p].n}</option>`).join('');
  sheet(s?'Assegna subtask':'Assegna task',`<p class="mu" style="font-size:13px;margin-top:-4px">${esc(tgt.t)} · ${dueTxt(d,tgt.tm||'12:00')}. Seleziona una o più persone: l'app controlla ferie e capacità.</p>${warn}<div style="display:flex;flex-direction:column;gap:8px">${people}</div>
   <div class="field"><label>Responsabile</label><select id="asgresp">${selOpts||'<option value="">—</option>'}</select></div><button class="btn full" data-a="asgSave" ${ASG.sel.length?'':'disabled'}>Salva assegnazioni</button>`);
}
function bestPerson(d,est,excl){
  let best=null,bs=1e9;
  SUBST.concat(['elena'].filter(()=>false)).filter(p=>!(excl||[]).includes(p)).forEach(p=>{
    if(assignCheck(p,d,est).lvl!=='ok')return;const sc=loadOf(p,d)/Math.max(1,capOf(p,d));if(sc<bs){bs=sc;best=p}
  });
  return best;
}
function pickP(p){
  if(ASG.sel.includes(p)){ASG.sel=ASG.sel.filter(x=>x!==p);if(ASG.resp===p)ASG.resp=ASG.sel[0]||'';ASG.warn=null;return assignSheet()}
  const t=findTask(ASG.tid),s=ASG.sid?findSub(ASG.tid,ASG.sid):null;
  const ck=assignCheck(p,s?s.d:t.d,s?s.est:0);
  if(ck.lvl!=='ok'){ASG.warn={p,lvl:ck.lvl,msg:ck.msg};return assignSheet()}
  ASG.sel.push(p);if(!ASG.resp)ASG.resp=p;ASG.warn=null;assignSheet();
}
function asgForce(p){
  if(role()!=='titolare'){toast('Serve l\'autorizzazione del titolare');return}
  ASG.sel.push(p);if(!ASG.resp)ASG.resp=p;ASG.forced=(ASG.forced||[]).concat(p);ASG.warn=null;assignSheet();toast('Assegnazione forzata: verrà registrata');
}
function asgSave(){
  const t=findTask(ASG.tid),s=ASG.sid?findSub(ASG.tid,ASG.sid):null,tgt=s||t;
  const rs=$('#asgresp');tgt.p=ASG.sel.slice();tgt.resp=(rs&&rs.value)||ASG.sel[0];
  if(ASG.forced&&ASG.forced.length)log(STATE.me,`ha forzato l'assegnazione di ${ASG.forced.map(p=>P[p].f).join(', ')} su «${tgt.t}» (non disponibile)`);
  log(STATE.me,`ha assegnato «${tgt.t}» a ${names(tgt.p)}`);
  ASG=null;closeSheet();toast('✅ Assegnazioni aggiornate: le persone vedono l\'attività nel loro account');render();
}
function fixSub(tid,sid){
  const t=findTask(tid),s=findSub(tid,sid),bad=s.p.filter(p=>stt(p,s.d)==='ferie');
  const alt=bestPerson(s.d,s.est,s.p),mv=s.d>0&&bad.every(p=>stt(p,s.d-1)!=='ferie')?s.d-1:null;
  sheet(aiTitle('Conflitto da risolvere'),`<div class="warnbox">${ic('alert',19)}<span>${bad.map(p=>P[p].f).join(', ')} non è disponibile il ${DAYS[s.d].f.toLowerCase()} (ferie).</span></div>
   <div style="display:flex;flex-direction:column;gap:8px">${alt?`<button class="btn full" data-a="doFixSub" data-tid="${tid}" data-sid="${sid}" data-to="${alt}">Assegna ad ${P[alt].f} (disponibile)</button>`:''}${mv!==null?`<button class="btn sec2 full" data-a="doMoveSub" data-tid="${tid}" data-sid="${sid}" data-d="${mv}">Sposta a ${DAYS[mv].f}</button>`:''}<button class="btn ghost full" data-a="closeSheet">Decido io</button></div>`);
}
function doFixSub(tid,sid,to){
  const t=findTask(tid),s=findSub(tid,sid),bad=s.p.filter(p=>stt(p,s.d)==='ferie');
  s.p=s.p.map(p=>bad.includes(p)?to:p).filter((p,k,a)=>a.indexOf(p)===k);if(bad.includes(s.resp))s.resp=to;if(!t.p.includes(to))t.p.push(to);
  log('ai',`ha proposto ${P[to].f} per «${s.t}»`);log(STATE.me,'ha approvato la riassegnazione');closeSheet();toast(`✅ Subtask riassegnata a ${P[to].f}`);render();
}
function doMoveSub(tid,sid,d){const s=findSub(tid,sid);s.d=d;log(STATE.me,`ha spostato «${s.t}» a ${DAYS[d].f}`);closeSheet();toast('📅 Scadenza spostata');render()}

/* ---------- nuova subtask / task / intervento ---------- */
const dayOpts=sel=>DAYS.map((d,i)=>`<option value="${i}" ${i===sel?'selected':''}>${d.f}</option>`).join('');
const personOpts=(sel,list)=>(list||Object.keys(P)).map(p=>`<option value="${p}" ${p===sel?'selected':''}>${P[p].n}</option>`).join('');
function addSubSheet(tid,warn){
  const t=findTask(tid);
  sheet('Nuova subtask',`${warn||''}<div class="field"><label>Titolo</label><input id="ns_t" placeholder="Es. Ritirare materiale" maxlength="80"></div>
   <div class="field"><label>Assegna a</label><select id="ns_p">${personOpts(t.resp)}</select></div>
   <div class="grid2"><div class="field"><label>Scadenza</label><select id="ns_d">${dayOpts(Math.max(0,t.d))}</select></div><div class="field"><label>Ora</label><input id="ns_tm" type="time" value="12:00"></div></div>
   <div class="field"><label>Durata stimata</label><select id="ns_e"><option value="0.5">30 minuti</option><option value="1" selected>1 ora</option><option value="2">2 ore</option><option value="4">4 ore</option></select></div>
   <button class="btn full" data-a="doAddSub" data-tid="${tid}">Aggiungi subtask</button>`);
}
function doAddSub(tid,force){
  const t=findTask(tid),title=($('#ns_t').value||'').trim();
  if(!title){toast('Scrivi un titolo');return}
  const p=$('#ns_p').value,d=+$('#ns_d').value,tm=$('#ns_tm').value||'12:00',est=+$('#ns_e').value;
  const ck=assignCheck(p,d,est);
  if(ck.lvl!=='ok'&&!force){
    const alt=bestPerson(d,est,[p]);
    const w=`<div class="warnbox">${ic('alert',19)}<div class="g"><b>${esc(ck.msg)}</b>${alt?`<br>Suggerito: ${P[alt].f}.`:''}<div class="row wr" style="margin-top:9px">${alt?`<button class="btn sm" data-a="nsAlt" data-tid="${tid}" data-p="${alt}">Usa ${P[alt].f}</button>`:''}<button class="btn ghost sm" data-a="nsForce" data-tid="${tid}">Aggiungi comunque</button></div></div></div>`;
    window._ns={title,p,d,tm,est};addSubSheet(tid,w);
    $('#ns_t').value=title;$('#ns_p').value=p;$('#ns_d').value=d;$('#ns_tm').value=tm;$('#ns_e').value=est;return;
  }
  if(force&&role()!=='titolare'){toast('Serve l\'autorizzazione del titolare');return}
  t.subs.push(mkS({id:'s'+(t.subs.length+1+Math.floor(Math.random()*90)),t:title,d,tm,p:[p],resp:p,est}));
  if(!t.p.includes(p))t.p.push(p);
  log(STATE.me,`ha creato la subtask «${title}» in «${t.t}» per ${P[p].f}`);closeSheet();toast('✅ Subtask aggiunta e assegnata');render();
}
function newTaskSheet(){
  sheet('Nuova task',`<div class="field"><label>Titolo</label><input id="nt_t" placeholder="Es. Sostituzione contatore" maxlength="80"></div>
   <div class="grid2"><div class="field"><label>Area</label><input id="nt_c" placeholder="Auto: la sceglie l'AI"></div><div class="field"><label>Responsabile</label><select id="nt_p">${personOpts(STATE.me)}</select></div></div>
   <div class="field"><label>Scadenza</label><select id="nt_d">${dayOpts(1)}</select></div>
   <label class="row" style="font-size:14px;gap:10px"><input id="nt_ai" type="checkbox" checked> <span>${ic('spark',14)} Genera le subtask con l'AI</span></label>
   <button class="btn full" data-a="doNewTask">Crea task</button>`);
}
function doNewTask(){
  const title=($('#nt_t').value||'').trim();if(!title){toast('Scrivi un titolo');return}
  const p=$('#nt_p').value,d=+$('#nt_d').value,ai=$('#nt_ai').checked;
  let cx=($('#nt_c').value||'').trim();
  if(!cx){const l=title.toLowerCase();cx=/preventiv|fattur|ordin/.test(l)?'Amministrazione':/furgone|veicol|auto/.test(l)?'Flotta':/quadro|impianto|luce|prese|differenzial/.test(l)?'Intervento':'Generale'}
  const id='t'+(tasks.length+1);
  const subs=ai?[['Pianificare l\'attività',.5,'10:00'],['Eseguire',2,'12:00'],['Verificare e chiudere',.5,'16:00']].map((x,k)=>mkS({id:'s'+(k+1),t:x[0],d,tm:x[2],p:[p],resp:p,est:x[1]})):[];
  tasks.push({id,cx,t:title,d,tm:'17:00',pr:'Media',resp:p,p:[p],mode:subs.length?'auto':'man',man:0,est:'3h',desc:'',files:[],com:[],subs});
  log(STATE.me,`ha creato la task «${title}»${ai?' con subtask generate dall\'AI':''} (area: ${cx})`);
  STATE.taskView='tasks';STATE.taskFilter='all';closeSheet();toast(`✅ Task creata nell'area «${cx}»`);render();
}
function newIntSheet(warn){
  sheet('Nuovo intervento',`${warn||''}<div class="field"><label>Titolo</label><input id="ni_t" placeholder="Es. Controllo impianto" maxlength="80"></div>
   <div class="field"><label>Cliente</label><select id="ni_c">${contacts.filter(c=>c.cat==='Cliente'&&c.t!=='Persona').map(c=>`<option>${esc(c.n)}</option>`).join('')}</select></div>
   <div class="grid2"><div class="field"><label>Giorno</label><select id="ni_d">${dayOpts(STATE.agDay)}</select></div><div class="field"><label>Inizio</label><select id="ni_s">${[8,9,10,11,14,15,16,17].map(h=>`<option value="${h}" ${h===9?'selected':''}>${h}:00</option>`).join('')}</select></div></div>
   <div class="grid2"><div class="field"><label>Durata</label><select id="ni_e"><option>1</option><option selected>2</option><option>3</option><option>4</option></select></div><div class="field"><label>Tecnico</label><select id="ni_p">${personOpts('paolo',TECH)}</select></div></div>
   <button class="btn full" data-a="doNewInt">Crea intervento</button>`);
}
function doNewInt(force){
  const t=($('#ni_t').value||'').trim()||'Intervento',cl=$('#ni_c').value,d=+$('#ni_d').value,s=+$('#ni_s').value,e=s+(+$('#ni_e').value),p=$('#ni_p').value;
  const probe={id:'new',d,s,e,p:[p]};
  let msg='';
  if(stt(p,d)==='ferie')msg=`${P[p].f} è in ferie (${ferieRange(p)}).`;
  else if(busyWith(p,probe)){const b=busyWith(p,probe);msg=`${P[p].f} ha già «${b.t}» ${fh(b.s)}–${fh(b.e)}.`}
  else if(loadOf(p,d)+(e-s)>capOf(p,d))msg=`${P[p].f} supererebbe la capacità giornaliera (${fmtH(loadOf(p,d)+(e-s))}/${capOf(p,d)}h).`;
  if(msg&&!force){
    const alt=SUBST.filter(x=>x!==p).find(x=>stt(x,d)!=='ferie'&&!busyWith(x,{...probe,p:[x]})&&loadOf(x,d)+(e-s)<=capOf(x,d));
    const w=`<div class="warnbox">${ic('alert',19)}<div class="g"><b>${esc(msg)}</b>${alt?`<br>${ic('spark',12)} L'AI suggerisce ${P[alt].f}.`:''}<div class="row wr" style="margin-top:9px">${alt?`<button class="btn sm" data-a="niAlt" data-p="${alt}">Usa ${P[alt].f}</button>`:''}<button class="btn ghost sm" data-a="niForce">Crea comunque</button></div></div></div>`;
    const keep={t:$('#ni_t').value,cl,d,s,e:$('#ni_e').value,p};
    newIntSheet(w);$('#ni_t').value=keep.t;$('#ni_c').value=keep.cl;$('#ni_d').value=keep.d;$('#ni_s').value=keep.s;$('#ni_e').value=keep.e;$('#ni_p').value=keep.p;return;
  }
  if(force&&role()!=='titolare'){toast('Serve l\'autorizzazione del titolare');return}
  const c=contacts.find(x=>x.n===cl);
  ints.push({id:'n'+(ints.length+1),t,cl,ad:c?c.ad:'',d,s,e,p:[p],st:'Programmato',sk:''});
  log(STATE.me,`ha creato l'intervento «${t}» · ${cl} per ${P[p].f}`);closeSheet();STATE.agDay=d;toast('✅ Intervento creato');render();
}

/* ---------- file, commenti ---------- */
function addFile(k,tid,sid){
  const t=findTask(tid),tgt=sid?findSub(tid,sid):t,n=allFiles(t).length+1;
  const DOCS=['preventivo-fornitore.pdf','manuale-quadro.pdf','certificato-conformita.pdf'];
  const f=k==='photo'?{k:'photo',n:`foto-${n}.jpg`,by:STATE.me,w:'Ora '+nowStr(),s:rnd(8)}:k==='scan'?{k:'doc',n:`scansione-${n}.pdf`,by:STATE.me,w:'Ora '+nowStr()}:{k:'doc',n:DOCS[rnd(3)],by:STATE.me,w:'Ora '+nowStr()};
  tgt.files.push(f);log(STATE.me,`ha aggiunto ${f.k==='photo'?'una foto':'un documento'} a «${tgt.t}»`);
  toast(k==='photo'?'📷 Foto aggiunta (nell\'app si apre la fotocamera)':k==='scan'?'▣ Scansione aggiunta':'📄 Documento aggiunto');render();
}
function openFile(tid,sid,i){
  const t=findTask(tid),tgt=sid?findSub(tid,sid):t,f=tgt.files[i];if(!f)return;
  sheet(esc(f.n),`${f.k==='photo'?`<div class="mphoto" style="width:100%;background:${grad(f.s)}">${ic('image',54)}</div>`:`<div class="card empty" style="padding:34px"><span style="color:var(--p)">${ic('doc',48)}</span><p style="margin-top:8px">Anteprima del documento</p></div>`}
   <p class="mu" style="font-size:13px">Caricato da ${P[f.by].n} · ${esc(f.w)} · ${esc(tgt.t)}</p>
   <button class="btn full" data-a="analyseFile" data-tid="${tid}" data-sid="${sid}" data-i="${i}">${ic('spark',15)} Analizza con AI</button><div id="airesult"></div>`);
}
function addComment(form){
  const inp=form.querySelector('input'),x=inp.value.trim();if(!x)return;
  const t=findTask(form.dataset.tid),s=form.dataset.sid?findSub(form.dataset.tid,form.dataset.sid):null;
  (s||t).com.push({by:STATE.me,w:'Ora '+nowStr(),x});
  log(STATE.me,`ha commentato «${(s||t).t}»`);render();
}
function genReport(id){
  const i=ints.find(x=>x.id===id),txt=($('#rpt').value||'').trim();
  if(!txt){toast('Scrivi qualche parola sul lavoro svolto');return}
  const items=txt.replace(/\.$/,'').split(/,\s*|\s+e\s+/).map(x=>x.trim()).filter(Boolean).map(cap1);
  $('#rptout').innerHTML=`<div class="card" style="margin-top:11px;background:var(--ps);border:0"><div class="lbl" style="margin-bottom:6px">Rapporto di intervento · bozza</div>
   <dl class="kv" style="margin:0 0 8px"><dt>Cliente</dt><dd>${esc(i.cl)}</dd><dt>Sede</dt><dd>${esc(i.ad)}</dd><dt>Data</dt><dd>${DAYS[i.d].f}</dd><dt>Tecnici</dt><dd>${names(i.p)}</dd></dl>
   <div class="lbl" style="margin-bottom:3px">Lavori eseguiti</div><ul style="margin:0 0 8px;padding-left:18px;font-size:13.5px;line-height:1.55">${items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>
   <div class="lbl" style="margin-bottom:3px">Esito</div><p style="margin:0;font-size:13.5px">Intervento eseguito a regola d'arte. Foto prima/dopo allegate.</p>
   <button class="btn full" style="margin-top:10px" data-a="saveReport" data-id="${id}">Approva e salva nella task</button></div>`;
}
function saveReport(id){
  const i=ints.find(x=>x.id===id),t=i.task&&findTask(i.task);
  if(t)t.files.push({k:'doc',n:`rapporto-${i.cl.toLowerCase().replace(/\s+/g,'-')}.pdf`,by:STATE.me,w:'Ora '+nowStr()});
  log('ai',`ha preparato il rapporto di intervento per «${i.t}»`);log(STATE.me,'ha approvato il rapporto');toast('✅ Rapporto salvato tra i documenti della task');render();
}

/* ---------- team: celle, persone, ferie ---------- */
function cellSheet(p,d){
  const L=ints.filter(i=>i.d===d&&i.p.includes(p)).sort((a,b)=>a.s-b.s);
  sheet(`${P[p].f} · ${DAYS[d].f}`,stt(p,d)==='ferie'?`<div class="infobox">${ic('sun',17)}<span>In ferie: non assegnabile.</span></div>`:(L.length?L.map(iCard).join(''):'<p class="empty">Nessun intervento assegnato.</p>')+`<p class="mu sm">Carico: ${fmtH(loadOf(p,d))}/${capOf(p,d)} h (include trasferte e amministrazione).</p>`);
}
function personSheet(p,d){
  const week=DAYS.map((x,i)=>{const s=stt(p,i);return `<div class="dayb" style="padding:7px 0"><span>${x.s}</span><b style="font-size:13px;color:${s==='ferie'?'var(--mu)':'var(--tx)'}">${s==='ferie'?'🏖':s==='half'?'½':'●'}</b></div>`}).join('');
  sheet(esc(P[p].n),`<div class="row">${av(p,52)}<div class="g"><b>${P[p].r}</b><div class="mu sm">${P[p].sk.length?'Competenze: '+P[p].sk.join(', '):'Ufficio'}</div></div></div>
   <div class="lbl">Settimana</div><div class="daystrip">${week}</div>
   ${AB[p]?`<div class="infobox">${ic('sun',17)}<span>${Object.values(AB[p]).includes('ferie')?`Ferie ${ferieRange(p)}`:'Mezza giornata mercoledì'}</span></div>`:''}
   ${p!=='elena'?`<button class="btn full" data-a="ferie" data-p="${p}">${ic('sun',16)} Richiedi ferie per ${P[p].f}</button>`:''}`);
}
let FER={p:'luca',a:3,b:4};
function ferieSheet(pre){
  if(pre)FER.p=pre;
  sheet(aiTitle('Richiesta ferie'),`<div class="field"><label>Persona</label><select id="fe_p">${personOpts(FER.p,TECH)}</select></div>
   <div class="grid2"><div class="field"><label>Dal</label><select id="fe_a">${dayOpts(FER.a)}</select></div><div class="field"><label>Al</label><select id="fe_b">${dayOpts(FER.b)}</select></div></div>
   <button class="btn full" data-a="feAnalyse">Analizza impatto</button><div id="airesult"></div>`);
}
function feData(){
  const p=$('#fe_p').value,a=+$('#fe_a').value,b=+$('#fe_b').value;FER={p,a,b};
  if(b<a)return null;return {p,a,b};
}
function feAnalyse(){
  const f=feData();if(!f){toast('La data di fine è precedente all\'inizio');return}
  const aff=ints.filter(i=>i.p.includes(f.p)&&i.d>=f.a&&i.d<=f.b);
  const saved={};for(let d=f.a;d<=f.b;d++){saved[d]=AB[f.p]&&AB[f.p][d];AB[f.p]=AB[f.p]||{};AB[f.p][d]='ferie'}
  const plan=aff.map(i=>{const sb=substitute(i,[f.p]);return {i,best:sb.best}});
  for(let d=f.a;d<=f.b;d++){if(saved[d])AB[f.p][d]=saved[d];else delete AB[f.p][d]}
  if(AB[f.p]&&!Object.keys(AB[f.p]).length)delete AB[f.p];
  const nSub=tasks.reduce((a,t)=>a+t.subs.filter(s=>spct(s)<100&&s.p.includes(f.p)&&s.d>=f.a&&s.d<=f.b).length,0);
  const isT=role()==='titolare';
  setRes(box(`<div class="lbl" style="margin-bottom:6px">Impatto · ${P[f.p].f}, ${DAYS[f.a].s} ${DAYS[f.a].n} – ${DAYS[f.b].s} ${DAYS[f.b].n}</div>
   <p style="font-size:13.5px;margin-bottom:8px">Trovati <b>${aff.length} interventi</b> e <b>${nSub} subtask</b> nel periodo.</p>
   ${plan.length?plan.map(x=>`<div class="row" style="align-items:flex-start;padding:5px 0;gap:8px"><span style="color:${x.best?'var(--ok)':'var(--er)'}">${ic(x.best?'check':'alert',15,2.4)}</span><span style="font-size:13.5px"><b>${esc(x.i.t)}</b> · ${DAYS[x.i.d].s} ${fh(x.i.s)}<br><span class="mu">${x.best?'→ '+P[x.best].n:'nessun sostituto disponibile'}</span></span></div>`).join(''):'<p class="mu" style="font-size:13.5px">Nessun intervento da redistribuire.</p>'}
   <div style="display:flex;flex-direction:column;gap:8px;margin-top:10px"><button class="btn full" data-a="feApply">${isT?'Approva e applica il piano':'Invia richiesta al titolare'}</button><button class="btn ghost full" data-a="closeSheet">Rifiuta / annulla</button></div>`));
}
function feApply(){
  const f=feData();if(!f)return;
  if(role()!=='titolare'){log(STATE.me,`ha richiesto ferie per ${P[f.p].f} (${DAYS[f.a].s}–${DAYS[f.b].s})`);closeSheet();toast('Richiesta inviata a Marco');return}
  const aff=ints.filter(i=>i.p.includes(f.p)&&i.d>=f.a&&i.d<=f.b);
  AB[f.p]=AB[f.p]||{};for(let d=f.a;d<=f.b;d++)AB[f.p][d]='ferie';
  let n=0;aff.forEach(i=>{const sb=substitute(i,[f.p]);if(sb.best){i.p=i.p.map(x=>x===f.p?sb.best:x).filter((x,k,a)=>a.indexOf(x)===k);if(i.task)reassignTask(findTask(i.task),sb.best);n++}});
  log('ai',`ha analizzato l'impatto delle ferie di ${P[f.p].f} e proposto un piano (${n}/${aff.length} interventi)`);
  log(STATE.me,`ha approvato le ferie di ${P[f.p].f} e applicato il piano`);
  closeSheet();toast(`🏖 Ferie approvate. ${n} interventi redistribuiti.`);render();
}

/* ---------- moduli ---------- */
function openMod(id){
  if(id==='audit'||id==='pers')return push({v:id});
  if(locked(id)){toast(`Non hai l'autorizzazione per «${MODS[id].n}» (ruolo: ${ROLE_LABEL[role()]})`);return}
  if(MODS[id].soon)return push({v:'soon',id});
  push({v:id});
}
function modAddSheet(){
  const have=STATE.mods.map(m=>m.id),cat=Object.keys(MODS).filter(id=>!have.includes(id));
  sheet('Aggiungi modulo',cat.length?`<p class="mu" style="font-size:13px;margin-top:-4px">Attiva solo ciò che ti serve: l'app resta semplice.</p>`+cat.map(id=>`<button class="act" data-a="modDo" data-id="${id}"><span class="ai">${ic(MODS[id].ic,16)}</span><span class="g"><b style="display:block">${MODS[id].n}</b><span class="mu sm">${MODS[id].d}</span></span>${ic('plus',17)}</button>`).join(''):'<p class="empty">Hai già attivato tutti i moduli disponibili.</p>');
}

/* ---------- invito cliente e vista cliente ---------- */
function qrHTML(){
  let s=11;const r=()=>{s=(s*1103515245+12345)&0x7fffffff;return s/0x7fffffff};
  const n=15;let h='';
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const fx=x<5?0:x>9?10:-1,fy=y<5?0:y>9?10:-1;let k;
    if((fx>=0&&fy>=0&&!(fx===10&&fy===10))){const dx=x-fx,dy=y-fy;k=(dx===0||dx===4||dy===0||dy===4||(dx===2&&dy===2))?1:0}
    else k=r()>.52?1:0;
    h+=`<i class="${k?'k':''}"></i>`;
  }
  return `<div class="qr" role="img" aria-label="Codice QR dimostrativo">${h}</div>`;
}
function inviteSheet(){
  sheet('Invita il cliente',`<p class="mu" style="font-size:13.5px;margin-top:-4px">Il cliente apre il link dal browser: <b>nessuna app da installare</b>, nessuna registrazione. Gli basta confermare il numero di telefono.</p>
   ${qrHTML()}<div class="linkbox">https://cliente.esempio.app/g/Rk7x-92Qa</div>
   <div class="grid2"><button class="btn sec2" data-a="toast" data-m="SMS pronto da inviare">${ic('phone',15)} SMS</button><button class="btn sec2" data-a="toast" data-m="Email pronta da inviare">${ic('mail',15)} Email</button></div>
   <button class="btn sec2 full" data-a="toast" data-m="Link copiato">${ic('link',15)} Copia link</button>
   <button class="btn full" data-a="portalOpen">${ic('globe',16)} Mostra cosa vede il cliente</button>`);
}
const PORTAL={step:'otp',accepted:null,sent:[]};
function portalRender(){
  const p=$('#portal'),bar=`<div class="pbar"><button class="ib" data-a="portalClose" aria-label="Chiudi">${ic('x',20)}</button><div class="url">${ic('lock',13)} cliente.esempio.app/g/Rk7x-92Qa</div></div><div class="pbanner">${ic('eye',15)} Anteprima: così il cliente vede la pagina, senza installare nulla</div>`;
  if(PORTAL.step==='otp'){
    p.innerHTML=bar+`<div class="pbody" style="justify-content:center;text-align:center"><span style="color:var(--p);align-self:center">${ic('spark',40)}</span><h2 style="font-size:21px">ElettroService</h2><p class="mu">Ciao Giorgio! Per sicurezza conferma il tuo numero<br><b>333 ••• 567</b></p><div class="otp"><span>4</span><span>8</span><span>2</span><span>1</span></div><p class="mu sm">Codice ricevuto via SMS (dimostrativo)</p><button class="btn" data-a="portalGo">Conferma e continua</button></div>`;
  } else {
    const ni=ints.find(i=>i.cl==='Cliente Rossi'&&i.d===1);
    const pv=PORTAL.accepted===true?`<div class="okbox">${ic('check',18)}<span><b>Preventivo accettato.</b> Grazie! Riceverai la conferma dell'appuntamento.</span></div>`:PORTAL.accepted===false?`<div class="infobox">${ic('chat',17)}<span>Hai rifiutato il preventivo. Ti ricontatteremo per una soluzione diversa.</span></div>`:`<div class="row"><b>Preventivo n. 1251</b><span class="g"></span><span class="pill wn">Da approvare</span></div><p class="mu" style="font-size:13px;margin:4px 0 10px">Adeguamento quadro magazzino · 380,00 € + IVA</p><div class="row wr"><button class="btn sm" data-a="pAccept">Accetta</button><button class="btn sec2 sm" data-a="pDecline">Rifiuta</button><button class="btn ghost sm" data-a="pAsk">Ho una domanda</button></div>`;
    p.innerHTML=bar+`<div class="pbody"><div><h2 style="font-size:22px">Ciao, Giorgio</h2><p class="mu">Ecco i tuoi interventi con ElettroService</p></div>
     <div class="card"><div class="lbl" style="margin-bottom:10px">Oggi · sostituzione quadro elettrico</div><div class="tl">
       <div class="st done"><span class="dt">${ic('check',13,3)}</span><div><b style="font-size:14px">Richiesta ricevuta</b></div></div>
       <div class="st done"><span class="dt">${ic('check',13,3)}</span><div><b style="font-size:14px">Intervento programmato</b><div class="mu sm">Oggi 14:30 – 16:30</div></div></div>
       <div class="st now"><span class="dt"></span><div><b style="font-size:14px">Tecnici in arrivo</b><div class="row" style="margin-top:5px">${avs(['andrea','luca'],26)}<span class="mu sm">Andrea e Luca</span></div></div></div>
       <div class="st"><span class="dt"></span><div><b style="font-size:14px;color:var(--mu)">Intervento concluso</b></div></div></div></div>
     ${ni?`<div class="card"><div class="lbl">Prossimo appuntamento</div><b style="display:block;margin-top:4px">${esc(ni.t)}</b><div class="mu sm">${DAYS[ni.d].f}, ${fh(ni.s)} · ${P[ni.p[0]].n}</div></div>`:''}
     <div class="card">${pv}</div>
     <div class="card"><div class="lbl" style="margin-bottom:8px">Documenti</div><div style="display:flex;flex-direction:column;gap:7px"><div class="file"><span class="ico" style="width:34px;height:34px;border-radius:10px;background:var(--ps);color:var(--p);display:grid;place-items:center">${ic('doc',17)}</span><b style="font-size:13.5px">Fattura 2026-184.pdf</b></div><div class="file"><span class="ico" style="width:34px;height:34px;border-radius:10px;background:var(--ps);color:var(--p);display:grid;place-items:center">${ic('doc',17)}</span><b style="font-size:13.5px">Preventivo n. 1210.pdf</b></div></div></div>
     <div class="card"><div class="lbl" style="margin-bottom:8px">Scrivici</div>${PORTAL.sent.map(x=>`<div class="cm me" style="margin-bottom:6px"><b>Tu</b><p>${esc(x)}</p></div>`).join('')}<form class="compose" data-form="portal"><input placeholder="Scrivi un messaggio…" maxlength="200" aria-label="Messaggio per ElettroService"><button class="rb" aria-label="Invia">${ic('send',16)}</button></form><p class="mu sm" style="margin-top:6px">Il messaggio arriva nella chat dell'azienda.</p></div></div>`;
  }
  p.classList.add('open');
}
function portalClose(){$('#portal').classList.remove('open');PORTAL.step='otp'}

/* ---------- AI globale ---------- */
function aiAsk(q){
  const t=q.toLowerCase();
  if(/manca|materiale/.test(t)&&!/ferie/.test(t))return openSubAI('t1','s3','miss');
  if(/crea.*intervento|nuovo intervento|fissa/.test(t))return openIntProposal();
  if(/ferie|sostitu|riorganizz|paolo/.test(t)){
    const cf=ints.filter(i=>intStatus(i)==='Da riassegnare');
    return cf.length?openSubst(cf[0].id):sheet(aiTitle('Ferie e sostituzioni'),`<div class="okbox">${ic('check',18)}<span>Nessun conflitto: le attività di Paolo sono già state riassegnate.</span></div>`);
  }
  if(/chi pu|disponibil|assegn/.test(t))return openIntProposal();
  if(/ritard|rischi|scadenz|completare/.test(t)){
    const L=dueSoon();
    return sheet(aiTitle('Cosa rischiamo di non completare'),L.length?L.map(tk=>{const op=tk.subs.filter(s=>spct(s)<100),cf=taskConflicts(tk).length;return `<button class="card tap" data-a="openTask" data-id="${tk.id}"><div class="row"><b class="g" style="font-size:14.5px">${esc(tk.t)}</b><b>${tpct(tk)}%</b></div><div class="bar" style="margin:8px 0"><i style="width:${tpct(tk)}%"></i></div>${dueHTML(tk.d,tk.tm,false,'Scade ')}<p class="mu sm" style="margin-top:5px">${op.length} subtask aperte${cf?' · ⚠️ conflitto ferie':''}</p></button>`}).join(''):`<div class="okbox">${ic('check',18)}<span>Niente a rischio per oggi.</span></div>`);
  }
  if(/task|attivit/.test(t)){STATE.taskView='mine';setTab('task');return toast('Ecco le tue attività')}
  sheet(aiTitle('Posso aiutarti così'),`<p class="mu" style="font-size:13.5px;margin-top:-4px">Nella demo capisco comandi come questi:</p>`+["Chi può fare l'intervento Rossi domani?",'Riorganizza le attività di Paolo','Cosa rischiamo di non completare oggi?','Crea un intervento per Rossi martedì alle 15','Cosa manca per Preparare materiale?','Mostrami le mie attività'].map(x=>`<button class="act" data-a="aiChip" data-q="${esc(x)}"><span class="ai">${ic('spark',15)}</span>${esc(x)}</button>`).join(''));
}
const VOICE=["Chi può fare l'intervento Rossi domani?",'Riorganizza le attività di Paolo','Cosa rischiamo di non completare oggi?','Crea un intervento per Rossi martedì alle 15'];
let vi=0;

/* ---------- invio messaggi in chat ---------- */
function refreshMsgs(){const c=chatById(cur().id),m=$('#msgs');if(m){m.innerHTML=msgsHTML(c);m.scrollTop=m.scrollHeight}}
const REPL={c1:['Perfetto, grazie! Vi aspettiamo.'],c2:['Grazie mille, buona giornata.'],c3:['Va bene, grazie!'],g1:['Ricevuto 👍','Ok, ci penso io.'],g2:['Ricevuto 👍','Ok, vado.'],g3:['Perfetto, grazie.'],g4:['Ok Marco, ci sono volentieri 👍']};
function postMsg(c,m){
  chatMsgs(c).push(m);refreshMsgs();
  const reps=REPL[c.id];
  if(reps&&!c.annc&&m.f===STATE.me){
    const who=c.k==='cl'?'cl':c.members.filter(x=>x!==STATE.me&&x!=='paolo')[0];
    const ms=$('#msgs');if(ms){const ty=document.createElement('div');ty.className='typing';ty.id='typing';ty.textContent=(c.k==='cl'?c.n.split(' ')[0]:P[who].f)+' sta scrivendo…';ms.appendChild(ty);ms.scrollTop=ms.scrollHeight}
    setTimeout(()=>{
      chatMsgs(c).push(M(who,reps[rnd(reps.length)],nowStr()));
      const here=cur().v==='chatDetail'&&cur().id===c.id;
      if(here)refreshMsgs();else{c.unread=(c.unread||0)+1;render()}
    },1700);
  }
}
function chSend(){
  const c=chatById(cur().id),i=$('#chin'),x=(i.value||'').trim();if(!x)return;
  i.value='';i.style.height='auto';postMsg(c,M(STATE.me,x,nowStr()));
}
function chAttachSheet(){
  const c=chatById(cur().id),b=(a,i,t)=>`<button class="act" data-a="${a}"><span class="ai">${ic(i,16)}</span>${t}</button>`;
  sheet('Allega',b('attPhoto','camera','Foto o immagine')+b('attDoc','doc','Documento')+b('attLoc','pin','Posizione')+(c.k==='tm'?b('attCard','checksq','Scheda subtask «Preparare materiale»'):`<p class="mu sm">Le schede interne (task, subtask) si possono condividere solo nelle chat del team, mai con il cliente.</p>`));
}

/* ---------- registro azioni ---------- */
const A={
  closeSheet,tab:d=>setTab(d.v),back,bell:openBell,roles:openRoles,spaces:openSpaces,
  setRole:d=>{STATE.me=d.p;STATE.stack=[{v:'oggi'}];lastAI='';closeSheet();render();toast(`Ora vedi l'app come ${P[d.p].n} (${ROLE_LABEL[role()]})`)},
  notif:d=>{STATE.readNotif[d.k]=1;navGo(d.go)},readAll:()=>{buildNotifs().forEach(n=>STATE.readNotif[n.k]=1);closeSheet();render()},
  toast:d=>toast(d.m),
  subst:d=>openSubst(d.id),doSubst:d=>doSubst(d.id,d.to),moveInt:d=>moveInt(d.id,+d.d),
  openInt:d=>{closeSheet();STATE.stack.push({v:'intDetail',id:d.id});render()},goInt:d=>navGo('int:'+d.id),
  navTo:d=>toast('🧭 Nell\'app si apre il navigatore verso la sede'),
  openChat:d=>openChat(d.id),chatSeg:d=>{STATE.chatSeg=d.k;render()},
  chTopic:d=>{const c=chatById(cur().id);c.topic=d.t;render()},
  newTopic:()=>sheet('Nuovo argomento',`<div class="field"><label>Nome</label><input id="tp_n" maxlength="40" placeholder="Es. Collaudo"></div><button class="btn full" data-a="doNewTopic">Crea argomento</button>`),
  doNewTopic:()=>{const n=($('#tp_n').value||'').trim();if(!n){toast('Scrivi un nome');return}const c=chatById(cur().id);if(!c.topics[n])c.topics[n]=[];c.topic=n;closeSheet();render()},
  chSend,chAI:openChatAI,chAttach:chAttachSheet,
  attPhoto:()=>{const c=chatById(cur().id);closeSheet();postMsg(c,M(STATE.me,'Foto',nowStr(),{t:'photo',s:rnd(8)}))},
  attDoc:()=>{const c=chatById(cur().id);closeSheet();postMsg(c,M(STATE.me,'documento.pdf',nowStr(),{t:'doc'}))},
  attLoc:()=>{const c=chatById(cur().id);closeSheet();postMsg(c,M(STATE.me,'Via Roma 24',nowStr(),{t:'loc'}))},
  attCard:()=>{const c=chatById(cur().id);closeSheet();postMsg(c,M(STATE.me,'Preparare materiale',nowStr(),{t:'card',tid:'t1',sid:'s3'}))},
  chMic:()=>{const c=chatById(cur().id);toast('🎙 Messaggio vocale inviato');postMsg(c,M(STATE.me,'',nowStr(),{t:'voice',dur:'0:0'+(4+rnd(5)),tr:'Ok, arrivo tra dieci minuti e porto il materiale.'}))},
  readAnnc:()=>{const c=chatById('g0'),m=c.msgs[0];m.read[STATE.me]=1;c.unread=0;render()},
  invite:inviteSheet,newGroup:()=>sheet('Nuova chat del team',`<p class="mu" style="font-size:13.5px;margin-top:-4px">Crea un gruppo (es. «Cantiere Rossi») o un messaggio diretto. Le chat per intervento nascono da sole.</p><button class="btn full" data-a="toast" data-m="Gruppo creato nella versione completa">Crea gruppo</button>`),
  aiDo:d=>aiDo(d.k,d.c),useDraft:d=>useDraft(d.c),doIntervento:d=>doIntervento(d.to),doTopic,doVoiceTask,sendVerbale,sendQuote,
  contactForm,contactSave,ignoreContact:()=>{STATE.contactIgnored=true;render()},
  taskView:d=>{STATE.taskView=d.k;render()},taskFilter:d=>{STATE.taskFilter=d.k;render()},
  openTask:d=>{STATE.taskTab='subs';STATE.tf='all';closeSheet();STATE.stack.push({v:'taskDetail',id:d.id});render()},
  openSub:d=>{STATE.subTab='files';closeSheet();STATE.stack.push({v:'subDetail',tid:d.tid,sid:d.sid});render()},
  taskTab:d=>{STATE.taskTab=d.k;render()},subTab:d=>{STATE.subTab=d.k;render()},tf:d=>{STATE.tf=d.k;render()},
  tMode:d=>{const t=findTask(d.tid),p=tpct(t);t.mode=d.k;if(d.k==='man')t.man=p;render()},
  sMode:d=>{const s=findSub(d.tid,d.sid),p=spct(s);s.mode=d.k;if(d.k==='man')s.pct=p;render()},
  chk:d=>{const s=findSub(d.tid,d.sid),c=s.cl[+d.i];c.v=c.v?0:1;if(s.mode==='auto')toast(`Avanzamento ${clPct(s)}%`);render()},
  assign:d=>openAssign(d.tid,d.sid||''),pickP:d=>pickP(d.p),asgSave,asgForce:d=>asgForce(d.p),asgNo:()=>{ASG.warn=null;assignSheet()},
  asgAlt:d=>{ASG.sel=ASG.sel.filter(x=>x!==d.from);if(!ASG.sel.includes(d.p))ASG.sel.push(d.p);if(!ASG.resp||ASG.resp===d.from)ASG.resp=d.p;ASG.warn=null;assignSheet();toast(`${P[d.p].f} selezionato al suo posto`)},
  asgMove:d=>{const s=findSub(ASG.tid,ASG.sid);s.d=+d.d;ASG.sel.push(d.p);if(!ASG.resp)ASG.resp=d.p;ASG.warn=null;assignSheet();toast(`Scadenza spostata a ${DAYS[+d.d].f}`)},
  fixTask:d=>{const t=findTask(d.tid);if(t.int&&ints.find(i=>i.id===t.int)&&intConflicts(ints.find(i=>i.id===t.int)).length)return openSubst(t.int);const c=taskConflicts(t)[0];if(c)fixSub(t.id,c.s.id)},
  fixSub:d=>fixSub(d.tid,d.sid),doFixSub:d=>doFixSub(d.tid,d.sid,d.to),doMoveSub:d=>doMoveSub(d.tid,d.sid,+d.d),
  addSub:d=>addSubSheet(d.tid),doAddSub:d=>doAddSub(d.tid),nsForce:d=>doAddSub(d.tid,true),
  nsAlt:d=>{const w=window._ns;addSubSheet(d.tid);$('#ns_t').value=w.title;$('#ns_p').value=d.p;$('#ns_d').value=w.d;$('#ns_tm').value=w.tm;$('#ns_e').value=w.est},
  newTask:newTaskSheet,doNewTask,newInt:()=>newIntSheet(),doNewInt:()=>doNewInt(),niForce:()=>doNewInt(true),
  niAlt:d=>{const k={t:$('#ni_t').value,c:$('#ni_c').value,d:$('#ni_d').value,s:$('#ni_s').value,e:$('#ni_e').value};newIntSheet();$('#ni_t').value=k.t;$('#ni_c').value=k.c;$('#ni_d').value=k.d;$('#ni_s').value=k.s;$('#ni_e').value=k.e;$('#ni_p').value=d.p},
  addFile:d=>addFile(d.k,d.tid,d.sid),openFile:d=>openFile(d.tid,d.sid,+d.i),
  analyseFile:d=>{const t=findTask(d.tid),tg=d.sid?findSub(d.tid,d.sid):t,f=tg.files[+d.i];setRes(box(`<div class="lbl" style="margin-bottom:5px">Analisi AI</div><p style="font-size:13.5px;line-height:1.45">${analyse(f)}</p>`))},
  aiCtx:openCtxAI,aiSub:d=>openSubAI(d.tid,d.sid,'miss'),aiT:d=>aiT(d.k,d.tid),aiS:d=>aiS(d.k,d.tid,d.sid),aiI:d=>aiI(d.k,d.id),aiTCreate:d=>aiTCreate(d.tid),aiSend:d=>aiSend(d.tid),
  agSeg:d=>{STATE.agSeg=d.k;render()},agDay:d=>{STATE.agDay=+d.i;render()},intFilter:d=>{STATE.intFilter=d.k;render()},teamDay:d=>{STATE.teamDay=+d.k;render()},
  cell:d=>cellSheet(d.p,+d.d),person:d=>personSheet(d.p,+d.d),ferie:d=>ferieSheet(d.p),feAnalyse,feApply,
  intPhoto:d=>{const i=ints.find(x=>x.id===d.id);i.ph=i.ph||{prima:[],dopo:[]};i.ph[d.k].push({n:`${d.k}-${i.ph[d.k].length+1}.jpg`,s:rnd(8)});toast('📷 Foto aggiunta');render()},
  genReport:d=>genReport(d.id),saveReport:d=>saveReport(d.id),
  cqChip:d=>{STATE.q=d.q;render();toast('✨ Ricerca intelligente')},openContact:d=>{STATE.stack.push({v:'clienteDetail',id:d.id});render()},
  openMod:d=>openMod(d.id),modMove:d=>{const i=+d.i,j=i+ +d.k,m=STATE.mods;if(j<0||j>=m.length)return;[m[i],m[j]]=[m[j],m[i]];render()},
  modToggle:d=>{const m=STATE.mods[+d.i];const vis=STATE.mods.filter(x=>x.on&&!MODS[x.id].soon&&!locked(x.id)).length;if(m.on&&vis<=1&&!MODS[m.id].soon){toast('Lascia almeno un modulo visibile');return}m.on=!m.on;render()},
  modAdd:modAddSheet,modDo:d=>{STATE.mods.push({id:d.id,on:true});closeSheet();toast(`Modulo «${MODS[d.id].n}» aggiunto`);render()},
  portalOpen:()=>{closeSheet();PORTAL.step='otp';portalRender()},portalGo:()=>{PORTAL.step='home';portalRender()},portalClose,
  pAccept:()=>{PORTAL.accepted=true;log('ai','ha registrato: Giorgio Rossi ha accettato il preventivo n. 1251');portalRender();toast('✅ Preventivo accettato')},
  pDecline:()=>{PORTAL.accepted=false;portalRender()},pAsk:()=>toast('La domanda arriva nella chat del cliente'),
  restart:()=>location.reload(),
  aiChip:d=>{closeSheet();aiAsk(d.q)},
  aiMic:()=>{const q=VOICE[vi++%VOICE.length],inp=$('#aiq');toast('🎙 Sto ascoltando…');setTimeout(()=>{if(inp)inp.value=q},800);setTimeout(()=>{if(inp)inp.value='';aiAsk(q)},1700)}
};
const H={
  tpct:el=>{findTask(el.dataset.tid).man=+el.value;updPct(el.value)},
  spct:el=>{const s=findSub(el.dataset.tid,el.dataset.sid);s.pct=+el.value;s.mode='man';updPct(el.value)},
  cq:el=>{STATE.q=el.value;const l=$('#clist');if(l)l.innerHTML=clistHTML(STATE.q)}
};
function updPct(v){const p=$('#pctv');if(p)p.textContent=v+'%';const b=$('#pbar i');if(b)b.style.width=v+'%'}

/* ---------- eventi ---------- */
function init(){
  // ruota gli ID "n" dei nuovi interventi in modo univoco
  const ph=$('#phone');
  ph.addEventListener('click',e=>{
    const el=e.target.closest('[data-a]');if(!el||el.disabled)return;
    const f=A[el.dataset.a];if(!f)return;
    f(el.dataset,el,e);
  });
  ph.addEventListener('input',e=>{const el=e.target;if(el.dataset&&el.dataset.in&&H[el.dataset.in])H[el.dataset.in](el);if(el.id==='chin'){el.style.height='auto';el.style.height=Math.min(90,el.scrollHeight)+'px'}});
  ph.addEventListener('change',e=>{if(e.target.type==='range')render()});
  ph.addEventListener('submit',e=>{
    e.preventDefault();const f=e.target;
    if(f.id==='aiform'){const i=$('#aiq'),q=i.value.trim();if(!q){toast('Scrivi o detta una richiesta');return}i.value='';aiAsk(q);return}
    if(f.dataset.form==='cm')return addComment(f);
    if(f.dataset.form==='portal'){const i=f.querySelector('input'),x=i.value.trim();if(!x)return;PORTAL.sent.push(x);const c=chatById('c1');c.topics['Generale'].push(M('cl',x,nowStr()));c.unread=(c.unread||0)+1;log('ai',`ha ricevuto un messaggio dal link cliente di Giorgio Rossi`);portalRender();toast('Messaggio inviato all\'azienda');render()}
  });
  ph.addEventListener('keydown',e=>{
    if(e.key==='Enter'&&!e.shiftKey&&e.target.id==='chin'){e.preventDefault();chSend()}
    if(e.key==='Escape'){closeSheet()}
  });
  render();
}
document.addEventListener('DOMContentLoaded',init);
