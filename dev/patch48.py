import sys,subprocess
r=subprocess.run(['python3','/home/user/tb/patch47.py'],capture_output=True,text=True)
if r.returncode: sys.exit('patch47 failed '+r.stdout+r.stderr)
src=open('/home/user/tb/index.html',encoding='utf-8').read()
def rep(old,new,cnt=1):
    global src
    n=src.count(old)
    if n!=cnt: sys.exit(f'count {n} != {cnt} for: {old[:120]!r}')
    src=src.replace(old,new)
# pausa da lesão: retoma depois da troca mesmo que subDo já tenha zerado injP
rep("M.paused=true;M.injP=1;setTimeout(()=>{if(M&&M.on)subModal(true)},900)","M.paused=true;M.injP=1;M.injW=1;setTimeout(()=>{if(M&&M.on)subModal(true)},900)")
rep("if(!wp&&!injP||(wp&&!injP&&M.injP)){M.paused=false;M.injP=0;spdUI();sched()}","if(!injP&&(!wp||M.injP||M.injW)){M.paused=false;M.injP=0;M.injW=0;spdUI();sched()}else spdUI()")
# relógio: guarda a hora do último minuto e um vigia que religa o relógio se ele morrer sem pausa
rep("function tick(){if(!M)return;stepMin(false);","function tick(){if(!M)return;M.lastT=Date.now();try{stepMin(false)}catch(e){console.error('tick',e)}")
rep("/* ---------- modais ---------- */","""/* v4.7.1: vigia do relógio da partida */
setInterval(()=>{if(!M||!M.on||M.paused||M.lastT==null||M.tk>=M.tot)return;const md=document.querySelector('#modal');if(md&&!md.classList.contains('hide'))return;const lim=((M.hold||0)/lvSf())*1000+((M.q&&M.q.length)?25000:6000);if(Date.now()-M.lastT>lim){M.lastT=Date.now();console.warn('relógio religado');sched()}},2000);
/* ---------- modais ---------- */""")
rep("const TBV='4.7';","const TBV='4.7.1';")
rep("TÉCNICO BRASIL · V4.7","TÉCNICO BRASIL · V4.7.1")
open('/home/user/tb/index.html','w',encoding='utf-8').write(src)
print('ok48',len(src))
