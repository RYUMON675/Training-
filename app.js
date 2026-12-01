'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const KEY='farhan-fitness-v1',DEF={level:0,h:[],t:{e:30,r:15,c:10}};
let S=load();
function load(){try{const d=JSON.parse(localStorage.getItem(KEY));return Object.assign({},DEF,d,{t:Object.assign({},DEF.t,d&&d.t)})}catch(e){return JSON.parse(JSON.stringify(DEF))}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
const p2=n=>String(n).padStart(2,'0');
const iso=d=>{d=new Date(d);return d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate())};
const DJ=['Dimanche','Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi'],LV=['Débutant','Intermédiaire','Avancé'];
const WU='Échauffement : 5 min (marche, rotations des chevilles, hanches, épaules)',CD='Retour au calme : 5 min de marche et respiration lente';
const pick=(a,l)=>a[l];
const P={
1:{n:'Endurance',m:[20,25,30],x:l=>[WU,`Corde à sauter par intervalles : ${pick([6,8,10],l)} × ${pick([20,30,40],l)} s d'effort / ${pick([40,30,20],l)} s de repos`,CD]},
2:{n:'Renforcement',m:[25,30,35],x:l=>[WU,`Squats : ${pick([2,3,3],l)} × ${pick([8,12,15],l)}`,`Pompes adaptées (sur les genoux ou contre un mur) : ${pick([2,3,3],l)} × ${pick([6,8,12],l)}`,`Ponts fessiers : ${pick([2,3,3],l)} × ${pick([10,12,15],l)}`,`Gainage : ${pick([2,3,3],l)} × ${pick([15,25,40],l)} s`,'Repos : 45 s entre les séries']},
3:{n:'Coordination',m:[20,25,30],x:l=>[WU,`Corde à sauter : ${pick([5,6,8],l)} × ${pick([30,40,60],l)} s, saut régulier`,`Rythme et appuis : ${pick([3,4,5],l)} min (pas chassés, alternance pied gauche / droit)`,CD]},
4:{n:'Récupération active',m:[25,30,30],x:l=>['Marche tranquille : 15 à 20 min','Mobilité articulaire : 5 min (cou, épaules, hanches, genoux, chevilles)','Étirements doux : 5 min, sans douleur']},
5:{n:'Condition physique générale',m:[25,30,35],x:l=>[WU,`Circuit corps entier : ${pick([2,3,3],l)} tours`,'• Squats légers • Pompes inclinées • Fentes avant','• Gainage • Montées de genoux lentes',`Repos : ${pick(['45 s','30 s','30 s'],l)} entre les exercices`,'Étirements : 5 min']},
6:{n:'Endurance légère',m:[25,30,40],x:l=>[WU,`Corde à sauter : ${pick([5,6,8],l)} × ${pick([30,40,45],l)} s, repos 30 s`,`Marche : ${pick([10,15,20],l)} min à allure confortable`,CD]},
0:{n:'Repos',m:[0,0,0],x:l=>['Récupération complète. Le repos fait partie de la progression.','Hydrate-toi et dors bien.']}};
const MSG=['Chaque séance compte. Bravo !','La régularité bat l\'intensité. Continue.','Tu construis ton rythme, pas à pas.','Belle constance, ton corps te remercie.','Écoute ton corps : repos aussi = progrès.'];
const msg=()=>MSG[new Date().getDate()%MSG.length];
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.k);toast.k=setTimeout(()=>e.classList.remove('on'),2400)}
const mins=h=>Math.round(h.reduce((a,x)=>a+x.sec,0)/60);
function wkStart(d){d=new Date(d);d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return d}
const inWeek=(h,ws)=>h.filter(x=>x.d>=iso(ws)&&x.d<=iso(new Date(+ws+6*864e5)));
function addH(name,sec,kind){S.h.push({id:Date.now()+Math.random(),d:iso(new Date()),name,sec:Math.round(sec),k:kind});save()}
function level(){return S.level}
function renderHome(){
 const now=new Date(),dn=now.getDay(),pr=P[dn],l=level(),today=S.h.filter(x=>x.d===iso(now)&&x.k==='prog').length>0;
 const w=inWeek(S.h,wkStart(now)),ws=w.filter(x=>x.k==='prog').length,pct=Math.min(100,Math.round(ws/6*100)),days=new Set(w.map(x=>x.d)).size;
 const tot=new Set(S.h.map(x=>x.d)).size;
 $('#home').innerHTML=`<div class="card hero"><div class="day">${DJ[dn]} · ${LV[l]}</div><h3>${pr.n}</h3><ul>${pr.x(l).map(i=>`<li>${i}</li>`).join('')}</ul>
 ${dn===0?'<p class="note">Aujourd\'hui, on récupère.</p>':`<button class="btn ${today?'done':''}" id="vals" ${today?'disabled':''}>${today?'Séance validée ✓':'Valider la séance ('+pr.m[l]+' min)'}</button>`}</div>
 <div class="grid"><div class="stat"><b>${S.h.filter(x=>x.k==='prog').length}</b><span>séances réalisées</span></div><div class="stat"><b>${mins(S.h)}</b><span>minutes d'entraînement</span></div>
 <div class="stat"><b>${days}</b><span>jours actifs cette semaine</span></div><div class="stat"><b>${tot}</b><span>jours actifs au total</span></div></div>
 <div class="card"><h3>Objectif de la semaine : ${ws} / 6 séances</h3><div class="bar"><i style="width:${pct}%"></i></div><p class="note">${msg()}</p></div>
 <div class="card tip">Échauffe-toi toujours avant la séance. Arrête-toi en cas de douleur ou de malaise. Les jours de repos font partie du programme.</div>`;
 const b=$('#vals');if(b)b.onclick=()=>{addH(pr.n,pr.m[l]*60,'prog');toast('Séance validée. '+msg());renderAll()}}
