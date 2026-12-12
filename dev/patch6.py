import sys,re
src=open('/home/user/tb/v5.html',encoding='utf-8').read()
def rep(old,new,cnt=1):
    global src
    n=src.count(old)
    if n!=cnt: sys.exit(f'count {n} != {cnt} for: {old[:100]!r}')
    src=src.replace(old,new)
blk=open('/home/user/tb/block6.js',encoding='utf-8').read()
rep('/* ---------- modais ---------- */',blk+'\n/* ---------- modais ---------- */')
# endSeason
i=src.find('function endSeason(){');j=src.find('/* ---------- mercado e diretoria',i)
src=src[:i]+open('/home/user/tb/endseason6.js',encoding='utf-8').read()+'\n'+src[j:]
# newSeason
rep(" if(G.clubs.RIV)contSlots(Y,c);\n"," if(G.clubs.RIV)contSlots(Y,c);ntSlots(Y,c);\n")
rep(""" const tier=G.lg.A1.includes('USR')?'A1':'A2';
 G.obj={est:tier==='A1'?'Escapar do rebaixamento no Gauchão':'Subir para a Série A1 do Gauchão',""",""" const tier=estTier();if(G.jobless){G.obj={est:'Sem clube no momento',lg:'Esperar uma boa proposta'};return}
 G.obj={est:tier==='A1'?'Escapar do rebaixamento no Gauchão':tier==='A2'?'Subir para a Série A1 do Gauchão':'Sem estadual no jogo (por enquanto só o Gauchão)',""")
rep(" G.cash+=tier==='A1'?600000:150000;"," G.cash+=tier==='A1'?600000:tier==='A2'?150000:({A:2e6,B:6e5,C:3e5,D:15e4}[G.div]||1e5);")
# header
rep("${G.coach} · ${wd(G.day)} ${fd(G.day)}/${yr(G.day)} · ${G.div?'Série '+G.div:'Sem divisão nacional'} · ${G.lg.A1.includes('USR')?'Gauchão A1':'Gauchão A2'}`;",
    "${G.coach} (rep. ${Math.round(G.rep||0)}) · ${wd(G.day)} ${fd(G.day)}/${yr(G.day)}${G.jobless?(G.nt&&G.nt.me?' · Seleção Brasileira':' · sem clube'):` · ${G.div?'Série '+G.div:'Sem divisão nacional'}${estTier()?' · Gauchão '+estTier():''}`}`;")
rep("$('#hCash').textContent=money(G.cash);","$('#hCash').textContent=G.jobless?'—':money(G.cash);")
# comps
rep("V.comps=()=>{const tier=G.lg.A1.includes('USR')?'A1':'A2',e=G.est[tier];const tabs=[['est',EST[tier]],","V.comps=()=>{const tier=estTier()||'A1',e=G.est[tier];const tabs=[['est',EST[tier]],")
# monthly
rep("function monthly(m){const div=G.div,mo=((m-1)%12)+1;\n","function monthly(m){const div=G.div,mo=((m-1)%12)+1;\n if(!G.jobless){\n")
rep("if(G.fin.length>24)G.fin.shift();\n","if(G.fin.length>24)G.fin.shift();}\n")
rep(" if(G.cash<-500000){G.conf-=6;mail('Presidente Osvaldo Kunz','Caixa no vermelho',`Estamos com ${money(G.cash)}. Precisamos vender alguém ou cortar salários.`)}}",
    " if(!G.jobless&&G.cash<-500000){G.conf-=6;mail(presN(),'Caixa no vermelho',`Estamos com ${money(G.cash)}. Precisamos vender alguém ou cortar salários.`)}\n careerMonthly(mo)}")
# advance stop + fireAt
rep("const uf=runSlot(s);if(uf){G.pend=true;save();render();return}G.ci++}}","const uf=runSlot(s);if(uf){G.pend=true;save();render();return}G.ci++;if(G.stopAdv){G.stopAdv=0;save();render();return}}}")
rep("function finishUser(res){const s=G.cal[G.ci];G.pend=false;runSlot(s,res);G.ci++;save();advance()}","function finishUser(res){const s=G.cal[G.ci];G.pend=false;runSlot(s,res);G.ci++;if(G.fireAt){G.fireAt=0;fireUser();save();return}save();advance()}")
rep("if(G.conf<=8&&!G.over){G.over=true;mail('Presidente Osvaldo Kunz','Desligamento','Professor, os resultados não vieram. A diretoria decidiu encerrar o seu ciclo. Obrigado por tudo.')}}",
    "if(G.conf<=8&&!G.jobless&&!G.fireAt){G.fireAt=1;mail(presN(),'Desligamento','Professor, os resultados não vieram. A diretoria decidiu encerrar o seu ciclo. Obrigado por tudo.')}}")
# act
rep("function act(mid,yes){const m=G.inbox.find(x=>x.id===mid);if(!m||!m.act||m.done)return;const a=m.act,p=P(a.pid);m.done=yes?'Aceito':'Recusado';",
    "function act(mid,yes){const m=G.inbox.find(x=>x.id===mid);if(!m||!m.act||m.done)return;const a=m.act,p=P(a.pid);if(a.k==='job'||a.k==='nt'){jobAct(m,yes);save();render();return}if(G.jobless){m.done='Você não comanda mais o clube';save();render();return}m.done=yes?'Aceito':'Recusado';")
