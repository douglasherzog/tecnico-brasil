import sys,subprocess
r=subprocess.run(['python3','/home/user/tb/patch18.py'],capture_output=True,text=True)
if r.returncode: sys.exit('patch18 failed '+r.stdout+r.stderr)
src=open('/home/user/tb/index.html',encoding='utf-8').read()
def rep(old,new,cnt=1):
    global src
    n=src.count(old)
    if n!=cnt: sys.exit(f'count {n} != {cnt} for: {old[:120]!r}')
    src=src.replace(old,new)
blk=open('/home/user/tb/block19.js',encoding='utf-8').read()
css="""body.day{color-scheme:light;--bg:#eef3ee;--pn:#ffffff;--pn2:#e7efe9;--ln:#c8d8cc;--ink:#10251b;--mu:#557263;background:radial-gradient(1200px 500px at 50% -200px,#cfe6d6 0,transparent 70%),var(--bg)}
body.day .nm-card{background:linear-gradient(135deg,color-mix(in srgb,var(--c1) 20%,#ffffff),#ffffff 60%)}
body.day select,body.day input{background:#f6faf7}
body.day nav.tabs button.on,body.day .ctabs button.on,body.day .ctl button.on{background:#10251b;color:#fff;border-color:#10251b}
body.day .toast{background:#10251b;color:#fff}
body.day .sb{color:#fff}
body.day #match{color-scheme:dark;--bg:#0a1912;--pn:#10251b;--pn2:#163224;--ln:#24473a;--ink:#eef6f0;--mu:#9fbcaa;color:var(--ink)}
"""
rep("</style></head><body>",css+"</style></head><body>")
rep('<button class="pri" id="hGo">Continuar ▸</button>','<button class="sm" data-a="tut" title="Guia rápido" aria-label="Guia rápido">?</button><button class="sm" id="hTheme" data-a="theme" title="Modo noturno ou dia" aria-label="Trocar tema">☀️</button>\n   <button class="pri" id="hGo">Continuar ▸</button>')
rep('<div class="card"><div class="ctl" id="mSpd"></div></div>','<div class="card"><div class="ctl" id="mSpd"></div><div class="ctl" style="margin-top:6px"><button class="sm" id="mSnd" data-a="snd">🔊 Som da torcida</button></div></div>')
rep("function say(t,g){M.log.push(t);","function say(t,g){M.log.push(t);sndEv(t,g);")
rep("lvPre();if(M.clT)","sndStart();sndLbl();lvPre();if(M.clT)")
rep("function halftime(){","function halftime(){sndWhistle(2);")
rep("if(a==='mdone'){const res=M.res;M=null;","if(a==='mdone'){sndStop();const res=M.res;M=null;")
rep("return`<div class=\"hero\">${matchCard()}","return`${ntLiveCard()}<div class=\"hero\">${matchCard()}")
rep("nt.res.slice(0,8).map(r=>`<div>${r.o==='V'?","nt.res.slice(0,8).map((r,ix)=>`<div>${r.o==='V'?")
rep("${r.sc&&r.sc.length?` <span class=\"mu\" style=\"font-size:13px\">(${esc(r.sc.join(', '))})</span>`:''}</div>`).join('')","${r.sc&&r.sc.length?` <span class=\"mu\" style=\"font-size:13px\">(${esc(r.sc.join(', '))})</span>`:''} <button class=\"sm\" data-ntlv=\"${ix}\">▶ ao vivo</button></div>`).join('')")
rep(" if(d.stb!=null){"," if(d.tut!=null){tutShow(+d.tut);return}if(d.ntlv!=null){ntLive(+d.ntlv);return}if(d.ntok){if(G.nt.res[0])G.nt.res[0].seen=1;save();render();return}if(d.nls!=null){if(!NL)return;if(+d.nls===0)nlSkip();else{NL.spd=+d.nls;nlSched()}return}\n if(d.stb!=null){")
rep("if(a==='ythup')ythUp();","if(a==='ythup')ythUp();if(a==='tut')tutShow(0);if(a==='theme')themeToggle();if(a==='snd')sndToggle();if(a==='nlclose'){nlEnd(true);closeModal();render()}")
rep("function render(){troSync();","function render(){troSync();if(G.tutPend&&$('#modal').classList.contains('hide')){G.tutPend=0;setTimeout(()=>tutShow(0),300)}")
rep(" G.v=17}"," if(G.v<18){news('Atualização v1.9 do jogo','Acabamento: guia rápido (botão ? no topo), som de torcida e apito nas partidas ao vivo (dá para desligar na tela do jogo), modo dia ou noturno (botão ☀️ no topo) e transmissão ao vivo dos jogos da sua seleção (aba Seleção ou cartão no Início).')}\n G.v=18}")
rep("G={v:17,","G={v:18,tutPend:1,")
rep("G.cdbEntry=1;G.v=17;","G.cdbEntry=1;G.v=18;")
rep("<li><s>Memória: linha do tempo, recordes, hall da fama e melhor do mundo</s> — pronto na v1.8</li>","<li><s>Guia rápido, som de torcida, modo dia/noturno e transmissão das seleções</s> — pronto na v1.9</li><li><s>Memória: linha do tempo, recordes, hall da fama e melhor do mundo</s> — pronto na v1.8</li>")
rep("lvM:()=>M,memAfter,","lvM:()=>M,ntLive,nlSkip,tutShow,themeToggle,nlM:()=>NL,memAfter,")
rep('/* ---------- modais ---------- */',blk+'\nthemeApply();\n/* ---------- modais ---------- */')
open('/home/user/tb/index.html','w',encoding='utf-8').write(src)
print('ok19',len(src))
