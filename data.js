'use strict';
/* ============================================================
   DATI DI FANTASIA + LOGICA (disponibilità, capacità, task)
   ============================================================ */
const DAYS=[
  {s:'Lun',n:14,f:'Lunedì 14 dicembre'},{s:'Mar',n:15,f:'Martedì 15 dicembre'},
  {s:'Mer',n:16,f:'Mercoledì 16 dicembre'},{s:'Gio',n:17,f:'Giovedì 17 dicembre'},
  {s:'Ven',n:18,f:'Venerdì 18 dicembre'}
];
const P={
  marco:{n:'Marco Ricci',f:'Marco',i:'MR',r:'Titolare',c:'#3d4fd1',sk:['Quadri','Impianti civili']},
  elena:{n:'Elena Greco',f:'Elena',i:'EG',r:'Segreteria',c:'#c2569b',sk:[]},
  paolo:{n:'Paolo Bianchi',f:'Paolo',i:'PB',r:'Tecnico',c:'#d9822b',sk:['Quadri','Impianti civili']},
  andrea:{n:'Andrea Bruni',f:'Andrea',i:'AB',r:'Tecnico',c:'#2b86c5',sk:['Quadri','Impianti civili','Fotovoltaico']},
  luca:{n:'Luca Conti',f:'Luca',i:'LC',r:'Tecnico',c:'#6f6bd6',sk:['Impianti civili','Domotica']}
};
const TECH=['marco','paolo','andrea','luca'];      // persone operative sul campo
const SUBST=['paolo','andrea','luca','marco'];            // candidati alla sostituzione
const ROLE={marco:'titolare',elena:'segreteria',andrea:'tecnico'};
const ROLE_LABEL={titolare:'Titolare',segreteria:'Segreteria',tecnico:'Tecnico'};

/* ---------- disponibilità ---------- */
const AB={paolo:{1:'ferie',2:'ferie',3:'ferie',4:'ferie'},luca:{2:'half'}};
const EXTRA={luca:{0:3},marco:{0:3},andrea:{0:1},paolo:{0:1}}; // ore di trasferte/amministrazione
const stt=(p,d)=>(AB[p]&&AB[p][d])||'ok';
const capOf=(p,d)=>stt(p,d)==='ferie'?0:stt(p,d)==='half'?4:8;
let ints=[];
const loadOf=(p,d)=>ints.filter(i=>i.d===d&&i.p.includes(p)).reduce((a,i)=>a+i.e-i.s,0)+((EXTRA[p]&&EXTRA[p][d])||0);

