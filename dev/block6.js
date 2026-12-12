/* ---------- v0.6: carreira livre ---------- */
Object.assign(CN,{HOL:['Holanda','🇳🇱'],BEL:['Bélgica','🇧🇪'],CRO:['Croácia','🇭🇷'],SUI:['Suíça','🇨🇭'],SEN:['Senegal','🇸🇳'],DIN:['Dinamarca','🇩🇰'],AUS:['Austrália','🇦🇺'],NGA:['Nigéria','🇳🇬'],CAN:['Canadá','🇨🇦'],IRN:['Irã','🇮🇷'],CIV:['Costa do Marfim','🇨🇮'],NOR:['Noruega','🇳🇴']});
const NTR={ARG:86,FRA:86,ESP:86,ENG:85,POR:84,GER:83,HOL:82,ITA:81,BEL:80,CRO:80,URU:80,COL:80,MAR:79,JPN:77,MEX:77,USA:77,SUI:77,EQU:77,NOR:77,DIN:77,SEN:76,KOR:75,PAR:75,CIV:75,NGA:74,CAN:74,IRN:74,AUS:73,CHI:72,EGI:72,PER:71,SAU:70};
const FIFAD=[[3,23],[3,27],[6,5],[6,9],[9,4],[9,8],[10,9],[10,13],[11,13],[11,17]];
const JL=()=>!!G.jobless;
const reqRep=id=>{const c=C(id);return clamp(Math.round(((c.base??c.r)-45)*2.3),0,100)};
const presN=()=>C('USR').pres||('Diretoria do '+C('USR').n);
const coachName=id=>nameFor(id);
const repTxt=r=>r>=85?'lenda':r>=70?'top do país':r>=55?'consagrado':r>=40?'respeitado':r>=25?'em ascensão':r>=10?'promissor':'desconhecido';
function initCoaches(){G.cpool=G.cpool||[];G.vac=G.vac||[];G.jobs=G.jobs||[];for(const id in G.clubs){if(id==='USR')continue;const c=G.clubs[id];if(!c.tn){c.tn=coachName(id);c.tr=clamp(reqRep(id)+ri(-8,8),1,99);c.ts=G.year-ri(0,3)}}
 if(!G.nt)G.nt={co:'BRA',tn:'Carlos Ancelotti Jr.',tr:82,me:false,conv:[],res:[],cf:60,auto:true}}
/* troca de ids: renomeia clubes em todo o estado do jogo */
function reId(map){const sh={};for(const a in map)if(G.clubs[a])sh[map[a]]=G.clubs[a].sh;
 /* troca de ids estruturada: não mexe em códigos de país/competição que coincidem com ids de clube (ex.: POR, LIB, GUA) */
 const PROT=new Set([...Object.keys(CN),...Object.keys(NTR),...Object.keys(CSP),...Object.keys(typeof LSP!=='undefined'?LSP:{}),...CPO]),SKP=new Set(['co','na','uf','c','lg','op','k','cp']),CK=new Set(['clubs','tab','ann','tabs']),FR=new Set(['nts','NTC','nt']);
 const rv=(v,prop,par)=>{if(typeof v!=='string')return v;if(!(v in map)){if(v.length<40&&v.includes('/'))return v.split('/').map(x=>x in map?map[x]:x).join('/');return v}if(PROT.has(v)&&(SKP.has(prop)||(prop==='id'&&par&&typeof par.c==='string'&&par.c!==v&&!par.sh)))return v;return map[v]};
 const seen=new WeakSet(),walk=(o,pk,d)=>{if(!o||typeof o!=='object'||seen.has(o))return;seen.add(o);if(Array.isArray(o)){for(let i=0;i<o.length;i++){const v=o[i];if(typeof v==='string')o[i]=rv(v,pk,null);else walk(v,pk,d+1)}return}
  const ks=Object.keys(o),mv=[];for(const k of ks){if(d===0&&FR.has(k))continue;const v=o[k];if(typeof v==='string')o[k]=rv(v,k,o);else walk(v,k,d+1);if(k in map&&(!PROT.has(k)||CK.has(pk)))mv.push(k)}
  if(mv.length){const tmp=mv.map(k=>[map[k],o[k]]);for(const k of mv)delete o[k];for(const [k,v] of tmp)o[k]=v}};
 walk(G,'',0);PM=null;PMa=null;PMn=-1;
 for(const k in sh)if(G.clubs[k])G.clubs[k].sh=sh[k]}
