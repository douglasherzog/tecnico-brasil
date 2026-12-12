/* ---------- v2.4: vida do técnico ---------- */
const PRS={pac:['Paciente','Dá tempo ao trabalho: a confiança cai mais devagar.',.8,.9],exi:['Exigente','Quer resultado já: a confiança sobe e cai mais rápido.',1.3,1.15],abe:['Mão aberta','Gosta de contratar: facilita reforços e libera verba.',1,1],dur:['Pão-duro','Vive de olho no caixa: cobra vendas e corte de gastos.',1.05,1]};
const AXS={mot:['Motivador','Levanta o grupo depois das derrotas.'],est:['Estrategista','Lê o jogo: um pouco mais de força nas partidas.'],olh:['Olheiro','Tem contatos: negociações de compra fecham mais.'],prep:['Preparador','Cuida do físico: recuperação mais rápida.']};
const LIC=[['Sem licença',0,0],['Licença B da CBF',60000,3],['Licença A da CBF',180000,4],['Licença Pro da CBF',450000,6]];
const AXSAL=[0,4000,8000,14000];
function ctSal(){const c=C('USR'),r=c.base??c.r??50;return Math.round(Math.max(6000,(Math.max(r,42)-40)**2*120*(.8+(G.rep||0)/250))/500)*500}
function mgrD(){if(!G.mgr){G.mgr={w:0,lic:0,aux:null,dm:null,mt:-99,earn:0};if(!G.jobless)mgrNew(null,G.year+1)}return G.mgr}
function presMk(id){const h=pH('p'+[...String(id)].reduce((s,ch)=>s+ch.charCodeAt(0)*7,0),3),k=['pac','exi','abe','dur'][h%4];return{n:C('USR').pres||('Pres. '+nameFor('USR')),k}}
function mgrNew(X,end){const m=G.mgr||(G.mgr={w:0,lic:0,aux:null,dm:null,mt:-99,earn:0});const sal=ctSal();m.ct={sal,end:end||G.year+ri(1,2),y0:G.year};m.pr=presMk(X||C('USR').oid||'USR');m.dm=null;m.exit=0;
 if(X)mail(m.pr.n,'Seu contrato',`Contrato até dezembro de ${m.ct.end}, salário de ${money(sal)}/mês. Multa rescisória: ${money(ctFine())} (cai com o tempo). Sou um presidente ${PRS[m.pr.k][0].toLowerCase()}: ${PRS[m.pr.k][1].toLowerCase()}`)}
function ctMon(){const m=mgrD();if(!m.ct)return 0;return Math.max(0,(m.ct.end-G.year)*12+(12-mon(G.day)))}
function ctFine(){const m=mgrD();return m.ct?m.ct.sal*Math.max(3,ctMon()):0}
function prMul(){const m=mgrD();return m.pr?PRS[m.pr.k]:PRS.pac}
const auxK=k=>{const a=G.mgr&&G.mgr.aux;return a&&a.k===k&&!G.jobless?a.lv:0};
function auxB(){return auxK('est')*.25}
function auxO(){return auxK('olh')*.06}
function auxF(){return auxK('prep')*.25}
/* hooks */
function mgrAfter(f,c0){if(G.jobless)return;const m=mgrD(),d=G.conf-c0,pm=prMul();G.conf=clamp(c0+d*(d<0?pm[2]:pm[3]),0,100);
 const r=G.res[0];if(r&&r.o==='D'&&auxK('mot'))teamMor(auxK('mot')*.7);
 const dm=m.dm;if(dm&&(dm.k==='win'||dm.k==='yth')){dm.m=(dm.m||0)+1;if(dm.k==='win'&&r&&r.o==='V')dm.w=(dm.w||0)+1;if(dm.k==='yth'){const xi=(f.res.d&&f.res.d.ap&&f.res.d.ap[f.h==='USR'?0:1])||G.tac.xi;if(xi.some(id=>{const p=P(id);return p&&p.age<=21}))dm.w=(dm.w||0)+1}
  const ok=dm.w>=dm.need;if(ok||dm.m>=dm.of)dmEnd(ok)}}
