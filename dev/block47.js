/* ===== v4.7: regras da FIFA em campo (impedimento, VAR, vantagem, bola ao chão), banco de reservas, segurança do estádio, suborno ===== */
/* VAR: só nas competições que têm o sistema */
function varOn(){const f=M&&M.f;if(!f)return false;const l=String(f.lab||'');if(C(f.h).co||C(f.a).co)return true;
 if(/Série A|Série B|Libertadores|Sul-Americana|Copa do Mundo|Mundial|Champions|Europa League|Conference|Recopa|Supercopa|Eliminatórias|Copa América|Eurocopa/i.test(l))return true;
 if(/Copa do Brasil/i.test(l))return!/1ª fase|2ª fase/i.test(l);
 return/Final|Semifinal|Quartas|Oitavas|Playoff/i.test(l)}
const varMon=()=>M.flip?{x:50,y:-2.6}:{x:50,y:102.6};
function lvVarBeats(dec,bx,by){const R0=esc(M.ref),mon=varMon();bx=bx==null?M.ball.x:bx;by=by==null?M.ball.y:by;
 const D={pen:['PÊNALTI MANTIDO',`Depois de rever no monitor, ${R0} faz o sinal da TV e confirma o pênalti.`],imp:['GOL ANULADO',`Linhas traçadas na tela: impedimento por centímetros. ${R0} faz o sinal da TV e anula o gol.`],ok:['GOL CONFIRMADO',`Tudo certo no lance. ${R0} confirma o gol!`]}[dec]||['DECISÃO MANTIDA',`${R0} mantém a decisão de campo.`];
 return[{d:1.3,lbl:'VAR',fx:()=>{M.varS={ph:'ear',t:0}},txt:`${R0} põe a mão no ponto eletrônico: o VAR pede para checar o lance.`},
  {d:1.9,refT:mon,fx:()=>{M.varS={ph:'walk',t:0}},txt:`${R0} corre até o monitor na beira do campo.`},
  {d:2.6,refT:mon,fx:()=>{M.varS={ph:'mon',t:0}},txt:pick(['Ele revê o lance de vários ângulos...','Os jogadores cercam a área de revisão. Tensão no estádio.','A imagem congela na tela. O estádio inteiro espera.'])},
  {d:1.7,wh:1,lbl:D[0],fx:()=>{M.varS={ph:'tv',t:0}},txt:D[1]},
  {d:.5,refT:{x:clamp(bx,8,92),y:clamp(by,8,92)},fx:()=>{M.varS=null}}]}
/* gol anulado: VAR ou bandeira do assistente */
function lvVarAfterGoal(s,sh){const X=x=>scX(s,x),gx=X(97),gy=50;if(!M.pp)return[];
 if(M.var){const bs=lvVarBeats('imp',X(80),50);bs.push({x:X(84),y:rnd(35,65),d:.6,jump:1,txt:`Tiro livre indireto para o ${lvTm(scT(s))}.`},{lay:null,d:.05});return bs}
 return[{d:1.4,wh:1,lbl:'IMPEDIMENTO',fx:()=>{M.flagUp={i:s==='u'?0:1,x:X(85),t:0}},txt:`Não vale! O assistente já estava com a bandeira levantada: ${sh?lvN(sh):'o atacante'} estava impedido.`},
  {x:X(84),y:rnd(35,65),d:.6,jump:1,txt:`Tiro livre indireto para o ${lvTm(scT(s))}.`},{lay:null,d:.05}]}
