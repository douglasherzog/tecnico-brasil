import sys,subprocess
r=subprocess.run(['python3','/home/user/tb/patch49.py'],capture_output=True,text=True)
if r.returncode: sys.exit('patch49 failed '+r.stdout+r.stderr)
src=open('/home/user/tb/index.html',encoding='utf-8').read()
def rep(old,new,cnt=1):
    global src
    n=src.count(old)
    if n!=cnt: sys.exit(f'count {n} != {cnt} for: {old[:120]!r}')
    src=src.replace(old,new)
rep("function subDo(o,i){if(!M.subs||!o||!i)return;","function subDo0(o,i,cera){if(!M.subs||!o||!i)return;")
rep("(M.offs=M.offs||[]).push({x:pp.x,y:pp.y,u:1,n:k,sk:pH(o,3)%6,ph:0,t:0});","(M.offs=M.offs||[]).push({x:pp.x,y:pp.y,u:1,n:k,num:shirtOf(o,1,k),sk:pH(o,3)%6,ph:0,t:0,slow:cera?1:0});")
rep("const subBench=()=>avail().filter(p=>!M.xi.includes(p.id)&&!(M.used||[]).includes(p.id)&&!(M.trt&&M.trt.id===p.id));","const subBench=()=>avail().filter(p=>!M.xi.includes(p.id)&&!(M.used||[]).includes(p.id)&&!(M.trt&&M.trt.id===p.id)&&!(M.subPend||[]).some(x=>x.i===p.id));")
rep("const subField=()=>{const f=M.xi.map(P).filter(Boolean);","const subField=()=>{const f=M.xi.map(P).filter(p=>p&&!(M.subPend||[]).some(x=>x.o===p.id));")
rep("function subSug(){if(!M||!M.subs)return null;","function subSug0(){if(!M||subLeft()<=0)return null;")
rep("· ${M.subs} troca${M.subs===1?'':'s'} restante${M.subs===1?'':'s'}</span></h2>","· ${subLeft()} troca${subLeft()===1?'':'s'} restante${subLeft()===1?'':'s'}</span></h2>${(M.subPend||[]).length?`<p class=\"mu\" style=\"margin:4px 0\">⏳ Esperando a bola parar: ${M.subPend.map(x=>`sai ${esc(P(x.o).n)}, entra ${esc(P(x.i).n)}`).join('; ')}</p>`:''}")
rep("${SUBS.o&&SUBS.i&&M.subs?'':'disabled'}","${SUBS.o&&SUBS.i&&subLeft()>0?'':'disabled'}")
rep("$('#mSubN').textContent=M.subs;$('#mSub').disabled=!M.subs||!bench.length}","$('#mSubN').textContent=subLeft();$('#mSub').disabled=subLeft()<=0||!bench.length}")
rep("for(const s of M.osub)if(s.m===M.min&&!s.done&&!M.ex){s.done=1;const out=pick(M.oxi.filter(id=>P(id).pos!=='GOL'));if(out&&P(s.id)){M.oxi[M.oxi.indexOf(out)]=s.id;M.oap[out].b=M.min;M.oap[s.id]={a:M.min,b:90};if(!fast)say(`Substituição no ${esc(o)}: sai ${esc(P(out).n)}, entra ${esc(P(s.id).n)}.`)}}","lvSubTick(fast);")
rep("function calcL(){calcL0();","function calcL1(){calcL0();")
rep("function lvSecond(){if(!M)return;M.hold=0;","function lvSecond(){if(!M)return;M.hold=0;subFlush();")
rep("for(const o of M.offs){o.t+=d;const ty=o.y<50?-5:105,dx=50-o.x,dy=ty-o.y,dd=Math.hypot(dx,dy),mx=3.2*lvSf()*d;","for(const o of M.offs){o.t+=d;const ty=o.y<50?-5:105,dx=50-o.x,dy=ty-o.y,dd=Math.hypot(dx,dy),mx=(o.slow?1.5:3.2)*lvSf()*d;")
rep("o.ph+=d*6;if(o.t>14)o.done=1;\n  ctx.save();ctx.globalAlpha=Math.max(0,Math.min(1,(14-o.t)/2));","o.ph+=d*(o.slow?3:6);const tl=o.slow?24:14;if(o.t>tl)o.done=1;\n  ctx.save();ctx.globalAlpha=Math.max(0,Math.min(1,(tl-o.t)/2));")
rep("sideDraw(px,py,W,Hh);benchDraw(px0,py0,W,Hh,T);","sideDraw(px,py,W,Hh);benchDraw(px0,py0,W,Hh,T);subBDraw(px0,py0,W);")
rep("if(SUBS.wp==null){SUBS.wp=M.paused;","if(SUBS.wp==null){SUBS.wp=!!M.paused;")
rep("u,n,k,nm:pl?pl.n:'',","u,n,k,num:shirtOf(id,u,n),nm:pl?pl.n:'',")
rep("figDraw(px(o.x),py(o.y),r,{u:o.u,n:o.n,sk:o.sk,ph:o.ph}","figDraw(px(o.x),py(o.y),r,{u:o.u,n:o.n,num:o.num,sk:o.sk,ph:o.ph}",2)
rep("const t=String(p.n+1);","const t=String(p.num||p.n+1);")
# versão
rep("const TBV='4.7.2';","const TBV='4.8';")
rep("TÉCNICO BRASIL · V4.7.2","TÉCNICO BRASIL · V4.8")
rep(" G.v=46}"," if(G.v<47){news('Atualização v4.8 do jogo','Substituições agora só acontecem com a bola parada: o jogador fica pronto na beira do campo, o quarto árbitro levanta a placa com os números, quem sai caminha até a linha e quem entra corre para a posição. Time que está ganhando no fim usa a troca para fazer cera: o jogador sai bem devagar, a torcida vaia e o árbitro dá mais acréscimo.')}\n G.v=47}")
rep("G={v:46,","G={v:47,")
rep("G.cdbEntry=1;G.v=46;","G.cdbEntry=1;G.v=47;")
rep("<li><s>Impedimento com bandeira,","<li><s>Substituição com a bola parada, placa do quarto árbitro e cera na troca</s> — pronto na v4.8</li><li><s>Impedimento com bandeira,")
rep("lvM:()=>M,","lvM:()=>M,lvSubScene,subFlush,subLeft,ceraOk,")
blk=open('/home/user/tb/block48.js',encoding='utf-8').read()
blk+=r'''
function subSug(){const s=subSug0();if(s||!M||subLeft()<=0)return s;if(!(ceraOk('u')&&M.min>=80))return null;const field=subField().filter(p=>p.pos!=='GOL'),bench=subBench().filter(p=>p.pos!=='GOL');if(!field.length||!bench.length)return null;
 const out=field.sort((a,b)=>fitOf(a)-fitOf(b))[0],inn=bench.filter(p=>['VOL','ZAG','LAT'].includes(p.pos)).sort((a,b)=>b.ovr-a.ovr)[0]||bench.sort((a,b)=>b.ovr-a.ovr)[0];
 return{o:out.id,i:inn.id,why:'estamos ganhando no fim, e uma troca agora ajuda a esfriar o jogo e gastar tempo (ele sai devagar)'}}
'''
rep('/* ---------- modais ---------- */',blk+'\n/* ---------- modais ---------- */')
open('/home/user/tb/index.html','w',encoding='utf-8').write(src)
print('ok50',len(src))
