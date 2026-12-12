/* ---------- v3.6 estaduais de todo o Brasil ---------- */
const E2N={SP:['Paulistão','Paulista',16],RJ:['Carioca','Carioca',12],MG:['Mineiro','Mineiro',12],PR:['Paranaense','Paranaense',12],SC:['Catarinense','Catarinense',10],BA:['Baiano','Baiano',10],PE:['Pernambucano','Pernambucano',10],CE:['Cearense','Cearense',10],GO:['Goiano','Goiano',10],
 PA:['Paraense','Paraense',8],AM:['Amazonense','Amazonense',8],DF:['Candangão','Brasiliense',8],PB:['Paraibano','Paraibano',8],RN:['Potiguar','Potiguar',8],AL:['Alagoano','Alagoano',8],SE:['Sergipano','Sergipano',8],PI:['Piauiense','Piauiense',8],MA:['Maranhense','Maranhense',8],
 MT:['Mato-Grossense','Mato-Grossense',8],MS:['Sul-Mato-Grossense','Sul-Mato-Grossense',8],ES:['Capixaba','Capixaba',8],TO:['Tocantinense','Tocantinense',8],RO:['Rondoniense','Rondoniense',8],RR:['Roraimense','Roraimense',8],AP:['Amapaense','Amapaense',8],AC:['Acreano','Acreano',8]};
const E2F={RJ:'Campos|Petrópolis',MG:'Juiz de Fora|Montes Claros',PR:'Ponta Grossa|Foz do Iguaçu',GO:'Rio Verde|Catalão',PE:'Caruaru|Petrolina|Vitória de Santo Antão',CE:'Juazeiro do Norte|Sobral|Crato',BA:'Vitória da Conquista|Ilhéus|Itabuna|Jequié',
 AL:'Arapiraca|Penedo|Palmeira dos Índios|Rio Largo',AM:'Parintins|Itacoatiara|Manacapuru',PB:'Patos|Cajazeiras|Guarabira',PA:'Santarém|Bragança|Parauapebas',DF:'Taguatinga|Sobradinho|Planaltina',SE:'Estância|Propriá|Socorro|Simão Dias',
 RN:'Mossoró|Caicó|Parnamirim|Currais Novos',PI:'Picos|Teresina|Floriano|Piripiri',MT:'Sinop|Sorriso|Várzea Grande|Primavera do Leste',MA:'Imperatriz|Caxias|Bacabal|Timon',ES:'Vila Velha|Serra|Cachoeiro|Linhares|Colatina',
 TO:'Palmas|Gurupi|Porto Nacional|Paraíso|Colinas|Guaraí',RR:'Boa Vista|Caracaraí|Rorainópolis|Mucajaí|Alto Alegre|Pacaraima',RO:'Ji-Paraná|Ariquemes|Vilhena|Cacoal|Rolim de Moura|Jaru',MS:'Campo Grande|Dourados|Três Lagoas|Corumbá|Naviraí|Ponta Porã',
 AP:'Macapá|Santana|Laranjal do Jari|Oiapoque|Mazagão|Porto Grande',AC:'Cruzeiro do Sul|Sena Madureira|Tarauacá|Feijó|Brasileia|Xapuri'};
const E2P=['Esporte Clube','Atlético','União','Sociedade Esportiva','Associação Atlética','Grêmio Esportivo'];
const e2Nm=uf=>E2N[uf]?E2N[uf][0]:uf,e2Br=id=>{const c=C(id);return c&&c.uf&&!c.co&&E2N[c.uf]};
function e2Fill(){let n=0;for(const uf of Object.keys(E2F))E2F[uf].split('|').forEach((city,i)=>{const id='Z'+uf+(i+1);if(G.clubs[id])return;const h=[...(uf+city)].reduce((a,ch)=>a*31+ch.charCodeAt(0)|0,7)>>>0,pre=E2P[h%E2P.length];
  const r=37+(h%5)+(E2N[uf][2]>8?4:0),c1=COLS[h%COLS.length];let c2=COLS[(h>>4)%COLS.length];if(c2===c1)c2=c1==='#ffffff'?'#151515':'#ffffff';
  const sh=(city.normalize('NFD').replace(/[^A-Za-z]/g,'').slice(0,3)||'CLB').toUpperCase();G.clubs[id]={id,n:`${pre} ${city}`,sh,uf,c1,c2,r,base:r,b0:BAND.D,lt:1,tit:0};n++});return n}
