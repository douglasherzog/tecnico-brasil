/* ---------- v3.7 copas nacionais no exterior ---------- */
const NCS={ARG:['Copa Argentina','ARG'],URU:['Copa AUF Uruguay','URU'],PAR:['Copa Paraguay','PAR'],CHI:['Copa Chile','CHI'],COL:['Copa Colombia','COL'],EQU:['Copa Ecuador','EQU'],VEN:['Copa Venezuela','VEN'],USA:['U.S. Open Cup','MLS'],CRC:['Torneo de Copa','CRC'],
 ENG:['FA Cup','ENG1'],ESP:['Copa del Rey','ESP1'],ITA:['Coppa Italia','ITA1'],GER:['DFB-Pokal','GER1'],FRA:['Coupe de France','FRA1'],POR:['Taça de Portugal','POR1'],HOL:['KNVB Beker','HOL1'],BEL:['Copa da Bélgica','BEL1'],TUR:['Copa da Turquia','TUR1'],SCO:['Scottish Cup','SCO1'],SUI:['Copa da Suíça','SUI1'],AUT:['Copa da Áustria','AUT1'],
 JPN:['Copa do Imperador','JPN1'],SAU:['Copa do Rei','SAU1'],AUS:['Australia Cup','AUS1'],EGI:['Copa do Egito','EGI1'],MAR:['Copa do Trono','MAR1'],RSA:['Nedbank Cup','RSA1'],KOR:['Korea Cup','KOR1'],CHN:['Copa da China','CHN1']};
