/* ---------- v4.1: troca de lado, faltas duras, cartões encenados e confusões ---------- */
const FOUL={y:['{f} dá um carrinho por trás em {v}. Falta dura!','{f} puxa a camisa de {v} e para o contra-ataque.','{f} chega atrasado e acerta o tornozelo de {v}.','{f} dá uma tesoura em {v} na disputa.','{f} sobe com o braço aberto e acerta o rosto de {v}.','{f} derruba {v} por trás quando ele já tinha passado.'],
 r:['{f} entra de sola, com as travas, na canela de {v}! Lance feio!','Cotovelada de {f} em {v}! O árbitro viu tudo.','{f} dá uma voadora em {v}. Entrada criminosa!','{f} perde a cabeça e dá um tapa em {v}!','{f} pisa em {v} caído no chão. Que absurdo!'],
 pro:['Os jogadores do {t} cercam {ref}: "Não foi nada!"','{a} corre para cima do árbitro reclamando muito.','{b} pede cartão para {f} com as duas mãos.','A torcida xinga {ref} em coro.'],
 out:['chutando uma garrafa d\'água','sob vaias da torcida','reclamando com o quarto árbitro','de cabeça baixa, sem olhar para ninguém','batendo palmas irônicas para o árbitro'],
 fight:['Empurra-empurra! {a} e {b} se estranham.','Confusão generalizada! Jogadores dos dois times trocam empurrões.','{a} parte para cima de {b} e o tempo fecha.','O banco do {t} invade o campo e a turma do deixa-disso tenta separar.'],
 mate:['{a} e {b} discutem feio depois de um passe errado.','{a} cobra {b} aos gritos: "Volta para marcar!"','{a} reclama de {b}, que responde com o dedo na cara. Clima pesado no {t}.','{a} e {b} trocam empurrões! Briga entre companheiros do {t}.'],
 sep:['O capitão {c} entra no meio e separa os dois.','{c} abraça {a} e pede calma.','O auxiliar técnico grita da beira do campo e os dois se acalmam.'],
 refa:['{a} reclama de forma acintosa com {ref}, gesticulando muito.','{a} aplaude ironicamente a marcação de {ref}.','{a} vai tirar satisfação com {ref}: "Você está roubando!"','{a} corre atrás do árbitro pedindo explicação.'],
 refok:['{ref} conversa com {a} e manda o jogo seguir.','{ref} afasta {a} com a mão e não dá papo.']};
const BUB=['!!','#@$%!','?!','!!!','&%#!'];
function lvHeat(){return(M.clT?1:0)+(M.f&&M.f.fin?.6:0)+(M.f&&M.f.first?.4:0)+(M.min>70&&Math.abs(M.gu-M.go)<=1?.3:0)}
function lvCap(s){if(s==='u'){const c=G.capt&&lvOf('u',G.capt);if(c)return c}return lvSide(s).slice().sort((a,b)=>b.p.ovr-a.p.ovr)[0]}
function lvCard(mine,p,dr){M.cap=[];card(mine,p,dr);const c=M.cap;M.cap=null;c.forEach(x=>say(x[0],x[1]));const e=M.ev[M.ev.length-1];return e&&e.p===p.id&&(e.t==='r'||e.t==='y')?e.t:null}
function lvOff(s,x,p){const pp=M.pp&&M.pp[scK(s,x.i)];if(!pp)return;M.off={x:pp.x,y:pp.y,u:s==='u'?1:0,n:x.i,sk:pH(p.id,3)%6,ph:0,t:0};
 if(s==='o'){const k=x.i;for(let n=k;n<10;n++)M.pp['o'+n]=M.pp['o'+(n+1)]||M.pp['o'+n];delete M.pp['o10']}}
function lvShowCard(c,mine,p,x){const s=mine?'u':'o';const k=M.oxi.indexOf(p.id),pre=x&&M.pp[scK(s,x.i)]?Object.assign({},M.pp[scK(s,x.i)]):null;const t=lvCard(mine,p,c==='rd'?true:c==='y'?false:undefined);
 M.cardShow={c:t==='r'?'r':'y',t:0};M.lb={txt:t==='r'?'EXPULSO!':'CARTÃO AMARELO',t:0,g:t==='r'};if(typeof sndWhistle==='function')sndWhistle(1);
 if(t==='r'&&x){if(pre)M.pp[scK(s,x.i)]=pre;lvOff(s,x,p);if(typeof sndSwell==='function')sndSwell(.5,1.2)}return t}
