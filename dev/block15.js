/* ---------- v1.5: base e revelações ---------- */
const YREG={RS:['Rio Grande do Sul',null,0],SU:['Sudeste (SP, RJ, MG)',null,2],NE:['Nordeste',null,1],NO:['Norte e Centro-Oeste',null,0],ARG:['Argentina','ARG',3],URU:['Uruguai','URU',2],COL:['Colômbia','COL',2],PAR:['Paraguai','PAR',1]};
const YUP=[0,0,150000,500000,1500000,4000000],YMC=[0,5000,15000,40000,90000,180000],SCS=8000,YMAX={D:3,C:4,B:5,A:5};
function ythD(){if(!G.yth)G.yth={lvl:1,sq:[],n:1,sc:[],net:10,cria:[]};const y=G.yth;y.sq=y.sq||[];y.sc=y.sc||[];y.cria=y.cria||[];return y}
function ythName(reg){const co=YREG[reg]&&YREG[reg][1];if(!co)return pname();const c=Object.values(G.clubs).find(x=>x.co===co);return c?nameFor(c.id):pname()}
function ythMk(o){const y=ythD(),age=o.age??ri(15,17),pos=o.pos||pick(['GOL','ZAG','ZAG','LAT','LAT','VOL','MEI','MEI','ATA','ATA']);
 const ovr=clamp(Math.round(o.ovr??(27+y.lvl*3+rnd(-4,6)+(age-15)*3)),22,70);
 let pot=ovr+14+y.lvl*3+rnd(-8,14);if(R()<.03+y.lvl*.012)pot+=ri(10,18);pot=clamp(Math.round(o.pot??pot),ovr+4,94);
 return{id:'y'+(y.n++),n:o.n||ythName(o.reg),pos,age,ovr,pot,k:o.k??.25,sk:pick(SKIN),hr:pick(HAIR),hs:ri(0,3),d:G.day,src:o.src||'peneira'}}
const stars=v=>Math.round(clamp((v-40)/10,1,5)*2)/2;
function potTxt(j){const w=(1-j.k)*1.6,s=stars(j.pot),lo=clamp(Math.round((s-w)*2)/2,1,5),hi=clamp(Math.round((s+w*.6)*2)/2,1,5);const f=x=>'★'.repeat(Math.floor(x))+(x%1?'½':'');return lo===hi?f(lo):`${f(lo)} a ${f(hi)}`}
function ythCost(){if(G.jobless)return 0;const y=ythD();return YMC[y.lvl]+y.sc.length*SCS}
function ythMonthly(mo){const y=ythD();
 for(const j of y.sq){const g=Math.max(0,j.pot-j.ovr)*.013*(1+y.lvl*.15)+rnd(-.25,.45);j.ovr=clamp(j.ovr+g,15,j.pot);j.k=Math.min(1,j.k+.03+y.lvl*.008)}
 y.net=Math.min(100,y.net+y.sc.length*.5+(G.rep||0)/300);
 if(mo===1){for(const j of y.sq)j.age++;const gone=y.sq.filter(j=>j.age>=21);if(gone.length){y.sq=y.sq.filter(j=>j.age<21);news('Base',`${gone.map(j=>j.n).join(', ')} passou da idade da base e deixou o clube.`)}const old=y.sq.filter(j=>j.age>=20);if(old.length)mail('Coordenador da base','Idade-limite na base',`${old.map(j=>j.n).join(', ')} ${old.length>1?'completaram':'completou'} 20 anos. Promova ao profissional ou dispense na aba Base.`);ythCopinha()}
 if(mo===3){const n=2+y.lvl+(R()<.5?1:0),js=Array.from({length:n},()=>ythMk({}));y.sq.push(...js);const best=js.slice().sort((a,b)=>b.pot-a.pot)[0];
  mail('Coordenador da base','Peneira anual',`Chegaram ${n} garotos da peneira de ${G.year}. Destaque: ${best.n} (${best.pos}, ${best.age} anos), potencial ${potTxt(best)}. Veja na aba Base.`)}
 for(const s of y.sc){if(R()<.33+y.net/400)ythReport(s)}
 if(y.sq.length>24){const cut=y.sq.slice().sort((a,b)=>a.pot+a.ovr-b.pot-b.ovr).slice(0,y.sq.length-24);y.sq=y.sq.filter(j=>!cut.includes(j))}}