function dmEnd(ok){const m=G.mgr,dm=m.dm;if(!dm)return;m.dm=null;const pm=prMul();if(ok){G.conf=clamp(G.conf+6,0,100);mail(m.pr.n,'Pedido cumprido',`${dm.txt}: missão cumprida. Assim a gente trabalha bem, professor.`)}else{G.conf=clamp(G.conf-7*pm[2],0,100);mail(m.pr.n,'Pedido não atendido',`${dm.txt}: não aconteceu. Fico de olho.`)}}
function dmNew(){const m=G.mgr,k=m.pr.k,t=[];t.push('win','win');if(k==='dur'||G.cash<0)t.push('cash','cash');t.push('yth');if(k==='exi')t.push('win');const x=pick(t);
 if(x==='win')m.dm={k:x,need:3,of:5,txt:'Vencer 3 dos próximos 5 jogos'};
 if(x==='yth')m.dm={k:x,need:3,of:6,txt:'Dar chance à garotada (sub-21 em campo) em 3 dos próximos 6 jogos'};
 if(x==='cash'){const tg=Math.round((Math.max(G.cash,0)+({A:3e6,B:8e5,C:3e5,D:1.2e5}[ecoDiv()]||1e5))/1000)*1000;m.dm={k:x,tg,due:G.day+60,txt:`Deixar o caixa acima de ${money(tg)} em 60 dias`}}
 mail(m.pr.n,'Um pedido da presidência',`${m.dm.txt}. Se cumprir, ganha moral comigo; se não, a cobrança aumenta.`)}
function mgrMonthly(mo){const m=mgrD();if(!G.jobless&&m.ct){const as=m.aux?AXSAL[m.aux.lv]:0;m.w+=m.ct.sal-as;m.earn=(m.earn||0)+m.ct.sal;if(m.aux&&m.w<0){mail(m.aux.n,'Vou procurar outro trabalho',`Professor, sem salário não dá. Obrigado pela parceria.`);m.aux=null}}
 if(G.jobless)return;
 if(m.dm&&m.dm.k==='cash'&&G.day>=m.dm.due)dmEnd(G.cash>=m.dm.tg);
 if(!m.dm&&mo>=2&&mo<=10&&R()<.3)dmNew();
 if(mo===1){if(m.aux&&G.year>m.aux.y0&&m.aux.lv<3){m.aux.lv++;m.aux.y0=G.year;mail(m.aux.n,'Mais entrosados',`Seu auxiliar ${m.aux.n} subiu para o nível ${m.aux.lv} (${AXS[m.aux.k][0].toLowerCase()}).`)}
  if(m.exit&&m.exit<G.year||m.ct.end<G.year)G.ctEnd=1}
 if(mo===11&&m.ct.end===G.year&&!m.exit){if(G.conf<30){m.exit=G.year;mail(m.pr.n,'Não vamos renovar','Seu contrato termina em dezembro e a diretoria decidiu não renovar. Obrigado pelo trabalho.');feed('man',`${C('USR').n} não renova com ${G.coach}`,'O técnico sai ao fim da temporada.',{j:pick(JRN)})}
  else{const ns=Math.round(m.ct.sal*(1+(G.conf-50)/200)*(1+((G.titles||[]).filter(t=>t.endsWith(' '+G.year)).length)*.08)/500)*500,len=G.conf>=75?3:G.conf>=55?2:1;mail(m.pr.n,'Proposta de renovação',`Queremos seguir juntos: mais ${len} ano(s), salário de ${money(ns)}/mês (hoje: ${money(m.ct.sal)}). Se recusar, você sai ao fim da temporada.`,{k:'mct',sal:ns,len})}}}
