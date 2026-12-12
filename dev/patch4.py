import sys
src=open('/home/user/tb/v3.html',encoding='utf-8').read()
def rep(old,new,cnt=1):
    global src
    n=src.count(old)
    if n!=cnt: sys.exit(f'count {n} != {cnt} for: {old[:100]!r}')
    src=src.replace(old,new)
NEW='''RBA|Rio Branco-AC|AC|#d00000|#ffffff|46
GAL|Galvez|AC|#0057b8|#ffffff|45
TRM|Trem|AP|#d00000|#ffffff|44
YAP|Ypiranga-AP|AP|#f6c700|#00843d|43
SRR|São Raimundo-RR|RR|#0057b8|#ffffff|44
GAS|GAS|RR|#00843d|#ffffff|43
PVE|Porto Velho|RO|#0057b8|#d00000|45
GPR|Guaporé|RO|#00843d|#ffffff|43
TUN|Tuna Luso|PA|#00843d|#d00000|47
CTL|Castanhal|PA|#d00000|#ffffff|45
MNU|Manauara|AM|#0057b8|#ffffff|46
PSO|Princesa do Solimões|AM|#d00000|#ffffff|44
ARA|Araguaína|TO|#0057b8|#ffffff|44
TOC|Tocantinópolis|TO|#d00000|#ffffff|43
FLP|Fluminense-PI|PI|#7a1e3a|#00843d|45
PNB|Parnahyba|PI|#151515|#ffffff|44
RVR|River-PI|PI|#d00000|#151515|45
IAP|IAPE|MA|#0057b8|#ffffff|44
BFS|Bahia de Feira|BA|#0057b8|#d00000|47
AMR|América-RN|RN|#d00000|#ffffff|49
POT|Potiguar|RN|#d00000|#ffffff|46
LAG|Laguna|RN|#0057b8|#ffffff|43
SCZ|Santa Cruz|PE|#d00000|#151515|53
MAG|Maguary|PE|#0057b8|#ffffff|45
AFO|Afogados|PE|#0057b8|#ffffff|44
CMP|Campinense|PB|#d00000|#151515|48
SBR|Serra Branca|PB|#0057b8|#ffffff|43
IGU|Iguatu|CE|#0057b8|#ffffff|45
MRN|Maracanã|CE|#0057b8|#ffffff|45
HOR|Horizonte|CE|#d00000|#ffffff|44
LGT|Lagarto|SE|#0057b8|#ffffff|45
CSE|CSE|AL|#0057b8|#ffffff|45
CRA|CRAC|GO|#0057b8|#ffffff|46
GNA|Goiânia|GO|#151515|#ffffff|44
CEI|Ceilândia|DF|#151515|#ffffff|45
RBR|Real Brasília|DF|#0057b8|#ffffff|45
MIX|Mixto|MT|#151515|#ffffff|45
URO|União Rondonópolis|MT|#d00000|#ffffff|45
LUV|Luverdense|MT|#00843d|#ffffff|46
OMS|Operário-MS|MS|#151515|#ffffff|45
CRC|Costa Rica-MS|MS|#0057b8|#ffffff|44
RIB|Rio Branco-ES|ES|#151515|#ffffff|45
VES|Vitória-ES|ES|#0057b8|#ffffff|45
PVT|Porto Vitória|ES|#0057b8|#f6c700|44
IPA|Ipatinga|MG|#0057b8|#ffffff|47
PAS|Pouso Alegre|MG|#d00000|#151515|46
CAL|Caldense|MG|#00843d|#ffffff|46
BOA|Boavista|RJ|#00843d|#ffffff|47
SAQ|Sampaio Corrêa-RJ|RJ|#00843d|#ffffff|44
PRJ|Portuguesa-RJ|RJ|#d00000|#00843d|46
VEL|Velo Clube|SP|#00843d|#d00000|47
XVP|XV de Piracicaba|SP|#151515|#ffffff|48
ILI|Inter de Limeira|SP|#151515|#ffffff|49
SJC|São José-SP|SP|#0057b8|#f6c700|46
PRI|Primavera|SP|#f6c700|#151515|47
MGA|Maringá|PR|#151515|#ffffff|50
PRN|Paraná Clube|PR|#0057b8|#d00000|50
CCD|Concórdia|SC|#00843d|#ffffff|45'''
ids=[l.split('|')[0] for l in NEW.split('\n')]
import re
old_ids=re.findall(r'^([A-Z]{3})\|',src,re.M)
dup=set(ids)&set(old_ids)
assert not dup and len(set(ids))==len(ids), dup
rep("MAD|Madureira|RJ|#f6c700|#0057b8|50`;","MAD|Madureira|RJ|#f6c700|#0057b8|50\n"+NEW+"`;")