ints=[
 {id:'i1',t:'Manutenzione quadro condominiale',cl:'Condominio Bellini',ad:'Via Verdi 12',d:0,s:8,e:10,p:['luca'],st:'Completato',sk:'Quadri'},
 {id:'i2',t:'Sostituzione prese e punti luce',cl:'Studio Verdi',ad:'Via Dante 5',d:0,s:8.5,e:10.5,p:['paolo'],st:'Completato',sk:'Impianti civili'},
 {id:'i3',t:'Sostituzione differenziale',cl:'Pizzeria Napoli',ad:'Via Garibaldi 8',d:0,s:11,e:12.5,p:['paolo'],st:'Completato',sk:'Quadri'},
 {id:'i4',t:'Sopralluogo per preventivo',cl:'Famiglia Bianchi',ad:'Via Pascoli 9',d:0,s:12,e:14,p:['marco'],st:'In corso',sk:''},
 {id:'i5',t:'Sostituzione quadro elettrico',cl:'Cliente Rossi',ad:'Via Roma 24',d:0,s:14.5,e:16.5,p:['andrea','luca'],st:'Confermato',sk:'Quadri',task:'t1'},
 {id:'i6',t:'Installazione luci emergenza',cl:'Hotel Aurora',ad:'Corso Italia 40',d:0,s:17,e:18,p:['marco','paolo'],st:'Programmato',sk:'Impianti civili'},
 {id:'i7',t:'Verifica impianto',cl:'Panificio Neri',ad:'Via Mazzini 3',d:1,s:9,e:11,p:['paolo'],st:'Programmato',sk:'Impianti civili',task:'t4'},
 {id:'i8',t:'Controllo differenziali',cl:'Condominio Bellini',ad:'Via Verdi 12',d:1,s:10,e:12,p:['luca'],st:'Programmato',sk:'Quadri',task:'t3'},
 {id:'i10',t:'Sopralluogo impianto fotovoltaico',cl:'Villa Marchetti',ad:'Via dei Pini 7',d:1,s:11.5,e:13,p:['andrea'],st:'Programmato',sk:'Fotovoltaico'},
 {id:'i9',t:'Installazione punti luce',cl:'Studio Verdi',ad:'Via Dante 5',d:1,s:14,e:16,p:['marco','luca'],st:'Programmato',sk:'Impianti civili'},
 {id:'i11',t:'Installazione impianto fotovoltaico',cl:'Villa Marchetti',ad:'Via dei Pini 7',d:2,s:8.5,e:12.5,p:['andrea','luca'],st:'Programmato',sk:'Fotovoltaico'},
 {id:'i12',t:'Revisione impianto',cl:'Hotel Aurora',ad:'Corso Italia 40',d:2,s:9,e:12,p:['marco'],st:'Programmato',sk:'Impianti civili'},
 {id:'i13',t:'Cablaggio quadro',cl:'Panificio Neri',ad:'Via Mazzini 3',d:3,s:8,e:12,p:['andrea'],st:'Programmato',sk:'Quadri'},
 {id:'i14',t:'Assistenza impianto',cl:'Pizzeria Napoli',ad:'Via Garibaldi 8',d:3,s:9,e:11,p:['luca'],st:'Programmato',sk:'Impianti civili'},
 {id:'i15',t:'Manutenzione periodica',cl:'Condominio Bellini',ad:'Via Verdi 12',d:4,s:8,e:12,p:['marco','luca'],st:'Programmato',sk:'Quadri'},
 {id:'i16',t:'Collaudo impianto',cl:'Villa Marchetti',ad:'Via dei Pini 7',d:4,s:14,e:16,p:['andrea'],st:'Programmato',sk:'Fotovoltaico'}
];

