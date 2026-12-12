import sys,subprocess
r=subprocess.run(['python3','/home/user/tb/patch34.py'],capture_output=True,text=True)
if r.returncode: sys.exit('patch34 failed '+r.stdout+r.stderr)
src=open('/home/user/tb/index.html',encoding='utf-8').read()
def rep(old,new,cnt=1):
    global src
    n=src.count(old)
    if n!=cnt: sys.exit(f'count {n} != {cnt} for: {old[:120]!r}')
    src=src.replace(old,new)
blk=open('/home/user/tb/block35.js',encoding='utf-8').read()
a=src.index('<style>\n#setup{');b=src.index('</section>',a)+len('</section>')
src=src[:a]+open('/home/user/tb/v35/setup.html',encoding='utf-8').read().rstrip('\n')+src[b:]
rep("function prev(){","function prev0(){")
rep("function start(){migrate();edAuto();$('#setup').classList.add('hide');","function start(){migrate();edAuto();$('#setup').classList.add('hide');hmStop();")
rep("j:!!G.jobless}))","j:!!G.jobless,c1:G.clubs&&G.clubs.USR?G.clubs.USR.c1:'',c2:G.clubs&&G.clubs.USR?G.clubs.USR.c2:'',sh:G.clubs&&G.clubs.USR?G.clubs.USR.sh:'',pat:G.clubs&&G.clubs.USR?G.clubs.USR.pat:0,t:(G.titles||[]).length}))")
rep("slotSel(curSlot());try{","slotSel(curSlot());hmInit();try{")
rep(" G.v=33}"," if(G.v<34){news('Atualização v3.5 do jogo','Visual novo: abertura com estádio iluminado, refletores, sinalizadores e papel picado, e uma tela inicial nova com as suas carreiras salvas para continuar com um toque e a camisa do clube ao lado do escudo na hora de fundar.')}\n G.v=34}")
rep("G={v:33,","G={v:34,")
rep("G.cdbEntry=1;G.v=33;","G.cdbEntry=1;G.v=34;")
rep("<li><s>Compartilhar:","<li><s>Abertura e tela inicial novas: estádio iluminado e carreiras salvas com um toque</s> — pronto na v3.5</li><li><s>Compartilhar:")
rep("lvM:()=>M,","lvM:()=>M,hmEnter,hmSlots,HM,hmDraw,")
rep('/* ---------- modais ---------- */',blk+'\n/* ---------- modais ---------- */')
open('/home/user/tb/index.html','w',encoding='utf-8').write(src)
print('ok35',len(src))