# economia
rep("const psal=p=>Math.round((pval(p)*.025+1500)/100)*100;","const psal=p=>Math.round((pval(p)*.06+4000)/100)*100;")
rep("const sp={A:4e6,B:8e5,C:2.5e5,D:9e4}[div]||5e4,tv={A:6e6,B:1.2e6,C:1e5,D:0}[div]||0,","const sp={A:2e6,B:4e5,C:1.5e5,D:9e4}[div]||5e4,tv={A:3e6,B:6e5,C:1e5,D:0}[div]||0,")
rep("const base={A:30000,B:12000,C:5000,D:2500}[G.div]||1500,","const base={A:25000,B:9000,C:3500,D:2500}[G.div]||1500,")
rep("price={A:60,B:40,C:30,D:20}[G.div]||15;","price={A:40,B:25,C:20,D:15}[G.div]||12;")
rep("const CDBP={1:400000,2:830000,3:1100000,4:1500000,5:2000000,6:3000000,7:4500000,8:9000000,9:20000000};","const CDBP={1:400000,2:830000,3:950000,4:1070000,5:2000000,6:3000000,7:4000000,8:9000000,9:34000000};")

# legados + novos handlers
rep("H.cdb={prep(s){const k=G.cdb;if(!k.alive||k.entry>s.ph)return[];","H.cdb0={prep(s){const k=G.cdb;if(!k.alive||k.entry>s.ph)return[];")
rep("H.sd={prep(s){const k=G.sd;if(!k)return[];","H.sd0={prep(s){const k=G.sd;if(!k)return[];")
rep("function runSlot(s,ures){const h=H[s.c];","function runSlot(s,ures){const h=s.c==='sd'&&!(G.sd&&G.sd.v4)?H.sd0:s.c==='cdb'&&!G.cdb.v4?H.cdb0:H[s.c];")
blk=open('/home/user/tb/block4.js',encoding='utf-8').read()
rep("/* ---------- motor de avanço ---------- */",blk+"\n/* ---------- motor de avanço ---------- */")

# temporada
rep(" G.sd=G.div==='D'?{grp:G.dgrp.slice(),rounds:rr(G.dgrp,true),tab:{},alive:true,reached:1,mode:'ko',ph:2,faced:[]}:null;\n G.cdb={entry:G.cdbEntry,alive:G.cdbEntry>0,reached:0,faced:[]};",
    " G.sd=mkSD();G.cdb=mkCDB();")
rep("[[1,0,2,18],[2,0,3,11],[3,0,4,22],[4,0,5,13],[5,1,6,3],[5,2,6,10],[6,1,7,29],[6,2,8,5],[7,1,8,26],[7,2,9,2],[8,1,11,4],[8,2,11,11],[9,0,12,9]].forEach(([ph,leg,m,d])=>c.push({c:'cdb',ph,leg,d:wed(m,d)}));",
    "[[1,0,2,18],[2,0,2,25],[3,0,3,11],[4,0,3,18],[5,1,4,22],[5,2,5,13],[6,1,7,29],[6,2,8,5],[7,1,8,26],[7,2,9,2],[8,1,10,28],[8,2,11,4],[9,0,12,6]].forEach(([ph,leg,m,d])=>c.push({c:'cdb',ph,leg,d:ph===9?onDow(dt(Y,m,d),0):wed(m,d)}));")
rep(" const sd=G.sd,userUp=sd&&sd.promoted;const dUp=userUp?['USR']:[];\n const cand=G.dpool.slice()",
    " const sd=G.sd,userUp=sd&&sd.promoted;const dUp=sd&&sd.v4&&sd.up.length?sd.up.slice(0,6):userUp?['USR']:[];\n const cand=G.dpool.filter(i=>!dUp.includes(i))")
rep(" G.cdbEntry=nd==='A'?5:nd==='B'?4:nd==='C'?3:sd&&sd.champ?3:(e1.rank.indexOf('USR')>-1&&e1.rank.indexOf('USR')<4)?2:0;",
    " G.prevCh={C:Cc.champ||null,D:sd&&sd.v4?sd.champId||null:null};\n G.cdbEntry=nd==='A'?5:(sd&&sd.champ)||Cc.champ==='USR'?3:nd==='B'||nd==='C'?2:(e1.rank.indexOf('USR')>-1&&e1.rank.indexOf('USR')<4)?1:0;")

# migração
rep(" G.v=3}"," if(G.v<4){addClubsV4();for(const p of squad())p.sal=Math.max(p.sal,psal(p));updateAllR();news('Atualização v0.4 do jogo','A Copa do Brasil e a Série D agora são disputadas por inteiro, com 126 e 96 clubes. Salários e receitas ficaram mais realistas: o caixa vai exigir mais cuidado.')}\n G.v=4}")
rep("G={v:3,tr:defTr()","G={v:4,tr:defTr()")
rep("G.cdbEntry=2;G.v=3;","G.cdbEntry=1;G.v=4;")

