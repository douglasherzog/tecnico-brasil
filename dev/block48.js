/* ===== v4.8: substituição só com a bola parada, placa do quarto árbitro, cera na troca ===== */
const subLeft=()=>M?M.subs-(M.subPend||[]).length-(M.subScn||[]).length:0;
function subNum(team,id){const xi=team==='u'?M.xi:M.oxi,k=xi.indexOf(id);return shirtOf(id,team==='u'?1:0,k>=0?k:0)}
/* número de camisa de cada jogador na partida (titulares 1-11, quem entra 12 em diante) */
function shirtOf(id,u,n){if(!id||!M)return n+1;const S=M.shirt||(M.shirt={}),T=M.shirtT||(M.shirtT={});if(S[id])return S[id];const tm=u?'u':'o',used=new Set(Object.keys(S).filter(k=>T[k]===tm).map(k=>S[k]));let v=(M.tk||0)<1?n+1:0;if(!v||used.has(v)){v=12;while(used.has(v))v++}S[id]=v;T[id]=tm;return v}
const subLead=team=>team==='u'?M.gu>M.go:M.go>M.gu;
const ceraOk=team=>subLead(team)&&M.min>=75;
/* troca do usuário: espera a bola parar */
function subDo(o,i){if(!M||!o||!i||subLeft()<=0)return;
 const dead=!M.pp||M.paused&&(M.injW||M.injP)||M.ht&&M.tk<=45+M.st1+0||!M.on;
 if(dead){subDo0(o,i,false);return}
 (M.subPend=M.subPend||[]).push({o,i,at:M.tk+ri(0,2)});subUI();
 say(`⏳ ${esc(P(i).n)} está pronto na beira do campo para entrar no lugar de ${esc(P(o).n)}. Ele espera a bola parar.`);toast(`Troca pronta: ${P(i).n} entra quando a bola parar.`)}
function subFlush(){if(!M)return;const L=(M.subPend||[]).concat(M.subScn||[]);M.subPend=[];M.subScn=[];if(!L.length)return;for(const x of L)subDo0(x.o,x.i,false)}
/* troca do adversário */
function oSubDo(out,id,cera){const k=M.oxi.indexOf(out);if(k<0||!P(id))return;const pp=M.pp&&M.pp['o'+k];
 if(pp){(M.offs=M.offs||[]).push({x:pp.x,y:pp.y,u:0,n:k,num:shirtOf(out,0,k),sk:pH(out,3)%6,ph:0,t:0,slow:cera?1:0});M.pp['o'+k]={x:clamp(pp.x,10,90),y:pp.y<50?-1.5:101.5,ph:0,st:0}}
 M.oxi[k]=id;if(M.oap[out])M.oap[out].b=M.min;M.oap[id]={a:M.min,b:90};say(`🔄 Substituição no ${esc(C(M.opp).n)}: sai ${esc(P(out).n)}, entra ${esc(P(id).n)}.`);calcL()}