/* ---------- task ---------- */
const mkS=(o)=>Object.assign({pct:0,d:0,tm:'12:00',p:[],resp:'',pr:'Media',est:1,mode:'man',cl:null,desc:'',files:[],com:[]},o);
let tasks=[
 {id:'t1',cx:'Intervento Rossi',t:'Installazione nuovo quadro',d:0,tm:'18:00',pr:'Alta',resp:'marco',p:['marco','andrea','luca'],mode:'auto',man:50,est:'7h 30m',int:'i5',
  desc:'Sostituzione del vecchio quadro elettrico del negozio con un nuovo quadro da 24 moduli, differenziale da 25A e verifica finale dell\'impianto.',
  files:[{k:'photo',n:'quadro-prima.jpg',by:'marco',w:'Oggi 08:40',s:1},{k:'doc',n:'schema-impianto.pdf',by:'andrea',w:'Ieri 17:10'}],
  com:[{by:'marco',w:'Ieri 17:30',x:'Ricordatevi di fotografare il quadro prima di toccare qualsiasi cosa.'}],
  subs:[
   mkS({id:'s1',t:'Sopralluogo',pct:100,d:-3,p:['marco'],resp:'marco',est:1,desc:'Verifica dello stato del quadro esistente.',
     files:[{k:'photo',n:'sopralluogo-quadro.jpg',by:'marco',w:'Ven 11 dic',s:7}],
     com:[{by:'marco',w:'Ven 11 dic',x:'Quadro esistente non a norma: va sostituito completamente.'},{by:'elena',w:'Ven 11 dic',x:'Il cliente conferma la data di oggi.'}]}),
   mkS({id:'s2',t:'Ordinare materiale',pct:100,d:-2,p:['elena'],resp:'elena',est:.5,desc:'Ordine a Elettrogross Srl.',
     com:[{by:'elena',w:'Sab 12 dic',x:'Ordine confermato, consegna in mattinata.'}]}),
   mkS({id:'s3',t:'Preparare materiale',pct:50,d:0,tm:'13:00',p:['andrea','luca'],resp:'andrea',pr:'Alta',est:1.5,mode:'auto',
     desc:'Preparare quadro, differenziale, cavi ed etichette necessari per l\'intervento Rossi.',
     cl:[{x:'Quadro 24 moduli',v:1},{x:'Differenziale ABB 25A',v:1,n:'Trovato nel furgone 2'},{x:'Cavo 6 mm',v:0},{x:'Etichette',v:0}],
     files:[{k:'photo',n:'differenziale-abb.jpg',by:'andrea',w:'Oggi 10:31',s:2},{k:'photo',n:'furgone-2.jpg',by:'marco',w:'Oggi 10:27',s:3},{k:'photo',n:'materiale-pronto.jpg',by:'luca',w:'Oggi 11:40',s:4},
            {k:'doc',n:'distinta-materiali.xlsx',by:'andrea',w:'Oggi 09:50'},{k:'doc',n:'scheda-differenziale.pdf',by:'andrea',w:'Oggi 10:35'}],
     com:[{by:'andrea',w:'10:22',x:'Manca il differenziale ABB da 25A.'},{by:'marco',w:'10:25',x:'È nel furgone 2.'},{by:'andrea',w:'10:31',x:'Trovato 👍'},{by:'luca',w:'11:05',x:'Preparo io il quadro. Cavo e etichette entro le 13.'}]}),
   mkS({id:'s4',t:'Installazione quadro',pct:0,d:0,tm:'16:30',p:['andrea','luca'],resp:'andrea',pr:'Alta',est:2,desc:'Installazione e collegamento del nuovo quadro, prova dei differenziali.'}),
   mkS({id:'s5',t:'Rapporto finale e foto',pct:0,d:0,tm:'17:30',p:['andrea'],resp:'andrea',est:.5,desc:'Foto dopo l\'intervento e rapportino per il cliente.'})
  ]},
 {id:'t2',cx:'Amministrazione',t:'Inviare preventivo Bianchi',d:1,tm:'12:00',pr:'Media',resp:'elena',p:['elena','marco'],mode:'auto',man:25,est:'3h',desc:'Preventivo per la sostituzione del quadro elettrico di casa Bianchi.',files:[],com:[{by:'marco',w:'Oggi 09:00',x:'Dopo il sopralluogo mandami le misure.'}],
  subs:[
   mkS({id:'s1',t:'Raccogliere richiesta cliente',pct:100,d:-1,p:['elena'],resp:'elena',est:.5,com:[{by:'elena',w:'Ieri',x:'Richiesta ricevuta in chat.'}]}),
   mkS({id:'s2',t:'Sopralluogo Via Pascoli 9',d:0,tm:'14:00',p:['marco'],resp:'marco',est:2}),
   mkS({id:'s3',t:'Calcolo materiali e manodopera',d:1,tm:'10:00',p:['elena'],resp:'elena',est:1}),
   mkS({id:'s4',t:'Invio preventivo al cliente',d:1,tm:'12:00',p:['elena'],resp:'elena',est:.5})
  ]},
 {id:'t3',cx:'Contratto manutenzione',t:'Manutenzione Condominio Bellini',d:4,tm:'17:00',pr:'Media',resp:'marco',p:['luca','marco'],mode:'auto',man:65,est:'6h',int:'i8',desc:'Controlli periodici dell\'impianto condominiale e verbale per l\'assemblea.',files:[],com:[],
  subs:[
   mkS({id:'s1',t:'Controllo differenziali',pct:100,d:-1,p:['luca'],resp:'luca',est:2}),
   mkS({id:'s2',t:'Misura isolamento',pct:100,d:-1,p:['luca'],resp:'luca',est:1}),
   mkS({id:'s3',t:'Verbale di manutenzione',pct:60,d:2,tm:'12:00',p:['marco'],resp:'marco',est:1,files:[{k:'doc',n:'verbale-manutenzione-bellini.pdf',by:'marco',w:'Ieri 18:20'}]}),
   mkS({id:'s4',t:'Fotografare quadro finale',d:3,tm:'12:00',p:['andrea'],resp:'andrea',est:.5,desc:'Foto del quadro a fine manutenzione da allegare al verbale.'})
  ]},
 {id:'t4',cx:'Intervento · domani',t:'Verifica impianto Panificio Neri',d:1,tm:'11:00',pr:'Alta',resp:'paolo',p:['paolo'],mode:'auto',man:0,est:'3h',int:'i7',desc:'Verifica dell\'impianto elettrico del forno e del laboratorio.',files:[],com:[],
  subs:[
   mkS({id:'s1',t:'Preparare strumenti di misura',d:0,tm:'17:00',p:['paolo'],resp:'paolo',est:.5}),
   mkS({id:'s2',t:'Verifica impianto in sede',d:1,tm:'11:00',p:['paolo'],resp:'paolo',pr:'Alta',est:2}),
   mkS({id:'s3',t:'Rapporto di verifica',d:1,tm:'11:30',p:['paolo'],resp:'paolo',est:.5})
  ]},
 {id:'t5',cx:'Magazzino',t:'Ordine materiale magazzino',d:2,tm:'12:00',pr:'Bassa',resp:'elena',p:['elena'],mode:'auto',man:50,est:'1h',desc:'Riordino cavi e differenziali sotto scorta minima.',files:[],com:[],
  subs:[mkS({id:'s1',t:'Verificare scorte',pct:100,d:-1,p:['elena'],resp:'elena',est:.5}),mkS({id:'s2',t:'Ordinare cavi e differenziali',d:2,tm:'12:00',p:['elena'],resp:'elena',est:.5})]},
 {id:'t6',cx:'Intervento',t:'Collaudo impianto Hotel Aurora',d:-2,tm:'17:00',pr:'Media',resp:'marco',p:['marco','paolo'],mode:'auto',man:100,est:'4h',desc:'Collaudo finale e consegna certificazioni.',files:[{k:'doc',n:'certificazione-aurora.pdf',by:'marco',w:'Sab 12 dic'}],com:[],
  subs:[mkS({id:'s1',t:'Collaudo',pct:100,d:-2,p:['marco','paolo'],resp:'marco',est:3}),mkS({id:'s2',t:'Consegna certificazioni',pct:100,d:-2,p:['marco'],resp:'marco',est:1})]}
];