# telas
rep("...(G.sd?[['sd','Série D']]:[])","['sd','Série D']")
rep(""" if(ctab==='sd'){const k=G.sd;h=`<h3 class="cond" style="font-size:20px">Seu grupo</h3>${tableHTML(k.tab,k.grp,i=>i<4?' ✓':'')}""",
""" if(ctab==='sd'){const k=G.sd||{grp:[],tab:{}},cur=k.T&&k.T[k.tag];h=`${k.grp.length?`<h3 class="cond" style="font-size:20px">Seu grupo</h3>${tableHTML(k.tab,k.grp,i=>i<4?' ✓':'')}`:'<p class="mu">Seu clube não disputa a Série D neste ano, mas ela é toda simulada: os 6 que sobem vêm daqui.</p>'}
  ${cur&&cur.length?`<h3 class="cond" style="font-size:20px;margin-top:12px">${SDN[k.tag]}</h3><div class="bracket">${cur.map(tieTxt).join('')}</div>`:''}${k.up&&k.up.length?`<p><b>Acessos:</b> ${k.up.map(i=>esc(C(i).n)).join(', ')}${k.champId?` · 🏆 ${esc(C(k.champId).n)}`:''}</p>`:''}
  ${(k.groups||[]).length?`<details style="margin-top:10px"><summary class="cond" style="font-size:20px;cursor:pointer">Todos os 16 grupos</summary><div class="stg" style="margin-top:8px">${k.groups.map((g,i)=>`<div><h3 class="cond" style="font-size:18px">Grupo ${i+1}</h3>${tableHTML(k.tab,g,j=>j<4?' ✓':'')}</div>`).join('')}</div></details>`:''}""")
rep("""<p><b>Situação:</b> ${k.champ?'Campeão!':k.promoted?'Acesso garantido':k.alive?(k.gd?'vivo no mata-mata':'fase de grupos'):'eliminado'} · fase alcançada: ${k.reached}ª</p>`}""",
"""${k.grp.length?`<p><b>Situação:</b> ${k.champ?'Campeão!':k.promoted?'Acesso garantido':k.alive?(k.mode==='g'?'fase de grupos':'vivo no mata-mata'):'eliminado'} · fase alcançada: ${k.reached}ª</p>`:''}`}""")
rep("""  <p class="mu" style="font-size:14px">126 clubes, 9 fases. As quatro primeiras são em jogo único; da 5ª fase (quando entram os 20 da Série A) até a semifinal, ida e volta; final em jogo único. Cotas por fase pagas ao entrar (valores aproximados).</p>""",
"""  ${k.ties&&k.ties.length?`<h3 class="cond" style="font-size:20px">${PHN[k.cur]||''} · ${k.ties.length} confrontos</h3><div class="bracket" style="max-height:420px;overflow:auto">${k.ties.slice().sort((a,b)=>(b.h==='USR'||b.a==='USR')-(a.h==='USR'||a.a==='USR')).map(tieTxt).join('')}</div>`:''}${k.champId?`<p>🏆 Campeão: <b>${esc(C(k.champId).n)}</b> · vice: ${esc(C(k.vice).n)}</p>`:''}
  <p class="mu" style="font-size:14px">Regras de 2026: 126 clubes. 1ª fase com 28 clubes; na 2ª entram mais 74 (inclusive a Série B); na 3ª, os campeões da Série C, Série D, Copa Verde e Copa do Nordeste. Até a 4ª fase é jogo único na casa do mais bem ranqueado, com pênaltis se empatar. Na 5ª fase entram os 20 da Série A; dali até a semifinal é ida e volta. Final única em Brasília. Cotas da CBF por fase, e o campeão leva R$ 78 milhões.</p>""")
rep("${['CB','D'].includes(scp)?`<p class=\"mu\" style=\"font-size:14px;margin-top:0\">Nesta versão só contam os jogos simulados: ${scp==='CB'?'os confrontos do seu clube':'o seu grupo e o seu mata-mata'}.</p>`:''}","")
rep("<li><s>Elencos de todos os clubes, estatísticas, artilharia e prêmios</s> — pronto</li>","<li><s>Elencos de todos os clubes, estatísticas, artilharia e prêmios</s> — pronto</li><li><s>Copa do Brasil e Série D completas, economia ajustada</s> — pronto</li>")
rep(".bracket div{display:flex;",".bracket div.me{outline:2px solid var(--ac)}.bracket div{display:flex;")
open('/home/user/tb/index.html','w',encoding='utf-8').write(src)
print('ok')