const VACC=()=>({id:'USR',n:'Sem clube',sh:'—',uf:'—',c1:'#3a4a42',c2:'#8fa39a',pat:0,r:45,vac:1,tit:0});
function fixPools(oldId){const inL=i=>G.lg.A.includes(i)||G.lg.B.includes(i)||G.lg.C.includes(i);
 G.dpool=G.dpool.filter(i=>i!=='USR');if(oldId&&G.clubs[oldId]&&!G.clubs[oldId].co&&!inL(oldId)&&!G.dpool.includes(oldId))G.dpool.push(oldId)}
function reUser(){const u='USR',inL=L=>G.lg[L].includes(u);G.div=inL('A')?'A':inL('B')?'B':inL('C')?'C':null;
 const k=G.sd;if(k&&k.v4){const g=k.groups.find(x=>x.includes(u))||[];if(g.length&&!G.div)G.div='D';k.grp=g.slice();if(g.length)G.dgrp=g.slice();
  const cur=k.T&&k.T[k.tag];const lost=Object.values(k.T||{}).some(ts=>ts.some(t=>t.w&&(t.h===u||t.a===u)&&t.w!==u));
  k.alive=g.length>0&&!lost&&(k.mode==='g'||(cur||[]).some(t=>t.h===u||t.a===u)||(k.surv||[]).includes(u));k.promoted=(k.up||[]).includes(u);k.champ=k.champId===u;k.reached=k.alive?(k.ph||(k.mode==='g'?1:2)):g.length?1:0}
 const b=G.cdb;if(b&&b.v4){let entry=0;for(const ph of[1,2,3,4,5])if((b.ent[ph]||[]).includes(u)){entry=ph;break}
  const inT=(b.ties||[]).find(t=>t.h===u||t.a===u);if(!entry&&inT)entry=b.cur||1;const lost=inT&&inT.w&&inT.w!==u;
  b.entry=entry;b.alive=!!entry&&!lost&&!b.champId;b.champ=b.champId===u;b.reached=b.cur||entry}
 G.cdbEntry=b&&b.entry||0}
function saveOld(){const c=C('USR');if(G.jobless)return null;c.cash=G.cash;c.f=G.tac.f;c.trs=G.tr;c.base=c.r;c.b0=BAND[G.div]||48;c.tn=null;
 const j=G.jobs[G.jobs.length-1];if(j&&!j.y1)j.y1=G.year;return c.oid||G.fid}
function leaveJob(why,quiet){if(G.jobless)return;const old=saveOld(),n=C('USR').n;reId({USR:old});fixPools(old);const oc=C(old);oc.tn=coachName(old);oc.tr=clamp(reqRep(old)+ri(-5,5),1,99);oc.ts=G.year;oc.th=G.day;
 G.clubs.USR=VACC();G.jobless=true;G.div=null;G.cdbEntry=0;G.tac={f:'4-4-2',st:1,xi:[]};G.tr=defTr();G.q=[];G.pend=false;G.cash=0;G.fin=[];G.conf=50;
 if(G.sd&&G.sd.v4){G.sd.grp=[];G.sd.alive=false}if(G.cdb&&G.cdb.v4){G.cdb.alive=false;G.cdb.entry=0}
 G.obj={est:'Sem clube no momento',lg:'Esperar uma boa proposta'};
 if(!quiet)news(why==='fired'?`${n} demite o técnico ${G.coach}`:`${G.coach} deixa o ${n}`,why==='fired'?'A diretoria encerrou o seu ciclo. Agora você está livre no mercado: as propostas chegam na Caixa de entrada.':'Você pediu para sair. Agora está livre no mercado: as propostas chegam na Caixa de entrada.');
 if(typeof setColors==='function')setColors()}
