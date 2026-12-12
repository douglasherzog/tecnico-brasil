/* ---------- v3.0 competições: Copa FGF, Recopa Gaúcha, Supercopa do Brasil, galeria de campeões ---------- */
Object.assign(CPN,{FGF:'Copa FGF',SUP:'Supercopa do Brasil',RCG:'Recopa Gaúcha'});CPO.splice(CPO.indexOf('X'),0,'FGF','SUP','RCG');
const CHN={A:'Série A',B:'Série B',C:'Série C',D:'Série D',CB:'Copa do Brasil',SUP:'Supercopa',G1:'Gauchão',G2:'Gauchão A2',FGF:'Copa FGF',RCG:'Recopa Gaúcha',LIB:'Libertadores',SUL:'Sul-Americana',REC:'Recopa Sul-Am.',MUN:'Intercontinental',CWC:'Mundial'};
const FGFR={g:'Fase de grupos',qf:'Quartas de final',sf:'Semifinal',f:'Final'};
function mkFGF(){const ids=[...new Set([...(G.lg.A1||[]),...(G.lg.A2||[])])].filter(i=>C(i)&&!G.lg.A.includes(i)&&!G.lg.B.includes(i)&&!C(i).co).sort((a,b)=>rk(b)-rk(a));
 const n=ids.length>=16?16:ids.length>=8?8:0;if(!n)return null;const sel=ids.slice(0,n),ng=n/4,groups=Array.from({length:ng},()=>[]);sel.forEach((id,i)=>{const r=Math.floor(i/ng),g=r%2?ng-1-i%ng:i%ng;groups[g].push(id)});
 const rg=groups.map(g=>rr(g,true)),rounds=[0,1,2,3,4,5].map(r=>rg.flatMap(x=>x[r]||[]));return{n,groups,rounds,tab:{},qf:[],sf:[],fin:[],ch:null,vice:null,st:'g'}}
function fgfSlots(Y,c){const t=d=>onDow(dt(Y,8,13),4)+d*7;for(let r=0;r<6;r++)c.push({c:'fgf',k:'g',r,d:t(r)});let i=6;if(!G.fgf||G.fgf.n===16)c.push({c:'fgf',k:'qf',d:t(i++)});c.push({c:'fgf',k:'sf',d:t(i++)});c.push({c:'fgf',k:'f1',d:t(i++)});c.push({c:'fgf',k:'f2',d:t(i++)})}
const gRk=(k,g)=>rank(k.tab,g);
H.fgf={prep(s){const k=G.fgf;if(!k)return[];
  if(s.k==='g'){if(s.r===0&&k.groups.some(g=>g.includes('USR'))){const g=k.groups.find(g=>g.includes('USR'));news('Copa FGF começa',`Estreia na Copa FGF, a copa do segundo semestre no Rio Grande do Sul. Nosso grupo: ${g.filter(i=>i!=='USR').map(i=>C(i).n).join(', ')}. O campeão ganha vaga na Copa do Brasil e disputa a Recopa Gaúcha.`)}
   return(k.rounds[s.r]||[]).map(([h,a])=>({h,a,kind:'g',lab:`Copa FGF · ${s.r+1}ª rodada`}))}
  if(s.k==='qf'){const R=k.groups.map(g=>gRk(k,g));k.qf=[{h:R[0][0],a:R[1][1]},{h:R[1][0],a:R[0][1]},{h:R[2][0],a:R[3][1]},{h:R[3][0],a:R[2][1]}];k.st='qf';return koFx(k.qf,0,'Copa FGF · Quartas de final')}
  if(s.k==='sf'){let ids;if(k.n===16)ids=k.qf.map(t=>t.w);else{const R=k.groups.map(g=>gRk(k,g));ids=[R[0][0],R[1][1],R[1][0],R[0][1]]}k.sf=seqTies(ids);k.st='sf';return koFx(k.sf,0,'Copa FGF · Semifinal')}
  if(s.k==='f1'){const ids=k.sf.map(t=>t.w);k.fin=seqTies(ids);k.st='f';return koFx(k.fin,1,'Copa FGF · Final')}
  if(s.k==='f2')return koFx(k.fin,2,'Copa FGF · Final');return[]},
 post(s){const k=G.fgf;if(!k)return;for(const f of s.fx){const r=f.res;
  if(f.kind==='g'){addRes(k.tab,f.h,f.a,r.gh,r.ga);continue}
  if(s.k==='qf')koPost(k.qf,f);if(s.k==='sf')koPost(k.sf,f);
  if(s.k==='f1'||s.k==='f2'){const w=koPost(k.fin,f);if(w){k.ch=w;k.vice=w===f.h?f.a:f.h;k.st='end';
   if(w==='USR'){C('USR').tit++;G.titles.push(`Campeão da Copa FGF ${G.year}`);G.cash+=250000;news('CAMPEÃO DA COPA FGF!','Taça na sala de troféus, R$ 250 mil de prêmio, vaga na Copa do Brasil e a Recopa Gaúcha em janeiro.')}
   else if(k.vice==='USR'){G.cash+=100000;news('Vice da Copa FGF',`Perdemos a final para o ${C(w).n}. Prêmio de R$ 100 mil pelo vice.`)}
   else news('Copa FGF decidida',`${C(w).n} é o campeão da Copa FGF ${G.year}.`)}}}
  if(s.k==='g'&&s.r===5&&k.groups.some(g=>g.includes('USR'))){const g=k.groups.find(g=>g.includes('USR')),p=gRk(k,g).indexOf('USR')+1;news(p<=2?'Classificados na Copa FGF':'Fim da Copa FGF',p<=2?`Terminamos em ${p}º no grupo e seguimos no mata-mata.`:`Terminamos em ${p}º no grupo e fomos eliminados.`)}
  for(const t of [...(s.k==='qf'?k.qf:[]),...(s.k==='sf'?k.sf:[])])if(t.w&&(t.h==='USR'||t.a==='USR'))news(t.w==='USR'?'Avançamos na Copa FGF':'Eliminados da Copa FGF',t.w==='USR'?`Passamos pelo ${C(t.h==='USR'?t.a:t.h).n} e seguimos vivos.`:`O ${C(t.w).n} nos eliminou na ${FGFR[s.k].toLowerCase()}.`)}};
