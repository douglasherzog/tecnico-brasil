import sys,re
src=open('/home/user/tb/orig.html',encoding='utf-8').read()
def rep(old,new,cnt=1):
    global src
    n=src.count(old)
    if n!=cnt: sys.exit(f'count {n} != {cnt} for: {old[:90]!r}')
    src=src.replace(old,new)
def region(start,end,new):
    global src
    i=src.find(start); j=src.find(end,i)
    if i<0 or j<0 or src.count(start)!=1: sys.exit(f'region fail {start[:60]!r}')
    src=src[:i]+new+src[j:]

# ---- CSS ----
rep('.toast{position:fixed;','''.stg{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));gap:14px}
.clb{display:inline-flex;align-items:center;gap:5px;text-decoration:none;white-space:nowrap}
.pitch.sm{max-width:300px}.pitch.sm .dot{width:74px}.pitch.sm .dot i{width:28px;height:28px;font-size:12px;border-width:2px}.pitch.sm .dot span{font-size:11px;max-width:74px}
.badge{display:inline-flex;align-items:center;padding:2px 9px;border-radius:99px;background:color-mix(in srgb,var(--warn) 18%,transparent);border:1px solid var(--warn);font-size:13px;margin:2px 4px 2px 0}
.sheet{display:grid;gap:3px;font-size:15px;margin:8px 0}.notas{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}.notas span{padding:2px 8px;border-radius:8px;background:var(--pn2);font-size:14px}
.modal .card.wide{max-width:800px}
.toast{position:fixed;''')

# ---- nomes ----
rep("const FN='João Pedro Lucas","const FN='Murilo Breno Cauã Enzo Heitor Bernardo Miguel Guilherme Pedro Ricardo Alan Anderson Cristian Douglas Elias Fabrício Gilberto Hugo Iago Jonathan Juliano Kaio Márcio Nicolas Orlando Paulo Raul Sandro Tiago Valdir Wagner Yuri Adriano Cléber Denílson Flávio Gerson Ítalo Jadson Kléber Leandro Marlon Oscar Pablo Renato Sávio Tales João Pedro Lucas")
rep("const LN='Silva Santos","const LN='Correia Melo Nunes Soares Vasconcelos Xavier Batista Borges Braga Cunha Farias Gonçalves Guimarães Leite Lopes Macedo Matos Miranda Nogueira Pacheco Queiroz Rezende Sales Siqueira Tavares Toledo Vaz Andrade Bezerra Coelho Damasceno Fontes Godoy Holanda Jardim Lacerda Mattos Neves Peixoto Rangel Sampaio Telles Valente Wolff Zanini Klein Müller Schneider Bortolini Zimmermann Pires Silva Santos")
rep("Negueba Batata Chiquinho'.split(' ');","Negueba Batata Chiquinho Kaká Nenê Dedé Zezinho Tchê Bira Careca Pipoca Mineiro Cearense Paraíba Russo Polaco Sorriso Formiga Foguinho Pirulito Marquinhos Toninho Serginho Carlinhos Betinho Dinho Edu Lelê Gegê Nino Tuta Bruninho Rafinha Tetê Gabigol Nenéu Biel Kiko'.split(' ');")
rep("const pname=()=>R()<.28?pick(NK):pick(FN)+' '+pick(LN);","const pname=()=>R()<.08?pick(NK):pick(FN)+' '+pick(LN);")

# ---- índice de jogadores, elenco ----
rep("const C=id=>G.clubs[id], P=id=>G.pl.find(p=>p.id===id);",
"const C=id=>G.clubs[id];let PM=null,PMa=null,PMn=-1;\nfunction P(id){if(id==null)return undefined;if(!PM||PMa!==G.pl||PMn!==G.pl.length){PM=new Map();for(const p of G.pl)PM.set(p.id,p);PMa=G.pl;PMn=G.pl.length}return PM.get(id)}")
rep("const squad=()=>G.pl.filter(p=>p.club==='USR');","const squad=()=>{const s=G.pl.filter(p=>p.club==='USR');for(const p of s)if(!p.hi)p.hi=[p.ovr];return s};")
rep("const avail=()=>squad().filter(p=>!p.inj);","const avail=()=>squad().filter(p=>!p.inj&&!p.sus);")
rep("function mkP(club,pos,base,age){\n age=age??ri(17,34);const ovr=clamp(Math.round(base+rnd(-6,6)),30,92);",
    "function mkP(club,pos,base,age,nz=6){\n age=age??ri(17,34);const ovr=clamp(Math.round(base+rnd(-nz,nz)),30,92);")

# ---- migração ----
rep("function migrate(){if(!G.tr)G.tr=defTr();for(const p of G.pl){if(!p.at)mkAtt(p);if(!p.hi)p.hi=[p.ovr]}G.v=2}",
"""function migrate(){if(!G.tr)G.tr=defTr();for(const p of G.pl){if(!p.at)mkAtt(p);if(!p.hi&&p.club==='USR')p.hi=[p.ovr]}G.aw=G.aw||[];G.tx=G.tx||[];
 if((G.v||0)<3){G.pl=G.pl.filter(p=>p.club==='USR'||p.loanOwner==='USR');for(const p of G.pl)if(p.j||p.g)p.s={X:[p.j||0,p.g||0,0,0,0,(p.j||0)*65]};
  initClubs();genMarket();updateAllR();news('Atualização v0.3 do jogo','Todos os clubes agora têm elenco de verdade, com jogadores que evoluem, envelhecem e trocam de clube. Cada jogo registra gols, assistências, cartões e notas. Veja a nova aba Estatísticas.')}
 G.v=3}""")