/* falta dura com cartão */
function lvFoulScene(mine,p){const s=mine?'u':'o',t=scT(s),f=lvOf(s,p.id),v=scPick(t,['ATA','MEI','LAT'],[]);if(!f||!v||!M.pp)return false;const fk=scK(s,f.i),vk=scK(t,v.i),vp=M.pp[vk];if(!vp)return false;
 const direct=R()<.04,second=!direct&&(M.yc[p.id]||0)>=1,heat=lvHeat(),fight=R()<(direct?.45:.08+.22*heat),o={f:lvN(f),v:lvN(v),ref:esc(M.ref),t:lvTm(s),a:'',b:''};
 const bs=[],X=vp.x,Y=vp.y,lay={[fk]:{x:X-(s==='u'?1:-1)*.8,y:Y+.4,v:34},[vk]:{x:X,y:Y,v:10}};
 bs.push({x:X,y:Y,d:.6,lay,who:vk,txt:lvF(pick(direct?FOUL.r:FOUL.y),o),g:direct});
 bs.push({x:X+(s==='u'?-1:1)*.6,y:Y+.8,d:.9,down:{[vk]:1},wh:1,refT:{x:X+(Y<50?2:-2),y:Y+(Y<50?3:-3)},txt:`${esc(M.ref)} apita e corre para o lance. ${lvN(v)} fica caído.`});
 const pr={},bub={},sk=[];const fr=scOut(s).filter(x=>x!==f).slice(0,6).sort(()=>R()-.5).slice(0,2+(heat>0?1:0)),vr=scOut(t).filter(x=>x!==v).sort(()=>R()-.5).slice(0,2+(heat>0?1:0));
 fr.forEach((x,j)=>{pr[scK(s,x.i)]={x:X+rnd(-2.5,2.5),y:Y+(Y<50?3:-3)+rnd(-2,2),v:24};bub[scK(s,x.i)]=pick(BUB)});vr.forEach((x,j)=>{pr[scK(t,x.i)]={x:X+rnd(-2.5,2.5),y:Y+rnd(-2.5,2.5),v:24};if(R()<.6)bub[scK(t,x.i)]=pick(BUB)});
 o.a=fr[0]?lvN(fr[0]):o.f;o.b=vr[0]?lvN(vr[0]):o.v;bub[fk]='?!';
 bs.push({x:X,y:Y,d:1.4,addLay:pr,bub,txt:lvF(pick(FOUL.pro),o)});
 if(fight&&fr[0]&&vr[0]){const f2=fr.concat(scOut(s).filter(x=>x!==f&&!fr.includes(x)).slice(0,4-fr.length)),v2=vr.concat(scOut(t).filter(x=>!vr.includes(x)).slice(0,4-vr.length)),all=[...f2,...v2],fl={};all.forEach((x,j)=>{const ss=f2.includes(x)?s:t,an=j*2.4;fl[scK(ss,x.i)]={x:X+Math.cos(an)*rnd(1.8,3.4),y:Y+Math.sin(an)*rnd(1.8,3.2),v:28};sk.push(scK(ss,x.i))});fl[fk]={x:X+rnd(-1,1),y:Y+rnd(-1,1),v:28};sk.push(fk);
  bs.push({x:X,y:Y,d:1.8,addLay:fl,shk:sk,bub:Object.fromEntries(sk.map(k=>[k,pick(BUB)])),txt:lvF(pick(FOUL.fight),o),g:1,lbl:'CONFUSÃO!',fx:()=>{if(typeof sndSwell==='function')sndSwell(.7,1.6)}});
  bs.push({x:X,y:Y,d:1.2,shk:[],txt:`${esc(M.ref)} corre para o meio da confusão e separa os jogadores.`});}
 bs.push({x:X,y:Y,d:2,refT:{x:X+(Y<50?1.5:-1.5),y:Y+(Y<50?1.6:-1.6)},addLay:{[fk]:{x:X+(Y<50?1.5:-1.5)+(s==='u'?-1.2:1.2),y:Y+(Y<50?1.6:-1.6),v:16}},fx:()=>{const r=lvShowCard(direct?'rd':second?'2y':'y',mine,p,f);
  if(fight){const a=fr[0],b=vr[0];if(a&&R()<.5)lvCard(mine,a.p,false);if(b&&R()<.5)lvCard(!mine,b.p,false)}if(r==='r')setTimeout(()=>{if(M&&M.on)say(`${esc(p.n)} deixa o campo ${pick(FOUL.out)}.`)},900/lvSf())}});
 bs.push({x:X,y:Y,d:1.1,down:{}});bs.push({lay:null,d:.05,x:X,y:Y});
 lvQ(bs);return true}
