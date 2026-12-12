/* ---------- v1.0: Copa do Mundo de 48 seleções ---------- */
const WCY=[2030,2034,2038,2042,2046,2050];
const WCH={2030:['ESP','POR','MAR','ARG','URU','PAR'],2034:['SAU']};
const WCHN={2030:'Marrocos, Portugal e Espanha (com jogos do centenário em Montevidéu, Buenos Aires e Assunção)',2034:'Arábia Saudita'};
const WCQ=[['E',()=>UEFA,16],['S',()=>CMB,6],['F',()=>CAF_,9],['A',()=>AFC_,8],['N',()=>CCF,6],['O',()=>OFC_,1]];
/* datas: [fase, rodada, mês, dia] */
const wcDates=Y=>Y===2034?[['g',0,11,10],['g',1,11,16],['g',2,11,22],['r32',0,11,27],['r16',0,12,2],['qf',0,12,7],['sf',0,12,12],['tp',0,12,16],['f',0,12,18]]
 :[['g',0,6,8],['g',1,6,15],['g',2,6,22],['r32',0,6,28],['r16',0,7,4],['qf',0,7,9],['sf',0,7,14],['tp',0,7,18],['f',0,7,21]];
function wcTeams(w){const L=[],add=c=>{if(c&&CN[c]&&!L.includes(c))L.push(c)},N=G.NTC||{};(WCH[w]||[]).forEach(add);
 for(const k of['WQ','EL','AQ','FQ','OQ','CQ','IP'])((N[k+w]||{}).q||[]).forEach(add);
 for(const [cf,lf,n] of WCQ){const all=lf();let have=L.filter(c=>all.includes(c)).length;for(const c of all.slice().sort((a,b)=>ntR(b)-ntR(a))){if(have>=n)break;if(!L.includes(c)){L.push(c);have++}}}
 if(L.length<48)for(const c of Object.keys(G.nts||{}).sort((a,b)=>ntR(b)-ntR(a))){if(L.length>=48)break;add(c)}
 return L.slice(0,48)}
const wcT=Y=>WCY.includes(Y)?{id:'WC'+Y,n:'Copa do Mundo',teams:wcTeams(Y),g:12,dr:1,ds:wcDates(Y),host:WCH[Y]||[]}:null;
function wcDraw(teams,host){const cf=c=>CONF[c]||(c==='BRA'?'S':'X'),t=teams.slice(),hs=host.filter(c=>t.includes(c)),rest=t.filter(c=>!hs.includes(c)).sort((a,b)=>ntR(b)-ntR(a));
 const ord=[...hs,...rest],pots=[0,1,2,3].map(p=>ord.slice(p*12,p*12+12)),g=Array.from({length:12},()=>[]);
 pots.forEach((pot,pi)=>{const P=pi===0?pot:shuffle(pot.slice());for(const c of P){const open=g.filter(x=>x.length===pi);const ok=open.filter(x=>{const n=x.filter(y=>cf(y)===cf(c)).length;return cf(c)==='E'?n<2:n<1});(ok.length?pick(ok):pick(open.length?open:g.filter(x=>x.length<4))).push(c)}});return g}
function wcR32(S){const q=S.g.map(g=>rankNT(S.tab,g)),gi=c=>S.g.findIndex(g=>g.includes(c)),by=byPts(S);
 const W=q.map(x=>x[0]).sort(by),Rn=q.map(x=>x[1]).sort(by),T3=q.map(x=>x[2]).sort(by).slice(0,8);S.th=T3;
 const P=[];for(let i=0;i<8;i++)P.push([W[i],T3[7-i]]);for(let i=0;i<4;i++)P.push([W[8+i],Rn[11-i]]);for(let i=0;i<4;i++)P.push([Rn[i],Rn[7-i]]);
 for(let i=0;i<P.length;i++)if(gi(P[i][0])===gi(P[i][1]))for(let j=1;j<P.length;j++){const k=(i+j)%P.length;if(gi(P[k][1])!==gi(P[i][0])&&gi(P[i][1])!==gi(P[k][0])){const x=P[i][1];P[i][1]=P[k][1];P[k][1]=x;break}}
 const ord=[0,15,8,7,4,11,12,3,1,14,9,6,5,10,13,2];return ord.map(i=>P[i])}
