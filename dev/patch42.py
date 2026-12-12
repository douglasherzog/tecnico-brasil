import sys,subprocess
r=subprocess.run(['python3','/home/user/tb/patch41.py'],capture_output=True,text=True)
if r.returncode: sys.exit('patch41 failed '+r.stdout+r.stderr)
src=open('/home/user/tb/index.html',encoding='utf-8').read()
def rep(old,new,cnt=1):
    global src
    n=src.count(old)
    if n!=cnt: sys.exit(f'count {n} != {cnt} for: {old[:120]!r}')
    src=src.replace(old,new)
blk=open('/home/user/tb/block42.js',encoding='utf-8').read()
rep("function lvShot(s,kind,line,g,fx){","function lvShot1(s,kind,line,g,fx){")
# chances construídas
rep("const seq=lvBuild(s,sh);lvPath(s,seq.slice(0,-1),lvBuildTxt(seq));if(sh.p.pos!=='GOL'&&R()<.3){const sk=lvSkill(s,sh);if(sk&&sk.k!=='desarme')lvQ(sk.bs)}\n lvShot(s,kind==='var'?'gol':kind,line,kind==='trave'||kind==='var');",
    "const pat=lvPat(sh,kind),abs=lvAttack(s,sh,pat);lvQ(abs);if(kind!=='var'&&(pat==='cruz'||pat==='fora')){const T2=pat==='cruz'?LVH:LVL;line=lvF(pick(T2[kind]||T2.fora),o)}\n lvShot(s,kind==='var'?'gol':kind,line,kind==='trave'||kind==='var',null,{pat});if(abs.length)lvB({lay:null,d:.05});")
rep("if(kind==='trave')M.q[M.q.length-2].lbl='NA TRAVE!';","")
# gols construídos
rep("if((G1.kind==='chu'||G1.kind==='enf')&&sh.i>-1&&sh.p.pos!=='GOL'&&R()<.35){const sk=lvSkill(s,sh);if(sk&&sk.k!=='desarme'){lvQ(sk.bs);M.gsk=1}}",
    "if((G1.kind==='chu'||G1.kind==='enf'||G1.kind==='reb')&&sh.i>-1&&sh.p.pos!=='GOL'){M.q.length=q0;const ln=G1.lines[G1.lines.length-1]||'',pat=/Tabela/.test(ln)?'tabela':G1.kind==='enf'?(R()<.65?'enfiada':'tabela'):/longe|bomba/.test(ln)?'fora':R()<.55?'indiv':'tabela';const bs=lvAttack(s,sh,pat,as);if(bs.length){lvQ(bs);M.gsc={k:'att',s,sh,pat,bs}}}")
rep("const fx=()=>goalFx(s,name),q0=M.q.length,last=lines[lines.length-1];let bs=[];","const fx=()=>goalFx(s,name),q0=M.q.length,last=lines[lines.length-1];let bs=[];if(g.k==='att'){lvGoalAtt(g,s,name,last,fx);return}")
# enchimento com jogadas pela lateral e tabelas
rep("else if(r<.37+.04*lvHeat()&&lvLong()){if(lvArgue(s))return}","else if(r<.37+.04*lvHeat()&&lvLong()){if(lvArgue(s))return}\n else if(r<.46&&lvLong()){if(lvWingPlay(s))return}\n else if(r<.51&&lvLong()){if(lvCutPlay(s))return}")
# passes com trajetória, condução e domínio
rep("let tx=b.x,ty=b.y;if(b.i!=null){const p=pts.find(p=>p.u===(b.s==='u'?1:0)&&p.n===b.i);if(p){tx=p.x;ty=p.y;M.car=p;M.carN=b.nm||''}}else if(b.who)",
    "let tx=b.x,ty=b.y;if(b.dr){const p=pts.find(p=>p.k===b.dr);if(p){if(!b.held&&(M.bf||Math.hypot(p.x-M.ball.x,p.y-M.ball.y)>2.4)&&(b.wait||0)<1.6){tx=M.ball.x;ty=M.ball.y;if(!M.bf){M.lay=M.lay||{};M.lay[b.dr]={x:M.ball.x,y:M.ball.y,v:26}}b.wait=(b.wait||0)+d}else{if(!b.held){b.held=1;if(b.addLay&&b.addLay[b.dr]){M.lay=M.lay||{};M.lay[b.dr]=b.addLay[b.dr]}}tx=p.x+p.fc*.7;ty=p.y+.3}M.car=p;M.carN=p.nm||''}}else if(b.i!=null){const p=pts.find(p=>p.u===(b.s==='u'?1:0)&&p.n===b.i);if(p){const L=(b.lay&&b.lay[p.k])||(b.addLay&&b.addLay[p.k])||(M.lay&&M.lay[p.k]);if(L&&Math.hypot(p.x-L.x,p.y-L.y)>1.5){tx=L.x;ty=L.y}else{tx=p.x+(b.st?p.fc*.6:0);ty=p.y+(b.st?.3:0)}M.car=p;M.carN=b.nm||p.nm||''}}else if(b.who)")