/* efeito da cera: acréscimo maior e jogo esfriado por uns minutos */
function ceraFx(team){if(M.tk<90+M.st1&&M.st2<9){M.st2++;M.tot++}M.coolT={s:team,until:M.min+3};calcL()}
function calcL(){calcL1();if(M&&M.coolT&&M.min<M.coolT.until){if(M.coolT.s==='u')M.lo*=.85;else M.lu*=.85}}
/* cena: bola sai, placa, quem sai caminha, quem entra corre, lateral */
function lvSubScene(team,list,cera){const out=list.map(x=>subNum(team,x.o)),inn=list.map(x=>subNum(team,x.i)),side=M.ball.y<50?-.6:100.6,bx=clamp(M.ball.x,8,92),tn=lvTm(team),opp=lvTm(team==='u'?'o':'u'),R0=esc(M.ref),nm=id=>esc(P(id).n),o1=list[0].o,bs=[];if(team==='u')(M.subScn=M.subScn||[]).push(...list);
 bs.push({x:bx,y:side,d:.7,fly:{h:.6},kick:1,txt:pick(['A bola sai pela lateral e o jogo para.','Bola pela linha lateral. Jogo parado.','O zagueiro manda para fora e o jogo para.'])});
 bs.push({d:1.6,wh:1,lbl:'SUBSTITUIÇÃO',fx:()=>{M.subB={o:out,i:inn,team,t:0}},txt:`O quarto árbitro levanta a placa: sai o ${out.join(' e o ')}, entra o ${inn.join(' e o ')} no ${tn}.`});
 bs.push({d:cera?3.6:1.9,fx:()=>{if(team==='u')M.subScn=(M.subScn||[]).filter(x=>!list.includes(x));for(const x of list)team==='u'?subDo0(x.o,x.i,cera):oSubDo(x.o,x.i,cera);if(cera)ceraFx(team)},
  txt:cera?pick([`${nm(o1)} sai caminhando bem devagar, cumprimenta os companheiros um por um... A torcida do ${opp} vaia: é cera!`,`Sem pressa nenhuma, ${nm(o1)} ainda para e ajeita a meia antes de sair. Cera do ${tn}!`,`${nm(o1)} sai pelo lado mais distante do banco, atravessando o campo inteiro. O ${opp} reclama da cera.`]):''});
 if(cera)bs.push({d:1.4,refT:{x:bx,y:clamp(side,5,95)},txt:pick([`${R0} pede pressa e aponta para o relógio.`,`${R0} avisa que vai dar mais acréscimo por causa da demora.`,`Os jogadores do ${opp} cercam ${R0} reclamando da cera.`])});
 bs.push({x:bx,y:side,d:.6,jump:1,txt:`Lateral para o ${team==='u'?opp:tn}. O jogo recomeça.`},{lay:null,d:.05});return bs}
/* a cada minuto: trocas pendentes e trocas do adversário */
function lvSubTick(fast){if(M.coolT&&M.min>=M.coolT.until){M.coolT=null;calcL()}
 const L=M.subPend||[];if(L.length){if(fast||!M.pp)subFlush();else if(M.tk>=Math.min(...L.map(x=>x.at))){M.subPend=[];const cera=ceraOk('u');for(const b of lvSubScene('u',L,cera))lvB(b)}}
 for(const s of M.osub)if(s.m===M.min&&!s.done&&!M.ex){s.done=1;const out=pick(M.oxi.filter(id=>P(id).pos!=='GOL'));if(!out||!P(s.id))continue;
  if(fast||!M.pp){M.oxi[M.oxi.indexOf(out)]=s.id;M.oap[out].b=M.min;M.oap[s.id]={a:M.min,b:90};if(!fast)say(`Substituição no ${esc(C(M.opp).n)}: sai ${esc(P(out).n)}, entra ${esc(P(s.id).n)}.`)}
  else for(const b of lvSubScene('o',[{o:out,i:s.id}],ceraOk('o')))lvB(b)}}
/* placa do quarto árbitro */
function subBDraw(px0,py0,W){const b=M&&M.subB;if(!b)return;b.t+=1/60;if(b.t>4){M.subB=null;return}const r=Math.max(5,W*.0105),x=px0(45),y=py0(102.2)-r*.3,up=Math.min(1,b.t*3),bw=r*3.4,bh=r*2.6,top=y-r*1.2-bh*up;
 ctx.fillStyle='#111';ctx.fillRect(x-r*.38,y-r*.6,r*.76,r*1.1);ctx.fillStyle=SKN4[2];ctx.beginPath();ctx.arc(x,y-r*.85,r*.3,0,7);ctx.fill();
 ctx.strokeStyle='#111';ctx.lineWidth=r*.22;ctx.beginPath();ctx.moveTo(x-r*.3,y-r*.6);ctx.lineTo(x-r*.9,top+bh);ctx.moveTo(x+r*.3,y-r*.6);ctx.lineTo(x+r*.9,top+bh);ctx.stroke();
 ctx.fillStyle='#0b0b0b';ctx.fillRect(x-bw/2,top,bw,bh);ctx.strokeStyle='#bbb';ctx.lineWidth=1;ctx.strokeRect(x-bw/2,top,bw,bh);
 ctx.font=`800 ${Math.round(r*1.05)}px "Barlow Condensed"`;ctx.textAlign='center';ctx.fillStyle='#ff3b3b';ctx.fillText(b.o.join(' '),x,top+bh*.44);ctx.fillStyle='#41ff6a';ctx.fillText(b.i.join(' '),x,top+bh*.9)}