function mctAct(m,yes){const g=G.mgr;if(!yes){m.done='Recusado: você sai em dezembro';g.exit=G.year;return}g.ct.sal=m.act.sal;g.ct.end=G.year+m.act.len;m.done=`Renovado até ${g.ct.end}`;G.conf=clamp(G.conf+3,0,100);news('Renovação do técnico',`${G.coach} renova com o ${C('USR').n} até ${g.ct.end}.`)}
function mgrFired(){const m=mgrD();if(!m.ct)return;const f=ctFine();m.w+=f;mail('Seu advogado','Multa rescisória paga',`O clube pagou ${money(f)} pela rescisão do seu contrato. O valor foi para o seu bolso.`);m.ct=null;m.dm=null}
function mgrResign(){const m=mgrD();if(!m.ct)return;const f=ctFine();m.w-=f;mail('Seu advogado','Multa paga ao clube',`Você pagou ${money(f)} de multa por sair antes do fim do contrato.${m.w<0?' Seu bolso ficou no vermelho.':''}`);m.ct=null;m.dm=null}
function ctEndNow(){const n=C('USR').n;const m=G.mgr;m.ct=null;leaveJob('left',true);news(`Fim de contrato com o ${n}`,`${G.coach} deixa o clube com o contrato encerrado. As propostas chegam na Caixa de entrada.`)}
/* presidente: reunião */
function presModal(){const m=mgrD();if(G.jobless||!m.pr)return;if(G.day-m.mt<30)return toast(`O presidente só recebe de novo em ${30-(G.day-m.mt)} dias.`);
 openModal(`<h2 style="font-size:30px">Reunião com ${esc(m.pr.n)}</h2><p class="mu">${PRS[m.pr.k][0]} · ${PRS[m.pr.k][1]} Confiança atual: ${Math.round(G.conf)}%.</p><div class="grid" style="gap:8px">
 <button data-pm="0" style="text-align:left">💰 Pedir verba extra para reforços</button><button data-pm="1" style="text-align:left">🕰️ Pedir paciência com o trabalho</button><button data-pm="2" style="text-align:left">📈 Pedir aumento de salário</button>${m.ct&&m.ct.end<=G.year+1?'<button data-pm="3" style="text-align:left">✍️ Propor renovação agora</button>':''}</div><div class="btns"><button data-a="close">Sair da sala</button></div>`)}
function presAns(i){const m=G.mgr,k=m.pr.k,c=G.conf;let t;m.mt=G.day;
 if(i===0){const v=Math.round(({A:4e6,B:1.2e6,C:4e5,D:1.5e5}[ecoDiv()]||1e5)*(k==='abe'?1.6:k==='dur'?.5:1)/1000)*1000;if(c>=(k==='abe'?50:k==='dur'?75:62)){G.cash+=v;G.conf=clamp(c-3,0,100);t=`Liberado: ${money(v)} extras no caixa. "Agora quero ver resultado."`}else{G.conf=clamp(c-2,0,100);t='"Verba? Primeiro me traga resultados."'}}
 if(i===1){if(c<45&&!m.pac){m.pac=G.year;G.conf=clamp(c+(k==='exi'?3:7),0,100);t='"Tudo bem, vou segurar a pressão. Mas é a última vez nesta temporada."'}else{G.conf=clamp(c-2,0,100);t=c>=45?'"Paciência? Mas está tudo bem, professor."':'"Já te dei um voto de confiança este ano."'}}
 if(i===2){if(c>=75&&m.ct){const ns=Math.round(m.ct.sal*1.15/500)*500;m.ct.sal=ns;G.conf=clamp(c-4,0,100);t=`Aumento aprovado: ${money(ns)}/mês.`}else{G.conf=clamp(c-3,0,100);t='"Aumento? Com esses resultados? Não."'}}
 if(i===3){if(c>=55&&m.ct){m.ct.end=G.year+2;m.exit=0;t=`Renovado até dezembro de ${m.ct.end}.`}else{G.conf=clamp(c-1,0,100);t='"Vamos conversar sobre isso mais para frente."'}}
 closeModal();toast(t);mail(m.pr.n,'Reunião na presidência',t);save();render()}
/* auxiliar e cursos */
function auxModal(){const m=mgrD();if(!m.auxC||m.auxC.d<G.day-30)m.auxC={d:G.day,l:Object.keys(AXS).sort(()=>R()-.5).slice(0,3).map(k=>({k,n:nameFor('USR'),lv:1}))};
 openModal(`<h2 style="font-size:30px">Auxiliar de confiança</h2><p class="mu">Ele acompanha você em todos os clubes e evolui com o tempo (até o nível 3). O salário sai do <b>seu bolso</b>: ${money(AXSAL[1])}/mês no nível 1. Seu bolso: ${money(m.w)}.</p>
 <div class="grid" style="gap:8px">${m.auxC.l.map((a,i)=>`<button data-ax="${i}" style="text-align:left"><b>${esc(a.n)}</b> · ${AXS[a.k][0]}<br><span class="mu" style="font-size:14px">${AXS[a.k][1]}</span></button>`).join('')}</div>${m.aux?`<p class="mu" style="font-size:14px">Contratar outro substitui ${esc(m.aux.n)}.</p>`:''}<div class="btns"><button data-a="close">Fechar</button></div>`)}