/* impedimento encenado: lançamento, bandeira e tiro livre */
function lvOffScene(s){const t=scT(s),X=x=>scX(s,x),pz=scPick(s,['MEI','VOL'],[]);if(!pz)return null;const at=scPick(s,['ATA','MEI'],[pz]);if(!at)return null;const df=scPick(t,['ZAG'],[]),gk=lvGK(t);
 const pk=scK(s,pz.i),ak=scK(s,at.i),y1=rnd(30,70),py0=rnd(35,65),lay=Object.assign(lvL(pk,X(57),py0,16),lvL(ak,X(77),y1,14));if(df)Object.assign(lay,lvL(scK(t,df.i),X(80),clamp(y1+6,10,90),12));
 const dk=df?scK(t,df.i):null,si=s==='u'?0:1;M.S.of[si]++;
 const bs=[{s,i:pz.i,d:.5,pass:1,lay},
  {d:.45,dr:pk,addLay:lvL(pk,X(60),py0,12),txt:`${lvN(pz)} levanta a cabeça e procura ${lvN(at)}...`},
  {x:X(89),y:y1,d:.65,fly:{h:.8},kick:1,by:pk,addLay:lvL(ak,X(89),y1,26),txt:`${lvN(pz)} lança, ${lvN(at)} sai sozinho na cara do gol...`},
  {d:1.4,wh:1,lbl:'IMPEDIMENTO',fx:()=>{M.flagUp={i:s==='u'?0:1,x:X(84),t:0}},txt:`...mas o assistente levanta a bandeira: ${lvN(at)} estava impedido!`},
  {d:1,bub:{[ak]:pick(['Tava na linha!','Não tava!','Que isso, bandeira?'])}}];
 if(dk)bs.push({x:X(84),y:y1,d:.6,fly:{h:.3},by:ak,addLay:lvL(dk,X(84),y1,16),txt:`Tiro livre indireto para o ${lvTm(t)} no local do lance.`},{x:X(52),y:rnd(25,75),d:1,fly:{h:2.4},kick:1,by:dk});
 else bs.push({x:X(84),y:y1,d:.6,jump:1,txt:`Tiro livre indireto para o ${lvTm(t)}.`});
 bs.push({lay:null,d:.05});return bs}
/* lei da vantagem */
function lvAdvScene(s){const t=scT(s),X=x=>scX(s,x),v=scPick(s,['ATA','MEI','LAT'],[]);if(!v)return null;const m=scPick(s,['ATA','MEI'],[v]),d=scPick(t,['VOL','ZAG','LAT'],[]);if(!m||!d)return null;
 const vk=scK(s,v.i),mk=scK(s,m.i),dk=scK(t,d.i),y=rnd(28,72),y2=clamp(y+(y<50?14:-14),15,85),R0=esc(M.ref),si=s==='u'?0:1;M.S.fo[1-si]++;
 return[{d:.6,dr:vk,lay:Object.assign(lvL(vk,X(58),y,14),lvL(dk,X(61),y+1.5,18),lvL(mk,X(67),y2,14)),txt:`${lvN(v)} arranca em velocidade...`},
  {x:X(67),y:y2,d:.55,pass:1,s,i:m.i,by:vk,down:{[vk]:1},addLay:lvL(dk,X(59),y+1,10),txt:`${lvN(d)} chega atrasado e derruba ${lvN(v)}, mas a bola sobra para ${lvN(m)}...`},
  {d:1.3,lbl:'SIGA!',refT:{x:X(60),y:clamp(y+(y<50?6:-6),8,92)},fx:()=>{M.advS={t:0}},txt:`${R0} abre os braços: lei da vantagem! O jogo segue.`},
  {d:.6,dr:mk,addLay:lvL(mk,X(75),y2,14)},
  {d:.4,down:{},txt:R()<.4?`Na parada seguinte, ${R0} volta e adverte ${lvN(d)} pelo lance.`:''},{lay:null,d:.05}]}
function lvRules(s){const r=R();if(r<.035){const b=lvOffScene(s);if(b){lvQ(b);return true}}else if(r<.06){const b=lvAdvScene(s);if(b){lvQ(b);return true}}return false}
/* bola ao chão depois do atendimento */
function lvDropBall(){if(!M.pp)return;const s=M.pos||'u',bx=clamp(M.ball.x,15,85),by=clamp(M.ball.y,15,85),R0=esc(M.ref),p=scPick(s,['MEI','VOL'],[]);
 const bs=[{d:1.2,refT:{x:bx+1,y:by+1},txt:`O atendimento termina e ${R0} recomeça o jogo com bola ao chão para o ${lvTm(s)}.`},
  {x:bx,y:by,d:.9,fly:{h:1.4},jump:0,lbl:'BOLA AO CHÃO',addLay:p?lvL(scK(s,p.i),bx-(s==='u'?1.5:-1.5),by,14):{}}];
 if(p)bs.push({d:.4,dr:scK(s,p.i)});bs.push({lay:null,d:.05});for(const b of bs)M.q.push(b)}