# ---- novo jogo ----
rep("G.div='D';G.dgrp=['USR','SJO','BRP','AZU','SJS','CIA'];G.cdbEntry=2;","G.div='D';G.dgrp=['USR','SJO','BRP','AZU','SJS','CIA'];G.cdbEntry=2;G.v=3;G.aw=[];G.tx=[];initClubs();")
rep(" genMarket();autoXI();\n mail('Presidente Osvaldo Kunz','Bem-vindo, professor!'"," autoXI();genMarket();updateAllR();\n mail('Presidente Osvaldo Kunz','Bem-vindo, professor!'")
rep("G={v:2,tr:defTr()","G={v:3,tr:defTr()")

# ---- mercado antigo ----
region("function genMarket(){\n G.pl=G.pl.filter","const windowOpen=","")

# ---- simulação ----
rep("function simFx(f){const rh=rat(f.h),ra=rat(f.a),[a,b]=lam(rh,ra,f.neutral),gh=poi(a),ga=poi(b),r={gh,ga};if(needPen(f,gh,ga)&&!f.seed)r.pen=pens(rh,ra);return r}",
"function simFx(f){const LH=lineup(f.h),LA=lineup(f.a),rh=LH.r+rnd(-2,2),ra=LA.r+rnd(-2,2),[a,b]=lam(rh,ra,f.neutral),gh=poi(a),ga=poi(b),r={gh,ga};if(needPen(f,gh,ga)&&!f.seed)r.pen=pens(rh,ra);r.d=detail(LH,LA,gh,ga);return r}")
rep(" for(const f of s.fx)if(!f.res)f.res=simFx(f);\n h.post(s);"," for(const f of s.fx)if(!f.res)f.res=simFx(f);\n for(const f of s.fx)recordMatch(cpOf(s,f),f);\n h.post(s);")
rep(" if(G.tr.auto)autoPlan();train(days);"," if(G.tr.auto)autoPlan();train(days);\n for(const p of G.pl)if(p.inj&&p.club!=='USR')p.inj=Math.max(0,p.inj-days);")
rep(" if(mo===1||mo===7){genMarket();news('Janela de transferências aberta','O mercado foi atualizado. Peça reforços à diretoria na aba Mercado.')}",
" if(mo===1||mo===7){genMarket();news('Janela de transferências aberta','Os clubes já estão se mexendo. Peça reforços à diretoria na aba Mercado: dá para tirar jogadores de qualquer clube do país.')}\n if([1,2,3,7,8].includes(mo))aiWindow(mo);else{refillAll(20);updateAllR()}")

# ---- afterUser ----
rep(" G.res.unshift({d:G.day,lab:f.lab,h:f.h,a:f.a,gh:r.gh,ga:r.ga,pen:r.pen,o:out});",
" const us=home?0:1,gl=r.d?r.d.ev.filter(e=>e.s===us&&e.t==='g').map(e=>{const p=P(e.p);return(p?p.n:'?')+' '+e.m+\"'\"}).join(', '):'';\n G.res.unshift({d:G.day,lab:f.lab,h:f.h,a:f.a,gh:r.gh,ga:r.ga,pen:r.pen,o:out,gl});")
rep(" const xi=r.xi||G.tac.xi;for(const p of squad())"," const xi=(r.d&&r.d.ap[us])||r.xi||G.tac.xi;for(const p of squad())")

# ---- fim de temporada ----
rep(" for(const [L,b] of Object.entries(BAND))for(const id of(L==='D'?G.dpool:G.lg[L]))if(id!=='USR'){const c=C(id);c.r=Math.round((c.r*.85+b*.15+rnd(-1.5,1.5))*10)/10}\n for(const id of aDown)C(id).r-=1;for(const id of bUp)C(id).r+=1;\n","")
rep(" G.hist.unshift({y:Y,lines});\n // jogadores\n const gone=[];",
" const mycps=[old,uEst===e1?'G1':'G2'].filter(Boolean);lines.push(...seasonAwards(Y,mycps));archiveSeason(Y);\n G.hist.unshift({y:Y,lines});\n aiRollover(Y);\n // jogadores\n const gone=[];")
rep(" G.lastSummary={y:Y,lines};\n newSeason(Y+1);autoXI();genMarket();",
" G.pl=G.pl.filter(p=>p.club!=='RET');\n G.lastSummary={y:Y,lines,cps:mycps};\n newSeason(Y+1);autoXI();genMarket();updateAllR();")
rep("p.val=pval(p);p.g=0;p.j=0;p.mor=clamp(p.mor+5,10,99);","p.val=pval(p);p.g=0;p.j=0;p.mor=clamp(p.mor+5,10,99);p.fit=100;")

rep("' — subiu para a A1!'","' — subiu para a A1'")
# ---- diretoria ----
rep("if(x.t==='loanout'){const club=pick(G.dpool);","if(x.t==='loanout'){const club=pick(Object.keys(G.clubs).filter(i=>i!=='USR'&&Math.abs(C(i).r-p.ovr)<6))||pick(G.dpool);")
rep("function doBuy(p,price,txt){G.cash-=price;p.club='USR';","function doBuy(p,price,txt){G.cash-=price;logTx(p,p.club,'USR',price);p.club='USR';p.hi=[p.ovr];")
rep("else{G.cash+=a.price;p.club=a.club;","else{G.cash+=a.price;logTx(p,'USR',a.club,a.price);p.club=a.club;")
rep("if(R()<(p.age<=23?.7:.35)&&p.ovr<=ur+16){p.loanFrom=p.club;p.club='USR';","if(R()<(p.age<=23?.7:.35)&&p.ovr<=ur+16){p.loanFrom=p.club;p.club='USR';p.hi=[p.ovr];")