/* finais do início do ano */
function supSlots(Y,c){c.push({c:'rcg',d:onDow(dt(Y,1,21),3)});c.push({c:'sup',d:onDow(dt(Y,1,25),0)})}
function finFx(q,lab,neutral){if(!q||q.y!==G.year||!q.a||!q.b||!C(q.a)||!C(q.b)||q.a===q.b)return[];return[{h:q.a,a:q.b,pens:true,neutral,lab,kind:'s'}]}
H.sup={prep(){return finFx(G.supQ,'Supercopa do Brasil · Final',true)},post(s){for(const f of s.fx){const w=winner(f),l=w===f.h?f.a:f.h;G.supQ.w=w;chSet(G.year,'SUP',w);
  if(w==='USR'){C('USR').tit++;G.titles.push(`Campeão da Supercopa do Brasil ${G.year}`);G.cash+=10e6;news('CAMPEÃO DA SUPERCOPA DO BRASIL!',`Vencemos o ${C(l).n} e levamos R$ 10 milhões.`)}
  else if(l==='USR'){G.cash+=5e6;news('Vice da Supercopa',`O ${C(w).n} levou a taça. Ficamos com R$ 5 milhões pelo vice.`)}
  else news('Supercopa do Brasil',`${C(w).n} vence o ${C(l).n} e é o campeão da Supercopa ${G.year}.`)}}};
H.rcg={prep(){return finFx(G.rcgQ,'Recopa Gaúcha · Final',false)},post(s){for(const f of s.fx){const w=winner(f),l=w===f.h?f.a:f.h;G.rcgQ.w=w;chSet(G.year,'RCG',w);
  if(w==='USR'){C('USR').tit++;G.titles.push(`Campeão da Recopa Gaúcha ${G.year}`);G.cash+=150000;news('CAMPEÃO DA RECOPA GAÚCHA!',`Vencemos o ${C(l).n} e abrimos o ano com taça.`)}
  else if(l==='USR')news('Recopa Gaúcha',`Perdemos a Recopa Gaúcha para o ${C(w).n}.`);else news('Recopa Gaúcha',`${C(w).n} vence o ${C(l).n} e fica com a Recopa Gaúcha ${G.year}.`)}}};
/* fim de temporada: classificados e campeões */
function chSet(y,k,id){if(!id)return;G.chH=G.chH||{};(G.chH[k]=G.chH[k]||{})[y]=id}
function cmpEnd(Y,ta,tb){const Cc=G.L.C,sd=G.sd,e1=G.est&&G.est.A1,e2=G.est&&G.est.A2,K=G.cont||{};
 chSet(Y,'A',ta[0]);chSet(Y,'B',tb[0]);chSet(Y,'C',Cc.champ);chSet(Y,'D',sd&&sd.champId);chSet(Y,'CB',G.cdb&&(G.cdb.champId||(G.cdb.champ?'USR':null)));chSet(Y,'G1',e1&&e1.champ);chSet(Y,'G2',e2&&e2.champ);chSet(Y,'FGF',G.fgf&&G.fgf.ch);
 const cw=G.cdb&&G.cdb.v4&&G.cdb.champId;G.supQ={y:Y+1,a:ta[0],b:cw&&cw!==ta[0]?cw:ta[1]};
 const gc=e1&&e1.champ,fc=G.fgf&&G.fgf.ch;G.rcgQ=gc&&fc?{y:Y+1,a:gc,b:fc!==gc?fc:e1.vice}:null;
 for(const k of Object.keys(CHN)){const o=(G.chH||{})[k];if(!o)continue;const ys=Object.keys(o).sort();while(ys.length>40)delete o[ys.shift()]}}