const NCD={x:[[1,13],[2,3],[3,3],[4,14],[5,12]],c:[[3,18],[5,6],[8,12],[9,16],[10,21]]};
const NCE={ENG1:5,ESP1:5,ITA1:4,GER1:4,FRA1:3,POR1:2,HOL1:2,BEL1:2,TUR1:2,SCO1:1,SUI1:1,AUT1:1};
const ncTy=co=>{const k=NCS[co][1],sp=LSP[k];return sp&&sp.x?'x':'c'};
function mkNC(Y,types){if(!G.F)return null;const o={y:Y,c:{}};for(const co in NCS){const k=NCS[co][1];if(!G.F[k]||!LSP[k])continue;const ty=ncTy(co);if(types&&!types.includes(ty))continue;
  const all=Object.keys(G.clubs).filter(id=>G.clubs[id].co===co&&!(id==='USR'&&G.jobless));const n=all.length>=32?32:all.length>=16?16:all.length>=8?8:0;if(!n)continue;
  const top=G.F[k].ids.filter(i=>all.includes(i)),rest=all.filter(i=>!top.includes(i)).map(i=>[i,(C(i).base??C(i).r)+rnd(0,10)]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
  let ids=[...top,...rest].slice(0,n);if(all.includes('USR')&&!ids.includes('USR'))ids[n-1]='USR';o.c[co]={ty,ids:shuffle(ids),R:[],nr:Math.log2(n)}}return o}
function ncSlots(Y,c,minD){const N=G.nc;if(!N)return;for(const ty of['x','c']){const cups=Object.values(N.c).filter(k=>k.ty===ty);if(!cups.length)continue;const nr=Math.max(...cups.map(k=>k.nr)),ds=NCD[ty];
  ds.slice(5-nr).forEach(([m,d],r)=>{const day=onDow(dt(Y,m,d),3);if(minD&&day<=minD)return;c.push({c:'ncup',ty,r,d:day})})}}
const ncRN=(k,r)=>{const left=k.nr-r;return left===1?'Final':left===2?'Semifinal':left===3?'Quartas de final':left===4?'Oitavas de final':'1ª fase'};
H.ncup={prep(s){const fx=[],N=G.nc;if(!N)return fx;const nrMax=Math.max(...Object.values(N.c).filter(k=>k.ty===s.ty).map(k=>k.nr));
  for(const co in N.c){const k=N.c[co];if(k.ty!==s.ty)continue;const r=s.r-(nrMax-k.nr);if(r<0||r>=k.nr)continue;
   let ids=r===0?k.ids:(k.R[r-1]||{}).w;if(!ids||ids.length<2)continue;const p=[];for(let i=0;i+1<ids.length;i+=2){let h=ids[i],a=ids[i+1];if(k.nr-r>1&&rat0(h)>rat0(a))[h,a]=[a,h];p.push([h,a])}
   k.R[r]={p,w:[]};const lab=`${NCS[co][0]} · ${ncRN(k,r)}`,isU=k.ids.includes('USR');
   p.forEach(([h,a],i)=>fx.push({h,a,t:co,i,r,pens:true,neutral:k.nr-r===1,lt:h==='USR'||a==='USR'?false:(!isU||!!(C(h).lt||C(a).lt)),lab}))}
  return fx},
 post(s){const N=G.nc;if(!N)return;for(const f of s.fx){const k=N.c[f.t];if(!k||!k.R[f.r])continue;const w=winner(f),l=w===f.h?f.a:f.h;k.R[f.r].w[f.i]=w;const nm=NCS[f.t][0];
  if(l==='USR')news(`Fora da ${nm}`,`O ${C('USR').n} foi eliminado na ${ncRN(k,f.r).toLowerCase()} pelo ${C(w).n}.`);
  if(f.r===k.nr-1){k.champ=w;k.vice=l;G.ncH=G.ncH||{};(G.ncH[f.t]=G.ncH[f.t]||{})[N.y]=C(w).oid||w;G.ncQ=G.ncQ||{};G.ncQ[NCS[f.t][1]]={id:w,y:N.y};
   if(w==='USR'){C('USR').tit++;G.titles.push(`Campeão da ${nm} ${G.year}`);G.ncWn=(G.ncWn||0)+1;const pr=k.nr>=5?4e6:k.nr>=4?1.5e6:6e5;G.cash+=pr;G.conf=clamp(G.conf+8,0,100);tlAdd('🏆',`Campeão da ${nm} ${G.year}`);
    news(`CAMPEÕES DA ${nm.toUpperCase()}!`,`O ${C('USR').n} vence o ${C(l).n} na final e leva ${money(pr)}.${NCE[NCS[f.t][1]]||['ARG','URU','PAR','CHI','COL','EQU','VEN'].includes(f.t)?' A taça também vale vaga nas copas continentais.':''}`)}
   else if(l==='USR')news(`Vice da ${nm}`,`Perdemos a final para o ${C(w).n}.`);
   else if(flOf('USR')&&C('USR').co===f.t)news(`${nm} ${N.y}`,`${C(w).n} é o campeão.`)}}}};
function ncFix(k,list,dy){const q=G.ncQ&&G.ncQ[k];if(!q||q.y!==G.year-dy||!Array.isArray(list))return list;const i=list.indexOf(q.id);const p=NCE[k]!=null?NCE[k]:k==='ARG'?6:4;if(i<=p)return list;const o=list.slice();o.splice(i,1);o.splice(p,0,q.id);return o}
const ncU=()=>{if(!G.nc)return null;for(const co in G.nc.c)if(G.nc.c[co].ids.includes('USR'))return co;return null};
let ncSel=null;
function ncView(co){const N=G.nc;if(!N||!N.c[co])return'<p class="mu">Esta copa não acontece neste ano.</p>';const k=N.c[co],cl=i=>esc(C(i).n);
 const rows=k.R.map((R,r)=>`<h3 class="cond" style="font-size:19px;margin-top:10px">${ncRN(k,r)}</h3><div class="bracket">${R.p.map(([a,b],i)=>`<div${a==='USR'||b==='USR'?' style="border-color:var(--ac)"':''}><span>${cl(a)} × ${cl(b)}</span><b>${R.w[i]?esc(C(R.w[i]).sh)+(r===k.nr-1?' 🏆':' avançou'):''}</b></div>`).join('')}</div>`).join('');
 const ds=NCD[k.ty].slice(5-k.nr).map(([m,d])=>`${String(d).padStart(2,'0')}/${String(m).padStart(2,'0')}`).join(', ');
 return`<h3 class="cond" style="font-size:22px">${esc(NCS[co][0])} ${N.y}</h3>${rows||`<p class="mu">${k.ids.length} clubes. O sorteio sai na primeira rodada.</p>`}
 <p class="mu" style="font-size:14px">${k.ids.length} clubes em mata-mata de jogo único, às quartas-feiras (${ds}). Empate vai para os pênaltis; até a semifinal joga em casa o time mais fraco, e a final é em campo neutro.${NCE[NCS[co][1]]||['ARG','URU','PAR','CHI','COL','EQU','VEN'].includes(co)?' O campeão ganha vaga nas copas continentais.':''}</p>`}
function ncAll(){const N=G.nc;if(!N)return'<p class="mu">As copas nacionais começam na próxima temporada.</p>';const cos=Object.keys(N.c),sel=ncSel&&N.c[ncSel]?ncSel:(ncU()||cos[0]);
 const rows=cos.map(co=>{const k=N.c[co],st=k.champ?'🏆 '+esc(C(k.champ).n):k.R.length?ncRN(k,k.R.length-1):'—';return`<tr${co===sel?' class="me"':''}><td><b>${co}</b></td><td>${esc(NCS[co][0])}</td><td>${st}</td><td class="n">${k.ids.length}</td></tr>`}).join('');
 return`<p class="mu" style="font-size:14px">Fora do Brasil não existe estadual: o que existe é a copa nacional de cada país. A copa do país do seu clube é jogada de verdade e as outras são simuladas.</p>
 <label class="mu" style="font-size:14px">Ver copa: <select data-ncs="1">${cos.map(c=>`<option value="${c}"${c===sel?' selected':''}>${esc(NCS[c][0])} (${c})</option>`).join('')}</select></label>
 <div style="margin-top:10px">${ncView(sel)}</div><h3 class="cond" style="font-size:20px;margin-top:14px">Todas as copas ${N.y}</h3><div class="scroll"><table><thead><tr><th>País</th><th>Copa</th><th>Situação</th><th class="n">Clubes</th></tr></thead><tbody>${rows}</tbody></table></div>`}
function ncTabs(){const co=ncU();return[...(co?[['ncu',NCS[co][0]]]:[]),...(G.nc?[['nc','Copas nacionais']]:[])]}
document.addEventListener('change',e=>{const t=e.target;if(t.dataset&&t.dataset.ncs){ncSel=t.value;render()}});
ACH.push(['e2t','🗺️','Rei do estado','Ganhar um estadual fora do Rio Grande do Sul.',()=>tit(new RegExp('^Campeão ('+Object.values(E2N).map(x=>x[1]).join('|')+') \\d'))],
 ['ncup','🌍','Copa lá fora','Ganhar a copa nacional de outro país.',()=>(G.ncWn||0)>0]);
Object.assign(ACHP,{e2t:20,ncup:30});