function ythReport(s){const y=ythD(),R0=YREG[s.r],age=ri(16,19),k=clamp(.3+y.net/140,.3,.95),j=ythMk({reg:s.r,age,ovr:36+rnd(0,12)+(age-16)*3+R0[2],src:'olheiro: '+R0[0],k});
 j.pot=clamp(Math.round(j.pot+R0[2]+y.net/25),j.ovr+4,94);const fee=Math.round((15000*Math.pow(1.11,j.pot-60)+2000*(j.ovr-40))*(R0[1]?1.8:1)/1000)*1000;
 mail(s.n+' (olheiro)',`Relatório: ${j.n}`,`Achei um ${PN[j.pos].toLowerCase()} de ${age} anos em ${R0[0]}: força ${Math.round(j.ovr)}, potencial ${potTxt(j)}. Dá para trazer para a base por ${money(fee)}.`,{k:'ysc',j,fee})}
function ythSign(m,yes){const a=m.act,y=ythD();if(!yes){m.done='Dispensado';return}if(G.cash<a.fee){m.done='Sem caixa';toast('Caixa insuficiente');return}
 if(y.sq.length>=24){m.done='Base lotada';toast('A base está lotada (24). Dispense alguém antes.');return}G.cash-=a.fee;a.j.d=G.day;y.sq.push(a.j);m.done='Contratado para a base';news('Reforço na base',`${a.j.n} chega à base do ${C('USR').n}.`)}
function ythCopinha(){const y=ythD();if(y.sq.length<8)return;const top=y.sq.slice().sort((a,b)=>b.ovr-a.ovr).slice(0,11),av=top.reduce((s,j)=>s+j.ovr,0)/top.length;
 const sc=av+y.lvl*2+rnd(-8,8),st=['caiu na fase de grupos','parou na 2ª fase','parou nas oitavas','caiu nas quartas','caiu na semifinal','foi vice-campeão','é CAMPEÃO'],i=clamp(Math.floor((sc-38)/4),0,6),star=top[0];
 star.k=Math.min(1,star.k+.2);if(i===6){effs({fan:3});G.rep=(G.rep||0)+1}
 news('Copinha',`O ${C('USR').n} ${st[i]} na Copa São Paulo de Futebol Júnior. Destaque do time: ${star.n} (${star.pos}).`)}
function ythPromote(id){const y=ythD(),j=y.sq.find(x=>x.id===id);if(!j)return;if(squad().length>=32)return toast('Elenco profissional cheio (32).');
 const p=mkP('USR',j.pos,Math.round(j.ovr),j.age,0);p.n=j.n;p.sk=j.sk;p.hr=j.hr;p.hs=j.hs;p.pot=Math.max(p.ovr,Math.round(j.pot));p.ct=G.year+3;p.mor=75;p.val=pval(p);p.sal=Math.round(psal(p)*.6/100)*100;G.pl.push(p);
 y.sq=y.sq.filter(x=>x!==j);y.cria.push({pid:p.id,n:p.n,y:G.year});news('Promovido da base',`${p.n} (${p.pos}, ${p.age} anos) sobe para o time profissional. ${j.pot>=75?'A torcida já fala em joia da base.':''}`);save();render()}
