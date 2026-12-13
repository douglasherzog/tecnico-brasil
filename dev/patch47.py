import sys,subprocess
r=subprocess.run(['python3','/home/user/tb/patch46.py'],capture_output=True,text=True)
if r.returncode: sys.exit('patch46 failed '+r.stdout+r.stderr)
src=open('/home/user/tb/index.html',encoding='utf-8').read()
def rep(old,new,cnt=1):
    global src
    n=src.count(old)
    if n!=cnt: sys.exit(f'count {n} != {cnt} for: {old[:120]!r}')
    src=src.replace(old,new)
# --- replaces sobre o código antigo, antes de inserir o bloco ---
rep("function mOverlay(px,py,W,Hh){","function mOverlay0(px,py,W,Hh){")
rep("const r=Math.max(5,W*.0105),aux=[{x:clamp(Math.max(...pts.filter(p=>!p.u&&p.n).map(p=>p.x),50),50,96),y:-1.6},{x:clamp(Math.min(...pts.filter(p=>p.u&&p.n).map(p=>p.x),50),4,50),y:101.6}];\n const all=pts.map(p=>({p,y:p.y})).concat([{ref:1,y:M.ref2.y}],aux.map(a=>({ax:a,y:a.y})));all.sort((a,b)=>M.flip",
    "const r=Math.max(5,W*.0105),aux=auxPos(pts,d);\n const all=pts.map(p=>({p,y:p.y})).concat([{ref:1,y:M.ref2.y}],aux.map(a=>({ax:a,y:a.y})));all.sort((a,b)=>M.flip")
rep("else{const X=px(e.ax.x),Y=py(e.ax.y);figDraw(X,Y,r*.85,{n:5,u:2,sk:1,ph:T*3,sock:'#111'},uc,T,0,1);ctx.fillStyle='#ffd400';ctx.fillRect(X+r*.6,Y-r*1.6,r*.8,r*.55);ctx.strokeStyle='#ddd';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(X+r*.6,Y-r*1.6);ctx.lineTo(X+r*.6,Y-r*.2);ctx.stroke()}}\n offDraw(",
    "else auxDraw(px,py,r,e.ax,uc,T)}\n offDraw(")
rep("sideDraw(px,py,W,Hh);","sideDraw(px,py,W,Hh);benchDraw(px0,py0,W,Hh,T);")
rep("if(lvLong()&&lvRefPol())return;","if(lvLong()&&lvRefPol())return;if(lvLong()&&lvRules(s))return;")
rep("lvShot(s,kind==='var'?'gol':kind,line,kind==='trave'||kind==='var',null,{pat});if(abs.length)lvB({lay:null,d:.05});",
    "lvShot(s,kind==='var'?'gol':kind,kind==='var'?`${o.n} recebe em profundidade e marca!`:line,kind==='trave'||kind==='var',null,{pat});if(abs.length)lvB({lay:null,d:.05});if(kind==='var')lvQ(lvVarAfterGoal(s,sh));")
rep("let line;if(kind==='var')line=`${o.n} recebe em profundidade e marca... mas o VAR anula por impedimento!`;",
    "let line;if(kind==='var')line=M.var?`${o.n} recebe em profundidade e marca... mas o VAR anula por impedimento!`:`${o.n} recebe em profundidade e marca... mas o assistente já estava com a bandeira levantada: impedimento!`;",2)
rep("if(R()<.5)lines.push(`O VAR revisa","if(M.var&&R()<.5)lines.push(`O VAR revisa")
rep("if(R()<.06){lines.push(`O VAR checa","if(M.var&&R()<.06){lines.push(`O VAR checa")
rep("function lvPenScene(","function lvPenScene0(")
rep("manda o jogo seguir! O VAR não chama. Revolta no {t}!","manda o jogo seguir!{var} Revolta no {t}!")
rep("line=lvF(pick(REFP[ty]),{n:a?lvN(a):'o atacante',ref:esc(M.ref),t:lvTm(vic),f:lvTm(fav)})",
    "line=lvF(pick(REFP[ty]),{n:a?lvN(a):'o atacante',ref:esc(M.ref),t:lvTm(vic),f:lvTm(fav),var:M.var?' O VAR não chama.':' Sem VAR na competição, fica por isso mesmo.'})")