function renderProg(){
 const dn=new Date().getDay(),l=level();
 $('#prog').innerHTML=`<h2>Programme hebdomadaire</h2><div class="seg">${LV.map((n,i)=>`<button data-l="${i}" class="${i===l?'on':''}">${n}</button>`).join('')}</div>
 <p class="note">Choisis ton niveau. Passe au niveau suivant seulement quand les séances te semblent faciles pendant 2 à 3 semaines.</p>`+
 [1,2,3,4,5,6,0].map(d=>`<div class="card dayc ${d===dn?'today':''}"><span class="m">${P[d].m[l]?P[d].m[l]+' min':'—'}</span><h3>${DJ[d]} — ${P[d].n}</h3><ul>${P[d].x(l).map(i=>`<li>${i}</li>`).join('')}</ul></div>`).join('');
 $$('#prog .seg button').forEach(b=>b.onclick=()=>{S.level=+b.dataset.l;save();renderAll();toast('Niveau : '+LV[S.level])})}
function renderStats(){
 const now=new Date(),days=[];for(let i=6;i>=0;i--){const d=new Date(now);d.setDate(d.getDate()-i);days.push(d)}
 const dm=days.map(d=>Math.round(S.h.filter(x=>x.d===iso(d)).reduce((a,x)=>a+x.sec,0)/60)),mx=Math.max(10,...dm);
 const ws=wkStart(now),wk=[];for(let i=3;i>=0;i--){const s=new Date(+ws-i*7*864e5);wk.push([s,mins(inWeek(S.h,s))])}const mw=Math.max(10,...wk.map(x=>x[1]));
 const H=[...S.h].reverse().slice(0,30);
 $('#stats').innerHTML=`<h2>Progression</h2><div class="card"><h3>Minutes par jour (7 derniers jours)</h3><div class="chart">${days.map((d,i)=>`<div><span>${dm[i]||''}</span><i style="height:${dm[i]/mx*85}%"></i><span>${DJ[d.getDay()][0]}</span></div>`).join('')}</div></div>
 <div class="card"><h3>Minutes par semaine</h3><div class="chart">${wk.map(([s,m])=>`<div><span>${m||''}</span><i style="height:${m/mw*85}%"></i><span>${p2(s.getDate())}/${p2(s.getMonth()+1)}</span></div>`).join('')}</div></div>
 <div class="card"><h3>Historique</h3>${H.length?H.map(x=>`<div class="hist"><div>${x.name}<small>${x.d.split('-').reverse().join('/')} · ${Math.max(1,Math.round(x.sec/60))} min</small></div><button data-id="${x.id}" aria-label="Supprimer">✕</button></div>`).join(''):'<p class="note">Aucune séance pour le moment. Valide ta première séance depuis l\'accueil.</p>'}</div>
 <button class="btn ghost danger" id="rst">Réinitialiser les statistiques</button>`;
 $$('.hist button').forEach(b=>b.onclick=()=>{S.h=S.h.filter(x=>String(x.id)!==b.dataset.id);save();renderAll()});
 $('#rst').onclick=()=>{if(confirm('Effacer tout l\'historique et les statistiques ?')){S.h=[];save();renderAll();toast('Statistiques réinitialisées')}}}