function ythRelease(id){const y=ythD();const j=y.sq.find(x=>x.id===id);if(!j)return;y.sq=y.sq.filter(x=>x!==j);toast(`${j.n} foi dispensado da base.`);save();render()}
function ythUp(){const y=ythD(),mx=YMAX[G.div]||(G.div?3:4);if(y.lvl>=5)return toast('A base já está no nível máximo.');if(y.lvl>=mx)return toast(`Na Série ${G.div} a diretoria libera até o nível ${mx}.`);const c=YUP[y.lvl+1];if(G.cash<c)return toast(`Faltam ${money(c-G.cash)} em caixa.`);G.cash-=c;y.lvl++;news('Base',`Estrutura da base sobe para o nível ${y.lvl}. Mais garotos na peneira e evolução mais rápida.`);save();render()}
function scHire(){const y=ythD();if(y.sc.length>=4)return toast('Máximo de 4 olheiros.');const free=Object.keys(YREG).filter(r=>!y.sc.some(s=>s.r===r));y.sc.push({n:pname(),r:free[0]||'RS'});save();render()}
function scFire(i){const y=ythD();y.sc.splice(i,1);save();render()}
function scReg(i,r){const y=ythD();if(y.sc[i]&&YREG[r])y.sc[i].r=r;save();render()}
function ythReset(){const y=ythD();y.sq=[];y.sc=[];y.lvl=clamp({A:4,B:3,C:2,D:1}[G.div]||2,1,5);y.cria=[];for(let i=0;i<5;i++)y.sq.push(ythMk({}))}
V.base=()=>{const y=ythD(),mx=YMAX[G.div]||(G.div?3:4),sq=y.sq.slice().sort((a,b)=>POS.indexOf(a.pos)-POS.indexOf(b.pos)||b.pot-a.pot);
 const cr=y.cria.map(c=>({c,p:P(c.pid)})).filter(x=>x.p);
 return`<div class="hero"><div class="card"><div class="secH"><h3>Categorias de base (${sq.length}/24)</h3><span class="mu">Peneira todo mês de março · Copinha em janeiro</span></div>
 <div class="scroll"><table class="plist"><thead><tr><th>Pos</th><th>Garoto</th><th class="n">Idade</th><th class="n">Força</th><th>Potencial</th><th>Origem</th><th></th></tr></thead><tbody>
 ${sq.map(j=>`<tr><td>${j.pos}</td><td><b>${esc(j.n)}</b></td><td class="n">${j.age}</td><td class="n"><span class="ovr" style="background:${ovC(j.ovr)}">${Math.round(j.ovr)}</span></td><td style="color:var(--warn);white-space:nowrap">${potTxt(j)}</td><td class="mu" style="font-size:13px">${esc(j.src)}</td><td style="white-space:nowrap"><button class="sm pri" data-yp="${j.id}">Promover</button> <button class="sm" data-yx="${j.id}">Dispensar</button></td></tr>`).join('')||'<tr><td colspan="7" class="mu">Nenhum garoto na base agora.</td></tr>'}</tbody></table></div>
 <p class="mu" style="font-size:13px">O potencial fica mais preciso com o tempo de casa e com a rede de olheiros. Garoto promovido assina 3 anos com salário de base.</p></div>
 <div class="grid" style="align-content:start"><div class="card"><h3 style="font-size:22px">Estrutura da base: nível ${y.lvl} de 5</h3><div class="pips" style="margin:6px 0">${[1,2,3,4,5].map(i=>`<i class="${i<=y.lvl?'on':''}"></i>`).join('')}</div>
 <p class="mu" style="font-size:14px;margin:4px 0">Custo mensal ${money(YMC[y.lvl])}. ${y.lvl<5?`Próximo nível: ${money(YUP[y.lvl+1])}${y.lvl>=mx?` (a diretoria libera até o nível ${mx} na divisão atual)`:''}.`:''}</p>${y.lvl<5?`<button data-a="ythup">Investir na base</button>`:''}</div>
 <div class="card"><h3 style="font-size:22px">Olheiros e rede de contatos</h3><p class="mu" style="font-size:14px;margin:4px 0">Rede de contatos: <b style="color:var(--ink)">${Math.round(y.net)}%</b> · cada olheiro custa ${money(SCS)}/mês e manda relatórios para a Caixa de entrada.</p>
 ${y.sc.map((s,i)=>`<div class="slot" style="grid-template-columns:minmax(0,1fr) minmax(0,1.2fr) auto"><span>${esc(s.n)}</span><select data-scr="${i}">${Object.entries(YREG).map(([k,v])=>`<option value="${k}" ${k===s.r?'selected':''}>${v[0]}</option>`).join('')}</select><button class="sm" data-scx="${i}">Demitir</button></div>`).join('')}
 ${y.sc.length<4?`<button data-a="schire">Contratar olheiro</button>`:''}</div>
 ${cr.length?`<div class="card"><h3 style="font-size:22px">Crias da casa</h3>${cr.slice(-12).reverse().map(({c,p})=>`<div>${esc(p.n)} · ${p.pos} · força ${p.ovr} · ${p.club==='USR'?'no elenco':p.club&&C(p.club)?esc(C(p.club).n):'sem clube'} <span class="mu">(subiu em ${c.y})</span></div>`).join('')}</div>`:''}</div></div>`};
