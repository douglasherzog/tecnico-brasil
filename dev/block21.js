/* ---------- v2.1: elenco com personalidade ---------- */
const TRT={prof:['Profissional','Treina sério e não reclama; segura a moral mesmo no banco.'],vaid:['Vaidoso','Quer ser titular e aparecer; no banco, reclama e o agente liga.'],temp:['Esquentado','Ganha jogo no grito, mas briga no treino quando o time perde.'],alegre:['Boa-praça','Anima o grupo; depois de derrota, ajuda a levantar os colegas.'],quieto:['Reservado','Na dele; nem ajuda nem atrapalha o clima.'],ambic:['Ambicioso','Quer crescer: jogando bem, pede aumento ou sonha com clube maior.']};
const TRK=['prof','prof','vaid','temp','alegre','quieto','quieto','ambic'];
const AGT=[['Wagner "Tubarão" Lessa',1.35,1],['Marcão Assessoria',1.2,1],['Kika Duarte',1.1,0],['Grupo Ponte Sports',1.25,1],['Dr. Henrique Bastos',1.05,0],['Pai do jogador',1,0],['Juca Bala Agenciamentos',1.3,1],['Lia Moraes',1.08,0],['Elite Football Group',1.28,1],['Seu Tonho (empresário de base)',1.12,0]];
function pH(id,s){let x=(+String(id).slice(1)||7)*2654435761+(s||0)*97;x=(x^(x>>>13))>>>0;x=Math.imul(x,1274126177)>>>0;return(x^(x>>>16))>>>0}
function persOf(p){const h=pH(p.id,1),tr=TRK[h%TRK.length],ld=Math.round(clamp((h>>>8)%45+(p.age-20)*2.6+((p.at&&p.at.men||50)-50)*.6+(tr==='prof'?6:tr==='quieto'?-8:0),5,99));return{tr,ld,ag:pH(p.id,2)%AGT.length}}
const agOf=p=>AGT[persOf(p).ag],isLd=p=>persOf(p).ld>=70;
function agG(p){return agOf(p)[1]}
function agTxt(p){const a=agOf(p);return a[2]?`O agente ${a[0]} apertou na negociação. `:`Conversa com ${a[0]}, que representa o jogador. `}
function pD(){G.bnch=G.bnch||{};G.agR=G.agR||{};if(G.psT==null)G.psT=G.day;return G}
function capt(){pD();const sq=squad();let c=P(G.capt);if(!c||c.club!=='USR'){const b=sq.slice().sort((a,b)=>persOf(b).ld-persOf(a).ld||b.age-a.age)[0];G.capt=b?b.id:null;c=b}return c}
function setCapt(id){const p=P(id);if(!p||p.club!=='USR')return;const old=capt();if(old&&old.id===id)return toast(`${p.n} já é o capitão.`);G.capt=id;pMor(id,8);let t=`${p.n} é o novo capitão do ${C('USR').n}.`;
 if(old){const po=persOf(old);if(po.tr==='vaid'||po.ld>=80){pMor(old.id,-12);t+=` ${old.n} não gostou de perder a braçadeira.`}}
 if(persOf(p).ld<50){teamMor(-2);t+=' Parte do grupo estranhou a escolha.'}else if(isLd(p))teamMor(2);
 news('Nova braçadeira',t);feed('man',`${p.n} assume a braçadeira`,t,{j:pick(JRN)});closeModal();save();render()}
/* panelinhas */
function clqs(){const sq=squad().filter(p=>!p.loanFrom),G0=[['grg','🌎 Turma dos gringos',p=>p.na&&p.na!=='BRA','a turma dos gringos'],['vet','🧓 Veteranos',p=>p.age>=30,'os veteranos'],['grt','🌱 Garotada',p=>p.age<=21,'a garotada']];
 const used=new Set(),out=[];for(const [k,n,f,t] of G0){const m=sq.filter(p=>f(p)&&!used.has(p.id));if(m.length<3||m.length>Math.max(9,sq.length*.5))continue;m.forEach(p=>used.add(p.id));out.push({k,n,m,t})}
 const rest=sq.filter(p=>!used.has(p.id));if(rest.length)out.push({k:'res',n:'👥 Resto do grupo',m:rest,t:'o resto do grupo'});
 for(const g of out){g.ld=g.m.slice().sort((a,b)=>persOf(b).ld-persOf(a).ld)[0];g.mor=g.m.reduce((s,p)=>s+p.mor,0)/g.m.length}return out}