function mkEst2(Y){const o={y:Y,st:{}};for(const uf of Object.keys(E2N)){const cap=E2N[uf][2];let ids=Object.keys(G.clubs).filter(id=>{const c=G.clubs[id];return c.uf===uf&&!c.co&&!(id==='USR'&&G.jobless)});
  ids.sort((a,b)=>(a==='USR'?-1:b==='USR'?1:0)||(C(b).base??C(b).r)-(C(a).base??C(a).r));ids=ids.slice(0,cap);if(ids.length%2)ids=ids.slice(0,ids.length-1);if(ids.length<4)continue;
  const rd=rr(shuffle(ids),false).slice(0,7);o.st[uf]={ids,rd,tab:{},ko:ids.length>8?'qf':'sf',qfW:[],sfW:[],out:[]}}return o}
const e2U=()=>{if(!G.est2||G.jobless)return null;for(const uf in G.est2.st)if(G.est2.st[uf].ids.includes('USR'))return uf;return null};
function e2Ltf(e,h,a){if(h==='USR'||a==='USR')return false;return!e.ids.includes('USR')||!!(C(h).lt||C(a).lt)}
H.est2={prep(s){const fx=[],E=G.est2;if(!E)return fx;for(const uf in E.st){const e=E.st[uf],lab=e2Nm(uf),mk=(h,a,o)=>fx.push(Object.assign({h,a,t:uf,lt:e2Ltf(e,h,a),lab},o));
  if(typeof s.k==='number'){(e.rd[s.k]||[]).forEach(([h,a])=>mk(h,a,{kind:'g',lab:`${lab} · ${s.k+1}ª rodada`}));continue}
  const R=rank(e.tab,e.ids);
  if(s.k==='k1'){if(e.ko==='qf'){e.qf=[[R[0],R[7]],[R[3],R[4]],[R[1],R[6]],[R[2],R[5]]];e.qf.forEach(([h,a],i)=>mk(h,a,{kind:'qf',i,pens:true,lab:`${lab} · Quartas de final`}))}
   else{e.sf=[[R[0],R[3]],[R[1],R[2]]];e.sf.forEach(([x,y],i)=>mk(y,x,{kind:'sf1',i,lab:`${lab} · Semifinal (ida)`}))}}
  if(s.k==='k2'){if(e.ko==='qf'){e.sf=[[e.qfW[0],e.qfW[1]],[e.qfW[2],e.qfW[3]]].map(p=>rank(e.tab,p));e.sf.forEach(([h,a],i)=>mk(h,a,{kind:'sf',i,pens:true,lab:`${lab} · Semifinal`}))}
   else e.sf.forEach(([x,y],i)=>mk(x,y,{kind:'sf2',i,pens:true,first:e.sf1[i],lab:`${lab} · Semifinal (volta)`}))}
  if(s.k==='k3'){e.fin=rank(e.tab,e.sfW.slice());const[x,y]=e.fin;mk(y,x,{kind:'f1',lab:`${lab} · Final (ida)`})}
  if(s.k==='k4'){const[x,y]=e.fin;mk(x,y,{kind:'f2',pens:true,first:e.f1,lab:`${lab} · Final (volta)`})}}
  return fx},
 post(s){const E=G.est2;if(!E)return;for(const f of s.fx){const e=E.st[f.t],r=f.res;if(!e)continue;
  if(f.kind==='g')addRes(e.tab,f.h,f.a,r.gh,r.ga);
  if(f.kind==='qf'){const w=winner(f);e.qfW[f.i]=w;e.out.unshift(w===f.h?f.a:f.h)}
  if(f.kind==='sf1'){e.sf1=e.sf1||[];e.sf1[f.i]={h:f.h,a:f.a,gh:r.gh,ga:r.ga}}
  if(f.kind==='sf'||f.kind==='sf2'){const w=winner(f);e.sfW[f.i]=w;e.out.unshift(w===f.h?f.a:f.h)}
  if(f.kind==='f1')e.f1={h:f.h,a:f.a,gh:r.gh,ga:r.ga};
  if(f.kind==='f2'){const w=winner(f),v=w===f.h?f.a:f.h;e.champ=w;e.vice=v;const top=[w,v,...rank(e.tab,e.out.slice(0,2)),...rank(e.tab,e.out.slice(2))];e.rank=[...top,...rank(e.tab,e.ids.filter(i=>!top.includes(i)))];
   G.e2H=G.e2H||{};(G.e2H[f.t]=G.e2H[f.t]||{})[E.y]=C(w).oid||w;
   if(e.ids.includes('USR')){const nm=e2Nm(f.t),pos=e.rank.indexOf('USR')+1;
    if(w==='USR'){C('USR').tit++;G.titles.push(`Campeão ${E2N[f.t][1]} ${G.year}`);const pr=E2N[f.t][2]>=12?5e6:E2N[f.t][2]>=10?2e6:6e5;G.cash+=pr;G.conf=clamp(G.conf+8,0,100);news(`CAMPEÃO ${E2N[f.t][1].toUpperCase()}!`,`O ${C('USR').n} levanta a taça do ${nm} ${G.year} e leva ${money(pr)} de prêmio. Festa na cidade!`);tlAdd('🏆',`Campeão ${E2N[f.t][1]} ${G.year}`)}
    else news(`${nm} encerrado`,`Campanha terminou em ${pos}º lugar. Campeão: ${C(w).n}.`)}}}
  if(s.k==='k4'){const big=['SP','RJ','MG','PR','BA','PE','CE','GO','SC'].filter(u=>E.st[u]&&E.st[u].champ).map(u=>`${e2Nm(u)}: ${C(E.st[u].champ).n}`);if(big.length)news('Campeões estaduais',big.join(' · ')+'. Veja todos em Competições › Estaduais.');
   G.estQ={};for(const uf in E.st){const e=E.st[uf];if(!e.rank)continue;e.rank.filter(i=>!divOf(i)||divOf(i)==='D').slice(0,3).forEach((id,i)=>G.estQ[C(id).oid||id]=3-i)}}}};
