import sys
src=open('/home/user/tb/v4.html',encoding='utf-8').read()
def rep(old,new,cnt=1):
    global src
    n=src.count(old)
    if n!=cnt: sys.exit(f'count {n} != {cnt} for: {old[:100]!r}')
    src=src.replace(old,new)
blk=open('/home/user/tb/block5.js',encoding='utf-8').read()
rep('/* ---------- modais ---------- */',blk+'\n/* ---------- modais ---------- */')
rep('n:pname(),','n:nameFor(club),')
rep('Object.entries(PLAN)','Object.entries(c.co?{GOL:2,ZAG:4,LAT:3,VOL:3,MEI:4,ATA:4}:PLAN)')
rep('ps.length<22||POS.some','ps.length<(C(id).co?20:22)||POS.some')
rep("const tgtOf=id=>{const c=C(id),","const tgtOf=id=>{const c=C(id);if(c.co)return c.base;const ")
rep("s.c==='sd'?'D':s.L;","s.c==='sd'?'D':s.c==='cont'?s.id:s.L;")
rep(' G.sd=mkSD();G.cdb=mkCDB();\n',' G.sd=mkSD();G.cdb=mkCDB();G.cont=G.clubs.RIV?mkCont(Y):{};\n')
rep(" c.push({c:'end',d:dt(Y,12,28)});"," if(G.clubs.RIV)contSlots(Y,c);\n c.push({c:'end',d:dt(Y,12,28)});")
rep(' G.prevCh={C:Cc.champ||null',' G.cq=cqOf(ta);G.libH=(G.cont&&G.cont.LIB&&G.cont.LIB.ch)||G.libH;G.saH=(G.cont&&G.cont.SUL&&G.cont.SUL.ch)||G.saH;\n G.prevCh={C:Cc.champ||null')
rep(" const mycps=[old,uEst===e1?'G1':'G2'].filter(Boolean);"," const mycps=[old,uEst===e1?'G1':'G2',...['LIB','SUL','CWC'].filter(cp=>squad().some(p=>p.s&&p.s[cp]))].filter(Boolean);")
rep(" newSeason(Y+1);autoXI();genMarket();updateAllR();"," newSeason(Y+1);autoXI();genMarket();updateAllR();{const q=contQualNews();if(q)lines.push(`Em ${Y+1} vamos disputar a ${q}!`)}")
rep("if(['A','B','C','G1','G2'].includes(cp)){const mj","if(['A','B','C','G1','G2','LIB','SUL'].includes(cp)){const mj")
# comps tabs
rep("['cdb','Copa do Brasil'],['nac','Séries A, B e C']];","['cdb','Copa do Brasil'],['nac','Séries A, B e C'],...Object.keys(G.cont||{}).map(k=>[k,CSP[k].n])];")
rep(" if(ctab==='nac'){h=["," if(CSP[ctab])h=contView(ctab);\n if(ctab==='nac'){h=[")
# market
rep("for(const id in G.clubs)dm[id]=divOf(id);","for(const id in G.clubs)dm[id]=G.clubs[id].co?'X':divOf(id);")
# migration
rep(" G.v=4}\n"," if(G.v<5){contMigrate();news('Atualização v0.5 do jogo','Chegaram as competições internacionais: Libertadores, Sul-Americana, Recopa, Copa Intercontinental e o Mundial de Clubes a cada 4 anos, com 112 clubes de outros países e elencos próprios. Termine entre os 4 primeiros da Série A ou ganhe a Copa do Brasil para ir à Libertadores.')}\n G.v=5}\n")
rep("G={v:4,","G={v:5,")
rep("G.cdbEntry=1;G.v=4;G.aw=[];G.tx=[];initClubs();","G.cdbEntry=1;G.v=5;G.aw=[];G.tx=[];initClubs();initForeign();initHolders();")
# save gz
rep("function save(){try{const s=packG();localStorage.setItem(KEY,s);saveSz=s.length;return}catch(e){}",
    "function save(){const my=++svSeq;if(window.CompressionStream){try{saveZ(packG(),my);return}catch(e){}}savePlain()}\nfunction savePlain(){try{const s=packG();localStorage.setItem(KEY,s);saveSz=s.length;return}catch(e){}")
rep("function load(){try{const s=localStorage.getItem(KEY);if(s){G=unpackG(JSON.parse(s));saveSz=s.length;return true}}catch(e){}return false}",
    "async function load(){try{let s=localStorage.getItem(KEY);if(s){const z=s.length;if(s.startsWith('TBZ'))s=await unZ(s);G=unpackG(JSON.parse(s));saveSz=z;rawSz=s.length;return true}}catch(e){}return false}")
rep("$('#sLoad').onclick=()=>{if(load())start();","$('#sLoad').onclick=async()=>{if(await load())start();")
rep("Tamanho do jogo salvo: ${Math.round(saveSz/1024)} KB de cerca de 5.000 KB disponíveis no navegador.",
    "Tamanho do jogo salvo: ${Math.round(saveSz/1024)} KB${rawSz>saveSz?` (compactado de ${Math.round(rawSz/1024)} KB)`:''} de cerca de 5.000 KB disponíveis no navegador.")
rep("<li>Libertadores, Sul-Americana, Recopa e Mundial</li>","<li><s>Libertadores, Sul-Americana, Recopa, Intercontinental e Mundial</s> — pronto</li>")
rep("board,tot};","board,tot,mkCont,contView};")
open('/home/user/tb/index.html','w',encoding='utf-8').write(src)
print('ok',len(src))
src=open('/home/user/tb/index.html',encoding='utf-8').read()
rep("['D','Série D e estaduais'],['L',","['D','Série D e estaduais'],['X','Exterior'],['L',")
rep("<span>${esc(C(id).n)}</span></button></td><td class=\"n\"><b>${t.pts}","<span>${esc(C(id).n)} ${flag(id)}</span></button></td><td class=\"n\"><b>${t.pts}")
rep("<div class=\"mu\">${esc(c.uf)} · ${d?'Série '+d:'sem divisão nacional'}","<div class=\"mu\">${c.co?CN[c.co][1]+' '+CN[c.co][0]+' · força-base '+c.base:`${esc(c.uf)} · ${d?'Série '+d:'sem divisão nacional'}`}")
open('/home/user/tb/index.html','w',encoding='utf-8').write(src)
print('ok2',len(src))