/* discussão com o juiz ou entre companheiros */
function lvArgue(s){if(!M.pp)return false;const losing=s==='u'?M.gu<M.go:M.go<M.gu,o={ref:esc(M.ref),t:lvTm(s)};
 if(losing&&R()<.6||R()<.3){const L=scOut(s);if(L.length<3)return false;const tmp=L.filter(x=>persOf(x.p).tr==='temp'),a=pick(tmp.length?tmp:L),b=pick(L.filter(x=>x!==a)),c=lvCap(s);if(!a||!b)return false;
  const ak=scK(s,a.i),bk=scK(s,b.i),pp=M.pp[ak];if(!pp)return false;const X=clamp(pp.x,15,85),Y=clamp(pp.y,12,88);o.a=lvN(a);o.b=lvN(b);o.c=c&&c!==a&&c!==b?lvN(c):'';
  const bs=[{x:X+1.5,y:Y,d:.5,lay:{[ak]:{x:X,y:Y,v:16},[bk]:{x:X+1.4,y:Y+.3,v:22}}},{x:X+1.5,y:Y,d:1.6,bub:{[ak]:pick(BUB),[bk]:pick(BUB)},shk:R()<.4?[ak,bk]:[],txt:lvF(pick(FOUL.mate),o)}];
  if(o.c){bs.push({x:X+1.5,y:Y,d:1.2,addLay:{[scK(s,c.i)]:{x:X+.7,y:Y+.9,v:26}},shk:[],txt:lvF(pick(FOUL.sep),o)})}else bs.push({x:X+1.5,y:Y,d:1,shk:[],txt:'Os dois se afastam ainda trocando palavras.'});
  bs.push({lay:null,d:.05});lvQ(bs);return true}
 const a=scPick(s,['ATA','MEI','VOL','ZAG'],[]);if(!a)return false;const ak=scK(s,a.i),rf=M.ref2,pp=M.pp[ak];if(!pp||!rf)return false;o.a=lvN(a);const X=clamp(rf.x,10,90),Y=clamp(rf.y,10,90),yc=R()<.3,mine=s==='u';
 const bs=[{x:X+2,y:Y,d:.6,lay:{[ak]:{x:X+1.1,y:Y+.3,v:26}},refT:{x:X,y:Y},txt:lvF(pick(FOUL.refa),o)},{x:X+2,y:Y,d:1.4,bub:{[ak]:pick(BUB)}}];
 if(yc)bs.push({x:X+2,y:Y,d:1.8,fx:()=>{lvShowCard('y',mine,a.p,a);say(`${lvN(a)} foi advertido por reclamação.`)}});else bs.push({x:X+2,y:Y,d:.9,txt:lvF(pick(FOUL.refok),o)});
 bs.push({lay:null,d:.05});lvQ(bs);return true}
function figDown(X,Y,r,p,uc){ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(X+r*.3,Y+r*.7,r*1.9,r*.6,0,0,7);ctx.fill();const sk=SKN4[p.sk%6];
 ctx.strokeStyle='#111';ctx.lineCap='round';ctx.lineWidth=Math.max(1.6,r*.34);ctx.beginPath();ctx.moveTo(X+r*.6,Y-r*.2);ctx.lineTo(X+r*1.7,Y-r*.5);ctx.moveTo(X+r*.6,Y+r*.25);ctx.lineTo(X+r*1.75,Y+r*.45);ctx.stroke();
 kitDraw(X,Y,r*.95,p,uc);ctx.fillStyle=sk;ctx.beginPath();ctx.arc(X-r*1.25,Y,r*.48,0,7);ctx.fill();
 ctx.strokeStyle=sk;ctx.lineWidth=Math.max(1.3,r*.24);ctx.beginPath();ctx.moveTo(X-r*.6,Y-r*.6);ctx.lineTo(X+r*.1,Y-r*1.2);ctx.stroke()}
