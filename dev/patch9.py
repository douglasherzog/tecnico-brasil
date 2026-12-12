import sys,subprocess
r=subprocess.run(['python3','/home/user/tb/patch8.py'],capture_output=True,text=True)
if r.returncode: sys.exit('patch8 failed '+r.stdout+r.stderr)
src=open('/home/user/tb/index.html',encoding='utf-8').read()
def rep(old,new,cnt=1):
    global src
    n=src.count(old)
    if n!=cnt: sys.exit(f'count {n} != {cnt} for: {old[:120]!r}')
    src=src.replace(old,new)
# países
FL=lambda iso:''.join(chr(0x1F1E6+ord(c)-97) for c in iso)
CT=[('QAT','qa','Catar',68),('UZB','uz','Uzbequistão',70),('IRQ','iq','Iraque',68),('UAE','ae','Emirados Árabes',67),('JOR','jo','Jordânia',68),('OMA','om','Omã',64),('BHR','bh','Bahrein',62),('CHN','cn','China',63),('SYR','sy','Síria',62),('PLE','ps','Palestina',62),('KUW','kw','Kuwait',58),('KGZ','kg','Quirguistão',58),('TJK','tj','Tajiquistão',59),('PRK','kp','Coreia do Norte',60),('THA','th','Tailândia',61),('VIE','vn','Vietnã',61),('IDN','id','Indonésia',62),('SIN','sg','Singapura',52),('YEM','ye','Iêmen',54),('MAS','my','Malásia',60),('IND','in','Índia',56),('LBN','lb','Líbano',58),('HKG','hk','Hong Kong',53),('PHI','ph','Filipinas',53),('TKM','tm','Turcomenistão',55),
('ALG','dz','Argélia',73),('CMR','cm','Camarões',72),('MLI','ml','Mali',71),('GHA','gh','Gana',70),('COD','cd','RD Congo',71),('BFA','bf','Burkina Faso',70),('CPV','cv','Cabo Verde',68),('GUI','gn','Guiné',67),('GAB','ga','Gabão',67),('ZAM','zm','Zâmbia',66),('ANG','ao','Angola',66),('BEN','bj','Benin',65),('UGA','ug','Uganda',66),('EQG','gq','Guiné Equatorial',64),('MOZ','mz','Moçambique',63),('KEN','ke','Quênia',63),('TAN','tz','Tanzânia',62),('MTN','mr','Mauritânia',63),('NAM','na','Namíbia',62),('MAD','mg','Madagascar',62),('SUD','sd','Sudão',61),('LBY','ly','Líbia',63),('GAM','gm','Gâmbia',62),('TOG','tg','Togo',62),('NIG','ne','Níger',61),('CTA','cf','República Centro-Africana',59),('RWA','rw','Ruanda',60),('ZIM','zw','Zimbábue',61),('SLE','sl','Serra Leoa',61),('MWI','mw','Malawi',60),('GNB','gw','Guiné-Bissau',61),('LBR','lr','Libéria',59),('COM','km','Comores',60),('BDI','bi','Burundi',58),('BOT','bw','Botsuana',58),('LES','ls','Lesoto',56),('ETH','et','Etiópia',57),('SSD','ss','Sudão do Sul',54),('CGO','cg','Congo',60),('ESW','sz','Essuatíni',55),('MRI','mu','Maurício',52),('CHA','td','Chade',52),('STP','st','São Tomé e Príncipe',50),('DJI','dj','Djibuti',48),('SOM','so','Somália',47),('ERI','er','Eritreia',47),('SEY','sc','Seicheles',46),
('NCL','nc','Nova Caledônia',52),('TAH','pf','Taiti',48),('FIJ','fj','Fiji',50),('SOL','sb','Ilhas Salomão',50),('VAN','vu','Vanuatu',47),('PNG','pg','Papua-Nova Guiné',46),('SAM','ws','Samoa',40)]
extra={'TNS':71,'RSA':70,'NZL':64}
cn=','.join(f"{c}:['{n}','{FL(i)}']" for c,i,n,_ in CT)
ntr=','.join(f"{c}:{r}" for c,_,_,r in CT)+','+','.join(f"{c}:{r}" for c,r in extra.items())
head=f"Object.assign(CN,{{{cn},OFC:['Oceania','🌏']}});for(const [k,v] of Object.entries({{{ntr}}}))if(NTR[k]==null)NTR[k]=v;\n"
fad=open('/home/user/tb/gen/fa.txt',encoding='utf-8').read()
blk='const FAD=`'+fad+'`;\n'+head+open('/home/user/tb/block9.js',encoding='utf-8').read()
# --- motor de ligas ---
rep("for(const k in LSP){if(G.F[k]||LSP[k].x)continue;","for(const k in LSP){if(G.F[k]||LSP[k].x||LSP[k].own)continue;")
rep("function flSlots(Y,c){for(const k in G.F){const sp=LSP[k];if(sp.x)continue;","function flSlots(Y,c,only){for(const k in G.F){const sp=LSP[k];if(sp.x||only&&!only.includes(k))continue;")
rep("  if(p.t==='rr'){const n=st[p.k].R.length;for(let r=0;r<n;r++){c.push({c:'fl',lg:k,k:p.k,r,d});d+=7}}","  if(p.t==='rr'){const n=st[p.k].R.length;for(let r=0;r<n;r++){c.push({c:'fl',lg:k,k:p.k,r,d});d+=7}}\n  else if(p.t==='sp'){const n=Math.max(...p.g.map(([a,b],i)=>nRounds(b-a,(p.rm||[])[i]||p.r)));for(let r=0;r<n;r++){c.push({c:'fl',lg:k,k:p.k,r,d});d+=7}}")
rep("B.R=B.g.map(g=>rrRounds(g,p.r))","B.R=B.g.map((g,gi)=>rrRounds(g,(p.rm||[])[gi]||p.r))")
rep("const an=rank(S.ann,F.ids);if(sp.ann){","const an=sp.ph.some(p=>p.t==='sp')?flOrder(k):rank(S.ann,F.ids);if(sp.ann){")
rep("  const up=F.rsv.map(i=>[i,C(i).r+rnd(0,6)]).sort((a,b)=>b[1]-a[1]).slice(0,down.length).map(x=>x[0]);",
    "  let upR=[];if(sp.rpoR&&F.rsv.length){const rs=F.rsv.map(i=>[i,C(i).r+rnd(0,6)]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);for(const pos of sp.rpoR){const a=an[pos],r=rs.find(x=>!upR.includes(x));if(!a||!r||down.includes(a)||rs.length-upR.length<=down.length-upR.length)continue;if(qTie(a,r,true,`Repescagem da ${sp.n}`)===r){down.push(a);upR.push(r)}}}\n  const up=[...upR,...F.rsv.filter(i=>!upR.includes(i)).map(i=>[i,C(i).r+rnd(0,6)]).sort((a,b)=>b[1]-a[1]).slice(0,down.length-upR.length).map(x=>x[0])];")