# ---- salvar ----
region("const KEY='tecnico-brasil-v1';","/* ---------- interface ---------- */",r"""const KEY='tecnico-brasil-v1';
function packP(p){const u=p.club==='USR'||p.loanOwner==='USR',x={};
 for(const k of['hi','s','h','sus','ya','loanFrom','loanOwner','sc','g','j','inj'])if(p[k]!==undefined&&p[k]!==0&&p[k]!==null&&!(Array.isArray(p[k])&&!p[k].length))x[k]=p[k];
 return[+p.id.slice(1),p.n,POS.indexOf(p.pos),p.age,...ATT.map(k=>u?Math.round(p.at[k]*1e4)/1e4:Math.round(p.at[k]*10)/10),p.pot,p.club,Math.round(p.mor*10)/10,Math.round(p.fit*10)/10,p.ct,Math.max(0,SKIN.indexOf(p.sk)),Math.max(0,HAIR.indexOf(p.hr)),p.hs,p.sal,Object.keys(x).length?x:0]}
function unpackP(r){const [id,n,pi,age,t,f,m,v,pot,club,mor,fit,ct,sk,hr,hs,sal,x]=r,p={id:'p'+id,n,pos:POS[pi],age,at:{tec:t,fis:f,men:m,vel:v},pot,club,mor,fit,ct,inj:0,sk:SKIN[sk],hr:HAIR[hr],hs,sal,g:0,j:0};if(x)Object.assign(p,x);p.ovr=ovrOf(p);p.val=pval(p);return p}
const packG=()=>JSON.stringify(Object.assign({},G,{pl:G.pl.map(packP),pk:3}));
function unpackG(g){if(g.pk===3){g.pl=g.pl.map(unpackP);delete g.pk}return g}
let saveSz=0,saveWarn=0;
function save(){try{const s=packG();localStorage.setItem(KEY,s);saveSz=s.length;return}catch(e){}
 try{for(const p of G.pl)if(p.club!=='USR'&&p.h&&p.h.length>5)p.h=p.h.slice(-5);G.inbox=G.inbox.slice(0,40);const s=packG();localStorage.setItem(KEY,s);saveSz=s.length;if(!saveWarn++)toast('Pouco espaço no navegador: resumi o histórico antigo dos jogadores.')}
 catch(e){if(!saveWarn++)toast('Não consegui salvar: o navegador está sem espaço. Copie o código do jogo na aba Clube.')}}
function load(){try{const s=localStorage.getItem(KEY);if(s){G=unpackG(JSON.parse(s));saveSz=s.length;return true}}catch(e){}return false}
const b64=u=>{let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s)};
async function exportCode(){const s=packG();if(window.CompressionStream){const u=new Uint8Array(await new Response(new Blob([s]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer());return'TBZ'+b64(u)}return btoa(unescape(encodeURIComponent(s)))}
async function importCode(t){try{t=t.trim();let s;if(t.startsWith('TBZ')){const u=Uint8Array.from(atob(t.slice(3)),c=>c.charCodeAt(0));s=await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).text()}else s=decodeURIComponent(escape(atob(t)));
 const g=unpackG(JSON.parse(s));if(!g.clubs||!g.pl)throw 0;G=g;save();start();toast('Jogo carregado!')}catch(e){toast('Código inválido.')}}

""")

# ---- abas ----
rep("['comps','Competições'],['mercado','Mercado']","['comps','Competições'],['stats','Estatísticas'],['mercado','Mercado']")

# ---- matchCard: destaques ----
rep(""" <p class="mu" style="margin:0;text-align:center">Força estimada: nós ${Math.round(userRating())} · eles ${Math.round(C(home?f.a:f.h).r)}</p>""",
""" <p class="mu" style="margin:0;text-align:center">Força estimada: nós ${Math.round(userRating())} · eles ${Math.round(C(home?f.a:f.h).r)}</p>${scout(home?f.a:f.h)}""")
rep("V.inicio=()=>{","""function scout(opp){const ops=roster(opp),star=ops.slice().sort((a,b)=>b.ovr-a.ovr)[0],art=ops.map(p=>[p,tot(p)[1]]).sort((a,b)=>b[1]-a[1])[0],out=squad().filter(p=>p.inj||p.sus);
 return`<p class="mu" style="margin:0;text-align:center;font-size:14px">De olho: ${star?plk(star)+` (${star.pos}, ${star.ovr})`:''}${art&&art[1]&&art[0]!==star?` · artilheiro ${plk(art[0])} (${art[1]} gols)`:art&&art[1]?` · ${art[1]} gols na temporada`:''}</p>${out.length?`<p class="mu" style="margin:0;text-align:center;font-size:14px">Desfalques: ${out.map(p=>esc(p.n)+(p.sus?' (suspenso)':' (lesão)')).join(', ')}</p>`:''}`}
V.inicio=()=>{""")
rep("""const resLine=r=>`<div style="display:flex;justify-content:space-between;gap:8px;padding:6px 0;border-bottom:1px solid var(--ln)"><span>${esc(C(r.h).n)} <b>${r.gh} × ${r.ga}</b> ${esc(C(r.a).n)}${r.pen?` <span class="mu">(pên. ${r.pen[0]}-${r.pen[1]})</span>`:''}</span>""",
"""const resLine=r=>`<div style="display:flex;justify-content:space-between;gap:8px;padding:6px 0;border-bottom:1px solid var(--ln)"><span>${esc(C(r.h).n)} <b>${r.gh} × ${r.ga}</b> ${esc(C(r.a).n)}${r.pen?` <span class="mu">(pên. ${r.pen[0]}-${r.pen[1]})</span>`:''}${r.gl?`<br><span class="mu" style="font-size:13px">⚽ ${esc(r.gl)}</span>`:''}</span>""")

