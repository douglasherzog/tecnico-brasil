import sys,subprocess
r=subprocess.run(['python3','/home/user/tb/patch9.py'],capture_output=True,text=True)
if r.returncode: sys.exit('patch9 failed '+r.stdout+r.stderr)
src=open('/home/user/tb/index.html',encoding='utf-8').read()
def rep(old,new,cnt=1):
    global src
    n=src.count(old)
    if n!=cnt: sys.exit(f'count {n} != {cnt} for: {old[:120]!r}')
    src=src.replace(old,new)
blk=open('/home/user/tb/block10.js',encoding='utf-8').read()
# torneio: Copa do Mundo dentro do H.ntt
rep("'ABCDEF'[","'ABCDEFGHIJKL'[",4)
rep("let pairs;if(s.k==='r16'){","if(s.k==='tp'){wcTP(S,T);return[]}let pairs;if(s.k==='r32')pairs=wcR32(S);else if(s.k==='r16'&&T.g===6){")
rep("S.W.push(w);const lab=","S.W.push(w);if(s.k==='sf')(S.sfL=S.sfL||[]).push(w===h?a:h);const lab=")
rep("{r16:'Oitavas',qf:'Quartas',sf:'Semifinal',f:'Final'}[s.k]","{r32:'16 avos de final',r16:'Oitavas',qf:'Quartas',sf:'Semifinal',f:'Final'}[s.k]")
rep("G.titles.push(`Campeão da ${T.n} ${G.year} com ${ntName(w)}`);G.rep=clamp(G.rep+12,0,100)","G.titles.push(`Campeão da ${T.n} ${G.year} com ${ntName(w)}`);G.rep=clamp(G.rep+(T.g===12?25:12),0,100)")
rep("if(s.k==='g'){if(!S.g&&T.fg){","if(s.k==='g'){if(!S.g&&T.dr){S.g=wcDraw(T.teams,T.host||[]);S.R=S.g.map(g=>rr(g,false));wcStart(T,S)}if(!S.g&&T.fg){")
rep("function tourSlots(Y,c,L){for(const T of L||ntToursOf(Y)){","function tourSlots(Y,c,L){for(const T of L||ntToursOf(Y)){if(T.ds){T.ds.forEach(([k,r,m,d])=>c.push({c:'ntt',id:T.id,k,r,d:dt(Y,m,d)}));continue}")
rep("const ntToursOf=Y=>[euroOf(Y),acOf(Y),anOf(Y),ntTour(Y)].filter(Boolean);","const ntToursOf=Y=>[wcT(Y),euroOf(Y),acOf(Y),anOf(Y),ntTour(Y)].filter(Boolean);")
rep("af=afRound(G.year,s.k);if(el&&CMB.includes(co)||ue&&ue.has(co)||af&&af.has(co)){","af=afRound(G.year,s.k),wr=wcRound(G.year,s.k);if(el&&CMB.includes(co)||ue&&ue.has(co)||af&&af.has(co)||wr&&wr.has(co)){")
rep("function ntSim(h,a,neutral){const rh=ntR(h)+rnd(-2,2),ra=ntR(a)+rnd(-2,2),[x,y]=lam(rh,ra,neutral);return[poi(x),poi(y)]}","function ntSim(h,a,neutral){/* diferença amortecida acima de 12 pontos: evita goleadas absurdas entre seleções */const rh=ntR(h)+rnd(-2,2),r0=ntR(a)+rnd(-2,2),d=rh-r0,m=Math.abs(d),ra=m>12?rh-Math.sign(d)*(12+(m-12)*.4):r0,[x,y]=lam(rh,ra,neutral);return[poi(x),poi(y)]}")
rep("else if(s.k==='qf'&&T.g!==6){","else if(s.k==='qf'&&T.g<6){")
# aba da seleção
rep("['tor','Torneios']","['wc','Copa do Mundo'],['tor','Torneios']")
rep(" if(ntTab==='ue')h=`<div>${ueView()}</div>`;"," if(ntTab==='ue')h=`<div>${ueView()}</div>`;if(ntTab==='wc')h=`<div>${wcView()}</div>`;")
# migração e jogo novo
rep(" G.v=9}\n"," if(G.v<10){const Y=G.year,T=wcT(Y);if(T&&G.day<dt(Y,6,8)){const c=[];tourSlots(Y,c,[T]);const rest=G.cal.slice(G.ci).concat(c.filter(s=>s.d>=G.day));rest.forEach((s,i)=>s.o=i);rest.sort((a,b)=>a.d-b.d||a.o-b.o);G.cal=G.cal.slice(0,G.ci).concat(rest)}\n  news('Atualização v1.0 do jogo','Chegou a Copa do Mundo de 48 seleções: 2030 em Marrocos, Portugal e Espanha (8 de junho a 21 de julho), com 12 grupos, 16 avos de final e disputa de 3º lugar; Eliminatórias da Concacaf e repescagem intercontinental. Acompanhe na aba Seleção > Copa do Mundo.')}\n G.v=10}\n")
rep("G={v:9,","G={v:10,")
rep("G.cdbEntry=1;G.v=9;","G.cdbEntry=1;G.v=10;")
rep("<li><s>Ásia, África e Oceania: ligas, copas e seleções</s> — pronto na v0.9</li>","<li><s>Copa do Mundo de 48 seleções</s> — pronto na v1.0</li><li><s>Ásia, África e Oceania: ligas, copas e seleções</s> — pronto na v0.9</li>")
rep("promote,flOf,userFL,jobAct,afRound,","promote,flOf,userFL,jobAct,wcRound,wcT,wcTeams,afRound,")
rep('/* ---------- modais ---------- */',blk+'\n/* ---------- modais ---------- */')
open('/home/user/tb/index.html','w',encoding='utf-8').write(src)
print('ok10',len(src))