function fireUser(){G.rep=clamp((G.rep||0)-6,0,100);leaveJob('fired')}
function takeJob(X){if(!G.clubs[X]||X==='USR')return false;if(C(X).lt)promote(X);
 const was=G.jobless,from=was?null:C('USR').n;let old=null;
 if(was){delete G.clubs.USR;reId({[X]:'USR'})}else{old=saveOld();reId({USR:old,[X]:'USR'});const oc=C(old);oc.tn=coachName(old);oc.tr=clamp(reqRep(old)+ri(-5,5),1,99);oc.ts=G.year;oc.th=G.day}
 fixPools(old);const c=C('USR');c.oid=X;delete c.tn;
 G.jobless=false;reUser();G.cash=c.cash??({A:25e6,B:6e6,C:2e6,D:8e5}[ecoDiv()]||5e5);delete c.cash;G.tr=c.trs||defTr();delete c.trs;G.tac={f:c.f||'4-4-2',st:1,xi:[]};G.q=[];G.fin=[];G.conf=62;G.pend=false;
 autoXI();updateAllR();G.jobs.push({id:X,n:c.n,y0:G.year});
 const tier=G.lg.A1.includes('USR')?'A1':G.lg.A2.includes('USR')?'A2':null;
 G.obj={est:tier==='A1'?'Brigar na parte de cima do Gauchão':tier==='A2'?'Subir para a Série A1 do Gauchão':'Sem estadual no jogo (por enquanto só o Gauchão)',lg:{D:'Passar da fase de grupos da Série D',C:'Brigar pelo acesso na Série C',B:'Brigar pelo acesso na Série B',A:'Fazer uma boa campanha na Série A'}[G.div]||'Conseguir vaga na Série D'};
 {const fk=flOf('USR');if(fk){for(const i of G.F[fk].ids)promote(i);updateAllR();const u=userFL();G.obj={est:`${LSP[fk].n}: terminar entre os ${Math.max(3,u?u.exp:8)} primeiros`,lg:'Brigar por vaga nas copas continentais'}}}
 mail(presN(),`Bem-vindo ao ${c.n}!`,`${from?`Você deixou o ${from}. `:''}Assumiu o ${c.n} (${G.div?'Série '+G.div:flOf('USR')?flName(flOf('USR')):'sem divisão nacional'}, força ${Math.round(c.r)}). Caixa do clube: ${money(G.cash)}. O elenco já está escalado; revise a Tática.`);
 news(`${c.n} anuncia ${G.coach}`,`O novo técnico chega com reputação ${repTxt(G.rep)} (${Math.round(G.rep)}).`);
 if(G.nt.me&&!G.acc){G.nt.me=false;G.nts[G.nt.co].vac=true;G.nts[G.nt.co].off=0;news(`Seleção de ${ntName(G.nt.co)}`,'Você deixou o comando da seleção para assumir um clube.')}
 setColors();return true}
/* vagas e propostas */
function openVac(id,why){const c=C(id);if(!c||id==='USR'||G.vac.some(v=>v.id===id))return;G.cpool.push({n:c.tn,r:Math.max(1,(c.tr||30)-4)});if(G.cpool.length>40)G.cpool.shift();c.tn=null;
 G.vac.push({id,d:G.day,why});const big=G.lg.A.includes(id)||divOf(id)===G.div;if(big)news(`${c.n} demite o técnico`,`Motivo: ${why}. O clube procura um substituto.`);offerMaybe(id)}
function offerMaybe(id,force){const c=C(id),v=G.vac.find(x=>x.id===id);if(!v||v.off||(c.co&&!flOf(id)))return;const req=reqRep(id),r=G.rep||0;
 const pend=G.inbox.filter(m=>m.act&&m.act.k==='job'&&!m.done&&m.act.exp>=G.day).length;if(pend>=3&&!force)return;
 const better=G.jobless||c.r>=C('USR').r+1.5;if(!force&&(!better||r<req-5||R()>(G.jobless?.8:.45)))return;
 v.off=G.day+15;mail(c.pres||('Presidência do '+c.n),`Proposta do ${c.n}${c.co?' '+flag(id):''}`,`Queremos você como técnico do ${c.n} (${divOf(id)?'Série '+divOf(id):flOf(id)?flName(flOf(id)):'sem divisão nacional'}, força ${Math.round(c.r)}). Reputação pedida: ${req}; a sua: ${Math.round(r)}. A proposta vale por 15 dias.${!G.jobless?` Aceitar significa deixar o ${C('USR').n}.`:''}${G.nt.me&&!G.acc?' E deixar a Seleção.':''}`,{k:'job',club:id,exp:G.day+15});
 if(G.jobless)G.stopAdv=1}
function fillVac(){for(const v of G.vac.slice()){if(v.off&&G.day<=v.off)continue;if(G.day-v.d<8)continue;const c=C(v.id);if(!c){G.vac=G.vac.filter(x=>x!==v);continue}const req=reqRep(v.id);
  const i=G.cpool.findIndex(x=>Math.abs(x.r-req)<12);const nc=i>=0?G.cpool.splice(i,1)[0]:{n:coachName(v.id),r:clamp(req+ri(-6,6),1,99)};
  c.tn=nc.n;c.tr=nc.r;c.ts=G.year;c.th=G.day;G.vac=G.vac.filter(x=>x!==v);
  for(const m of G.inbox)if(m.act&&m.act.k==='job'&&m.act.club===v.id&&!m.done)m.done='Vaga preenchida';
  if(G.lg.A.includes(v.id)||divOf(v.id)===G.div)news(`${c.n} tem novo técnico`,`${c.tn} assume o comando.`)}}
