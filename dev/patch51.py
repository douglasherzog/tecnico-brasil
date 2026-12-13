import sys,subprocess
r=subprocess.run(['python3','/home/user/tb/patch50.py'],capture_output=True,text=True)
if r.returncode: sys.exit('patch50 failed '+r.stdout+r.stderr)
src=open('/home/user/tb/index.html',encoding='utf-8').read()
def rep(old,new,cnt=1):
    global src
    n=src.count(old)
    if n!=cnt: sys.exit(f'count {n} != {cnt} for: {old[:120]!r}')
    src=src.replace(old,new)
# falta com cartão: a vítima é o adversário mais perto de quem faz a falta; nunca dentro da área de quem faz a falta (seria pênalti)
rep("v=scPick(t,['ATA','MEI','LAT'],[]);if(!f||!v||!M.pp)return false;","v=lvVictim(s,t,f);if(!f||!v||!M.pp)return false;")
rep("const bs=[],X=vp.x,Y=vp.y,lay=","const fsp=lvFoulSpot(s,vp.x,vp.y),bs=[],X=fsp.x,Y=fsp.y,lay=")
rep("const TBV='4.8';","const TBV='4.8.1';")
rep("TÉCNICO BRASIL · V4.8","TÉCNICO BRASIL · V4.8.1")
blk=r'''/* v4.8.1: lugar e vítima da falta com cartão */
function lvVictim(s,t,f){if(!f||!M.pp)return scPick(t,['ATA','MEI','LAT'],[]);const fp=M.pp[scK(s,f.i)];if(!fp)return scPick(t,['ATA','MEI','LAT'],[]);let b=null,bd=1e9;for(const x of scOut(t)){if(x.p.pos==='GOL')continue;const p=M.pp[scK(t,x.i)];if(!p)continue;const d=Math.hypot(p.x-fp.x,p.y-fp.y)+R()*6;if(d<bd){bd=d;b=x}}return b||scPick(t,['ATA','MEI','LAT'],[])}
function lvFoulSpot(s,x,y){const ax=s==='u'?x:100-x,ay=clamp(y,4,96);if(ax<18&&ay>18&&ay<82){const nx=19+R()*4;return{x:s==='u'?nx:100-nx,y:ay}}return{x:clamp(x,3,97),y:ay}}
'''
rep('/* ---------- modais ---------- */',blk+'/* ---------- modais ---------- */')
open('/home/user/tb/index.html','w',encoding='utf-8').write(src)
print('ok51',len(src))