/* assistentes correndo na linha, bandeira levantada */
function auxPos(pts,d){M.ax=M.ax||[{x:70},{x:30}];const tg=[clamp(Math.max(...pts.filter(p=>!p.u&&p.n).map(p=>p.x),50),50,96),clamp(Math.min(...pts.filter(p=>p.u&&p.n).map(p=>p.x),50),4,50)];
 const fu=M.flagUp;if(fu){fu.t+=d;if(fu.t>3.4)M.flagUp=null}const sf=lvSf();
 return[0,1].map(i=>{const a=M.ax[i];const t=fu&&fu.i===i?fu.x:tg[i];const dx=t-a.x,mx=14*sf*d;a.mv=Math.abs(dx)>.3?1:0;a.x+=Math.abs(dx)>mx?Math.sign(dx)*mx:dx;a.ph=(a.ph||0)+d*(a.mv?12:3)*sf;return{i,x:a.x,y:i?101.6:-1.6,mv:a.mv,ph:a.ph}})}
function auxDraw(px,py,r,a,uc,T){const X=px(a.x),Y=py(a.y);figDraw(X,Y,r*.85,{n:5,u:2,sk:1,ph:a.ph,sock:'#111'},uc,T,a.mv,1);const fu=M.flagUp,up=fu&&fu.i===a.i;
 ctx.strokeStyle='#ddd';ctx.lineWidth=Math.max(1.2,r*.15);ctx.beginPath();
 if(up){const w=Math.sin(T*14)*r*.25,top=Y<r*3.4,tx=top?X+r*2.6:X+r*.5,ty=top?Y-r*1.1:Y-r*3;ctx.moveTo(X+r*.4,Y-r*.6);ctx.lineTo(tx,ty);ctx.stroke();ctx.fillStyle='#ffd400';ctx.beginPath();ctx.moveTo(tx,ty);ctx.lineTo(tx+r*1+w,ty+r*.2);ctx.lineTo(tx+r*.9-w,ty+r*.75);ctx.lineTo(tx,ty+r*.7);ctx.closePath();ctx.fill();ctx.fillStyle='#e8202a';ctx.fillRect(tx,ty+r*.25,r*.45,r*.22);ctx.strokeStyle=`rgba(255,212,0,${.5+.4*Math.sin(T*8)})`;ctx.lineWidth=2;ctx.beginPath();ctx.arc(X,Y-r*.4,r*1.6,0,7);ctx.stroke()}
 else{ctx.moveTo(X+r*.6,Y-r*1.6);ctx.lineTo(X+r*.6,Y-r*.2);ctx.stroke();ctx.fillStyle='#ffd400';ctx.fillRect(X+r*.6,Y-r*1.6,r*.8,r*.55)}}