function aiSack(){let n=0;for(const L of['A','B','C']){const Lg=G.L&&G.L[L];if(!Lg)continue;for(const g of Lg.groups){const t=rank(Lg.tab,g),j=(Lg.tab[t[0]]||{}).j||0;if(j<6)continue;const ex=g.slice().sort((a,b)=>C(b).r-C(a).r);
  t.forEach((id,i)=>{if(id==='USR'||n>=3)return;const c=C(id);if(!c.tn||(c.th&&G.day-c.th<75))return;const gap=i-ex.indexOf(id);if(gap>=5&&R()<.06+gap*.015){openVac(id,`${i+1}º lugar na Série ${L}`);n++}})}}
 for(const id in G.clubs)if(G.clubs[id].co&&G.clubs[id].tn&&R()<.006)openVac(id,'maus resultados');
 for(let i=0;i<2;i++){const id=pick(G.dpool);if(id&&C(id).tn&&R()<.7)openVac(id,'troca no comando')}}
function careerMonthly(mo){if(!G.vac)initCoaches();if(mo>=3&&mo<=11)aiSack();fillVac();if(G.jobless){if(G.rep>8)G.rep=clamp(G.rep-.4,0,100);for(const v of G.vac)offerMaybe(v.id)}
 if(G.F)flSack()}
function careerEnd(Y,o){if(!G.vac)initCoaches();
 if(!o.jl){let b=o.dc*.25;const T={'Série A':14,'Libertadores':16,'Copa do Brasil':9,'Intercontinental':10,'Mundial':16,'Sul-Americana':8,'Recopa':3,'Série B':7,'Série C':5,'Série D':3,'gaúcho':2,'A2':1};
  for(const t of G.titles.filter(t=>t.endsWith(' '+Y)))for(const k in T)if(t.includes(k)){b+=T[k];break}
  const lv=reqRep('USR');if(lv>G.rep)b+=(lv-G.rep)*.12;G.rep=clamp((G.rep||0)+b,0,100);o.lines.push(`Sua reputação: ${Math.round(G.rep)} (${repTxt(G.rep)}).`)}
 // virada de ano: demissões em massa como na vida real
 const fin=L=>{const Lg=G.L[L];return Lg?Lg.groups.flatMap(g=>{const t=rank(Lg.tab,g),ex=g.slice().sort((a,b)=>C(b).r-C(a).r);return t.map((id,i)=>[id,i-ex.indexOf(id),i>=t.length-4])}):[]};
 for(const L of['A','B','C'])for(const [id,gap,low] of fin(L)){if(id==='USR'||!C(id).tn)continue;if((low&&R()<.5)||(gap>=4&&R()<.3)||R()<.07)openVac(id,low?'campanha ruim':'fim de ciclo')}
 for(const id of shuffle(G.dpool.slice()).slice(0,12))if(C(id).tn)openVac(id,'fim de ciclo')}
function applyJob(id){const v=G.vac.find(x=>x.id===id);if(!v||v.ap)return;v.ap=1;const req=reqRep(id),c=C(id);
 if(G.rep>=req-8&&R()<clamp((G.rep-req+12)/20,0,.95)){offerMaybe(id,true);toast('Eles gostaram! A proposta está na Caixa de entrada.')}else{news(`${c.n} agradece`,`O ${c.n} preferiu seguir outro caminho. Reputação pedida: ${req}; a sua: ${Math.round(G.rep)}.`);toast('Não foi desta vez.')}save();render()}
function jobAct(m,yes){const a=m.act;if(!yes){m.done='Recusado';return}
 if(a.exp<G.day){m.done='Proposta expirou';return}
 if(a.k==='job'){if(!G.vac.some(v=>v.id===a.club)){m.done='Vaga preenchida';return}
  m.done='Aceito';G.vac=G.vac.filter(v=>v.id!==a.club);takeJob(a.club);G.tab='inicio'}
 if(a.k==='nt'){const co=a.co||'BRA',n=G.nts[co];if(!n||!n.vac){m.done='Vaga preenchida';return}m.done='Aceito';if(!G.jobless&&!G.acc)leaveJob('left',true);if(G.nt.me&&G.nt.co!==co){G.nts[G.nt.co].vac=true;G.nts[G.nt.co].off=0}G.nt.co=co;G.nt.me=true;n.vac=false;n.off=0;n.tn=G.coach;G.nt.vac=false;G.nt.cf=60;G.nt.since=G.year;G.nt.res=[];G.nt.auto=true;autoConv();news('Novo técnico de seleção!',`${G.coach} é o novo técnico de ${ntName(co)} ${CN[co]?CN[co][1]:''}. A primeira convocação já está na aba Seleção.`);G.tab='selecao'}}