/* ---------- logica task ---------- */
const clPct=s=>s.cl&&s.cl.length?Math.round(s.cl.filter(c=>c.v).length/s.cl.length*100):0;
const spct=s=>(s.cl&&s.cl.length&&s.mode==='auto')?clPct(s):s.pct;
const tpct=t=>(t.mode==='auto'&&t.subs.length)?Math.round(t.subs.reduce((a,s)=>a+spct(s),0)/t.subs.length):t.man;
const sStatus=s=>spct(s)>=100?'Completata':spct(s)>0?'In corso':'Da fare';
const tDone=t=>tpct(t)>=100;
const toMin=tm=>{const [h,m]=tm.split(':').map(Number);return h*60+m};
function sev(d,tm){const diff=d*1440+toMin(tm)-STATE.now;return diff<0?'red':diff<1440?'orange':diff<4320?'yellow':'green'}
function dueTxt(d,tm){
  if(d===0)return 'Oggi '+tm; if(d===1)return 'Domani '+tm;
  if(d<0)return 'Scaduta'; const D=DAYS[d]; return D?D.s+' '+D.n+' dic':'—';
}
const allFiles=t=>t.files.concat(...t.subs.map(s=>s.files));
const allCom=t=>t.com.concat(...t.subs.map(s=>s.com));
const findTask=id=>tasks.find(t=>t.id===id);
const findSub=(tid,sid)=>{const t=findTask(tid);return t&&t.subs.find(s=>s.id===sid)};
const taskConflicts=t=>{const out=[];t.subs.forEach(s=>{if(spct(s)<100)s.p.forEach(p=>{if(s.d>=0&&stt(p,s.d)==='ferie')out.push({s,p})})});return out};
const mineTask=(t,me)=>t.p.includes(me)||t.subs.some(s=>s.p.includes(me));