/* relógio semanal do vestiário */
function persTick(){if(G.jobless)return;pD();if(G.day-G.psT<7)return;G.psT=G.day;const sq=squad();if(sq.length<11)return;const c=capt(),gs=clqs();
 for(const g of gs){if(g.m.length<2)continue;const L=g.ld,pl=persOf(L).ld/100;for(const p of g.m)if(p!==L){const pr=persOf(p);p.mor=clamp(p.mor+(L.mor-p.mor)*.12*pl*(pr.tr==='prof'&&L.mor<p.mor?.4:1),10,99)}}
 if(c){const k=persOf(c).ld/100;for(const p of sq)if(p!==c)p.mor=clamp(p.mor+(c.mor-60)*.02*k,10,99)}
 for(const p of sq)if(persOf(p).tr==='prof'&&p.mor<55)p.mor=Math.min(55,p.mor+1.5);
 /* racha */
 const big=gs.filter(g=>g.k!=='res'||gs.length===1);if(big.length>=1&&G.day-(G.clq||0)>60&&!G.inbox.slice(0,20).some(m=>m.act&&m.act.k==='clq'&&!m.done)){const all=gs.slice().sort((a,b)=>a.mor-b.mor),lo=all[0],hi=all[all.length-1];
  if(lo&&hi&&lo!==hi&&hi.mor-lo.mor>15&&lo.mor<55&&R()<.4){G.clq=G.day;mail(lo.ld.n,'Racha no vestiário',`O clima azedou entre ${lo.t} (moral ${Math.round(lo.mor)}) e ${hi.t} (moral ${Math.round(hi.mor)}). A reclamação é que só um lado tem vez, e ${lo.ld.n} é quem puxa o coro. Reunir os líderes dos dois grupos?`,{k:'clq',a:lo.k,b:hi.k,pid:lo.ld.id});feed('boa',`Clima tenso no ${C('USR').n}`,`Bastidores falam em racha entre ${lo.t} e ${hi.t}.`,{q:2})}}
 /* ambicioso pede aumento */
 if(R()<.3){const am=sq.filter(p=>persOf(p).tr==='ambic'&&p.ct>G.year&&p.j>=6&&G.day-(G.agR[p.id]||-999)>200&&avgN(tot(p))>=6.9&&!p.loanFrom).sort((a,b)=>b.ovr-a.ovr)[0];
  if(am){G.agR[am.id]=G.day;const a=agOf(am),ns=Math.round(am.sal*rnd(1.25,1.5)*a[1]/1.15/100)*100;mail(a[0],`${am.n} quer aumento`,`${a[0]}, agente de ${am.n}: "Meu cliente está entre os melhores do time (nota ${fmtN(avgN(tot(am)))}). Queremos ${money(ns)}/mês (hoje: ${money(am.sal)}), sem mudar o contrato." Negar pode fazê-lo pensar em sair.`,{k:'raise',pid:am.id,sal:ns})}}
 for(const id of Object.keys(G.bnch)){const p=P(id);if(!p||p.club!=='USR')delete G.bnch[id]}}
/* depois de cada jogo: banco dos vaidosos, brigas, boa-praça */
function persAfter(f){if(G.jobless)return;pD();const r=f.res,home=f.h==='USR',us=home?0:1,gu=home?r.gh:r.ga,go=home?r.ga:r.gh,ap=new Set((r.d&&r.d.ap&&r.d.ap[us])||G.tac.xi),sq=squad(),med=sq.map(p=>p.ovr).sort((a,b)=>b-a)[13]||0;
 for(const p of sq){if(ap.has(p.id)||p.inj||p.sus||p.loanFrom){delete G.bnch[p.id];continue}G.bnch[p.id]=(G.bnch[p.id]||0)+1;const n=G.bnch[p.id],pr=persOf(p);
  if(pr.tr==='vaid'&&p.ovr>=med){if(n>=3)p.mor=clamp(p.mor-2.5,10,99);
   if(n===3&&!G.inbox.slice(0,20).some(m=>m.act&&m.act.pid===p.id&&!m.done)){const a=agOf(p);mail(a[0],`${p.n} está cansado do banco`,`${a[0]}, agente de ${p.n}: "Três jogos sem entrar. Ou ele joga, ou vamos ouvir propostas." Prometer minutos a ele?`,{k:'agt',pid:p.id});feed('rede',hand(),`Até quando ${p.n} vai ficar no banco, professor? 🤔`,{lk:ri(150,900),rt:ri(5,50)})}}}
 if(gu<go){const tp=sq.filter(p=>ap.has(p.id)&&persOf(p).tr==='temp');if(tp.length&&R()<.12){const a=pick(tp),b=pick(sq.filter(p=>p!==a&&ap.has(p.id)));if(b){pMor(a.id,-5);pMor(b.id,-5);feed('boa',`Bate-boca no ${C('USR').n}`,`${a.n} e ${b.n} discutiram no vestiário depois da derrota.`,{q:2});news('Vestiário',`${a.n} e ${b.n} discutiram depois do jogo. O clima esquentou.`)}}
  const bp=sq.filter(p=>persOf(p).tr==='alegre').length;if(bp)teamMor(Math.min(1.5,bp*.5))}}