# ---- elenco ----
rep("""<th class="n">Moral</th><th class="n">J</th><th class="n">Gols</th><th class="n">Contrato</th>""","""<th class="n">Moral</th><th class="n">J</th><th class="n">G</th><th class="n">A</th><th class="n">Nota</th><th class="n">Contrato</th>""")
rep("""${G.tac.xi.includes(p.id)?' <span class="pill ok">titular</span>':''}</td>""","""${p.sus?` <span class="pill warn">suspenso</span>`:''}${G.tac.xi.includes(p.id)?' <span class="pill ok">titular</span>':''}</td>""")
rep("""<td class="n">${Math.round(p.mor)}</td><td class="n">${p.j}</td><td class="n">${p.g}</td>""","""<td class="n">${Math.round(p.mor)}</td>${(t=>`<td class="n">${t[0]}</td><td class="n">${t[1]}</td><td class="n">${t[2]}</td><td class="n">${fmtN(avgN(t))}</td>`)(tot(p))}""")
rep("V.tatica=()=>{const f=FORM[G.tac.f],sq=squad().filter(p=>!p.inj)","V.tatica=()=>{const f=FORM[G.tac.f],sq=avail()")

# ---- tabelas clicáveis ----
rep("""<td style="display:flex;gap:8px;align-items:center">${crest(id,20)}${esc(C(id).n)}</td>""","""<td><button class="lnk clb" data-club="${id}">${crest(id,20)}<span>${esc(C(id).n)}</span></button></td>""")

# ---- mercado ----
region("let mf={pos:'',q:'',max:''};","V.caixa=",r"""let mf={pos:'',q:'',max:'',dv:'',al:'1',so:'ovr'};
V.mercado=()=>{const ur=userRating(),dm={};for(const id in G.clubs)dm[id]=divOf(id);let list=G.pl.filter(p=>p.club!=='USR'&&p.club!=='RET'&&!p.loanOwner);if(mf.pos)list=list.filter(p=>p.pos===mf.pos);if(mf.q)list=list.filter(p=>(p.n+' '+(p.club?C(p.club).n:'')).toLowerCase().includes(mf.q.toLowerCase()));if(mf.max)list=list.filter(p=>p.val<=+mf.max);
 if(mf.dv)list=list.filter(p=>mf.dv==='L'?!p.club:p.club&&dm[p.club]===mf.dv);if(mf.al)list=list.filter(p=>p.ovr<=ur+14);
 const key={ovr:p=>p.ovr,val:p=>-p.val,age:p=>-p.age,pot:p=>p.pot,g:p=>tot(p)[1],nt:p=>{const t=tot(p);return t[0]>=3?avgN(t):0}}[mf.so]||(p=>p.ovr);list=list.map(p=>[p,key(p)]).sort((a,b)=>b[1]-a[1]||b[0].ovr-a[0].ovr).map(x=>x[0]);
 const tx=(G.tx||[]).slice(0,12);
 return`<div class="card"><div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap"><h3 style="font-size:24px">Mercado</h3><span class="mu">Janela ${windowOpen()?'<b class="ok">aberta</b>':'<b class="warn">fechada</b> (jan–mar e jul–ago)'} · caixa ${money(G.cash)} · força do time ${ur.toFixed(0)}</span></div>
 <p class="mu" style="margin:6px 0 10px;font-size:15px">Todos os jogadores do país estão aqui, com os números da temporada. Como técnico, você sugere; a diretoria negocia e responde na Caixa de entrada em alguns dias.</p>
 <div class="row2" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr));margin-bottom:10px"><select id="mfP" aria-label="Posição"><option value="">Todas as posições</option>${POS.map(p=>`<option ${mf.pos===p?'selected':''}>${p}</option>`).join('')}</select>
 <select id="mfD" aria-label="Divisão">${[['','Todas as divisões'],['A','Série A'],['B','Série B'],['C','Série C'],['D','Série D e estaduais'],['L','Sem clube (livres)']].map(([v,n])=>`<option value="${v}" ${mf.dv===v?'selected':''}>${n}</option>`).join('')}</select>
 <input id="mfQ" placeholder="Buscar nome ou clube" value="${esc(mf.q)}"><select id="mfM" aria-label="Valor máximo"><option value="">Qualquer valor</option>${[50000,150000,400000,1000000,5000000].map(v=>`<option value="${v}" ${+mf.max===v?'selected':''}>até ${money(v)}</option>`).join('')}</select>
 <select id="mfA" aria-label="Alcance"><option value="1" ${mf.al?'selected':''}>Só quem toparia vir</option><option value="" ${mf.al?'':'selected'}>Todos, até os craques</option></select>
 <select id="mfS" aria-label="Ordenar">${[['ovr','Ordenar por força'],['pot','Por potencial'],['g','Por gols na temporada'],['nt','Por nota média'],['age','Mais jovens'],['val','Mais baratos']].map(([v,n])=>`<option value="${v}" ${mf.so===v?'selected':''}>${n}</option>`).join('')}</select></div>
 <div class="scroll"><table><thead><tr><th>Pos</th><th>Jogador</th><th>Clube</th><th class="n">Idade</th><th class="n">Força</th><th class="n">J / G</th><th class="n">Nota</th><th class="n">Valor</th><th class="n">Salário</th><th>Sugerir</th></tr></thead><tbody>
 ${list.slice(0,100).map(p=>{const t=tot(p);return`<tr><td>${p.pos}</td><td><button class="lnk" data-p="${p.id}">${esc(p.n)}</button>${p.inj?' <span class="pill bad">lesão</span>':''}</td><td>${clk(p.club)}</td><td class="n">${p.age}</td><td class="n"><span class="ovr" style="background:${ovC(p.ovr)}">${p.ovr}</span></td><td class="n">${t[0]} / ${t[1]}</td><td class="n">${fmtN(avgN(t))}</td><td class="n">${money(p.val)}</td><td class="n">${money(p.sal)}</td><td style="white-space:nowrap"><button class="sm" data-s="buy" data-id="${p.id}">Comprar</button> ${p.club?`<button class="sm" data-s="loanin" data-id="${p.id}">Empréstimo</button>`:''}</td></tr>`}).join('')||'<tr><td colspan="10" class="mu">Ninguém com esses filtros.</td></tr>'}</tbody></table></div>
 <p class="mu" style="font-size:13px;margin:8px 0 0">${list.length>100?`Mostrando 100 de ${list.length}. Use os filtros para achar mais.`:`${list.length} jogadores.`}</p></div>
 <div class="card" style="margin-top:14px"><h3 style="font-size:24px;margin-bottom:6px">Últimas transferências</h3>${tx.length?`<div class="scroll"><table><thead><tr><th>Data</th><th>Jogador</th><th>De</th><th>Para</th><th class="n">Valor</th></tr></thead><tbody>${tx.map(t=>`<tr><td>${fd(t.d)}</td><td>${pnm(t.pid,t.n)} <span class="mu" style="font-size:12px">${t.pos} ${t.o}</span></td><td>${clk(t.from)}</td><td>${clk(t.to)}</td><td class="n">${t.fee?money(t.fee):'livre'}</td></tr>`).join('')}</tbody></table></div>`:'<p class="mu" style="margin:0">As negociações entre os clubes aparecem aqui quando a janela abrir.</p>'}</div>`};
""")