function e2Slots(Y,c){if(!G.est2)return;const sat=onDow(dt(Y,1,10),6);for(let k=0;k<7;k++)c.push({c:'est2',k,d:sat+7*k});['k1','k2','k3','k4'].forEach((k,i)=>c.push({c:'est2',k,d:sat+7*(7+i)}))}
const estB=id=>{const q=G.estQ&&G.estQ[(C(id)&&C(id).oid)||id];return q?q*3:0};
function e2Pos(){const uf=e2U();if(!uf)return 0;const e=G.est2.st[uf];return e.rank?e.rank.indexOf('USR')+1:0}
function est2D(){const uf=e2U();if(!uf)return false;const e=G.est2.st[uf];if(!e.rank)return false;const free=e.rank.filter(i=>!['A','B','C'].includes(divOf(i))||i==='USR');return free.indexOf('USR')>-1&&free.indexOf('USR')<2}
function est2Line(lines){const uf=e2U(),p=e2Pos();if(!uf||!p)return;const e=G.est2.st[uf];lines.push(`${e2Nm(uf)}: ${e.champ==='USR'?'CAMPEÃO':p+'º lugar'}.`);if(p<=4&&e.champ!=='USR')G.conf=clamp(G.conf+3,0,100)}
function estObj(){const uf=e2U();if(!uf)return'Sem estadual neste ano';const e=G.est2.st[uf],nm=e2Nm(uf),r=e.ids.slice().sort((a,b)=>rat0(b)-rat0(a)).indexOf('USR');return r<2?`Ganhar o ${nm}`:r<Math.ceil(e.ids.length/3)?`Chegar às semifinais do ${nm}`:`Fazer boa campanha no ${nm}`}
const rat0=id=>id==='USR'?userRating():(C(id).base??C(id).r);
function e2Tabs(){const uf=e2U();return uf?[['e2',e2Nm(uf)]]:[]}
let e2Sel=null;
function e2View(uf){const E=G.est2;if(!E||!E.st[uf])return'<p class="mu">Este estadual ainda não começou.</p>';const e=E.st[uf],cl=i=>esc(C(i).n);
 const ko=[];if(e.qf)ko.push(...e.qf.map(([a,b],i)=>`<div><span>Quartas: ${cl(a)} × ${cl(b)}</span><b>${e.qfW[i]?esc(C(e.qfW[i]).sh)+' avançou':''}</b></div>`));if(e.sf)ko.push(...e.sf.map(([a,b],i)=>`<div><span>Semi: ${cl(a)} × ${cl(b)}</span><b>${e.sfW[i]?esc(C(e.sfW[i]).sh)+' avançou':''}</b></div>`));
 if(e.fin)ko.push(`<div><span>Final: ${cl(e.fin[0])} × ${cl(e.fin[1])}</span><b>${e.champ?'🏆 '+cl(e.champ):''}</b></div>`);const q=e.ko==='qf'?8:4;
 return`<h3 class="cond" style="font-size:22px">${esc(e2Nm(uf))} ${E.y}</h3>${tableHTML(e.tab,e.ids,i=>i<q?' ✓':'')}${ko.length?`<h3 class="cond" style="font-size:20px;margin-top:12px">Mata-mata</h3><div class="bracket">${ko.join('')}</div>`:''}
 <p class="mu" style="font-size:14px">${e.ids.length} clubes jogam 7 rodadas aos sábados, de janeiro a março. Os ${q} melhores vão ao mata-mata${q===8?' (quartas e semifinal em jogo único, na casa do mais bem colocado)':' (semifinal em ida e volta)'}; a final é em ida e volta. Os 3 melhores que não estão nas Séries A, B ou C ganham preferência nas vagas da Série D e da Copa do Brasil.</p>`}