/* seleção */
const brPool=()=>ntPool(G.nt.co||'BRA');
function autoConv(){const ps=brPool().sort((a,b)=>b.ovr-a.ovr),need={GOL:3,ZAG:5,LAT:4,VOL:4,MEI:5,ATA:5},out=[];for(const pos in need)out.push(...ps.filter(p=>p.pos===pos).slice(0,need[pos]));if(out.length<26)out.push(...ps.filter(p=>!out.includes(p)).slice(0,26-out.length));G.nt.conv=out.map(p=>p.id)}
function ntToggle(pid,add){const c=G.nt.conv;if(add){if(c.length>=26)return toast('A lista já tem 26 nomes. Corte alguém antes.');if(!c.includes(pid))c.push(pid)}else G.nt.conv=c.filter(x=>x!==pid);G.nt.auto=false;save();render()}
function ntRating(){const co=G.nt.co||'BRA',ps=G.nt.conv.map(P).filter(p=>p&&!p.inj&&p.club!=='RET'),pr=ps.length>=11?bestXI(ps,'4-3-3').r:null;if(co==='BRA')return pr??84;const b=NTR[co]||60;return pr?clamp((pr+b)/2,b-2,b+3):b}
function ntScorers(gb){const ps=G.nt.conv.map(P).filter(Boolean),w={ATA:4,MEI:2.2,VOL:.8,LAT:.6,ZAG:.5,GOL:0},sc=[];
 for(let i=0;i<gb;i++){let t=0;const ws=ps.map(p=>{const v=(w[p.pos]||0)*Math.max(1,p.ovr-50);t+=v;return v});let x=R()*t;const p=ps.find((p,j)=>(x-=ws[j])<0);if(p){p.gs=(p.gs||0)+1;sc.push(p.n)}}
 for(const p of bestXI(ps.filter(p=>!p.inj),'4-3-3').xi.map(P).filter(Boolean))p.cap=(p.cap||0)+1;return sc}
H.nt={prep(s){if(!G.nts)initNTs();const nt=G.nt,co=nt.co||'BRA';if(s.k%2===0){if(nt.me){if(nt.auto||!nt.conv.length)autoConv();news(`Convocação: ${ntName(co)}`,`Data FIFA: ${nt.conv.length} convocados. Lista na aba Seleção.`)}else if(co==='BRA')autoConv()}
  const el=elimRound(G.year,s.k);if(el&&CMB.includes(co)){if(s.k%2===1)ntVacTick();return[]}
  if(!nt.me){if(s.k%2===1)ntVacTick();return[]}
  const opp=pick(Object.keys(NTR).filter(x=>x!==co)),home=s.k%4<2,[gh,ga]=home?ntSim(co,opp,false):ntSim(opp,co,false),gb=home?gh:ga;
  const sc=ntScorers(gb);ntMatchNews(co,home?co:opp,home?opp:co,gh,ga,'Amistoso');if(nt.res[0]&&sc.length)nt.res[0].sc=sc.slice(0,5);
  if(s.k%2===1)ntVacTick();return[]},post(){}};
function ntSlots(Y,c){FIFAD.forEach(([m,d],k)=>c.push({c:'nt',k,d:dt(Y,m,d)}))}
function careerAct(a){if(a==='resign'){openModal(`<h2 style="font-size:30px">Pedir demissão?</h2><p class="mu">Você deixa o ${esc(C('USR').n)} agora e fica livre no mercado. As propostas chegam na Caixa de entrada.</p><div class="btns"><button class="pri" data-a="resign2">Sim, sair do clube</button><button data-a="close">Cancelar</button></div>`);return true}
 if(a==='resign2'){closeModal();leaveJob('left');save();render();return true}
 if(a==='ntleave'){G.nt.me=false;G.nts[G.nt.co].vac=true;G.nts[G.nt.co].off=0;news(`Seleção de ${ntName(G.nt.co)}`,'Você deixou o comando da seleção.');save();render();return true}
 if(a==='ntauto'){G.nt.auto=true;autoConv();save();render();return true}
 if(a==='ntapply'){ntTab='vag';render();return true}
 if(a==='acc'){G.acc=!G.acc;save();render();return true}return false}