# ---- clube: tamanho do save e roteiro ----
rep("""<li>Estatísticas individuais e artilharia</li>""","""<li><s>Elencos de todos os clubes, estatísticas, artilharia e prêmios</s> — pronto</li>""")
rep("""<div class="btns"><button data-a="copy">Copiar código do jogo</button></div>""","""<p class="mu" style="margin:0;font-size:13px">Tamanho do jogo salvo: ${Math.round(saveSz/1024)} KB de cerca de 5.000 KB disponíveis no navegador.</p><div class="btns"><button data-a="copy">Copiar código do jogo</button></div>""")

# ---- ficha do jogador ----
rep(""" ${mine?`<p class="mu">Condição ${Math.round(p.fit)}% · Moral ${Math.round(p.mor)} · ${p.j} jogos, ${p.g} gols na temporada</p>`:''}""",
""" ${mine?`<p class="mu" style="margin:6px 0 0">Condição ${Math.round(p.fit)}% · Moral ${Math.round(p.mor)}</p>`:''}
 ${statBlock(p)}""")
rep("""<div><h2 style="font-size:32px">${esc(p.n)}</h2><div class="mu">${PN[p.pos]} · ${p.age} anos · ${p.club?esc(C(p.club)?.n||'—'):'sem clube'}</div></div>""",
"""<div><h2 style="font-size:32px">${esc(p.n)}</h2><div class="mu">${PN[p.pos]} · ${p.age} anos · ${p.club?clk(p.club)+' '+esc(C(p.club)?.n||''):'sem clube'}${p.loanOwner?' (emprestado por nós)':''}</div></div>""")
rep("function openModal(h){$('#mdl').innerHTML=h;$('#modal').classList.remove('hide')}","function openModal(h,w){$('#mdl').innerHTML=h;$('#mdl').classList.toggle('wide',!!w);$('#modal').classList.remove('hide');$('#mdl').scrollTop=0}")
rep("openModal(`<div style=\"display:flex;gap:14px;align-items:center\">${face(p,80)}","openModal(`<div style=\"display:flex;gap:14px;align-items:center\">${face(p,80)}")
rep("""<button data-a="close">Fechar</button></div>`)}
function showSummary(){""","""<button data-a="close">Fechar</button></div>`,1)}
function showSummary(){""")
rep("""function showSummary(){const s=G.lastSummary;s.seen=true;save();openModal(`<h2 style="font-size:36px">Temporada ${s.y} encerrada</h2><ul style="padding-left:20px">${s.lines.map(l=>`<li>${esc(l)}</li>`).join('')}</ul><p class="mu">Confiança da diretoria: ${Math.round(G.conf)}%</p><div class="btns"><button class="pri" data-a="close">Bora para ${s.y+1}</button></div>`)}""",
"""function showSummary(){const s=G.lastSummary;s.seen=true;save();const aw=(G.aw||[]).find(a=>a.y===s.y),cards=aw?(s.cps||[]).filter(cp=>aw.c[cp]).map(cp=>awCard(cp,aw.c[cp])).join(''):'';
 openModal(`<h2 style="font-size:36px">Temporada ${s.y} encerrada</h2><ul style="padding-left:20px">${s.lines.map(l=>`<li>${esc(l)}</li>`).join('')}</ul>${cards?`<h3 class="cond" style="font-size:24px;margin:4px 0 10px">Prêmios da temporada</h3><div class="stg">${cards}</div>`:''}<p class="mu">Confiança da diretoria: ${Math.round(G.conf)}%. Todos os prêmios ficam na aba Estatísticas.</p><div class="btns"><button class="pri" data-a="close">Bora para ${s.y+1}</button></div>`,1)}""")