function e2All(){const E=G.est2;if(!E)return'<p class="mu">Os estaduais começam em janeiro.</p>';const ufs=Object.keys(E.st),sel=e2Sel&&E.st[e2Sel]?e2Sel:(e2U()||'SP');
 const rows=ufs.map(uf=>{const e=E.st[uf],lead=e.champ?'🏆 '+esc(C(e.champ).n):rank(e.tab,e.ids)[0]&&Object.keys(e.tab).length?'Líder: '+esc(C(rank(e.tab,e.ids)[0]).n):'—';return`<tr${uf===sel?' class="me"':''}><td><b>${uf}</b></td><td>${esc(e2Nm(uf))}</td><td>${lead}</td><td class="n">${e.ids.length}</td></tr>`}).join('');
 const h=G.e2H||{},past=Object.keys(h).filter(u=>E2N[u]).sort().map(u=>{const ys=Object.keys(h[u]).filter(y=>+y<E.y).sort().slice(-3).reverse();return ys.length?`<div><b>${esc(e2Nm(u))}:</b> ${ys.map(y=>`${y} ${esc((C(h[u][y])||{n:h[u][y]}).n)}`).join(' · ')}</div>`:''}).join('');
 return`<p class="mu" style="font-size:14px">O Gauchão tem aba própria. Os outros 26 estaduais acontecem ao mesmo tempo: o do estado do seu clube é jogado de verdade e os outros são simulados.</p>
 <label class="mu" style="font-size:14px">Ver estadual: <select data-e2s="1">${ufs.map(u=>`<option value="${u}"${u===sel?' selected':''}>${u} · ${esc(e2Nm(u))}</option>`).join('')}</select></label>
 <div style="margin-top:10px">${e2View(sel)}</div><h3 class="cond" style="font-size:20px;margin-top:14px">Todos os estaduais ${E.y}</h3><div class="scroll"><table><thead><tr><th>UF</th><th>Campeonato</th><th>Situação</th><th class="n">Clubes</th></tr></thead><tbody>${rows}</tbody></table></div>
 ${past?`<details style="margin-top:10px"><summary class="cond" style="font-size:20px;cursor:pointer">Campeões anteriores</summary><div style="font-size:14px;margin-top:6px">${past}</div></details>`:''}`}
document.addEventListener('change',e=>{const t=e.target;if(t.dataset&&t.dataset.e2s){e2Sel=t.value;render()}});