/* Chrono */
let T={ph:'idle',left:0,cyc:1,run:false,el:0,last:0,int:null},ac=null,wl=null;
function beep(n=1){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();for(let i=0;i<n;i++){const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=880;g.gain.value=.06;o.connect(g);g.connect(ac.destination);const t=ac.currentTime+i*.22;o.start(t);o.stop(t+.12)}}catch(e){}if(navigator.vibrate)navigator.vibrate(n>1?[80,60,80]:60)}
const fmt=s=>{s=Math.max(0,Math.ceil(s));return p2(Math.floor(s/60))+':'+p2(s%60)};
function tui(){const t=S.t,r=$('.ring');r.className='ring '+(T.ph==='idle'?'':T.ph);
 $('#phase').textContent={idle:'Prêt',effort:'EFFORT',rest:'REPOS',done:'Terminé !'}[T.ph];
 $('#clock').textContent=T.ph==='idle'||T.ph==='done'?fmt(T.ph==='done'?0:t.e):fmt(T.left);
 $('#cyc').textContent=`Cycle ${Math.min(T.cyc,t.c)} / ${t.c} · ${fmt(T.el)} d'entraînement`;
 $('#bGo').textContent=T.run?'Pause':(T.ph==='idle'||T.ph==='done'?'Démarrer':'Reprendre');
 ['e','r','c'].forEach(k=>$('#v-'+k).textContent=t[k]);$$('.step button').forEach(b=>b.disabled=T.ph!=='idle'&&T.ph!=='done')}
function tick(){const n=Date.now(),d=(n-T.last)/1000;T.last=n;T.left-=d;T.el+=d;
 while(T.left<=0&&T.ph!=='done'){if(T.ph==='effort'){if(T.cyc>=S.t.c){finish();return}T.ph='rest';T.left+=S.t.r}else{T.cyc++;T.ph='effort';T.left+=S.t.e}beep()}tui()}
async function lock(){try{if(navigator.wakeLock)wl=await navigator.wakeLock.request('screen')}catch(e){}}
function unlock(){try{wl&&wl.release();wl=null}catch(e){}}
function stop(){clearInterval(T.int);T.run=false;unlock()}
function logT(){if(T.el>=20){addH('Corde à sauter (chrono)',T.el,'timer');renderAll();toast('Temps enregistré : '+Math.max(1,Math.round(T.el/60))+' min')}}
function finish(){stop();T.ph='done';T.left=0;beep(3);logT();T.el=0;$('#tmsg').textContent='Bravo, séance terminée ! Fais 5 min de retour au calme.';tui();T.el=0}
function go(){if(T.run){stop();tui();return}
 if(T.ph==='idle'||T.ph==='done'){T={ph:'effort',left:S.t.e,cyc:1,run:false,el:0,last:0,int:null};$('#tmsg').textContent='Reste souple, respire. Stoppe en cas de douleur ou de malaise.'}
 T.run=true;T.last=Date.now();beep();lock();T.int=setInterval(tick,200);tui()}
function reset(){stop();logT();T={ph:'idle',left:0,cyc:1,run:false,el:0,last:0,int:null};tui()}
$('#bGo').onclick=go;$('#bReset').onclick=reset;
const LIM={e:[5,600],r:[5,600],c:[1,50]};
$$('.step button').forEach(b=>b.onclick=()=>{const k=b.dataset.k;S.t[k]=Math.min(LIM[k][1],Math.max(LIM[k][0],S.t[k]+ +b.dataset.d));save();tui()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&T.run){lock();tick()}});
/* Navigation */
function show(v){$$('.view').forEach(e=>e.classList.toggle('on',e.id===v));$$('nav button').forEach(b=>b.classList.toggle('on',b.dataset.v===v));scrollTo(0,0)}
$$('nav button').forEach(b=>b.onclick=()=>show(b.dataset.v));
function renderAll(){renderHome();renderProg();renderStats();tui()}
renderAll();
if('serviceWorker'in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