# ---- partida ao vivo ----
region("function oppNames(){","function subUI(){",r"""function startMatch(f){fixXI();const home=f.h==='USR',opp=home?f.a:f.h,oL=lineup(opp);
 M={f,home,opp,oL,of:oL.f,ro:oL.r+rnd(-1.5,1.5),xi:G.tac.xi.slice(),oxi:oL.xi.filter(Boolean),uap:{},oap:{},ev:[],yc:{},min:0,gu:0,go:0,subs:5,st:G.tac.st,talk:0,on:true,spd:1,ht:false,sc:[],ball:{x:50,y:50,tx:50,ty:50},pos:'u',flash:0,fl:'',log:[]};
 M.xi.forEach(id=>{if(id)M.uap[id]={a:0,b:90}});M.oxi.forEach(id=>M.oap[id]={a:0,b:90});
 const ob=shuffle(oL.bench.slice(0,6));M.osub=[ri(55,68),ri(66,80),ri(76,88)].map((m,i)=>({m,id:ob[i]})).filter(x=>x.id);
 calcL();$('#match').classList.remove('hide');document.body.style.overflow='hidden';
 const ch=C(f.h),ca=C(f.a);$('#mH').innerHTML=crest(f.h,30)+esc(ch.sh);$('#mA').innerHTML=esc(ca.sh)+crest(f.a,30);$('#mInfo').textContent=f.lab+(f.first?` · ida: ${C(f.first.h).sh} ${f.first.gh}×${f.first.ga} ${C(f.first.a).sh}`:'')+` · ${C(opp).n} no ${oL.f}`;
 $('#mStyle').value=M.st;$('#mLog').innerHTML='';subUI();spdUI();
 const oc=C(opp);M.oc=near(oc.c1,C('USR').c1)?(near(oc.c2,C('USR').c1)?'#f2f2f2':oc.c2):oc.c1;M.ocb=M.oc===oc.c1?oc.c2:oc.c1;
 say('Bola rolando! '+esc(ch.n)+' × '+esc(ca.n)+'.');loop();sched()}
function near(a,b){const h=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16));const[p,q]=[h(a),h(b)];return Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2])<90}
function calcL(){const ru=xiRating(M.xi,G.tac.f)+M.talk,F=FORM[G.tac.f];let[a,b]=lam(ru,M.ro,M.f.neutral);if(!M.home&&!M.f.neutral){[a,b]=lam(M.ro,ru,false).reverse()}
 a*=F.a;b/=F.d;if(M.st==0){a*=.84;b*=.8}if(M.st==2){a*=1.14;b*=1.13}M.lu=a;M.lo=b;M.ru=ru}
function say(t,g){M.log.push(t);const el=$('#mLog');if(!el||$('#match').classList.contains('hide'))return;const p=document.createElement('p');if(g)p.className='g';p.innerHTML=`<b>${M.min}'</b>${t}`;el.prepend(p)}
function scorer(){const ps=M.xi.map(P).filter(Boolean),w=ps.map(p=>({GOL:0,ZAG:.6,LAT:.8,VOL:1.2,MEI:3,ATA:5}[p.pos])*p.ovr),t=w.reduce((a,b)=>a+b,0);let r=R()*t;for(let i=0;i<ps.length;i++){r-=w[i];if(r<=0)return ps[i]}return ps[0]}
const oPl=()=>M.oxi.map(P).filter(Boolean),oName=()=>{const p=pick(oPl());return p?p.n:C(M.opp).sh};
function sched(){clearTimeout(M.tm);if(!M.on||M.paused)return;M.tm=setTimeout(tick,[650,300,110][M.spd-1]||650)}
function card(mine){const us=M.home?0:1,ps=mine?M.xi.map(P).filter(Boolean):oPl();if(!ps.length)return;const p=wpick(ps,q=>CW[q.pos]),direct=R()<.04;let red=direct;
 if(!direct){M.yc[p.id]=(M.yc[p.id]||0)+1;M.ev.push({s:mine?us:1-us,t:'y',p:p.id,m:M.min});if(M.yc[p.id]>=2)red=true}
 const tm=mine?'':` (${esc(C(M.opp).n)})`;
 if(!red)return say(`🟨 Cartão amarelo para ${esc(p.n)}${tm}.`);
 M.ev.push({s:mine?us:1-us,t:'r',p:p.id,m:M.min});say(`🟥 EXPULSO! ${esc(p.n)}${tm} ${direct?'leva vermelho direto':'recebe o segundo amarelo'}.`,1);
 if(mine){const k=M.xi.indexOf(p.id);if(k>-1)M.xi[k]=null;M.uap[p.id].b=M.min;M.used=[...(M.used||[]),p.id];subUI();toast(`${p.n} expulso! O time fica com um a menos.`)}
 else{M.oxi=M.oxi.filter(i=>i!==p.id);M.oap[p.id].b=M.min;M.ro-=4}calcL()}
function stepMin(fast){M.min++;const u=C('USR').n,o=C(M.opp).n,us=M.home?0:1;
 if(R()<M.lu/90){M.gu++;const ps=M.xi.map(P).filter(Boolean),p=scorer(),a=assist(ps,p);M.ev.push({s:us,t:'g',p:p.id,as:a?a.id:0,m:M.min});M.sc.push(`${p.n} ${M.min}'`);say(pick(PH.goal).replace('{n}',esc(p.n))+(a?` <span style="font-weight:500">Passe de ${esc(a.n)}.</span>`:''),1);goalFx('u',p.n)}
 else if(R()<M.lo/90){M.go++;const ps=oPl(),p=wpick(ps,gW),a=p&&assist(ps,p);if(p)M.ev.push({s:1-us,t:'g',p:p.id,as:a?a.id:0,m:M.min});say(pick(PH.goal).replace('{n}',esc(p?p.n:o))+` (${esc(o)})`,1);goalFx('o',p?p.n:o)}
 else if(R()<M.lu/90*2.6){say(pick(PH.ch).replace('{n}',esc(scorer().n)));chanceFx('u')}
 else if(R()<M.lo/90*2.6){say(pick(PH.ch).replace('{n}',esc(oName())));chanceFx('o')}
 else if(R()<.05)say(pick(PH.fil).replace('{t}',esc(R()<.5?u:o)));
 if(R()<.042)card(R()<.5);
 if(R()<.0025){const p=P(pick(M.xi.slice(1)));if(p&&!p.inj){p.inj=ri(5,30);p.fit=40;say(`${esc(p.n)} sente a coxa e pede para sair! (${p.inj} dias fora)`,1);if(!fast&&M.subs>0){M.paused=true;toast('Jogador machucado: faça a substituição')}}}
 for(const s of M.osub)if(s.m===M.min&&!s.done){s.done=1;const out=pick(M.oxi.filter(id=>P(id).pos!=='GOL'));if(out&&P(s.id)){M.oxi[M.oxi.indexOf(out)]=s.id;M.oap[out].b=M.min;M.oap[s.id]={a:M.min,b:90};say(`Substituição no ${esc(o)}: sai ${esc(P(out).n)}, entra ${esc(P(s.id).n)}.`)}}
 $('#mS').textContent=`${M.home?M.gu:M.go} × ${M.home?M.go:M.gu}`;$('#mM').textContent=M.min+"'"}
function tick(){if(!M)return;stepMin(false);
 if(M.min===45&&!M.ht){M.ht=true;M.paused=true;halftime();return}
 if(M.min>=90){endMatch();return}sched()}
function halftime(){openModal(`<h2 style="font-size:34px">Intervalo · ${C('USR').sh} ${M.gu} × ${M.go} ${C(M.opp).sh}</h2><p class="mu">Escolha a conversa no vestiário. Você também pode trocar jogadores e a postura no painel ao lado.</p>
 <div class="btns"><button data-ht="2">Elogiar o time</button><button data-ht="1">Cobrar mais raça</button><button data-ht="0">Pedir calma e foco</button></div>`)}
function doTalk(k){const d=M.gu-M.go;let fx=k==2?(d>=0?2:-1):k==1?(d<0?2.5:d>0?-1.5:1):(d>0?1.5:.5);fx+=rnd(-.8,.8);M.talk=fx;calcL();closeModal();say(fx>0?'O time volta do vestiário ligado no jogo!':'O time volta meio desconcentrado do intervalo.');M.paused=false;sched()}
function endMatch(){M.on=false;clearTimeout(M.tm);const f=M.f,gh=M.home?M.gu:M.go,ga=M.home?M.go:M.gu,res={gh,ga,xi:M.xi.slice()};
 if(needPen(f,gh,ga)&&!f.seed){const p=pens(M.home?M.ru:M.ro,M.home?M.ro:M.ru);res.pen=p;say(`Decisão por pênaltis: ${C(f.h).sh} ${p[0]} × ${p[1]} ${C(f.a).sh}`,1)}
 const toS=ap=>Object.entries(ap).map(([id,v])=>({p:P(id),a:v.a,b:v.b})).filter(x=>x.p),U=toS(M.uap),O=toS(M.oap),sides=M.home?[U,O]:[O,U];
 res.d={ev:M.ev,ap:sides.map(s=>s.map(x=>x.p.id)),nt:rateAll(sides[0],sides[1],M.ev,gh,ga)};
 say('Fim de jogo!');M.res=res;const won=winner(Object.assign({},f,{res}))==='USR',ug=M.gu,og=M.go,nt=res.d.nt;
 const all=[...U,...O].map(x=>x.p).sort((a,b)=>nt[b.id]-nt[a.id]),mvp=all[0],cl=[f.h,f.a];
 const evl=M.ev.map(e=>{const p=P(e.p),a=e.as&&P(e.as);return`<div>${e.t==='g'?'⚽':e.t==='y'?'🟨':'🟥'} <b>${e.m}'</b> ${esc(p?p.n:'?')} <span class="mu">(${esc(C(cl[e.s]).sh)})${a?' · passe de '+esc(a.n):''}</span></div>`}).join('');
 openModal(`<h2 style="font-size:40px">${ug>og||(res.pen&&won)?'Vitória!':ug<og||(res.pen&&!won)?'Derrota':'Empate'}</h2><p style="font:800 34px 'Barlow Condensed';margin:6px 0">${esc(C(f.h).n)} ${gh} × ${ga} ${esc(C(f.a).n)}${res.pen?` <span class="mu" style="font-size:22px">(pênaltis ${res.pen[0]}-${res.pen[1]})</span>`:''}</p>
 ${f.first?`<p class="mu">Placar agregado: ${C(f.h).sh} ${gh+f.first.ga} × ${ga+f.first.gh} ${C(f.a).sh} · ${won?'<b class="ok">classificado!</b>':'<b class="bad">eliminado</b>'}</p>`:''}
 ${evl?`<div class="sheet">${evl}</div>`:'<p class="mu">Jogo sem gols nem cartões.</p>'}
 ${mvp?`<p style="margin:6px 0">⭐ Melhor em campo: <b>${esc(mvp.n)}</b> <span class="mu">(${esc(C(mvp.club)?.sh||'')}) nota ${fmtN(nt[mvp.id])}</span></p>`:''}
 <div class="mu" style="font-size:14px">Notas do nosso time</div><div class="notas">${U.map(x=>x.p).sort((a,b)=>nt[b.id]-nt[a.id]).map(p=>`<span>${esc(p.n)} <b style="color:${nt[p.id]>=7?'var(--ok)':nt[p.id]<5.5?'var(--bad)':'var(--ink)'}">${fmtN(nt[p.id])}</b></span>`).join('')}</div>
 <div class="btns"><button class="pri" data-a="mdone">Voltar à prancheta</button></div>`)}
function quickPlay(){const f=curUF();if(!f)return;fixXI();const home=f.h==='USR',opp=home?f.a:f.h,oL=lineup(opp);M={f,home,opp,xi:G.tac.xi.slice(),st:G.tac.st,talk:0,ro:oL.r+rnd(-1.5,1.5)};calcL();
 const gu=poi(M.lu),go=poi(M.lo),gh=home?gu:go,ga=home?go:gu,uL=lineup('USR'),res={gh,ga,xi:M.xi,d:detail(home?uL:oL,home?oL:uL,gh,ga)};if(needPen(f,gh,ga)&&!f.seed)res.pen=pens(home?M.ru:M.ro,home?M.ro:M.ru);
 M=null;finishUser(res);render();if(G.lastSummary&&!G.lastSummary.seen)showSummary();const r=G.res.find(x=>x.h==='USR'||x.a==='USR');toast(`${C(r.h).sh} ${r.gh} × ${r.ga} ${C(r.a).sh}${r.pen?` (pên. ${r.pen[0]}-${r.pen[1]})`:''}${r.gl?' · ⚽ '+r.gl:''}`)}
""")
rep("function goalFx(s){M.pos=s;","function goalFx(s,n){M.fn=n||'';M.pos=s;")
rep("const sh=M.pos==='u'?6:-6,sl=FORM[G.tac.f].s,os=FORM['4-4-2'].s,","const sh=M.pos==='u'?6:-6,sl=FORM[G.tac.f].s,os=FORM[M.of||'4-4-2'].s,")
rep("ctx.strokeText('GOL!',W/2,Hh/2+W*.04);ctx.fillText('GOL!',W/2,Hh/2+W*.04);","ctx.strokeText('GOL!',W/2,Hh/2+W*.04);ctx.fillText('GOL!',W/2,Hh/2+W*.04);if(M.fn){ctx.font=`700 ${Math.round(W*.045)}px \"Barlow Condensed\"`;ctx.lineWidth=3;ctx.strokeStyle='#000';ctx.fillStyle='#fff';ctx.strokeText(M.fn,W/2,Hh/2+W*.1);ctx.fillText(M.fn,W/2,Hh/2+W*.1)}")
# canvas: só desenha quem está em campo (expulsões)
rep("const pts=[];sl.forEach(([,x,y],i)=>pts.push(","const pts=[];sl.forEach(([,x,y],i)=>M.xi[i]!==null&&pts.push(")