/* banco de reservas, técnicos, quarto árbitro e monitor do VAR (lado fixo do campo) */
function benchDraw(px0,py0,W,Hh,T){if(!M)return;const r=Math.max(5,W*.0105),uc=C('USR'),Y=py0(103.2),bw=W*.13,bh=r*1.7;
 const side=[[px0(33),uc.c1,uc.c2||'#fff',1],[px0(67),M.oc||'#888',M.ocb||'#fff',0]];
 for(const [cx,c1,c2,u] of side){ctx.fillStyle='rgba(10,14,20,.78)';ctx.fillRect(cx-bw/2,Y-bh*.55,bw,bh);ctx.fillStyle='rgba(255,255,255,.18)';ctx.fillRect(cx-bw/2,Y-bh*.55,bw,r*.3);
  const n=6;for(let i=0;i<n;i++){const x=cx-bw/2+bw*(i+.5)/n,hy=Y+Math.sin(T*1.7+i*1.3)*r*.08;ctx.fillStyle=c1;ctx.beginPath();ctx.arc(x,hy+r*.45,r*.42,0,7);ctx.fill();ctx.fillStyle=SKN4[(i*3+(u?1:2))%6];ctx.beginPath();ctx.arc(x,hy-r*.05,r*.3,0,7);ctx.fill()}
  /* área técnica e técnico */
  const ax=cx+(u?bw*.62:-bw*.62);ctx.strokeStyle='rgba(255,255,255,.45)';ctx.lineWidth=1;ctx.setLineDash([3,3]);ctx.strokeRect(ax-r*1.6,Y-r*1.3,r*3.2,r*2.2);ctx.setLineDash([]);
  const losing=u?M.gu<M.go:M.go<M.gu,ag=losing||M.varS||M.flagUp?1:0,sx=Math.sin(T*(ag?3.2:.8)+u)*r*(ag?.9:.3),hx=ax+sx,hy=Y-r*.2;
  ctx.fillStyle='#2b2f38';ctx.fillRect(hx-r*.38,hy-r*.35,r*.76,r*1.05);ctx.fillStyle=c1;ctx.fillRect(hx-r*.1,hy-r*.35,r*.2,r*.5);ctx.fillStyle=SKN4[u?2:4];ctx.beginPath();ctx.arc(hx,hy-r*.62,r*.32,0,7);ctx.fill();
  if(ag){ctx.strokeStyle='#2b2f38';ctx.lineWidth=r*.22;ctx.lineCap='round';const ar=Math.sin(T*6+u)*r*.5;ctx.beginPath();ctx.moveTo(hx-r*.35,hy-r*.2);ctx.lineTo(hx-r*.75,hy-r*.9+ar);ctx.moveTo(hx+r*.35,hy-r*.2);ctx.lineTo(hx+r*.8,hy-r*.9-ar);ctx.stroke()}}
 /* quarto árbitro com a placa de acréscimos */
 const fx=px0(50),fy=py0(102.2);if(M.ex&&M.exS!==M.ex+'@'+(M.ht?1:2)+(M.min>=90?'f':'h')){M.exS=M.ex+'@'+(M.ht?1:2)+(M.min>=90?'f':'h');M.exT=4.5}
 if(M.exT>0){M.exT-=1/60;ctx.fillStyle='#111';ctx.fillRect(fx-r*1.5,fy-r*3.4,r*3,r*1.8);ctx.strokeStyle='#ddd';ctx.lineWidth=1;ctx.strokeRect(fx-r*1.5,fy-r*3.4,r*3,r*1.8);ctx.fillStyle='#41ff6a';ctx.font=`800 ${Math.round(r*1.5)}px "Barlow Condensed"`;ctx.textAlign='center';ctx.fillText('+'+M.ex,fx,fy-r*2.05)}
 ctx.fillStyle='#111';ctx.fillRect(fx-r*.38,fy-r*.6,r*.76,r*1.1);ctx.fillStyle=SKN4[1];ctx.beginPath();ctx.arc(fx,fy-r*.85,r*.3,0,7);ctx.fill();
 /* monitor do VAR */
 if(M.var){const mx=px0(50)+r*2.6,my=py0(102.6),on=M.varS&&(M.varS.ph==='mon'||M.varS.ph==='tv');ctx.fillStyle='#444';ctx.fillRect(mx-r*.08,my-r*.6,r*.16,r*1.2);ctx.fillStyle=on?'#7fd3ff':'#1c2733';ctx.fillRect(mx-r*.9,my-r*1.5,r*1.8,r*1.1);ctx.strokeStyle='#ccc';ctx.lineWidth=1;ctx.strokeRect(mx-r*.9,my-r*1.5,r*1.8,r*1.1);ctx.fillStyle='#fff';ctx.font=`700 ${Math.round(r*.6)}px "Barlow Condensed"`;ctx.textAlign='center';ctx.fillText('VAR',mx,my-r*.75)}}
/* gestos do árbitro: mão no ponto, sinal da TV, vantagem */
function refGestDraw(px,py,W){if(!M||!M.ref2)return;const r=Math.max(5,W*.0105),X=px(M.ref2.x),Y=py(M.ref2.y),v=M.varS,a=M.advS;
 if(v){v.t+=1/60;ctx.lineCap='round';
  if(v.ph==='ear'){ctx.fillStyle='#f1c9a5';ctx.beginPath();ctx.arc(X+r*.55,Y-r*1.55,r*.2,0,7);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=1.5;for(let k=1;k<=2;k++){ctx.beginPath();ctx.arc(X+r*.8,Y-r*1.55,r*.35*k+Math.sin(v.t*8)*r*.06,-.8,.8);ctx.stroke()}}
  if(v.ph==='tv'){const p=Math.min(1,v.t/1.1),w=r*2.6,h=r*1.7,x0=X-w/2,y0=Y-r*2-h;ctx.strokeStyle='#fff';ctx.lineWidth=Math.max(2,r*.25);ctx.beginPath();const per=2*(w+h),L=per*p;let rem=L;const seg=[[x0,y0,x0+w,y0],[x0+w,y0,x0+w,y0+h],[x0+w,y0+h,x0,y0+h],[x0,y0+h,x0,y0]];ctx.moveTo(x0,y0);for(const [a1,b1,a2,b2] of seg){const sl=Math.hypot(a2-a1,b2-b1);if(rem<=0)break;const f=Math.min(1,rem/sl);ctx.lineTo(a1+(a2-a1)*f,b1+(b2-b1)*f);rem-=sl}ctx.stroke()}
  if(v.ph==='mon'||v.ph==='walk'){ctx.font=`800 ${Math.round(r*1.2)}px "Barlow Condensed"`;ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='rgba(0,0,0,.8)';ctx.fillStyle='#7fd3ff';const tx=v.ph==='mon'?'REVISÃO DO VAR':'VAR';ctx.strokeText(tx,X,Y-r*2.4);ctx.fillText(tx,X,Y-r*2.4)}}
 if(a){a.t+=1/60;if(a.t>1.6){M.advS=null;return}ctx.strokeStyle='#111';ctx.lineWidth=r*.25;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(X-r*.3,Y-r*.9);ctx.lineTo(X-r*1.5,Y-r*1.5);ctx.moveTo(X+r*.3,Y-r*.9);ctx.lineTo(X+r*1.5,Y-r*1.5);ctx.stroke()}}
