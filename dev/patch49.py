import sys,subprocess
r=subprocess.run(['python3','/home/user/tb/patch48.py'],capture_output=True,text=True)
if r.returncode: sys.exit('patch48 failed '+r.stdout+r.stderr)
src=open('/home/user/tb/index.html',encoding='utf-8').read()
def rep(old,new,cnt=1):
    global src
    n=src.count(old)
    if n!=cnt: sys.exit(f'count {n} != {cnt} for: {old[:120]!r}')
    src=src.replace(old,new)
# quem está com a bola depois de cada batida (para a cobrança ser do mesmo jogador / mesmo time)
rep("if(b.addLay)M.lay=Object.assign({},M.lay||{},b.addLay);","M.prevWho=M.curWho;M.curWho=b.dr||b.who||(b.i!=null&&b.s?scK(b.s,b.i):null);if(b.addLay)M.lay=Object.assign({},M.lay||{},b.addLay);")
rep("if(!b.st&&!b.jump&&!b.rep&&tx!=null&&M.pp&&!M.free1&&!b.dr){const mvd=Math.hypot(tx-M.ball.x,ty-M.ball.y);if(mvd>1.5){",
    "if(!b.st&&!b.jump&&!b.rep&&tx!=null&&M.pp&&!M.free1&&!b.dr){const mvd=Math.hypot(tx-M.ball.x,ty-M.ball.y),stay=mvd<=1.5&&b.who&&!b.fly&&!b.kick;if(mvd>1.5||stay){")
rep("const kk=b.by||(b.who&&b.who!==b.dr?b.who:null);let kp=kk?pts.find(p=>p.k===kk):null;if(!kp||Math.hypot(kp.x-M.ball.x,kp.y-M.ball.y)>4){let bd=1e9;kp=null;for(const p of pts){if(p.down)continue;",
    "const k1=b.by||(b.who&&b.who!==b.dr?b.who:null),kk=k1||(M.prevWho&&M.prevWho!==b.dr?M.prevWho:null),lim=b.by||stay?99:k1?4:14;let kp=kk?pts.find(p=>p.k===kk&&!p.down):null;const tm=b.s?(b.s==='u'?1:0):(b.by||!k1)&&kk?(kk[0]==='u'?1:0):null;if(!kp||Math.hypot(kp.x-M.ball.x,kp.y-M.ball.y)>lim){let bd=1e9;kp=null;for(const p of pts){if(p.down||(tm!=null&&p.u!==tm))continue;")
rep("if(b.s)M.pos=b.s;else if(tx!=null)M.pos=tx>=50?'u':'o';","if(b.s)M.pos=b.s;else if(M.curWho)M.pos=M.curWho[0]==='u'?'u':'o';else if(tx!=null)M.pos=tx>=50?'u':'o';")
rep("const TBV='4.7.1';","const TBV='4.7.2';")
rep("TÉCNICO BRASIL · V4.7.1","TÉCNICO BRASIL · V4.7.2")
open('/home/user/tb/index.html','w',encoding='utf-8').write(src)
print('ok49',len(src))
