import sys,subprocess
r=subprocess.run(['python3','/home/user/tb/patch39.py'],capture_output=True,text=True)
if r.returncode: sys.exit('patch39 failed '+r.stdout+r.stderr)
src=open('/home/user/tb/index.html',encoding='utf-8').read()
def rep(old,new,cnt=1):
    global src
    n=src.count(old)
    if n!=cnt: sys.exit(f'count {n} != {cnt} for: {old[:120]!r}')
    src=src.replace(old,new)
blk=open('/home/user/tb/block40.js',encoding='utf-8').read()
for a in ['lvFiller','lvChance','lvGoal','lvGoalOut','mBeat','draw0','goalFx']:
    rep(f"function {a}(",f"function {a}{'0' if a in ('mBeat','goalFx') else ('0' if a=='draw0' else '1')}(")
rep("const TBV='3.9';","const TBV='4.0';")
rep("TÉCNICO BRASIL · V3.9","TÉCNICO BRASIL · V4.0")
rep(" G.v=38}"," if(G.v<39){news('Atualização v4.0 do jogo','Partida mais real: faltas com barreira e spray, escanteios com a área cheia, laterais, tiros de meta, pênaltis com o time fora da área, e dribles como caneta, chapéu, meia-lua, elástico, carretilha e roleta. Os jogadores se movem de verdade pelo campo, com juiz, bandeirinhas, rede balançando e a bola subindo nos lançamentos.')}\n G.v=39}")
rep("G={v:38,","G={v:39,")
rep("G.cdbEntry=1;G.v=38;","G.cdbEntry=1;G.v=39;")
rep("<li><s>Save na nuvem sem sobrescrever:","<li><s>Partida mais real: bola parada encenada, dribles e campo com jogadores se movendo</s> — pronto na v4.0</li><li><s>Save na nuvem sem sobrescrever:")
rep("lvM:()=>M,","lvM:()=>M,lvFKScene,lvCornerScene,lvPenScene,lvSkill,lvThrowScene,lvGKScene,")
rep('/* ---------- modais ---------- */',blk+'\n/* ---------- modais ---------- */')
open('/home/user/tb/index.html','w',encoding='utf-8').write(src)
print('ok40',len(src))