function mOverlay(px,py,W,Hh){mOverlay0(px,py,W,Hh);if(M&&M.pp)refGestDraw(px,py,W)}
/* segurança do estádio */
const SEGN=['Básica','Reforçada','Profissional','Padrão FIFA'];
function segCost(){const s=stdD(),lv=s.seg||0;return Math.round((ECO(4e5)+20000+(s.cap||5000)*3)*(lv+1)/1000)*1000}
function segRisk(){const v=stdSec();return v>=1.35?'baixo':v>=1.05?'médio':'alto'}
function secRow(){const s=stdD(),lv=s.seg||0;return`<div class="mu" style="font-size:14px">🛡️ Segurança: <b style="color:var(--ink)">${SEGN[lv]}</b> · risco de tumulto ${segRisk()}${G.intd&&G.intd.n>0?` · <b style="color:var(--bad,#ff6b6b)">estádio interditado por mais ${G.intd.n} jogo(s)</b>`:''}</div>
 ${lv<3?`<div class="btns" style="margin-top:0"><button class="sm" data-a="segup">Investir em segurança (${SEGN[lv+1]}) · ${money(segCost())}</button></div><p class="mu" style="font-size:13px;margin:0">Mais seguranças, câmeras, catracas e revista na entrada: diminui tumultos e o risco de multa e interdição.</p>`:''}`}
function segUp(){const s=stdD(),lv=s.seg||0,c=segCost();if(lv>=3)return;if(G.cash<c){toast('Dinheiro insuficiente em caixa para esse investimento.');return}G.cash-=c;fiAdd('out',c);s.seg=lv+1;news('Segurança no estádio',`O ${C('USR').n} investiu ${money(c)} em segurança: nível ${SEGN[s.seg]}. A polícia elogiou o plano.`);toast(`Segurança agora é ${SEGN[s.seg]}.`);render()}
/* suborno: proposta, uso no jogo e investigação */
function brbVal(){return Math.round((ECO(2.5e5)+8000)/1000)*1000}
function brbUse(){if(G.brb&&!G.brb.u){M.refB='u';M.refK=.75;G.brb.u=1;G.brb.m=G.day;return true}return false}
function brbTick(){const b=G.brbI;if(!b||G.day<b.d)return;G.brbI=null;if(G.jobless)return;if(R()>=b.p){return}
 const fine=Math.round((ECO(1.2e6)+40000)/1000)*1000;G.cash-=fine;fiAdd('out',fine);G.conf=clamp(G.conf-30,0,100);G.fan=clamp(fanOf()-12,0,100);G.rep=clamp((G.rep||0)-8,0,100);
 mail('Tribunal de Justiça Desportiva','Escândalo de arbitragem',`Uma investigação da polícia e da federação encontrou mensagens e saques ligando o ${C('USR').n} ao árbitro de um jogo recente. O clube foi multado em ${money(fine)}. A diretoria está furiosa e a torcida protesta. O técnico ${G.coach} é apontado como mandante do esquema.`);
 feed('man',`Escândalo: ${C('USR').n} comprou árbitro`,`Investigação liga o técnico ${G.coach} a um esquema de arbitragem.`,{j:pick(JRN)});tlAdd('⚖️','Escândalo de arbitragem')}
