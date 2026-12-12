import sys,subprocess
r=subprocess.run(['python3','/home/user/tb/patch42.py'],capture_output=True,text=True)
if r.returncode: sys.exit('patch42 failed '+r.stdout+r.stderr)
src=open('/home/user/tb/index.html',encoding='utf-8').read()
def rep(old,new,cnt=1):
    global src
    n=src.count(old)
    if n!=cnt: sys.exit(f'count {n} != {cnt} for: {old[:120]!r}')
    src=src.replace(old,new)
# 1) fase de preparação separada do toque na bola
rep("const b=q[0];\n if(!b.st){if('lay' in b){","const b=q[0];\n if(!b.la){b.la=1;if('lay' in b){")
rep("if(b.kick)sndKick(b.fly&&b.fly.h>3?1:.7);if(b.lbl)M.lb={txt:b.lbl,t:0,g:b.g};if(b.net)M.netP=1}\n","}\n")
# 2) ninguém encostou? o jogador mais perto vai até a bola antes
rep("if(!b.st){b.st=1;b.t=0;if(b.txt)say(b.txt,b.g);if(b.fx)b.fx();if(b.s)M.pos=b.s;else if(tx!=null)M.pos=tx>=50?'u':'o';",
    "if(!b.st&&!b.jump&&!b.rep&&tx!=null&&M.pp&&!M.free1&&!b.dr){const mvd=Math.hypot(tx-M.ball.x,ty-M.ball.y);if(mvd>1.5){const kk=b.by||(b.who&&b.who!==b.dr?b.who:null);let kp=kk?pts.find(p=>p.k===kk):null;if(!kp||Math.hypot(kp.x-M.ball.x,kp.y-M.ball.y)>4){let bd=1e9;kp=null;for(const p of pts){if(p.down)continue;const dd=Math.hypot(p.x-M.ball.x,p.y-M.ball.y);if(dd<bd){bd=dd;kp=p}}}\n  if(kp&&Math.hypot(kp.x-M.ball.x,kp.y-M.ball.y)>1.7&&(b.gw||0)<2.5){b.gw=(b.gw||0)+d*lvSf();M.gate={k:kp.k,x:M.ball.x,y:M.ball.y,v:30};M.car=kp;M.carN=kp.nm||'';return true}}}\n M.gate=null;\n if(!b.st){b.st=1;b.t=0;M.free1=(b.kick||b.fly||b.sp>=12)&&tx!=null&&(tx>98.5||tx<1.5)?1:0;if(b.kick)sndKick(b.fly&&b.fly.h>3?1:.7);if(b.lbl)M.lb={txt:b.lbl,t:0,g:b.g};if(b.net)M.netP=1;if(b.txt)say(b.txt,b.g);if(b.fx)b.fx();if(b.s)M.pos=b.s;else if(tx!=null)M.pos=tx>=50?'u':'o';")