function careerCard(){const v=(G.vac||[]).filter(x=>!C(x.id).co||flOf(x.id)).map(x=>[x,reqRep(x.id)]).sort((a,b)=>b[1]-a[1]).slice(0,12);
 const jobs=(G.jobs||[]).map(j=>`${esc(j.n)} ${j.y0}${j.y1&&j.y1!==j.y0?'–'+j.y1:j.y1?'':'–'}`).join(' · ');
 return`<div class="card grid"><h3 style="font-size:24px">Carreira de ${esc(G.coach)}</h3>
 <div>Reputação <b>${Math.round(G.rep)}</b> de 100 · ${repTxt(G.rep)}</div><div style="height:8px;border-radius:6px;background:var(--pn2);overflow:hidden"><div style="height:100%;width:${G.rep}%;background:var(--ac)"></div></div>
 <div class="mu" style="font-size:14px">${G.jobless?'Sem clube no momento.':`Técnico do ${esc(C('USR').n)}.`}${G.nt&&G.nt.me?` Técnico da seleção de ${ntName(G.nt.co)}.`:''} Clubes: ${jobs||'—'}</div>
 <div class="btns">${G.jobless?'':'<button class="sm" data-a="resign">Pedir demissão</button>'}<button class="sm ${G.acc?'on':''}" data-a="acc">${G.acc?'✓ ':''}Aceitar acumular clube e seleção</button></div>
 <h3 style="font-size:20px">Vagas abertas</h3>${v.length?`<div class="scroll"><table><thead><tr><th>Clube</th><th>Div.</th><th class="n">Força</th><th class="n">Rep. pedida</th><th></th></tr></thead><tbody>${v.map(([x,q])=>`<tr><td>${clk(x.id)}</td><td>${divOf(x.id)||(flOf(x.id)?CN[C(x.id).co][1]+' '+LSP[flOf(x.id)].n:'—')}</td><td class="n">${Math.round(C(x.id).r)}</td><td class="n ${q>G.rep+5?'bad':'ok'}">${q}</td><td>${x.ap||x.off?'<span class="mu">em análise</span>':`<button class="sm" data-ap="${x.id}">Candidatar-se</button>`}</td></tr>`).join('')}</tbody></table></div>`:'<p class="mu" style="margin:0">Nenhuma vaga aberta agora. Clubes demitem técnicos durante o ano e na virada da temporada.</p>'}
 <p class="mu" style="font-size:13px;margin:0">A reputação sobe com títulos, acessos e campanhas acima do esperado. Clubes das Américas já entram na carreira; Europa, Ásia e África chegam nas próximas fases.</p></div>`}
let ntTab='me';
function ntApply(co){const n=G.nts[co];if(!n||!n.vac||n.ap===G.year)return;n.ap=G.year;const q=ntReq(co);
 if(G.rep>=q-6&&R()<clamp((G.rep-q+10)/20,0,.9)){n.off=G.day+15;mail(`Federação de ${ntName(co)}`,`Convite da seleção de ${ntName(co)}`,`A federação aceitou a sua candidatura e oferece o cargo. O convite vale por 15 dias.`,{k:'nt',co,exp:G.day+15});toast('Eles toparam! Veja a Caixa de entrada.')}
 else toast(`${ntName(co)} preferiu outro nome.`);save();render()}