rep("if(b.fly&&tx!=null){M.bf={x0:M.ball.x,y0:M.ball.y,x1:tx,y1:ty,t:0,d:Math.max(.2,b.d*.95),h:b.fly.h||0,bd:b.fly.bend||0}}}",
    "if(b.fly&&tx!=null){M.bf={x0:M.ball.x,y0:M.ball.y,x1:tx,y1:ty,t:0,d:Math.max(.2,b.d*.95),h:b.fly.h||0,bd:b.fly.bend||0}}else if(!b.jump&&(b.pass||b.i!=null)&&tx!=null){const dd=Math.hypot(tx-M.ball.x,ty-M.ball.y);if(dd>2){M.bf={x0:M.ball.x,y0:M.ball.y,x1:tx,y1:ty,t:0,d:Math.min(b.d*.85,clamp(dd/36,.16,.7)),h:dd>30?1.6:0,bd:0};sndKick(.4)}}}")
rep("b.t+=d*lvSf();if(tx!=null&&!M.bf)","if(!b.dr||b.held||(b.wait||0)>=1.6)b.t+=d*lvSf();if(tx!=null&&!M.bf)")
rep("M.bsp=b.sp||(b.who&&!b.fly?14:9);","M.bsp=b.sp||(b.dr?18:b.i!=null?16:b.who&&!b.fly?14:9);")
rep("if(!mBeat(pts,d)){passT-=d;if(passT<=0&&M.flash<=0&&!M.clay){passT=rnd(.45,.95)/sf;if(R()<.18)M.pos=R()<(M.pu||.5)?'u':'o';const cand=pts.filter(p=>p.u===(M.pos==='u'?1:0)&&p.n>0);const q=pick(cand);if(q){M.ball.tx=q.x;M.ball.ty=q.y;sndKick(.25)}}}",
    "if(!mBeat(pts,d)){passT-=d;const ic=M.icar&&pts.find(p=>p.k===M.icar);if(ic&&!M.bf){M.ball.tx=ic.x+ic.fc*.6;M.ball.ty=ic.y+.3;M.bsp=16;M.car=ic;M.carN=''}\n  if(passT<=0&&M.flash<=0&&!M.clay&&!M.bf){passT=rnd(.6,1.3)/sf;const lost=R()<.14;if(lost)M.pos=M.pos==='u'?'o':'u';else if(R()<.1)M.pos=R()<(M.pu||.5)?'u':'o';const me=M.pos==='u'?1:0,dir=me?1:-1,cand=pts.filter(p=>p.u===me&&p.n>0&&p.k!==M.icar&&!p.down);\n   if(cand.length){const bx=M.ball.x,by=M.ball.y,w=cand.map(p=>{const dd=Math.hypot(p.x-bx,p.y-by),fw=(p.x-bx)*dir;return Math.exp(-dd/(lost?12:19))*(fw>0?1.7:fw>-8?1:.4)});let r=R()*w.reduce((a,b)=>a+b,0),q=cand[0];for(let i=0;i<cand.length;i++){r-=w[i];if(r<=0){q=cand[i];break}}\n    const dd=Math.hypot(q.x-bx,q.y-by);M.bf={x0:bx,y0:by,x1:q.x,y1:q.y,t:0,d:clamp(dd/36,.18,.75),h:dd>30?1.8:0,bd:0};M.icar=q.k;sndKick(.25)}}}\n else M.icar=null;")