function auxHire(i){const m=G.mgr,a=m.auxC&&m.auxC.l[i];if(!a)return;if(m.w<AXSAL[1]*2)return toast('Seu bolso não aguenta: precisa de pelo menos dois meses de salário.');m.aux={k:a.k,n:a.n,lv:1,y0:G.year};m.auxC=null;closeModal();toast(`${a.n} é seu novo auxiliar`);news('Comissão técnica',`${G.coach} traz ${a.n} (${AXS[a.k][0].toLowerCase()}) como auxiliar de confiança.`);save();render()}
function licBuy(){const m=mgrD(),nx=LIC[m.lic+1];if(!nx)return;if(m.w<nx[1])return toast(`O curso custa ${money(nx[1])}. Seu bolso: ${money(m.w)}.`);m.w-=nx[1];m.lic++;G.rep=clamp((G.rep||0)+nx[2],0,100);news('Formação',`${G.coach} conclui a ${nx[0]}. Reputação +${nx[2]}.`);save();render()}
/* telas */
function mgrCard(){const m=mgrD(),pr=m.pr,ct=m.ct,a=m.aux,nx=LIC[m.lic+1];
 return`<div class="card grid" style="margin-bottom:14px"><h3 style="font-size:24px">👔 Vida do técnico</h3>
 <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:10px">
 <div class="msg" style="padding:10px"><b>Contrato</b><div class="mu" style="font-size:14px">${ct&&!G.jobless?`Até dez/${ct.end} · ${money(ct.sal)}/mês<br>Multa rescisória: ${money(ctFine())}${m.exit?'<br><b class="warn">Sai ao fim da temporada</b>':''}`:'Sem contrato no momento.'}</div></div>
 <div class="msg" style="padding:10px"><b>Seu bolso</b><div class="cond" style="font-size:24px;color:${m.w<0?'#ff7a6b':'var(--ink)'}">${money(m.w)}</div><div class="mu" style="font-size:13px">Ganhos na carreira: ${money(m.earn||0)}</div></div>
 <div class="msg" style="padding:10px"><b>Presidente</b><div class="mu" style="font-size:14px">${pr&&!G.jobless?`${esc(pr.n)} · ${PRS[pr.k][0]}<br>${PRS[pr.k][1]}`:'—'}</div>${pr&&!G.jobless?'<button class="sm" style="margin-top:6px" data-a="pres">Pedir reunião</button>':''}</div>
 <div class="msg" style="padding:10px"><b>Auxiliar de confiança</b><div class="mu" style="font-size:14px">${a?`${esc(a.n)} · ${AXS[a.k][0]} nível ${a.lv}<br>${AXS[a.k][1]} (${money(AXSAL[a.lv])}/mês do seu bolso)`:'Nenhum.'}</div><button class="sm" style="margin-top:6px" data-a="aux">${a?'Trocar':'Contratar'}</button>${a?' <button class="sm" style="margin-top:6px" data-a="auxx">Dispensar</button>':''}</div>
 <div class="msg" style="padding:10px"><b>Formação</b><div class="mu" style="font-size:14px">${LIC[m.lic][0]}${nx?`<br>Próximo: ${nx[0]} (${money(nx[1])}, reputação +${nx[2]})`:'<br>Formação completa.'}</div>${nx?'<button class="sm" style="margin-top:6px" data-a="lic">Fazer o curso</button>':''}</div>
 ${m.dm&&!G.jobless?`<div class="msg" style="padding:10px;border-color:var(--ac)"><b>Pedido do presidente</b><div class="mu" style="font-size:14px">${esc(m.dm.txt)}${m.dm.of?` · ${m.dm.w||0}/${m.dm.need} (jogos: ${m.dm.m||0}/${m.dm.of})`:` · caixa hoje ${money(G.cash)}`}</div></div>`:''}
 </div></div>`}
function presCard(){const m=G.mgr;if(!m||!m.dm||G.jobless)return'';return`<div class="card" style="margin-bottom:14px;display:flex;gap:10px;align-items:center;flex-wrap:wrap"><span class="pill warn">👔 Pedido do presidente</span><span>${esc(m.dm.txt)}</span><span class="mu" style="font-size:14px">${m.dm.of?`${m.dm.w||0}/${m.dm.need} · jogos ${m.dm.m||0}/${m.dm.of}`:`caixa ${money(G.cash)}`}</span></div>`}
function careerCard(){return mgrCard()+careerCard0()}