const ntTable=(tab,ids,mark)=>`<div class="scroll"><table><thead><tr><th>#</th><th>Seleção</th><th class="n">P</th><th class="n">J</th><th class="n">V</th><th class="n">E</th><th class="n">D</th><th class="n">SG</th></tr></thead><tbody>${rankNT(tab,ids).map((c,i)=>{const t=tab[c]||T0();return`<tr class="${G.nt.me&&G.nt.co===c?'me':''}"><td>${i+1}${mark?mark(i,c):''}</td><td>${CN[c]?CN[c][1]:''} ${esc(ntName(c))}</td><td class="n"><b>${t.pts}</b></td><td class="n">${t.j}</td><td class="n">${t.v}</td><td class="n">${t.e}</td><td class="n">${t.d}</td><td class="n">${t.gp-t.gc}</td></tr>`}).join('')}</tbody></table></div>`;
V.selecao=()=>{if(!G.nts)initNTs();const nt=G.nt,co=nt.co||'BRA',me=nt.me,cv=nt.conv.map(P).filter(Boolean).sort((a,b)=>POS.indexOf(a.pos)-POS.indexOf(b.pos)||b.ovr-a.ovr);
 const nx=G.cal.slice(G.ci).find(s=>(s.c==='nt'||s.c==='ntt')&&!s.done);
 const tabs=[['me',me?ntName(co):'Seleção Brasileira'],['el','Eliminatórias'],['tor','Copa América e Copa Ouro'],['vag','Vagas e convites']];
 const row=(p,b)=>`<tr><td>${p.pos}</td><td>${plk(p)}</td><td>${p.club?clk(p.club):'—'}</td><td class="n">${p.age}</td><td class="n"><b>${p.ovr}</b></td><td class="n">${p.cap||0}/${p.gs||0}</td>${b?`<td>${b(p)}</td>`:''}</tr>`;
 const th=b=>`<thead><tr><th>Pos</th><th>Jogador</th><th>Clube</th><th class="n">Idade</th><th class="n">Força</th><th class="n">Jogos/gols</th>${b?'<th></th>':''}</tr></thead>`;
 let h='';
 if(ntTab==='me'){const obs=me?brPool().filter(p=>!nt.conv.includes(p.id)).sort((a,b)=>b.ovr-a.ovr).slice(0,30):[];const sc=me?co:'BRA',info=G.nts[sc]||{};
  h=`<div class="hero"><div class="card grid"><h3 style="font-size:26px">${CN[sc]?CN[sc][1]:''} ${esc(ntName(sc))}</h3>
  <div>Técnico: <b>${esc(me?G.coach:info.tn||nt.tn)}</b>${me?` · confiança da federação ${Math.round(nt.cf)}%`:info.vac?' · <b class="warn">cargo vago</b>':''} · força ${Math.round(ntR(sc))}</div>
  <div class="mu" style="font-size:14px">Próximo compromisso: ${nx?fd(nx.d)+'/'+yr(nx.d):'—'}. Datas FIFA em março, junho, setembro, outubro e novembro; a Copa do Mundo chega na próxima fase do jogo.</div>
  ${me?`<div class="btns"><button class="sm" data-a="ntauto">Convocação automática</button><button class="sm" data-a="ntleave">Deixar a seleção</button></div>`:`<p class="mu" style="margin:0;font-size:14px">Você ainda não comanda uma seleção. Veja as vagas na aba "Vagas e convites".</p>`}
  <h3 style="font-size:20px">Últimos jogos</h3>${me?nt.res.slice(0,8).map(r=>`<div>${r.o==='V'?'✅':r.o==='D'?'❌':'➖'} ${fd(r.d)}/${r.y} · ${esc(r.lab||'Amistoso')}: ${esc(ntName(co))} ${r.gb} × ${r.go} ${CN[r.op]?CN[r.op][1]:''} ${esc(ntName(r.op))}${r.sc&&r.sc.length?` <span class="mu" style="font-size:13px">(${esc(r.sc.join(', '))})</span>`:''}</div>`).join('')||'<p class="mu">Sem jogos ainda.</p>':'<p class="mu">Os resultados aparecem quando você assumir.</p>'}</div>
  <div class="card"><h3 style="font-size:22px">Convocados (${cv.length}/26)</h3><div class="scroll"><table class="plist">${th(me)}<tbody>${cv.map(p=>row(p,me?p=>`<button class="sm" data-ntx="${p.id}">Cortar</button>`:null)).join('')||'<tr><td colspan="7" class="mu">Poucos jogadores desta nacionalidade estão nos elencos do jogo; a força da seleção usa o ranking.</td></tr>'}</tbody></table></div></div></div>
  ${me&&obs.length?`<div class="card"><h3 style="font-size:22px">Observados (melhores fora da lista)</h3><div class="scroll"><table class="plist">${th(1)}<tbody>${obs.map(p=>row(p,p=>`<button class="sm" data-ntc="${p.id}">Convocar</button>`)).join('')}</tbody></table></div></div>`:''}`}
 if(ntTab==='el'){const w=wcOf(G.year)||wcOf(G.year+1)||2030,E=G.NTC['EL'+w];
  h=`<div class="card"><h3 style="font-size:24px">Eliminatórias Sul-Americanas · Copa do Mundo ${w}</h3>${E?ntTable(E.tab,CMB,(i,c)=>E.host.includes(c)?' ★':''):'<p class="mu">Começam em março de '+(w-3)+'.</p>'}
  <p class="mu" style="font-size:14px">10 seleções em turno e returno (18 rodadas em 9 datas FIFA). Para 2030, Argentina, Uruguai e Paraguai (★) já estão classificados como sedes do jogo do centenário, mas disputam as Eliminatórias; entre as outras 7, as 3 melhores vão à Copa e a 4ª vai à repescagem. Nos ciclos seguintes, 6 vagas diretas e 1 de repescagem.${E&&E.q?` Classificados: ${E.q.map(ntName).join(', ')}; repescagem: ${ntName(E.po)}.`:''}</p></div>`}
 if(ntTab==='tor'){const ids=Object.keys(G.NTC).filter(k=>/^(CA|GC)/.test(k)).sort((a,b)=>b.slice(2)-a.slice(2));const k=ids[0],S=k&&G.NTC[k];
  h=`<div class="card"><h3 style="font-size:24px">${S?esc(S.n)+' '+k.slice(2):'Torneios de seleções'}</h3>${S&&S.ch?`<p style="font-size:18px">🏆 ${CN[S.ch]?CN[S.ch][1]:''} ${esc(ntName(S.ch))} · vice: ${esc(ntName(S.vice))}</p>`:''}
  ${S&&S.g?`<div class="stg">${S.g.map((g,i)=>`<div><h3 class="cond" style="font-size:18px">Grupo ${'ABCD'[i]}</h3>${ntTable(S.tab,g)}</div>`).join('')}</div>`:'<p class="mu">Copa Ouro em 2027 e 2029 (junho e julho) e Copa América em 2028 nos Estados Unidos.</p>'}
  ${S&&S.f?`<p>Final: ${S.f.map(([a,b])=>`${esc(ntName(a))} × ${esc(ntName(b))}`).join('')}</p>`:''}
  <p class="mu" style="font-size:14px">Copa América 2028: 16 seleções (as 10 da Conmebol e 6 da Concacaf) em 4 grupos de 4; os 2 primeiros vão às quartas, tudo em jogo único. Copa Ouro 2027 (novo formato): 16 seleções em 2 grupos de 8, cada uma joga 4 partidas contra rivais de faixas diferentes; os 4 melhores de cada grupo vão às quartas em jogo único. Campeões anteriores: ${ids.slice(1,6).map(x=>G.NTC[x].ch?`${G.NTC[x].n} ${x.slice(2)}: ${ntName(G.NTC[x].ch)}`:'').filter(Boolean).join(' · ')||'—'}.</p></div>`}
 if(ntTab==='vag'){const vs=Object.keys(G.nts).filter(c=>G.nts[c].vac).sort((a,b)=>ntReq(b)-ntReq(a));
  h=`<div class="card"><h3 style="font-size:24px">Seleções com cargo vago</h3>${vs.length?`<div class="scroll"><table><thead><tr><th>Seleção</th><th class="n">Força</th><th class="n">Rep. pedida</th><th></th></tr></thead><tbody>${vs.map(c=>`<tr><td>${CN[c]?CN[c][1]:''} ${esc(ntName(c))}</td><td class="n">${Math.round(ntR(c))}</td><td class="n ${ntReq(c)>G.rep+5?'bad':'ok'}">${ntReq(c)}</td><td>${G.nts[c].ap===G.year||G.nts[c].off?'<span class="mu">em análise</span>':`<button class="sm" data-nap="${c}">Candidatar-se</button>`}</td></tr>`).join('')}</tbody></table></div>`:'<p class="mu">Nenhuma seleção das Américas está sem técnico agora. As federações demitem técnicos depois de sequências ruins.</p>'}
  <p class="mu" style="font-size:14px">Sua reputação: ${Math.round(G.rep)}. Seleções pedem de ${ntReq('SLV')} (El Salvador) a ${ntReq('ARG')} (Argentina). ${G.acc?'Você aceita acumular clube e seleção.':'Para acumular clube e seleção, ligue a opção na aba Clube.'}</p></div>`}
 return`<div class="ctabs">${tabs.map(([k,n])=>`<button class="sm ${ntTab===k?'on':''}" data-ntt="${k}">${esc(n)}</button>`).join('')}</div>${h}`};

function joblessCard(){const nx=G.cal.slice(G.ci).find(s=>!s.done);const off=G.inbox.filter(m=>m.act&&(m.act.k==='job'||m.act.k==='nt')&&!m.done&&m.act.exp>=G.day);
 return`<div class="nm-card"><h2 style="font-size:32px">${G.nt&&G.nt.me?'Técnico de seleção':'Sem clube'}</h2><p class="mu" style="margin:0">${off.length?`<b class="ok">Você tem ${off.length} proposta${off.length>1?'s':''} na Caixa de entrada.</b> `:''}O calendário segue andando. Continuar avança até a próxima proposta, data FIFA ou o fim da temporada. Você também pode se candidatar às vagas abertas na aba Clube.</p><div class="btns"><button class="pri" data-a="go">Continuar ▸</button>${off.length?'<button data-tab="caixa">Ver propostas</button>':''}<button data-tab="clube">Vagas abertas</button></div></div>`}
const estTier=()=>G.lg.A1.includes('USR')?'A1':G.lg.A2.includes('USR')?'A2':null;