/* ---------- interventi / disponibilità ---------- */
const fh=x=>{const h=Math.floor(x),m=Math.round((x-h)*60);return String(h).padStart(2,'0')+':'+String(m).padStart(2,'0')};
const intConflicts=i=>i.p.filter(p=>i.d>=0&&stt(p,i.d)==='ferie');
const intStatus=i=>(i.st==='Programmato'&&intConflicts(i).length)?'Da riassegnare':i.st;
function busyWith(p,i){return ints.find(o=>o.id!==i.id&&o.d===i.d&&o.p.includes(p)&&o.s<i.e&&i.s<o.e)}
function ferieRange(p){const ds=Object.keys(AB[p]||{}).filter(d=>AB[p][d]==='ferie').map(Number).sort();return ds.length?`${DAYS[ds[0]].n}–${DAYS[ds[ds.length-1]].n} dicembre`:''}
function substitute(i,exclude){
  const dur=i.e-i.s,lines=[];let best=null,bestScore=1e9;
  const ex=exclude||[];
  ex.forEach(p=>{if(stt(p,i.d)==='ferie')lines.push({p,ok:false,x:`${P[p].f} è in ferie (${ferieRange(p)})`})});
  SUBST.filter(p=>!ex.includes(p)).forEach(p=>{
    const b=busyWith(p,i),c=capOf(p,i.d),l=loadOf(p,i.d);
    if(stt(p,i.d)==='ferie'){lines.push({p,ok:false,x:`${P[p].f} è in ferie`});return}
    if(b){lines.push({p,ok:false,x:`${P[p].f} ha già «${b.t}» ${fh(b.s)}–${fh(b.e)}`});return}
    if(l+dur>c){lines.push({p,ok:false,x:`${P[p].f} supererebbe la capacità (${fmtH(l+dur)}/${c}h)`});return}
    if(i.sk&&!P[p].sk.includes(i.sk)){lines.push({p,ok:false,x:`${P[p].f} non ha la competenza «${i.sk}»`});return}
    const score=l/c;lines.push({p,ok:true,x:`${P[p].f} è disponibile ${fh(i.s)}–${fh(i.e)}${i.sk?' e ha le competenze richieste':''} (${fmtH(l)}/${c}h)`,score});
    if(score<bestScore){bestScore=score;best=p}
  });
  return {best,lines};
}
/* verifica assegnazione: ok | warn | block */
function assignCheck(p,d,est){
  if(d<0)return {lvl:'ok',msg:''};
  if(stt(p,d)==='ferie')return {lvl:'block',msg:`${P[p].f} non è disponibile: ferie ${ferieRange(p)}.`};
  const c=capOf(p,d),l=loadOf(p,d);
  if(l+est>c)return {lvl:'warn',msg:`${P[p].f} supererebbe la capacità giornaliera di ${Math.round((l+est-c)*10)/10}h (${l}/${c}h già assegnate).`};
  return {lvl:'ok',msg:''};
}

/* ---------- stato globale ---------- */
const STATE={
  me:'marco',stack:[{v:'oggi'}],now:12*60+40,clock:12*60+40,
  taskView:'tasks',taskFilter:'all',taskTab:'subs',subTab:'files',
  agSeg:'day',agDay:0,teamDay:0,intFilter:'all',chatSeg:'cl',
  contactSaved:false,q:'',readNotif:{},sound:false,rec:null,newIds:{},
  mods:[
   {id:'oggi',on:true},{id:'chat',on:true},{id:'task',on:true},{id:'agenda',on:true},
   {id:'clienti',on:true},{id:'interventi',on:true},{id:'team',on:true}
  ]
};
const MODS={
  oggi:{n:'Oggi',ic:'home',d:'Panoramica della giornata'},
  chat:{n:'Chat',ic:'chat',d:'Clienti e team'},
  task:{n:'Task',ic:'check',d:'Attività e subtask'},
  agenda:{n:'Agenda',ic:'calendar',d:'Interventi e team'},
  clienti:{n:'Clienti',ic:'user',d:'Rubrica intelligente'},
  interventi:{n:'Interventi',ic:'tool',d:'Lavori, foto e rapporti'},
  team:{n:'Team',ic:'users',d:'Ferie, capacità, competenze'},
  preventivi:{n:'Preventivi',ic:'file',d:'Bozze AI e approvazione',soon:1},
  magazzino:{n:'Magazzino',ic:'box',d:'Scorte e materiali',soon:1},
  flotta:{n:'Flotta',ic:'truck',d:'Furgoni e attrezzature',soon:1},
  documenti:{n:'Documenti',ic:'scan',d:'Scansioni e certificazioni',soon:1},
  spese:{n:'Spese',ic:'euro',d:'Costi e rimborsi',soon:1},
  dashboard:{n:'Dashboard',ic:'chart',d:'Numeri dell\'azienda',soon:1}
};
const LOCKED={
  titolare:[],
  segreteria:['magazzino','flotta','spese','dashboard'],
  tecnico:['clienti','preventivi','magazzino','flotta','spese','dashboard','documenti']
};
const role=()=>ROLE[STATE.me];
const locked=id=>LOCKED[role()].includes(id);