rep("if(mode==='m34')","if(mode==='a26')return[...rr(s,true),...R.slice(0,4)];if(mode==='m34')")
rep("r==='m34'?34:n-1","r==='m34'?34:r==='a26'?26:n-1")
rep("if(p.t==='sp'){const g=p.g[0][1]-p.g[0][0],n=p.r==='d'?2*(g-1):g-1;","if(p.t==='sp'){const n=Math.max(...p.g.map(([a,b],i)=>nRounds(b-a,(p.rm||[])[i]||p.r)));")
rep("for(const pos of sp.rpoR||[]){const a=o[pos],r=rs.find(x=>!upR.includes(x));if(!a||!r||down.includes(a))continue;","for(const pos of sp.rpoR||[]){const a=o[pos],r=rs.find(x=>!upR.includes(x));if(!a||!r||down.includes(a)||rs.length-upR.length<=down.length-upR.length)continue;")
rep("let down=o.slice(-sp.rl);","let down=sp.rl?o.slice(-sp.rl):[];")
rep("ex<=4?'Vaga na Champions League'","ex<=4?(LSP[u.k].reg==='X'?'Vaga na Champions League do continente':'Vaga na Champions League')")
rep("if(G.cont){const ne=mkEU(Y);Object.assign(G.cont,ne)}","if(G.cont){const ne=mkEU(Y);Object.assign(G.cont,ne);if(G.E9)Object.assign(G.cont,mkAF(Y))}")
rep("${sp.x?'Vagas na Champions,","${sp.reg==='X'?'Vagas na Champions League da AFC ou da CAF pela classificação final.':sp.x?'Vagas na Champions,")
rep("LSP[x].x?LSP[x].n:CN","LSP[x].x||LSP[x].own?LSP[x].n:CN")
rep(",...(G.E8?[['eu','Ligas da Europa']]:[])",",...(G.E8?[['eu','Ligas da Europa']]:[]),...(G.E9?[['ax','Ligas da Ásia, África e Oceania']]:[])")
rep("if(ctab==='eu')h=amView('E');","if(ctab==='eu')h=amView('E');if(ctab==='ax')h=amView('X');")
# --- copas ---
rep("if(sp.sw)return swPrep(K,s,cs,sp,s.id);","if(sp.sw)return swPrep(K,s,cs,sp,s.id);if(sp.rg)return rgPrep(K,s,cs,sp,s.id);")
rep("if(sp.sw){if(K)swPost(K,s,cs,sp);return}","if(sp.sw){if(K)swPost(K,s,cs,sp);return}if(sp.rg){if(K)rgPost(K,s,cs,sp);return}")
rep("h+=swTable(K,id);","h+=swTable(K,id)+rgTable(K);")
rep(":'nas oitavas'}",":K.groups.length===4?'nas quartas':'nas oitavas'}")
rep("...byConf('A').slice(0,4),...byConf('F').slice(0,4)","...topPick(byConf('A')).slice(0,4),...topPick(byConf('F')).slice(0,4)")
rep("for(const k of EUC)if(eo[k])G.cont[k]=eo[k]","for(const k of[...EUC,...AFCUP])if(eo[k])G.cont[k]=eo[k]")
rep("if(G.E8){euSlots(Y,c);euCupSlots(Y,c)}","if(G.E8){euSlots(Y,c);euCupSlots(Y,c)}if(G.E9)afCupSlots(Y,c);")
# --- seleções ---
rep("for(const co of[...CMB,...CCF,...UEFA])if(!G.nts[co])","for(const co of[...CMB,...CCF,...UEFA,...(typeof AFC_!=='undefined'?[...AFC_,...CAF_,...OFC_]:[])])if(!G.nts[co])")
rep("ue=ueRound(G.year,s.k);if(el&&CMB.includes(co)||ue&&ue.has(co)){","ue=ueRound(G.year,s.k),af=afRound(G.year,s.k);if(el&&CMB.includes(co)||ue&&ue.has(co)||af&&af.has(co)){")
rep("const ntToursOf=Y=>[euroOf(Y),ntTour(Y)].filter(Boolean);","const ntToursOf=Y=>[euroOf(Y),acOf(Y),anOf(Y),ntTour(Y)].filter(Boolean);")
rep("function tourSlots(Y,c){for(const T of ntToursOf(Y)){","function tourSlots(Y,c,L){for(const T of L||ntToursOf(Y)){")
rep("if(s.k==='g'){if(!S.g){const tm=","if(s.k==='g'){if(!S.g&&T.fg){S.g=T.fg.map(g=>g.slice());S.R=S.g.map(g=>rr(g,false));if(G.nt.me&&T.teams.includes(G.nt.co))news(`${T.n} ${G.year}`,`${ntName(G.nt.co)} está no grupo ${'ABCDEF'[S.g.findIndex(g=>g.includes(G.nt.co))]}.`)}if(!S.g){const tm=")
rep("['ue','Europa (UEFA)']","['ue','Europa (UEFA)'],['af','Ásia, África e Oceania']")
rep(" if(ntTab==='ue')h=`<div>${ueView()}</div>`;"," if(ntTab==='ue')h=`<div>${ueView()}</div>`;if(ntTab==='af')h=`<div>${afView()}</div>`;")
rep("/^(CA|GC|EU)/.test(k)","/^(CA|GC|EU|AC|AN)/.test(k)")
rep("e Eurocopa 2028 no Reino Unido e na Irlanda.</p>","e Eurocopa 2028 no Reino Unido e na Irlanda. Copa da Ásia em janeiro de 2027 e Copa Africana em junho e julho de 2027 (detalhes na aba Ásia, África e Oceania).</p>")
# --- migração e jogo novo ---
rep(" G.v=8}\n"," if(G.v<9){G.cont=G.cont||{};initNTs();const fut=afBoot(true);updateAllR();const rest=G.cal.slice(G.ci).concat(fut);rest.forEach((s,i)=>s.o=i);rest.sort((a,b)=>a.d-b.d||a.o-b.o);G.cal=G.cal.slice(0,G.ci).concat(rest);\n  news('Atualização v0.9 do jogo','Chegaram Ásia, África e Oceania: ligas do Japão, Arábia Saudita, Austrália, Coreia do Sul, China, Egito, Marrocos, África do Sul e a nova OFC Pro League, com as regras de cada uma; Champions League da AFC, Liga dos Campeões e Copa das Confederações da CAF; 92 novas seleções com Copa da Ásia 2027, Copa Africana 2027 e Eliminatórias da Copa de 2030.')}\n G.v=9}\n")
rep("G={v:8,","G={v:9,")
rep("G.cdbEntry=1;G.v=8;","G.cdbEntry=1;G.v=9;")
rep("initNTs();euBoot(false);G.jobs=","initNTs();euBoot(false);afBoot(false);G.jobs=")
rep("<li><s>Europa: ligas, copas da UEFA e seleções</s> — pronto na v0.8</li>","<li><s>Ásia, África e Oceania: ligas, copas e seleções</s> — pronto na v0.9</li><li><s>Europa: ligas, copas da UEFA e seleções</s> — pronto na v0.8</li>")
rep("promote,flOf,userFL,jobAct,euEnd,","promote,flOf,userFL,jobAct,afRound,mkAF,afBoot,euEnd,")
rep('/* ---------- modais ---------- */',blk+'\n/* ---------- modais ---------- */')
open('/home/user/tb/index.html','w',encoding='utf-8').write(src)
print('ok9',len(src))
