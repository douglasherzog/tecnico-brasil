/* ---------- v1.6: lesões e fisiologia ---------- */
const INJT=[['lesão muscular na coxa',5,18,30],['entorse no tornozelo',7,21,22],['lesão no posterior da coxa',10,28,18],['contusão no joelho',4,12,15],['pubalgia',14,35,7],['fratura no pé',40,70,5],['ruptura de ligamento do joelho',150,240,3]];
const MDUP=[0,0,100000,300000,800000,2000000],MDC=[0,0,10000,25000,50000,90000],MDMAX={D:3,C:4,B:5,A:5};
const medL=()=>G.med||1,medCost=()=>G.jobless?0:MDC[medL()];
const medF=()=>1.1-(medL()-1)*.1;
function loadOf(p){return((G.ld||{})[p.id]||[]).filter(d=>G.day-d<14).length}
function riskF(p){const ac=loadOf(p);return(1+Math.max(0,ac-2)*.35)*(p.fit<70?1.6:p.fit<80?1.2:1)*(p.age>=32?1.25:1)*medF()}
function riskTxt(p){const r=riskF(p);return r<1.15?['baixo','ok']:r<1.6?['médio','warn']:['alto','bad']}
function injMul(xi){const ps=(xi||[]).map(P).filter(Boolean);return ps.length?ps.reduce((s,p)=>s+riskF(p),0)/ps.length:1}
function injPick(ids){const ps=ids.map(P).filter(p=>p&&!p.inj);return ps.length?wpick(ps,riskF).id:null}
function injType(){const t=wpick(INJT,x=>x[3]);return[t[0],ri(t[1],t[2])]}
function injSet(p,days,type){const [tn,td]=type?[type,days]:injType();p.inj=Math.max(1,Math.round((days||td)*(1.08-(medL()-1)*.07)));(G.injT=G.injT||{})[p.id]=tn;return tn}
function injRoll(xi){if(R()<.2*injMul(xi)){const id=injPick(xi.slice(1));const p=P(id);if(p){const tn=injSet(p);p.fit=Math.min(p.fit,50);news('Departamento médico',`${p.n} sofreu ${tn} e fica ${p.inj} dias fora.`)}}}
function ldAdd(xi){G.ld=G.ld||{};for(const id of xi){if(!id)continue;const a=G.ld[id]=(G.ld[id]||[]).filter(d=>G.day-d<30);a.push(G.day)}}
function ldClean(){const ok=new Set(squad().map(p=>p.id));for(const k in G.ld||{})if(!ok.has(k))delete G.ld[k];for(const o of [G.injT,G.medTx])for(const k in o||{})if(!ok.has(k)||!P(k)||!P(k).inj)delete o[k]}
function rotXI(){const xi=G.tac.xi,sl=FORM[G.tac.f].s,inXI=new Set(xi);let n=0;
 xi.forEach((id,i)=>{const p=P(id);if(!p||i===0)return;if(!(p.fit<75||loadOf(p)>=3))return;
  const alt=avail().filter(q=>!inXI.has(q.id)&&q.fit>=85&&!pen(sl[i][0],q.pos)&&q.ovr>=p.ovr-6).sort((a,b)=>b.ovr-a.ovr)[0];
  if(alt){xi[i]=alt.id;inXI.delete(id);inXI.add(alt.id);n++}});return n}
function medTreat(pid){const p=P(pid);if(!p||!p.inj||p.club!=='USR')return;if((G.medTx||{})[pid])return toast('Esse jogador já está em tratamento intensivo.');const c=Math.round((15000+p.inj*1500)*(p.ovr/60)/1000)*1000;
 if(G.cash<c)return toast(`O tratamento custa ${money(c)}.`);G.cash-=c;const cut=Math.max(1,Math.round(p.inj*.3));p.inj=Math.max(1,p.inj-cut);(G.medTx=G.medTx||{})[pid]=1;toast(`Tratamento intensivo: ${p.n} volta ${cut} dias antes.`);save();render()}