function persAct(m,yes){const a=m.act,p=P(a.pid);
 if(a.k==='clq'){const gs=clqs(),lo=gs.find(g=>g.k===a.a),hi=gs.find(g=>g.k===a.b);if(yes){const ok=R()<.45+(G.conf||50)/250+(capt()&&isLd(capt())?.15:0);
   if(ok){if(lo)lo.m.forEach(q=>q.mor=clamp(q.mor+8,10,99));teamMor(2);m.done='Reunião feita: paz selada';news('Vestiário','A conversa com os líderes funcionou: o grupo voltou a falar a mesma língua.');feed('man',`Paz no ${C('USR').n}`,'Técnico reúne líderes e acalma o vestiário.',{j:pick(JRN)})}
   else{teamMor(-2);m.done='Reunião não resolveu';news('Vestiário','A reunião virou discussão. Ainda tem gente torcendo o nariz.')}}
  else{if(lo)lo.m.forEach(q=>q.mor=clamp(q.mor-4,10,99));m.done='Ignorado';feed('boa',`Racha no ${C('USR').n} continua`,'Ninguém da diretoria se manifestou.',{q:1})}return}
 if(!p||p.club!=='USR'){m.done='Jogador não está mais no clube';return}
 if(a.k==='agt'){if(yes){pMor(p.id,10);G.prm=[...(G.prm||[]).filter(x=>x.pid!==p.id),{pid:p.id,d:G.day+40,j0:p.j}];delete G.bnch[p.id];m.done='Prometido: 3 jogos em 40 dias'}
  else{pMor(p.id,-12);m.done='Ele que lute pela vaga';if(p.mor<35){const b=pick(Object.keys(G.clubs).filter(c=>c!=='USR'&&!C(c).lt&&Math.abs(C(c).r-p.ovr)<10));if(b){G.rum=G.rum||[];G.rum.push({pid:p.id,club:b,due:G.day+ri(5,15),q:3});feed('boa',`${p.n} pede para sair`,`O estafe do jogador já procura clube. ${C(b).n} aparece como destino.`,{q:3})}}}return}
 if(a.k==='raise'){if(yes){p.sal=a.sal;pMor(p.id,10);m.done='Aumento dado';news('Aumento',`${p.n} agora ganha ${money(a.sal)}/mês.`)}else{pMor(p.id,-10);m.done='Aumento negado';if(R()<.4)feed('boa',`${p.n} insatisfeito com salário`,'Pessoas próximas dizem que ele já pensa em outro clube.',{q:2})}}}
/* telas */
function persPill(p){const c=G.capt===p.id,pr=persOf(p);return`${c?' <span class="pill ok" title="Capitão">©</span>':''}${!c&&pr.ld>=70?' <span class="pill" title="Líder do vestiário">👑</span>':''}${pr.tr==='vaid'&&(G.bnch||{})[p.id]>=3?' <span class="pill warn" title="Vaidoso cansado do banco">😤</span>':''}`}
function persLine(p){const pr=persOf(p),a=AGT[pr.ag],st=Math.round(clamp(pr.ld/20,1,5));return`<div class="msg" style="padding:10px;margin:10px 0"><b>${TRT[pr.tr][0]}</b> · Liderança ${'★'.repeat(st)}${'☆'.repeat(5-st)}${G.capt===p.id&&p.club==='USR'?' · <b>Capitão</b>':''}<div class="mu" style="font-size:14px">${TRT[pr.tr][1]}</div><div class="mu" style="font-size:14px">Agente: ${esc(a[0])}${a[2]?' (negociador duro)':''}</div>${p.club==='USR'&&!p.loanFrom&&G.capt!==p.id?`<button class="sm" style="margin-top:6px" data-a="capt" data-id="${p.id}">Dar a braçadeira de capitão</button>`:''}</div>`}
function vestCard(){if(G.jobless)return'';const c=capt(),gs=clqs();if(!c)return'';const ld=squad().filter(p=>isLd(p)&&p!==c).slice(0,4);
 return`<div class="card" style="margin-bottom:14px"><div class="secH"><h3>🧠 Vestiário</h3><span class="mu" style="font-size:14px">Capitão: <button class="lnk" data-p="${c.id}">${esc(c.n)}</button> (moral ${Math.round(c.mor)})${ld.length?` · Líderes: ${ld.map(p=>`<button class="lnk" data-p="${p.id}">${esc(p.n)}</button>`).join(', ')}`:''}</span></div>
 <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:10px;margin-top:10px">${gs.map(g=>`<div class="msg" style="padding:10px"><b>${g.n}</b> <span class="mu" style="font-size:13px">(${g.m.length})</span><div class="meter" style="width:100%;margin:6px 0"><i style="width:${Math.round(g.mor)}%;background:${g.mor>=60?'var(--ok,#3ad07a)':g.mor>=45?'#e6b13a':'#ff5b3a'}"></i></div><span class="mu" style="font-size:13px">Clima ${Math.round(g.mor)} · voz: ${esc(g.ld.n)}</span></div>`).join('')}</div>
 <p class="mu" style="margin:8px 0 0;font-size:13px">O líder de cada turma puxa o humor dos outros. Vaidosos no banco reclamam; ambiciosos jogando bem pedem aumento. Toque num jogador para ver a personalidade e o agente.</p></div>`}
{const _ve=V.elenco;V.elenco=()=>vestCard()+_ve()}
