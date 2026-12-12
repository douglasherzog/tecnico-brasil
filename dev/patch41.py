import sys,subprocess
r=subprocess.run(['python3','/home/user/tb/patch40.py'],capture_output=True,text=True)
if r.returncode: sys.exit('patch40 failed '+r.stdout+r.stderr)
src=open('/home/user/tb/index.html',encoding='utf-8').read()
def rep(old,new,cnt=1):
    global src
    n=src.count(old)
    if n!=cnt: sys.exit(f'count {n} != {cnt} for: {old[:120]!r}')
    src=src.replace(old,new)
blk=open('/home/user/tb/block41.js',encoding='utf-8').read()
# troca de lado (desenho)
rep("function draw0(T,d){const W=cv.clientWidth,Hh=cv.clientHeight;if(!W)return;const px=x=>W*(.04+x/100*.92),py=y=>Hh*(.05+y/100*.9);\n ctx.drawImage(pitchBg(W,Hh,px,py),0,0,W,Hh);if(!M)return;crowdDraw(px,py,W,Hh,T);",
    "function draw0(T,d){const W=cv.clientWidth,Hh=cv.clientHeight;if(!W)return;const fl=M&&M.flip,px0=x=>W*(.04+x/100*.92),py0=y=>Hh*(.05+y/100*.9),px=x=>px0(fl?100-x:x),py=y=>py0(fl?100-y:y);\n ctx.drawImage(pitchBg(W,Hh,px0,py0),0,0,W,Hh);if(!M)return;crowdDraw(px0,py0,W,Hh,T);sideDraw(px,py,W,Hh);")
rep("goalDraw(px,py,W,0,T);","goalDraw(px0,py0,W,0,T);")
rep("goalDraw(px,py,W,1,T);","goalDraw(px0,py0,W,1,T);")
rep("if(M.net&&M.net.t>0&&(M.net.s==='u')===!!s)","if(M.net&&M.net.t>0&&((M.net.s==='u')!==!!M.flip)===!!s)")
rep("all.sort((a,b)=>a.y-b.y);","all.sort((a,b)=>M.flip?b.y-a.y:a.y-b.y);")
rep("if(!ballDrawn&&e.y>M.ball.y)","if(!ballDrawn&&(M.flip?e.y<M.ball.y:e.y>M.ball.y))")
rep("figDraw(px(e.p.x),py(e.p.y),r,e.p,uc,T,e.p.mv,e.p.fc);","figDraw(px(e.p.x),py(e.p.y),r,e.p,uc,T,e.p.mv,M.flip?-e.p.fc:e.p.fc);")
rep("if(z>1&&M){const px=x=>W*(.04+x/100*.92),py=y=>Hh*(.05+y/100*.9);","if(z>1&&M){const px=x=>W*(.04+(M.flip?100-x:x)/100*.92),py=y=>Hh*(.05+(M.flip?100-y:y)/100*.9);")
rep("if(t===46+M.st1&&!fast)say('Começa o segundo tempo!');","if(t===46+M.st1){M.flip=1;if(!fast){say('Começa o segundo tempo! Os times trocaram de lado.');M.lb={txt:'TROCA DE LADO',t:0}}}")
# jogadores: expulso adversário, caído, balão, tremida
rep("if(u&&M.xi[n]===null)continue;","if(u&&M.xi[n]===null)continue;if(!u&&n>=M.oxi.length)continue;")
rep("pts.push({x:pp.x+(pp.mv<.2?Math.sin(T*1.3+n)*.35:0),","pts.push({x:pp.x+(pp.mv<.2?Math.sin(T*1.3+n)*.35:0)+(M.shk&&M.shk.includes(k)?Math.sin(T*23+n*3)*.55:0),")
rep("thr:M.thr===k})","thr:M.thr===k,down:!!(M.down&&M.down[k]),bub:M.bub&&M.bub[k]})")
rep("function figDraw(X,Y,r,p,uc,T,mv,face){","function figDraw(X,Y,r,p,uc,T,mv,face){if(p.down){figDown(X,Y,r,p,uc);if(p.bub)bubDraw(X,Y-r*1.4,r,p.bub);return}")
rep("ctx.arc(X+face*r*.12,Y-r*1.22,r*.5,Math.PI*1.05,Math.PI*1.95);ctx.fill()}","ctx.arc(X+face*r*.12,Y-r*1.22,r*.5,Math.PI*1.05,Math.PI*1.95);ctx.fill();if(p.bub)bubDraw(X,Y-r*1.9,r,p.bub)}")
rep(" if(!ballDrawn)ballDraw("," offDraw(px,py,r,uc,d,T);cardDraw(px,py,r,d);\n if(!ballDrawn)ballDraw(")
# juiz vai ao lance
rep("{const rf=M.ref2,tx=clamp(M.ball.x+(M.ball.y<50?-8:8)*.6,8,92),ty=clamp(M.ball.y+(M.ball.y<50?14:-14),6,94),dx=tx-rf.x,dy=ty-rf.y,dd=Math.hypot(dx,dy),mx=9*sf*d;",
    "{const rf=M.ref2,RT=M.refT,tx=RT?RT.x:clamp(M.ball.x+(M.ball.y<50?-8:8)*.6,8,92),ty=RT?RT.y:clamp(M.ball.y+(M.ball.y<50?14:-14),6,94),dx=tx-rf.x,dy=ty-rf.y,dd=Math.hypot(dx,dy),mx=(RT?16:9)*sf*d;")