/* telas */
function fgfView(){const k=G.fgf;if(!k)return'<p class="mu">A Copa FGF não acontece nesta temporada.</p>';const L='ABCD';
 const ko=(t,lab)=>t.length?`<h3 class="cond" style="font-size:20px;margin-top:10px">${lab}</h3><div class="bracket">${t.map(tieTxt).join('')}</div>`:'';
 return`<p class="mu" style="font-size:14px">Copa do segundo semestre no Rio Grande do Sul, às quintas-feiras, para os clubes do Gauchão que não estão nas Séries A e B. ${k.n} clubes em ${k.groups.length} grupos (ida e volta); ${k.n===16?'os 2 melhores de cada grupo vão às quartas':'os 2 melhores de cada grupo vão à semifinal'}, mata-mata em jogo único e final em ida e volta. O campeão ganha vaga na Copa do Brasil e disputa a Recopa Gaúcha contra o campeão gaúcho.</p>
 ${k.ch?`<p style="font-size:18px">🏆 Campeão: <b>${esc(C(k.ch).n)}</b> · vice: ${esc(C(k.vice).n)}</p>`:(()=>{const o=(G.chH||{}).FGF||{},y=G.year-1;return o[y]&&C(o[y])?`<p class="mu">Campeão de ${y}: <b>${esc(C(o[y]).n)}</b>. A edição de ${G.year} começa em ${fd(onDow(dt(G.year,8,13),4))}.</p>`:''})()}
 <div class="hero">${k.groups.map((g,i)=>`<div><h3 class="cond" style="font-size:20px">Grupo ${L[i]}</h3>${tableHTML(k.tab,g,j=>j<2?' ✓':'')}</div>`).join('')}</div>
 ${ko(k.qf,'Quartas de final')}${ko(k.sf,'Semifinal')}${ko(k.fin,'Final (ida e volta)')}
 ${G.res.filter(r=>r.lab.startsWith('Copa FGF')&&r.d>=dt(G.year,1,1)).map(resLine).join('')}`}
function chView(){const H1=G.chH||{},ks=Object.keys(CHN).filter(k=>H1[k]&&Object.keys(H1[k]).length),ys=[...new Set(ks.flatMap(k=>Object.keys(H1[k])))].filter(y=>/^\d{4}$/.test(y)).sort().reverse(),H0={};for(const y of ys){H0[y]={};for(const k of ks)H0[y][k]=H1[k][y]}
 const cell=id=>id&&C(id)?`<span style="display:inline-flex;align-items:center;gap:4px;${id==='USR'?'font-weight:700;color:var(--ok)':''}">${crest(id,18)}${esc(C(id).sh||C(id).n)}</span>`:'<span class="mu">–</span>';
 const cnt={};for(const y of ys)for(const k of ks){const id=H0[y][k];if(id)cnt[id]=(cnt[id]||0)+1}const top=Object.entries(cnt).filter(([id])=>C(id)).sort((a,b)=>b[1]-a[1]).slice(0,8);
 const nx=[G.supQ&&G.supQ.y===G.year&&!G.supQ.w?`Supercopa do Brasil: ${esc(C(G.supQ.a)?.n||'?')} × ${esc(C(G.supQ.b)?.n||'?')} (domingo, ${fd(onDow(dt(G.year,1,25),0))}, campo neutro)`:'',G.rcgQ&&G.rcgQ.y===G.year&&!G.rcgQ.w?`Recopa Gaúcha: ${esc(C(G.rcgQ.a)?.n||'?')} × ${esc(C(G.rcgQ.b)?.n||'?')} (quarta, ${fd(onDow(dt(G.year,1,21),3))})`:''].filter(Boolean);
 return`${nx.length?`<div class="card" style="margin-bottom:12px"><b>Finais de abertura de ${G.year}</b>${nx.map(t=>`<div>${t}</div>`).join('')}</div>`:''}
 ${ys.length?`<div class="scroll"><table><thead><tr><th>Ano</th>${ks.map(k=>`<th>${CHN[k]}</th>`).join('')}</tr></thead><tbody>${ys.map(y=>`<tr><td><b>${y}</b></td>${ks.map(k=>`<td>${cell(H0[y][k])}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
 ${top.length?`<h3 class="cond" style="font-size:20px;margin-top:12px">Mais taças nesta galeria</h3><div style="display:flex;flex-wrap:wrap;gap:10px">${top.map(([id,n])=>`<span class="pill">${crest(id,18)} ${esc(C(id).n)} · ${n}</span>`).join('')}</div>`:''}`:'<p class="mu">A galeria de campeões começa a ser preenchida no fim desta temporada (a Supercopa e a Recopa Gaúcha entram já em janeiro).</p>'}`}