# nationality
rep("mkAtt(p);p.val=pval(p);p.sal=psal(p);return p}","if(club&&G.clubs[club]&&G.clubs[club].co)p.na=G.clubs[club].co;mkAtt(p);p.val=pval(p);p.sal=psal(p);return p}")
rep("for(const k of['hi','s','h','sus','ya','loanFrom','loanOwner','sc','g','j','inj'])","for(const k of['hi','s','h','sus','ya','loanFrom','loanOwner','sc','g','j','inj','na','cap','gs'])")
# migrate
rep(" G.v=5}\n"," if(G.v<6){for(const p of G.pl){const c=p.club&&G.clubs[p.club];if(c&&c.co)p.na=c.co}G.fid='U01';C('USR').pres='Presidente Osvaldo Kunz';G.jobs=[{id:'U01',n:C('USR').n,y0:2027}];C('USR').oid='U01';\n  G.rep=clamp(10+G.titles.length*4+({A:40,B:28,C:18,D:6}[G.div]||0),0,100);initCoaches();G.cal.push(...(()=>{const c=[];ntSlots(G.year,c);return c.filter(s=>s.d>=G.day)})());{const rest=G.cal.slice(G.ci);rest.forEach((s,i)=>s.o=i);rest.sort((a,b)=>a.d-b.d||a.o-b.o);G.cal=G.cal.slice(0,G.ci).concat(rest)}\n  news('Atualização v0.6 do jogo','Carreira livre: agora você tem reputação, os clubes demitem técnicos e fazem propostas, dá para pedir demissão e ser demitido sem acabar o jogo, e a CBF pode chamar você para a Seleção Brasileira (aba Seleção).');if(G.over){G.over=false;G.v=6;fireUser()}}\n G.v=6}\n")
rep("G={v:5,","G={v:6,rep:10,fid:'U01',")
rep("G.cdbEntry=1;G.v=5;G.aw=[];G.tx=[];initClubs();initForeign();initHolders();","G.cdbEntry=1;G.v=6;G.aw=[];G.tx=[];initClubs();initForeign();initHolders();G.clubs.USR.pres='Presidente Osvaldo Kunz';G.clubs.USR.oid='U01';initCoaches();G.jobs=[{id:'U01',n:o.name,y0:2027}];")
# tabs
rep("['mercado','Mercado'],['caixa','Caixa de entrada'],['clube','Clube']];","['mercado','Mercado'],['selecao','Seleção'],['caixa','Caixa de entrada'],['clube','Clube']];")
rep("($('#view').innerHTML=(V[G.tab]||V.inicio)());","($('#view').innerHTML=(G.jobless&&['elenco','tatica','treino','mercado'].includes(G.tab)?()=>`<div class=\"card\"><h3 style=\"font-size:24px\">Sem clube no momento</h3><p class=\"mu\">Esta parte volta quando você assumir um clube. Veja as vagas na aba Clube e as propostas na Caixa de entrada.</p></div>`:V[G.tab]||V.inicio)());")
rep("function matchCard(){const f=curUF();\n","function matchCard(){const f=curUF();if(G.jobless)return joblessCard();\n")
rep("V.clube=()=>{const f=(G.fin||[]).slice(-6);return`<div class=\"hero\"><div class=\"card grid\">","V.clube=()=>{const f=(G.fin||[]).slice(-6);return`${careerCard()}<div class=\"hero\"><div class=\"card grid\">")
rep(" const a=d.a;if(!a)return;\n"," if(d.ap){applyJob(d.ap);return}if(d.ntc){ntToggle(d.ntc,1);return}if(d.ntx){ntToggle(d.ntx,0);return}\n const a=d.a;if(!a)return;if(careerAct(a))return;\n")
rep("function autoXI(){","function autoXI(){if(G.jobless)return;")
rep("<li>Mais 7 países com ligas e regras próprias</li><li>Carreira: propostas de outros clubes, divisões e países</li>","<li><s>Carreira livre: reputação, propostas, demissão e Seleção Brasileira</s> — pronto</li><li>Américas: ligas, copas e seleções (Eliminatórias, Copa América, Copa Ouro)</li><li>Europa, Ásia, África e Oceania com ligas e copas reais</li><li>Copa do Mundo com 48 seleções</li>")
rep("board,tot,mkCont,contView};","board,tot,mkCont,contView,takeJob,leaveJob,openVac,careerEnd};")
open('/home/user/tb/index.html','w',encoding='utf-8').write(src)
print('ok',len(src))
src=open('/home/user/tb/index.html',encoding='utf-8').read()
rep("$('#hConfT').textContent=Math.round(G.conf)+'%';$('#hConf').style.width=G.conf+'%';$('#hConf').style.background=G.conf<30?'var(--bad)':G.conf<55?'var(--warn)':'var(--ok)';",
    "const cfv=G.jobless&&G.nt&&G.nt.me?G.nt.cf:G.conf;$('#hConfT').textContent=Math.round(cfv)+'%';$('#hConf').style.width=cfv+'%';$('#hConf').style.background=cfv<30?'var(--bad)':cfv<55?'var(--warn)':'var(--ok)';")
open('/home/user/tb/index.html','w',encoding='utf-8').write(src)
print('ok3')
src=open('/home/user/tb/index.html',encoding='utf-8').read()
rep("const r=G.res.find(x=>x.h==='USR'||x.a==='USR');toast(","const r=G.res[0];if(r)toast(")
open('/home/user/tb/index.html','w',encoding='utf-8').write(src)
print('ok4')