rep("function lvRefInit(){const r=refOf(M.ref);","function lvRefInit(){M.var=varOn();const r=refOf(M.ref);")
rep("M.refK=+((.45-r.h)/.45).toFixed(2)}","M.refK=+((.45-r.h)/.45).toFixed(2)}brbUse();")
rep("$('#mInfo').textContent+=` (${tag})`","$('#mInfo').textContent+=` (${tag})`+(M.var?' · com VAR':' · sem VAR')")
rep("M={f,home,opp,xi:G.tac.xi.slice(),st:G.tac.st,talk:0,ro:oL.r+rnd(-1.5,1.5)};calcL();","M={f,home,opp,xi:G.tac.xi.slice(),st:G.tac.st,talk:0,ro:oL.r+rnd(-1.5,1.5)};calcL();if(brbUse())calcL();")
rep("toast(`${p.n} está sendo atendido. Ele volta em alguns minutos, ou você pode substituí-lo.`);return}","toast(`${p.n} está sendo atendido. Ele volta em alguns minutos, ou você pode substituí-lo.`);lvDropBall();return}")
rep("const L=scOut(s).filter(x=>!ex.includes(x));","const L=scOut(s).filter(x=>!ex.some(e=>e&&e.i===x.i));")
rep('<p class="mu" style="font-size:13px;margin:0">Ingresso popular enche mais e agrada a torcida; caro rende mais por pessoa, mas afasta parte do público.</p>','<p class="mu" style="font-size:13px;margin:0">Ingresso popular enche mais e agrada a torcida; caro rende mais por pessoa, mas afasta parte do público.</p>\n ${secRow()}')
rep("if(a==='subx')subClose();","if(a==='subx')subClose();if(a==='segup')segUp();")
rep("id==='desp'?'Departamento de marketing':BETO","id==='desp'?'Departamento de marketing':id==='brb'?'Número desconhecido':BETO")
rep("m.done=(yes?e.y:e.n);news(e.t,t)","m.done=(yes?e.y:e.n);if(t)news(e.t,t)")
rep("const id=pick(opts);evMail(id,id==='balada'?{pid:pick(bp).id}:null)}","if(G.day-(G.brbL||-9999)>300&&R()<.25)opts.push('brb');const id=pick(opts);if(id==='brb')G.brbL=G.day;evMail(id,id==='balada'?{pid:pick(bp).id}:id==='brb'?{v:brbVal()}:null)}")
rep("function evMonthly(mo,m){const e=evD();if(G.jobless)return;","function evMonthly(mo,m){const e=evD();if(G.jobless)return;brbTick();")
# --- versão ---
rep("const TBV='4.6';","const TBV='4.7';")
rep("TÉCNICO BRASIL · V4.6","TÉCNICO BRASIL · V4.7")
rep(" G.v=45}"," if(G.v<46){news('Atualização v4.7 do jogo','Mais regras da FIFA em campo: bandeirinhas correndo na linha e levantando a bandeira no impedimento, VAR nas competições que têm o sistema (o árbitro vai ao monitor e faz o sinal da TV), lei da vantagem e bola ao chão. O banco de reservas, os técnicos e o quarto árbitro com a placa de acréscimos aparecem na beira do campo. Na aba Clube dá para investir na segurança do estádio. E cuidado com propostas suspeitas de gente que diz conhecer a arbitragem.')}\n G.v=46}")
rep("G={v:45,","G={v:46,")
rep("G.cdbEntry=1;G.v=45;","G.cdbEntry=1;G.v=46;")
rep("<li><s>Substituição nova com sugestão do auxiliar,","<li><s>Impedimento com bandeira, VAR, lei da vantagem, banco de reservas, segurança do estádio e suborno</s> — pronto na v4.7</li><li><s>Substituição nova com sugestão do auxiliar,")
rep("lvM:()=>M,","lvM:()=>M,lvOffScene,lvAdvScene,lvVarBeats,lvVarAfterGoal,lvDropBall,segUp,brbUse,brbTick,varOn,")
blk=open('/home/user/tb/block47.js',encoding='utf-8').read()
blk+=r'''
function lvPenScene(s,kind,tk,pre,last,fx){const bs=lvPenScene0(s,kind,tk,pre,last,fx);if(M.var&&!M.rep&&bs.length>2&&R()<.4){const b0=bs[0];bs.splice(1,0,...lvVarBeats('pen',b0&&b0.x,b0&&b0.y))}return bs}
EVT.brb={t:'Proposta suspeita',b:x=>`Um homem que se diz "amigo da arbitragem" liga de um número desconhecido. Por ${money(x.v||brbVal())} em dinheiro vivo, ele garante que o árbitro do próximo jogo vai "dar uma ajuda" ao ${C('USR').n}. "Ninguém precisa saber, professor."`,y:'Aceitar o esquema',n:'Recusar e denunciar',
 Y:x=>{const v=x.v||brbVal();if(G.cash<v){toast('Sem dinheiro em caixa, o esquema não foi para frente.');return''}G.cash-=v;fiAdd('out',v);G.brb={u:0,d:G.day};G.brbI={d:G.day+ri(25,120),p:.4};toast('Dinheiro entregue. O árbitro do próximo jogo está "acertado". Mas esse tipo de coisa costuma vazar...');return''},
 N:()=>{G.rep=clamp((G.rep||0)+2,0,100);G.fan=clamp(fanOf()+2,0,100);return`${G.coach} gravou a ligação e entregou à federação. A polícia abriu inquérito e a imprensa elogiou a postura do técnico.`}};
'''
rep('/* ---------- modais ---------- */',blk+'\n/* ---------- modais ---------- */')
open('/home/user/tb/index.html','w',encoding='utf-8').write(src)
print('ok47',len(src))