function wcTP(S,T){if(!S.sfL||S.sfL.length<2||S.third)return;const[h,a]=S.sfL;const[gh,ga]=ntSim(h,a,true);const w=gh>ga?h:gh<ga?a:(R()<.5+((ntR(h)-ntR(a))*.01)?h:a);S.third=w;S.fourth=w===h?a:h;
 for(const co of[h,a])ntMatchNews(co,h,a,gh,ga,`${T.n} · Disputa do 3º lugar${gh===ga?' (pênaltis)':''}`);if(G.nt.me&&G.nt.co===w){G.titles.push(`3º lugar na Copa do Mundo ${G.year} com ${ntName(w)}`);G.rep=clamp(G.rep+6,0,100)}}
function wcStart(T,S){const co=G.nt.co;news(`Copa do Mundo ${G.year}`,`Sorteio feito: 48 seleções em 12 grupos. Sede: ${WCHN[G.year]||'a definir pela FIFA'}.${G.nt.me&&T.teams.includes(co)?` ${ntName(co)} está no grupo ${'ABCDEFGHIJKL'[S.g.findIndex(g=>g.includes(co))]}: ${S.g.find(g=>g.includes(co)).filter(x=>x!==co).map(ntName).join(', ')}.`:''}`);
 if(G.nt.me){if(T.teams.includes(co)){if(G.nt.auto||!G.nt.conv.length)autoConv();news(`Convocação para a Copa: ${ntName(co)}`,`${G.nt.conv.length} nomes na lista final. Dá para ajustar na aba Seleção.`)}else news('Fora da Copa',`${ntName(co)} não se classificou para a Copa do Mundo ${G.year}.`)}G.stopAdv=1}
/* Eliminatórias da Concacaf (fase final) e repescagem intercontinental */
function cqGet(w){const id='CQ'+w;if(G.NTC[id])return G.NTC[id];const g=snake(topNT(CCF,12,[]),3);return G.NTC[id]={id,n:`Eliminatórias da Concacaf para a Copa ${w}`,lb:'Eliminatórias da Concacaf',w,g,R:g.map(x=>rr(shuffle(x),true)),tab:{},r:0,host:[],q:null}}
function wcRound(Y,k){if(!G.NTC)return null;const pl=new Set(),mark=(h,a)=>{pl.add(h);pl.add(a)};
 const w=WCY.find(x=>x-1===Y);if(w){const C3=cqGet(w);
  if(k<=5){C3.g.forEach((g,gi)=>(C3.R[gi][k]||[]).forEach(([h,a])=>{ntRes(C3,h,a,`${C3.lb} · Grupo ${'ABC'[gi]}`);mark(h,a)}));C3.r=k+1;
   if(k===5){const q=C3.g.map(g=>rankNT(C3.tab,g));C3.q=q.flatMap(x=>x.slice(0,2));C3.pi=q.map(x=>x[2]).sort(byPts(C3)).slice(0,2);news(`${C3.lb}: fim da fase final`,`Classificados para a Copa ${w}: ${C3.q.map(ntName).join(', ')}. ${C3.pi.map(ntName).join(' e ')} decidem em novembro a vaga na repescagem intercontinental.`);
    if(G.nt.me&&C3.g.flat().includes(G.nt.co)){if(C3.q.includes(G.nt.co)){G.rep=clamp(G.rep+6,0,100);G.nt.cf=clamp(G.nt.cf+15,0,100)}else if(!C3.pi.includes(G.nt.co))G.nt.cf=clamp(G.nt.cf-25,0,100)}}}
  if(k===9&&C3.pi&&!C3.po){mark(...C3.pi);C3.po=ntKO(C3.pi[0],C3.pi[1],`${C3.lb} · Play-in`,true);C3.done=1}}
 if(WCY.includes(Y)&&k<=1){const id='IP'+Y,N=G.NTC;let S=N[id];
  if(!S){const t=['AQ','FQ','EL','OQ','CQ'].map(p=>(N[p+Y]||{}).po).filter(c=>c&&CN[c]).sort((a,b)=>ntR(b)-ntR(a));S=N[id]={id,n:`Repescagem intercontinental para a Copa ${Y}`,t,q:[],tab:{}}}
  const t=S.t;if(t.length<4){if(!S.done){S.q=t.slice(0,2);S.done=1}}
  else{if(k===0&&t.length>=5&&!S.sw){S.sf=[[t[3],t[4]]];S.sw=S.sf.map(([a,b])=>{mark(a,b);return ntKO(a,b,'Repescagem intercontinental · Semifinal')})}
   if(k===1&&!S.done){S.fin=t.length>=5?[[t[0],S.sw?S.sw[0]:t[3]],[t[1],t[2]]]:[[t[0],t[3]],[t[1],t[2]]];S.q=S.fin.map(([a,b])=>{mark(a,b);return ntKO(a,b,'Repescagem intercontinental · Final')});S.done=1;
    news(S.n,`Vão à Copa: ${S.q.map(ntName).join(' e ')}.`);if(G.nt.me&&t.includes(G.nt.co)){if(S.q.includes(G.nt.co)){G.rep=clamp(G.rep+6,0,100);G.nt.cf=clamp(G.nt.cf+15,0,100)}else G.nt.cf=clamp(G.nt.cf-20,0,100)}}}}
 return pl.size?pl:null}