function bubDraw(X,Y,r,t){ctx.font=`800 ${Math.max(10,Math.round(r*1.15))}px "Barlow Condensed"`;const w=ctx.measureText(t).width+r*.8,h=r*1.5;ctx.fillStyle='rgba(255,255,255,.95)';ctx.beginPath();ctx.roundRect?ctx.roundRect(X-w/2,Y-h,w,h,r*.5):ctx.rect(X-w/2,Y-h,w,h);ctx.fill();ctx.beginPath();ctx.moveTo(X-r*.3,Y);ctx.lineTo(X,Y+r*.5);ctx.lineTo(X+r*.3,Y);ctx.fill();ctx.fillStyle='#c0261b';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(t,X,Y-h/2+.5);ctx.textBaseline='alphabetic'}
function cardDraw(px,py,r,d){const c=M.cardShow;if(!c)return;c.t+=d;if(c.t>2.2){M.cardShow=null;return}const rf=M.ref2,X=px(rf.x),Y=py(rf.y),k=Math.min(1,c.t*4),h=r*2.2*(.6+.4*k),w=h*.7,cy=Y-r*2.4-r*1.4*k;
 ctx.strokeStyle=SKN4[2];ctx.lineWidth=Math.max(1.5,r*.3);ctx.lineCap='round';ctx.beginPath();ctx.moveTo(X+r*.6,Y-r*.4);ctx.lineTo(X+r*.4,cy+h*.5);ctx.stroke();
 ctx.save();ctx.translate(X+r*.4,cy);ctx.rotate(-.12);ctx.shadowColor=c.c==='r'?'rgba(255,40,40,.9)':'rgba(255,220,40,.9)';ctx.shadowBlur=r*2*(1+Math.sin(c.t*12)*.3);ctx.fillStyle=c.c==='r'?'#e11d1d':'#ffd400';ctx.fillRect(-w/2,-h/2,w,h);ctx.shadowBlur=0;ctx.strokeStyle='rgba(0,0,0,.5)';ctx.lineWidth=1;ctx.strokeRect(-w/2,-h/2,w,h);ctx.restore()}
function offDraw(px,py,r,uc,d,T){const o=M.off;if(!o)return;o.t+=d;const ty=o.y<50?-4:104,dx=50-o.x,dy=ty-o.y,dd=Math.hypot(dx,dy),mx=3.2*lvSf()*d;if(dd>mx){o.x+=dx/dd*mx;o.y+=dy/dd*mx}o.ph+=d*6;if(o.t>9||dd<1){M.off=null;return}
 ctx.save();ctx.globalAlpha=Math.min(1,(9-o.t)/2);figDraw(px(o.x),py(o.y),r,{u:o.u,n:o.n,sk:o.sk,ph:o.ph},uc,T,.5,1);ctx.restore()}
function sideDraw(px,py,W,Hh){const uc=C('USR'),oc=C(M.opp);const lab=(x,c,sh,att)=>{const X=px(x),toR=px(att)>X;ctx.save();ctx.globalAlpha=.17;ctx.font=`800 ${Math.round(W*.085)}px "Barlow Condensed"`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=c;ctx.fillText(toR?`${sh} ▶`:`◀ ${sh}`,X,py(50));ctx.restore()};
 lab(25,uc.c1==='#ffffff'?uc.c2:uc.c1,uc.sh,100);lab(75,M.oc,oc?oc.sh:'',0);
 const gl=(x,c)=>{ctx.fillStyle=c;ctx.globalAlpha=.55;const X=px(x),w=Math.max(3,W*.006);ctx.fillRect(X-w/2,py(44.6),w,py(55.4)-py(44.6));ctx.globalAlpha=1};gl(-.6,uc.c1);gl(100.6,M.oc)}