/* ---------- audit ---------- */
let audit=[
 {w:'10:31',a:'luca',x:'ha aggiornato «Preparare materiale» al 50%'},
 {w:'10:22',a:'andrea',x:'ha aggiunto un commento a «Preparare materiale»'},
 {w:'09:12',a:'ai',x:'ha estratto il contatto Giorgio Rossi dalla chat (in attesa di Salva)'},
 {w:'08:03',a:'marco',x:'ha confermato la proposta dell\'AI per l\'intervento Rossi'},
 {w:'08:02',a:'ai',x:'ha proposto Andrea e Luca per «Sostituzione quadro elettrico»'},
 {w:'07:58',a:'elena',x:'ha creato l\'intervento «Sostituzione quadro elettrico» · Rossi'}
];
function stamp(){STATE.clock+=1+Math.floor(Math.random()*2);return String(Math.floor(STATE.clock/60)).padStart(2,'0')+':'+String(STATE.clock%60).padStart(2,'0')}
function log(a,x){audit.unshift({w:stamp(),a,x})}

/* ---------- chat ---------- */
const M=(f,x,w,o)=>Object.assign({f,t:'text',x,w},o||{});
let chats=[
 {id:'c1',k:'cl',n:'Giorgio Rossi',sub:'Rossi Market · Via Roma 24',ini:'GR',col:'#2f9d6b',unread:2,vis:['marco','elena','andrea'],topic:'Generale',
  topics:{
   'Generale':[
    M('cl','Buongiorno, oggi venite per il quadro, ma volevo segnalarvi un altro problema: nel magazzino sul retro salta il salvavita quando accendiamo la cella frigo.','09:12'),
    M('marco','Buongiorno Giorgio, grazie della segnalazione. Oggi siamo da voi alle 14:30. Ci manda una foto del quadro del magazzino?','09:30'),
    M('cl','Quadro del magazzino','10:05',{t:'photo',s:5,salv:1}),
    M('cl','Ecco la foto. Potete passare domani pomeriggio per controllare? Il referente sono io, Giorgio, 333 1234567.','10:06',{salv:1})
   ],
   'Impianto negozio':[M('marco','Quadro nuovo da 24 moduli confermato. Arriviamo oggi alle 14:30.','Ieri 16:20'),M('cl','Perfetto, grazie. Il negozio resta aperto fino alle 19.','Ieri 16:41')],
   'Preventivo':[M('sys','Preventivo n. 1210 accettato dal cliente','Sab 12 dic',{t:'sys'})],
   'Fattura':[M('elena','Fattura 2026/184 inviata via email. Grazie!','Sab 12 dic')]
  },
  facts:[['Referente','Giorgio Rossi'],['Telefono','333 1234567'],['Indirizzo','Via Roma 24 · magazzino sul retro'],['Problema','Il salvavita scatta quando si accende la cella frigo'],['Richiesta','Controllo domani pomeriggio'],['Priorità','Media']],
  sum:'Il cliente segnala che nel magazzino sul retro il salvavita scatta quando accende la cella frigo. Ha inviato una foto del quadro e chiede un controllo domani pomeriggio. Referente: Giorgio, 333 1234567.',
  miss:'Per la diagnosi mancano: potenza della cella frigo, ora in cui scatta il salvavita e una foto della targhetta del differenziale. Posso preparare le domande da inviare.'},
 {id:'c2',k:'cl',n:'Condominio Bellini',sub:'Sig.ra Ferri · amministratrice',ini:'CB',col:'#7a5ac8',unread:1,vis:['marco','elena'],topic:'Generale',
  topics:{'Generale':[M('cl','Buongiorno, ci potete mandare il verbale dell\'ultima manutenzione? Ci serve per l\'assemblea di giovedì.','11:48')],'Manutenzione':[M('luca','Controlli differenziali completati, tutto regolare.','Ieri 15:02')]},
  facts:[['Richiedente','Sig.ra Ferri (amministratrice)'],['Richiesta','Verbale ultima manutenzione'],['Scadenza','Assemblea di giovedì'],['Priorità','Media']],
  sum:'L\'amministratrice chiede il verbale dell\'ultima manutenzione per l\'assemblea di giovedì 17 dicembre.',
  miss:'Nessuna informazione mancante. Il verbale è al 60% nella task «Manutenzione Condominio Bellini»: va completato prima di inviarlo.'},
 {id:'c3',k:'cl',n:'Famiglia Bianchi',sub:'Via Pascoli 9',ini:'FB',col:'#d9822b',unread:0,vis:['marco','elena'],topic:'Generale',
  topics:{
   'Generale':[M('cl','Buongiorno, vorremmo un preventivo per sostituire il quadro elettrico di casa: ha 24 moduli e salta spesso.','Ieri 18:40'),M('marco','Buongiorno! Oggi alle 12:00 passiamo per un sopralluogo, poi vi inviamo il preventivo.','Oggi 08:15')],
   'Preventivo':[]
  },
  facts:[['Richiesta','Preventivo sostituzione quadro'],['Quadro attuale','24 moduli, scatta spesso'],['Sopralluogo','Oggi 12:00–14:00'],['Priorità','Normale']],
  sum:'La famiglia chiede un preventivo per sostituire il quadro elettrico da 24 moduli che scatta spesso. Sopralluogo in corso oggi dalle 12:00.',
  miss:'Dopo il sopralluogo servono: numero di circuiti, presenza di messa a terra e potenza contrattuale.'},
 {id:'g0',k:'tm',n:'Annunci azienda',sub:'Tutti · solo i responsabili scrivono',ini:'',ic:'mega',col:'#3d4fd1',unread:1,members:['marco','elena','paolo','andrea','luca'],annc:true,
  msgs:[M('marco','Da domani Paolo è in ferie fino a venerdì 18. Controllate le vostre attività e segnalate eventuali conflitti. Grazie a tutti.','Ieri 18:00',{t:'annc',read:{}})],
  sum:'Annuncio del titolare: Paolo in ferie da domani fino a venerdì 18. Ognuno deve controllare le proprie attività.',miss:'Un solo annuncio non ancora letto.'},
 {id:'g1',k:'tm',n:'Tecnici',sub:'Marco, Paolo, Andrea, Luca',ini:'TE',col:'#2b86c5',unread:0,members:['marco','paolo','andrea','luca'],
  msgs:[M('andrea','Sono al deposito, ritiro il differenziale?','Oggi 10:12'),M('marco','Controlla prima il furgone 2.','Oggi 10:14'),M('paolo','Domani non ci sono, lascio le chiavi del furgone 3 in ufficio.','Oggi 11:20'),M('luca','Ok, passo io a prenderle.','Oggi 11:22')],
  sum:'Andrea cerca il differenziale (nel furgone 2). Paolo lascia le chiavi del furgone 3 in ufficio, Luca le ritira.',miss:'Nessuna decisione aperta.'},
 {id:'g2',k:'tm',n:'Intervento Rossi',sub:'Chat automatica · Marco, Andrea, Luca',ini:'',ic:'tool',col:'#1f9d6a',unread:2,members:['marco','andrea','luca'],auto:true,
  msgs:[
   M('sys','Chat creata automaticamente per l\'intervento «Sostituzione quadro elettrico» · Rossi','07:58',{t:'sys'}),
   M('marco','Ricordate: foto prima e dopo, e firma del cliente sul rapportino.','08:05'),
   M('andrea','','11:52',{t:'voice',dur:'0:14',tr:'Marco, il cavo da sei millimetri è finito. Passo dal magazzino prima di arrivare dal cliente e prendo anche le etichette.'}),
   M('luca','Ok, io preparo il quadro.','11:55'),
   M('andrea','Preparare materiale','11:56',{t:'card',tid:'t1',sid:'s3'})
  ],
  sum:'Marco ricorda foto prima/dopo e firma. Andrea segnala che il cavo da 6 mm è finito e passerà dal magazzino a prendere cavo ed etichette. Luca prepara il quadro.',
  miss:'Mancano ancora cavo da 6 mm ed etichette (subtask «Preparare materiale» al 50%).'},
 {id:'g3',k:'tm',n:'Ufficio',sub:'Marco, Elena',ini:'UF',col:'#c2569b',unread:0,members:['marco','elena'],
  msgs:[M('elena','Ho ordinato i differenziali, arrivano mercoledì.','Oggi 09:40'),M('marco','Perfetto, grazie.','Oggi 09:41')],
  sum:'Elena ha ordinato i differenziali: arrivano mercoledì.',miss:'Nessuna informazione mancante.'},
 {id:'g4',k:'tm',n:'Andrea Bruni',sub:'Messaggio diretto',ini:'AB',col:'#2b86c5',unread:0,members:['marco','andrea'],
  msgs:[M('marco','Domani mattina hai uno slot libero: ti va di coprire Paolo da Panificio Neri?','Oggi 12:05')],
  sum:'Marco chiede ad Andrea di coprire Paolo domani mattina.',miss:'In attesa di risposta di Andrea.'}
];
ints.find(i=>i.id==='i5').ph={prima:[{n:'quadro-prima.jpg',s:1}],dopo:[]};
const chatById=id=>chats.find(c=>c.id===id);
const chatMsgs=c=>c.topics?c.topics[c.topic]:c.msgs;
const chatVisible=c=>c.k==='cl'?c.vis.includes(STATE.me):c.members.includes(STATE.me);