# ---- eventos ----
rep(" if(d.p){playerModal(d.p);return}"," if(d.p){playerModal(d.p);return}\n if(d.club){clubModal(d.club);return}\n if(d.st){stab=d.st;render();return}\n if(d.scp){scp=d.scp;render();return}\n if(d.mcp!==undefined){mcp=d.mcp;render();return}")
region(" if(a==='skip'){"," if(a==='mdone'){"," if(a==='skip'){closeModal();clearTimeout(M.tm);M.ht=true;M.paused=false;while(M.min<90)stepMin(true);endMatch()}\n")
rep(" if(a==='copy'){const t=exportCode();navigator.clipboard?.writeText(t).then(()=>toast('Código copiado! Cole no outro aparelho.'),()=>{$('#imp').value=t;toast('Copie o código do campo abaixo.')})}",
" if(a==='copy'){exportCode().then(t=>{const fb=()=>{$('#imp').value=t;toast('Copie o código do campo abaixo.')};if(navigator.clipboard)navigator.clipboard.writeText(t).then(()=>toast(`Código copiado (${Math.round(t.length/1024)} KB)! Cole no outro aparelho.`),fb);else fb()})}")
rep("const k=M.xi.indexOf(o);M.xi[k]=i;M.used=[...(M.used||[]),o];","const k=M.xi.indexOf(o);M.xi[k]=i;M.used=[...(M.used||[]),o];if(M.uap[o])M.uap[o].b=M.min;M.uap[i]={a:M.min,b:90};")
rep(" if(t.id==='mfP'){mf.pos=t.value;render()}if(t.id==='mfM'){mf.max=t.value;render()}});",
" if(t.id==='mfP'){mf.pos=t.value;render()}if(t.id==='mfM'){mf.max=t.value;render()}if(t.id==='mfD'){mf.dv=t.value;render()}if(t.id==='mfA'){mf.al=t.value;render()}if(t.id==='mfS'){mf.so=t.value;render()}});")
rep("window.__T={get G(){return G},advance,quickPlay,curUF,newGame,start,render,finishUser};",
    "window.__T={get G(){return G},advance,quickPlay,curUF,newGame,start,render,finishUser,save,load,packG,exportCode,importCode,playerModal,clubModal,showSummary,startMatch,get M(){return M},board,tot};")

# ---- inserir bloco novo ----
blk=open('/home/user/tb/block.js',encoding='utf-8').read()
rep("/* ---------- modais ---------- */",blk+"\n/* ---------- modais ---------- */")
rep('<meta name="claude:search" content="Jogo de técnico de futebol brasileiro no navegador: crie um clube, comece na Série D e no estadual, dispute a Copa do Brasil e suba de divisão pelas regras da CBF. Partidas ao vivo num gramado animado, escalação, tática e mercado de jogadores negociado com a diretoria.',
    '<meta name="claude:search" content="Jogo de técnico de futebol brasileiro no navegador: crie um clube, comece na Série D e no estadual, dispute a Copa do Brasil e suba de divisão pelas regras da CBF. Partidas ao vivo num gramado animado, escalação, tática, elencos reais de fantasia em todos os clubes, artilharia, estatísticas, prêmios e mercado de jogadores negociado com a diretoria.')
open('/home/user/tb/index.html','w',encoding='utf-8').write(src)
print('ok',len(src))