rep("const o=cl&&cl[k]||lay&&lay[k];","const o=(M.gate&&M.gate.k===k?M.gate:null)||cl&&cl[k]||lay&&lay[k];")
# 3) troca de passes à toa: só passa quem está com a bola; quem recebe vai até ela
old_start=src.find("if(!mBeat(pts,d)){passT-=d;const ic=M.icar");old_end=src.find(" else M.icar=null;\n",old_start)+len(" else M.icar=null;\n")
assert old_start>0 and old_end>old_start
new="""if(!mBeat(pts,d)){passT-=d;let ic=M.icar&&pts.find(p=>p.k===M.icar&&!p.down);const nearOf=(me,gk)=>{let bd=1e9,q=null;for(const p of pts){if(p.u!==me||p.down||(!gk&&p.n===0))continue;const dd=Math.hypot(p.x-M.ball.x,p.y-M.ball.y);if(dd<bd){bd=dd;q=p}}return q};
  if(!ic&&!M.bf&&M.flash<=0){ic=nearOf(M.pos==='u'?1:0,1);if(ic){M.icar=ic.k;M.ihold=0}}
  let near=false;if(ic&&!M.bf&&M.flash<=0){const dd=Math.hypot(ic.x-M.ball.x,ic.y-M.ball.y);if(dd>1.6&&!M.ihold){M.gate={k:ic.k,x:M.ball.x,y:M.ball.y,v:24};M.car=ic;M.carN=''}else{M.ihold=1;M.gate=null;near=true;M.ball.tx=ic.x+ic.fc*.6;M.ball.ty=ic.y+.3;M.bsp=16;M.car=ic;M.carN=''}}
  if(passT<=0&&near&&!M.clay){passT=rnd(.6,1.3)/sf;const lost=R()<.14;if(lost){M.pos=M.pos==='u'?'o':'u';const q=nearOf(M.pos==='u'?1:0,0);if(q){M.icar=q.k;M.ihold=0}}
   else{if(R()<.08)M.pos=R()<(M.pu||.5)?'u':'o';const me=M.pos==='u'?1:0;if(ic.u!==me){const q=nearOf(me,0);if(q){M.icar=q.k;M.ihold=0}}else{const dir=me?1:-1,cand=pts.filter(p=>p.u===me&&p.n>0&&p.k!==ic.k&&!p.down);
   if(cand.length){const bx=M.ball.x,by=M.ball.y,w=cand.map(p=>{const dd=Math.hypot(p.x-bx,p.y-by),fw=(p.x-bx)*dir;return Math.exp(-dd/19)*(fw>0?1.7:fw>-8?1:.4)});let r=R()*w.reduce((a,b)=>a+b,0),q=cand[0];for(let i=0;i<cand.length;i++){r-=w[i];if(r<=0){q=cand[i];break}}
    const dd=Math.hypot(q.x-bx,q.y-by);M.bf={x0:bx,y0:by,x1:q.x+(q.mv>.3?q.fc*1.5:0),y1:q.y,t:0,d:clamp(dd/36,.18,.75),h:dd>30?1.8:0,bd:0};M.icar=q.k;M.ihold=0;sndKick(.25)}}}}}
 else{M.icar=null;M.ihold=0}
"""
src=src[:old_start]+new+src[old_end:]
rep("M.ball.z=0;M.bf=null;M.icar=null;M.pos=M.fl==='u'?'o':'u'}}}","M.ball.z=0;M.bf=null;M.icar=null;M.ihold=0;M.gate=null;M.pos=M.fl==='u'?'o':'u'}}}")
rep("if(b.t>=b.d){q.shift();if(!q.length){M.bsp=6;M.carN='';M.rep=false}}return true}","if(b.t>=b.d&&(!(b.jump&&b.lay)||b.rep||b.t>b.d+2.5||Object.keys(M.lay||{}).every(k=>{const p=M.pp&&M.pp[k],L=M.lay[k];return!p||Math.hypot(p.x-L.x,p.y-L.y)<2.5}))){q.shift();if(!q.length){M.bsp=6;M.carN='';M.rep=false}}return true}",2)
rep("const TBV='4.2';","const TBV='4.3';")
rep("TÉCNICO BRASIL · V4.2","TÉCNICO BRASIL · V4.3")
rep(" G.v=41}"," if(G.v<42){news('Atualização v4.3 do jogo','A bola só se move quando um jogador encosta nela: nas cobranças de escanteio, lateral, falta e tiro de meta o batedor vai até a bola antes de cobrar, e na troca de passes quem recebe vai buscar a bola.')}\n G.v=42}")
rep("G={v:41,","G={v:42,")
rep("G.cdbEntry=1;G.v=41;","G.cdbEntry=1;G.v=42;")
rep("<li><s>Jogadas construídas:","<li><s>A bola só anda quando um jogador encosta nela</s> — pronto na v4.3</li><li><s>Jogadas construídas:")
open('/home/user/tb/index.html','w',encoding='utf-8').write(src)
print('ok43',len(src))
