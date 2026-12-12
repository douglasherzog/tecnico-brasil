import sys,subprocess
r=subprocess.run(['python3','/home/user/tb/patch11.py'],capture_output=True,text=True)
if r.returncode: sys.exit('patch11 failed '+r.stdout+r.stderr)
src=open('/home/user/tb/index.html',encoding='utf-8').read()
def rep(old,new,cnt=1):
    global src
    n=src.count(old)
    if n!=cnt: sys.exit(f'count {n} != {cnt} for: {old[:120]!r}')
    src=src.replace(old,new)
blk=open('/home/user/tb/block12.js',encoding='utf-8').read()
rep("att=Math.round(base*big*(.6+G.conf/160)*rnd(.85,1.15))","att=Math.round(base*big*(.45+G.conf/320+fanOf()/160)*rnd(.85,1.15))")
rep(" if(G.conf<=8&&!G.jobless&&!G.fireAt){G.fireAt=1;"," pressAfter(f);lockerTick();\n if(G.conf<=8&&!G.jobless&&!G.fireAt){G.fireAt=1;")
rep(" if(d.ht){doTalk(+d.ht);return}"," if(d.ht){doTalk(+d.ht);return}\n if(d.pq!=null){pressAns(+d.pq);return}if(d.tk!=null){talkAns(+d.tk);return}if(d.tm!=null){meetAns(+d.tm);return}")
rep(" if(a==='quick')quickPlay();"," if(a==='quick')quickPlay();\n if(a==='meet')meetModal();")
rep("m.done=yes?'Aceito':'Recusado';","if(a.k==='talk'){talkModal(m);return}m.done=yes?'Aceito':'Recusado';")
rep("`<div class=\"btns\"><button class=\"pri sm\" data-m=\"${m.id}\" data-y=\"1\">Aceitar</button><button class=\"sm\" data-m=\"${m.id}\" data-y=\"0\">Recusar</button></div>`",
    "(m.act.k==='talk'?`<div class=\"btns\"><button class=\"pri sm\" data-m=\"${m.id}\" data-y=\"1\">Conversar</button></div>`:`<div class=\"btns\"><button class=\"pri sm\" data-m=\"${m.id}\" data-y=\"1\">Aceitar</button><button class=\"sm\" data-m=\"${m.id}\" data-y=\"0\">Recusar</button></div>`)")
rep("const uf=runSlot(s);if(uf){G.pend=true;save();render();return}","const uf=runSlot(s);if(uf){G.pend=true;pressPre();save();render();return}")
rep('<div class="stat"><b id="hConfT"></b><div class="meter"><i id="hConf"></i></div><span>confiança da diretoria</span></div>',
    '<div class="stat"><b id="hConfT"></b><div class="meter"><i id="hConf"></i></div><span>confiança da diretoria</span></div>\n   <div class="stat"><b id="hFanT"></b><span>torcida</span></div>')
rep("$('#hConf').style.background=cfv<30?'var(--bad)':cfv<55?'var(--warn)':'var(--ok)';",
    "$('#hConf').style.background=cfv<30?'var(--bad)':cfv<55?'var(--warn)':'var(--ok)';{const fv=fanOf();$('#hFanT').textContent=G.jobless?'—':Math.round(fv)+'%';$('#hFanT').className=G.jobless?'':fv<30?'bad':''}if(G.press&&!M&&!G.jobless)setTimeout(pressOpen,350);")
rep('<h3 style="font-size:24px">Elenco (${sq.length})</h3><span class="mu">','<h3 style="font-size:24px">Elenco (${sq.length})</h3><button class="sm" data-a="meet">Reunião com o elenco</button><span class="mu">')
rep("function closeModal(){$('#modal').classList.add('hide')}","function closeModal(){$('#modal').classList.add('hide');if(G&&G.press&&!M&&!G.jobless)setTimeout(pressOpen,350)}")
rep(" G.v=10}"," if(G.v<11){G.fan=G.fan??60;news('Atualização v1.2 do jogo','Chegaram as entrevistas coletivas (suas respostas mexem com o moral do elenco, a diretoria e a torcida), o termômetro da torcida no topo da tela, conversas com jogadores insatisfeitos e a reunião com o elenco (aba Elenco).')}\n G.v=11}")
rep("G={v:10,","G={v:11,fan:60,")
rep("G.cdbEntry=1;G.v=10;","G.cdbEntry=1;G.v=11;")
rep("<li><s>Partida ao vivo com lances detalhados e estatísticas</s> — pronto na v1.1</li>","<li><s>Imprensa, torcida e vestiário</s> — pronto na v1.2</li><li><s>Partida ao vivo com lances detalhados e estatísticas</s> — pronto na v1.1</li>")
rep("promote,flOf,userFL,jobAct,lvM:()=>M,","promote,flOf,userFL,jobAct,lvM:()=>M,pressOpen,pressAns,lockerTick,talkAns,meetModal,meetAns,fanOf,")
rep('/* ---------- modais ---------- */',blk+'\n/* ---------- modais ---------- */')
open('/home/user/tb/index.html','w',encoding='utf-8').write(src)
print('ok12',len(src))