# batidas novas
rep("if(!b.lay){M.spray=null;M.thr=null}","if(!b.lay){M.spray=null;M.thr=null;M.down=null;M.bub=null;M.shk=null;M.refT=null}")
rep("if('thr' in b)M.thr=b.thr;","if('thr' in b)M.thr=b.thr;if(b.down)M.down=Object.keys(b.down).length?Object.assign({},M.down||{},b.down):null;if(b.bub)M.bub=Object.assign({},M.bub||{},b.bub);if(b.shk)M.shk=b.shk;if(b.refT)M.refT=b.refT;")
rep("if(M.lay&&!M.clay){M.lay=null;M.spray=null}return false}","if(M.lay&&!M.clay){M.lay=null;M.spray=null}M.down=M.bub=M.shk=M.refT=null;return false}")
# cartões
rep("function card(mine,pp){","function card(mine,pp,dr){")
rep("direct=R()<.04;let red=direct;","direct=dr!=null?dr:R()<.04;let red=direct;")
rep("if(R()<.042*k){const mine=R()<.5,ps=mine?M.xi.map(P).filter(Boolean):oPl(),p=ps.length?wpick(ps,q=>CW[q.pos]):null;if(p){const vs=pick(lvSide(mine?'o':'u'));M.S.fo[mine?0:1]++;if(!fast)say(`${esc(p.n)} chega forte em ${vs?lvN(vs):'adversário'}. ${esc(M.ref)} para o jogo...`);card(mine,p)}}",
    "if(R()<.042*k*(1+.3*lvHeat())){const mine=R()<.5,ps=mine?M.xi.map(P).filter(Boolean):oPl(),p=ps.length?wpick(ps,q=>CW[q.pos]):null;if(p){const vs=pick(lvSide(mine?'o':'u'));M.S.fo[mine?0:1]++;if(fast||!M.pp||!lvFoulScene(mine,p)){if(!fast)say(`${esc(p.n)} chega forte em ${vs?lvN(vs):'adversário'}. ${esc(M.ref)} para o jogo...`);card(mine,p)}}}")
rep("function say(t,g,nz){say0(t,g);","function say(t,g,nz){if(M&&M.cap){M.cap.push([t,g]);return}say0(t,g);")
rep("else if(r<.35&&lvLong()){lvQ(lvGKScene(s));return}","else if(r<.35&&lvLong()){lvQ(lvGKScene(s));return}\n else if(r<.37+.04*lvHeat()&&lvLong()){if(lvArgue(s))return}")
rep("const TBV='4.0';","const TBV='4.1';")
rep("TÉCNICO BRASIL · V4.0","TÉCNICO BRASIL · V4.1")
rep(" G.v=39}"," if(G.v<40){news('Atualização v4.1 do jogo','Os times trocam de lado no intervalo, e cada metade do campo mostra a sigla do time que a defende. Faltas duras agora são encenadas: o jogador fica caído, o juiz corre até o lance e mostra o cartão amarelo ou vermelho, e o expulso sai de campo. Tem reclamação com o juiz, discussão entre companheiros do mesmo time e empurra-empurra, mais comuns em clássicos e jogos decisivos.')}\n G.v=40}")
rep("G={v:39,","G={v:40,")
rep("G.cdbEntry=1;G.v=39;","G.cdbEntry=1;G.v=40;")
rep("<li><s>Partida mais real:","<li><s>Troca de lado no intervalo, faltas duras, cartões encenados e confusões</s> — pronto na v4.1</li><li><s>Partida mais real:")
rep("lvM:()=>M,","lvM:()=>M,lvFoulScene,lvArgue,lvHeat,")
rep('/* ---------- modais ---------- */',blk+'\n/* ---------- modais ---------- */')
open('/home/user/tb/index.html','w',encoding='utf-8').write(src)
print('ok41',len(src))