/* tela */
function wcView(){const Y=G.year,w=WCY.find(x=>x>=Y)||2030,last=WCY.slice().reverse().find(x=>G.NTC&&G.NTC['WC'+x]),S=last&&G.NTC['WC'+last];let h='';const L='ABCDEFGHIJKL',N=G.NTC||{};
 if(S&&S.g){h+=`<div class="card"><h3 style="font-size:24px">Copa do Mundo ${last}</h3>${S.ch?`<p style="font-size:18px">🏆 ${CN[S.ch]?CN[S.ch][1]:''} <b>${esc(ntName(S.ch))}</b> · vice: ${esc(ntName(S.vice))}${S.third?' · 3º: '+esc(ntName(S.third)):''}</p>`:''}`;
  for(const k of['f','sf','qf','r16','r32'])if(S[k]&&S[k].length)h+=`<p style="font-size:15px"><b>${{f:'Final',sf:'Semifinais',qf:'Quartas',r16:'Oitavas',r32:'16 avos'}[k]}:</b> ${S[k].map(([a,b])=>`${esc(ntName(a))} × ${esc(ntName(b))}`).join(' · ')}</p>`;
  h+=`<details ${!S.r32?'open':''}><summary class="cond" style="cursor:pointer;font-size:18px">Grupos</summary><div class="stg">${S.g.map((g,i)=>`<div><h3 class="cond" style="font-size:17px">Grupo ${L[i]}</h3>${ntTable(S.tab,g)}</div>`).join('')}</div></details></div>`}
 if(!S||S.ch&&last<w){const ql=[];for(const k of['WQ','EL','AQ','FQ','OQ','CQ','IP'])((N[k+w]||{}).q||[]).forEach(c=>{if(!ql.includes(c))ql.push(c)});(WCH[w]||[]).forEach(c=>{if(!ql.includes(c))ql.unshift(c)});
  h+=`<div class="card"><h3 style="font-size:22px">Caminho para a Copa ${w}</h3><p>Sede: ${esc(WCHN[w]||'a definir pela FIFA')}.</p><p class="mu" style="font-size:15px">${ql.length?`Já garantidos (${ql.length} de 48): ${ql.map(c=>(CN[c]?CN[c][1]+' ':'')+esc(ntName(c))).join(', ')}.`:'Ninguém classificado ainda.'}</p>${N['IP'+w]&&N['IP'+w].t?`<p class="mu">Repescagem intercontinental: ${N['IP'+w].t.map(ntName).join(', ')}.</p>`:''}</div>`}
 const ch=WCY.filter(x=>N['WC'+x]&&N['WC'+x].ch).map(x=>`${x}: ${CN[N['WC'+x].ch]?CN[N['WC'+x].ch][1]:''} ${esc(ntName(N['WC'+x].ch))}`);if(ch.length)h+=`<p><b>Campeões no jogo:</b> ${ch.join(' · ')}</p>`;
 return h+`<p class="mu" style="font-size:14px">Copa do Mundo de 2030: 8 de junho a 21 de julho, em Marrocos, Portugal e Espanha, com um jogo do centenário em Montevidéu, Buenos Aires e Assunção. As seis sedes já estão classificadas. 48 seleções em 12 grupos de 4; os 2 primeiros e os 8 melhores terceiros vão aos 16 avos de final, tudo em jogo único até a final (o chaveamento oficial da FIFA é simplificado no jogo). Vagas (como em 2026, com as sedes descontadas de cada continente): Europa 16, América do Sul 6, África 9, Ásia 8, Concacaf 6, Oceania 1 e 2 pela repescagem intercontinental de março (5 seleções: Ásia, África, América do Sul, Oceania e Concacaf). A FIFA ainda não fechou a divisão de vagas de 2030 nem o estádio da final. Eliminatórias da Concacaf (formato anunciado em fevereiro de 2026): no jogo só a fase final, 12 seleções em 3 grupos de 4 em 2029; os 2 primeiros vão à Copa e os 2 melhores terceiros jogam o play-in de novembro. Copa de 2034 na Arábia Saudita, com datas ainda não definidas (no jogo, novembro e dezembro).</p>`}