rep("M.ball.z=0;M.bf=null;M.pos=M.fl==='u'?'o':'u'}}}","M.ball.z=0;M.bf=null;M.icar=null;M.pos=M.fl==='u'?'o':'u'}}}")
# visual
rep("ctx.save();ctx.globalAlpha=.17;","ctx.save();ctx.globalAlpha=.24;")
rep("ctx.fillStyle=c;ctx.fillText(toR?`${sh} ▶`:`◀ ${sh}`,X,py(50));","ctx.lineWidth=Math.max(2,W*.004);ctx.strokeStyle='rgba(255,255,255,.8)';ctx.strokeText(toR?`${sh} ▶`:`◀ ${sh}`,X,py(50));ctx.fillStyle=c;ctx.fillText(toR?`${sh} ▶`:`◀ ${sh}`,X,py(50));")
rep("function ballDraw(bx,by,z,r,T){","function ballDraw(bx,by,z,r,T){if(M.bf){const tr=M.btr||(M.btr=[]);tr.push([bx,by-z*r*2.1]);if(tr.length>8)tr.shift();tr.forEach((p,i)=>{ctx.fillStyle=`rgba(255,255,255,${(i/tr.length)*.22})`;ctx.beginPath();ctx.arc(p[0],p[1],r*(.45+i/16),0,7);ctx.fill()})}else M.btr=[];")
rep("else kitDraw(X,Y,r,p,uc);\n","else{kitDraw(X,Y,r,p,uc);const gl=ctx.createRadialGradient(X-r*.4,Y-r*.45,r*.1,X,Y,r);gl.addColorStop(0,'rgba(255,255,255,.3)');gl.addColorStop(.6,'rgba(255,255,255,0)');gl.addColorStop(1,'rgba(0,0,0,.18)');ctx.fillStyle=gl;ctx.beginPath();ctx.arc(X,Y,r,0,7);ctx.fill()}\n")
rep(" ctx.fillStyle='rgba(0,0,0,.32)';ctx.beginPath();ctx.ellipse(X+r*.35,Y+r*1.45,r*1.05,r*.42,0,0,7);ctx.fill();\n",
    " if(M&&M.wx&&M.wx.night){ctx.fillStyle='rgba(0,0,0,.13)';for(const a of[.7,2.45,3.85,5.6]){ctx.beginPath();ctx.ellipse(X+Math.cos(a)*r*.95,Y+r*1.35+Math.sin(a)*r*.45,r*1.25,r*.3,a,0,7);ctx.fill()}ctx.fillStyle='rgba(0,0,0,.22)';ctx.beginPath();ctx.ellipse(X,Y+r*1.45,r*.8,r*.32,0,0,7);ctx.fill()}else{ctx.fillStyle='rgba(0,0,0,.32)';ctx.beginPath();ctx.ellipse(X+r*.35,Y+r*1.45,r*1.05,r*.42,0,0,7);ctx.fill()}\n")
rep(" const rx=m=>m/105*(px(100)-px(0)),ry=m=>m/68*(py(100)-py(0));g.strokeStyle='rgba(255,255,255,.85)';",
    " if(!night){const sh=g.createLinearGradient(0,py(0),0,py(24));sh.addColorStop(0,'rgba(0,0,0,.24)');sh.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=sh;g.fillRect(px(0),py(0),px(100)-px(0),py(24)-py(0))}\n const rx=m=>m/105*(px(100)-px(0)),ry=m=>m/68*(py(100)-py(0));g.strokeStyle='rgba(255,255,255,.85)';")
rep("const TBV='4.1';","const TBV='4.2';")
rep("TÉCNICO BRASIL · V4.1","TÉCNICO BRASIL · V4.2")
rep(" G.v=40}"," if(G.v<41){news('Atualização v4.2 do jogo','Jogadas com lógica de verdade: os passes viajam pelo campo e o jogador domina a bola no pé, os ataques são construídos com tabelas, jogadas pela lateral com cruzamento e bolas enfiadas, e o chute sai da área ou da entrada dela (chute de longe virou exceção). Também tem rastro da bola, brilho nas camisas e sombras dos refletores nos jogos à noite.')}\n G.v=41}")
rep("G={v:40,","G={v:41,")
rep("G.cdbEntry=1;G.v=40;","G.cdbEntry=1;G.v=41;")
rep("<li><s>Troca de lado no intervalo,","<li><s>Jogadas construídas: passes com trajetória, tabelas, cruzamentos e chutes de lugares que fazem sentido</s> — pronto na v4.2</li><li><s>Troca de lado no intervalo,")
rep("lvM:()=>M,","lvM:()=>M,lvAttack,lvWingPlay,lvCutPlay,")
rep('/* ---------- modais ---------- */',blk+'\n/* ---------- modais ---------- */')
open('/home/user/tb/index.html','w',encoding='utf-8').write(src)
print('ok42',len(src))