/* ---------- contatti ---------- */
let contacts=[
 {id:'k1',n:'Rossi Market',t:'Azienda',cat:'Cliente',ad:'Via Roma 24',ph:'333 1234567',tags:['negozio','salvavita','quadro elettrico'],note:'Referente: Giorgio Rossi. Quadro sostituito oggi, segnalato problema al salvavita del magazzino.',last:'Oggi',chat:'c1'},
 {id:'k2',n:'Condominio Bellini',t:'Azienda',cat:'Cliente',ad:'Via Verdi 12',ph:'0341 555 120',tags:['condominio','manutenzione','contratto'],note:'Amministratrice: Sig.ra Ferri. Contratto di manutenzione annuale.',last:'Oggi',chat:'c2'},
 {id:'k3',n:'Famiglia Bianchi',t:'Privato',cat:'Cliente',ad:'Via Pascoli 9',ph:'347 000 1122',tags:['preventivo in attesa','privato','quadro elettrico'],note:'Richiesto preventivo per sostituzione quadro da 24 moduli.',last:'Ieri',chat:'c3'},
 {id:'k4',n:'Panificio Neri',t:'Azienda',cat:'Cliente',ad:'Via Mazzini 3',ph:'0341 555 342',tags:['negozio','verifica impianto','forno'],note:'Verifica impianto prevista domani.',last:'Ven 11 dic'},
 {id:'k5',n:'Hotel Aurora',t:'Azienda',cat:'Cliente',ad:'Corso Italia 40',ph:'0341 555 700',tags:['hotel','luci emergenza','collaudo'],note:'Collaudo concluso, revisione prevista mercoledì.',last:'Sab 12 dic'},
 {id:'k6',n:'Studio Verdi',t:'Azienda',cat:'Cliente',ad:'Via Dante 5',ph:'0341 555 218',tags:['studio','punti luce'],note:'Nuovi punti luce in installazione.',last:'Gio 10 dic'},
 {id:'k7',n:'Villa Marchetti',t:'Privato',cat:'Cliente',ad:'Via dei Pini 7',ph:'339 111 2233',tags:['fotovoltaico','privato'],note:'Sopralluogo domani, installazione mercoledì.',last:'Ven 11 dic'},
 {id:'k8',n:'Pizzeria Napoli',t:'Azienda',cat:'Cliente',ad:'Via Garibaldi 8',ph:'0341 555 909',tags:['ristorante','differenziale'],note:'Sostituzione differenziale in corso.',last:'Oggi'},
 {id:'k9',n:'Elettrogross Srl',t:'Azienda',cat:'Fornitore',ad:'Via dell\'Industria 18',ph:'0341 555 800',tags:['materiale','quadri','differenziali','cavi'],note:'Fornitore principale di materiale elettrico.',last:'Sab 12 dic'}
];
const NEW_CONTACT={n:'Giorgio',c:'Rossi',ph:'333 1234567',az:'Rossi Market',ru:'Referente negozio',ad:'Via Roma 24',cat:'Cliente',tags:'Cliente, Negozio, Salvavita',or:'Chat · Giorgio Rossi'};

/* ---------- utilità ---------- */
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const GR=['linear-gradient(135deg,#566bd8,#8d9bff)','linear-gradient(135deg,#2f9d6b,#79d4a4)','linear-gradient(135deg,#d9822b,#f2b76d)','linear-gradient(135deg,#7a5ac8,#b69cf2)','linear-gradient(135deg,#2b86c5,#7cc1f0)','linear-gradient(135deg,#c2569b,#ee9bcb)','linear-gradient(135deg,#4d566f,#8e98b6)','linear-gradient(135deg,#1f7d86,#6fcad3)'];
const grad=s=>GR[(s||0)%GR.length];