function medUp(){const l=medL(),mx=MDMAX[G.div]||(G.div?3:4);if(l>=5)return toast('Departamento médico no nível máximo.');if(l>=mx)return toast(`Na Série ${G.div} a diretoria libera até o nível ${mx}.`);const c=MDUP[l+1];if(G.cash<c)return toast(`Faltam ${money(c-G.cash)} em caixa.`);G.cash-=c;G.med=l+1;news('Departamento médico',`Departamento médico sobe para o nível ${G.med}: menos lesões e recuperação mais rápida.`);save();render()}
function fitWarn(){const xi=G.tac.xi.map(P).filter(Boolean),t=xi.filter(p=>p.fit<75||loadOf(p)>=3);return t.length?`<p class="warn" style="margin:0;text-align:center;font-size:14px">⚠ ${t.length} titular${t.length>1?'es':''} cansado${t.length>1?'s':''}: ${t.slice(0,3).map(p=>esc(p.n.split(' ').slice(-1)[0])).join(', ')}${t.length>3?'…':''}${G.rot?' · o rodízio automático vai poupar quem tiver reserva à altura':' · pense em rodízio (aba Treinos)'}</p>`:''}
function medCard(){const sq=squad().slice().sort((a,b)=>(b.inj?1:0)-(a.inj?1:0)||riskF(b)-riskF(a)),l=medL(),mx=MDMAX[G.div]||(G.div?3:4),inj=sq.filter(p=>p.inj);
 const bar=v=>`<span style="display:inline-block;width:60px;height:6px;border-radius:4px;background:var(--pn2);vertical-align:middle;overflow:hidden"><i style="display:block;height:100%;width:${v}%;background:${v<65?'var(--bad)':v<80?'var(--warn)':'var(--ok)'}"></i></span>`;
 return`<div class="hero" style="margin-top:14px"><div class="card"><div class="secH"><h3>Fisiologia e carga</h3><span class="mu" style="font-size:14px">${inj.length} no departamento médico</span></div>
 <div class="scroll"><table><thead><tr><th>Pos</th><th>Jogador</th><th>Condição</th><th class="n">Jogos em 14 dias</th><th>Risco de lesão</th><th>Situação</th></tr></thead><tbody>
 ${sq.map(p=>{const rk=riskTxt(p);return`<tr><td>${p.pos}</td><td><button class="lnk" data-p="${p.id}">${esc(p.n)}</button>${G.tac.xi.includes(p.id)?' <span class="pill">titular</span>':''}</td><td>${bar(Math.round(p.fit))} ${Math.round(p.fit)}%</td><td class="n">${loadOf(p)}</td><td class="${rk[1]}">${rk[0]}</td><td>${p.inj?`<span class="bad">${esc((G.injT||{})[p.id]||'lesionado')} · ${Math.ceil(p.inj)} dias</span> ${(G.medTx||{})[p.id]?'<span class="mu">(em tratamento)</span>':`<button class="sm" data-mtx="${p.id}">Tratamento intensivo</button>`}`:p.sus?'<span class="warn">suspenso</span>':'<span class="mu">apto</span>'}</td></tr>`}).join('')}</tbody></table></div>
 <p class="mu" style="font-size:13px;margin:8px 0 0">O risco sobe com 3 ou mais jogos em 14 dias, condição abaixo de 80% e idade acima de 31 anos. Pressão alta na prancheta cansa mais.</p></div>
 <div class="grid" style="align-content:start"><div class="card"><h3 style="font-size:22px">Departamento médico: nível ${l} de 5</h3><div class="pips" style="margin:6px 0">${[1,2,3,4,5].map(i=>`<i class="${i<=l?'on':''}"></i>`).join('')}</div>
 <p class="mu" style="font-size:14px;margin:4px 0">Menos lesões e recuperação mais rápida. Custo mensal ${money(MDC[l])}.${l<5?` Próximo nível: ${money(MDUP[l+1])}${l>=mx?` (a diretoria libera até o nível ${mx} na divisão atual)`:''}.`:''}</p>${l<5?'<button data-a="medup">Investir no departamento médico</button>':''}</div>
 <div class="card"><div class="secH"><h3 style="font-size:22px">Rodízio automático</h3><div class="sw2"><button data-a="rot" class="${G.rot?'on':''}" aria-label="Rodízio automático"></button></div></div><p class="mu" style="font-size:14px;margin:4px 0 0">Antes de cada jogo, o auxiliar poupa titular cansado (condição abaixo de 75% ou 3 jogos em 14 dias) quando há reserva da mesma posição com até 6 pontos a menos de força.</p></div></div></div>`}
