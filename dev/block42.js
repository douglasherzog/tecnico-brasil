/* ---------- v4.2: jogadas construídas, passes e chutes com lógica ---------- */
const LVH={def:['{n} cabeceia firme e {k} faz grande defesa!','{n} testa no canto e {k} voa para espalmar!'],fora:['{n} cabeceia, mas a bola sai por cima.','{n} sobe sozinho e cabeceia para fora!'],trave:['{n} cabeceia e a bola explode no travessão!'],blq:['{d} se antecipa e corta de cabeça antes de {n}.']};
const LVL={def:['{n} solta a bomba de fora da área e {k} espalma!','{n} arrisca de longe e {k} encaixa firme.'],fora:['{n} arrisca de fora da área... por cima do travessão.','{n} tenta de longe e a bola sai raspando a trave.'],trave:['{n} acerta um chutaço de fora e a bola carimba a trave!'],blq:['{n} tenta de longe e {d} bloqueia o chute.']};
const lvL=(k,x,y,v)=>({[k]:{x,y,v:v||16}});
function lvFut(k){const q=M.q;for(let i=q.length-1;i>=0;i--){const b=q[i];if(b.addLay&&b.addLay[k])return b.addLay[k];if(b.run&&b.run.k===k)return b.run;if(b.lay&&b.lay[k])return b.lay[k];if('lay' in b&&!b.lay)break}return M.pp&&M.pp[k]}
function lvPat(sh,kind){const p=sh.p.pos,r=R();if(p==='ZAG')return'cruz';if(p==='ATA')return r<.32?'cruz':r<.54?'tabela':r<.8?'enfiada':r<.92?'indiv':'fora';if(p==='MEI')return r<.28?'fora':r<.53?'tabela':r<.68?'enfiada':r<.84?'indiv':'cruz';return r<.33?'fora':r<.58?'cruz':r<.83?'tabela':'indiv'}
/* constrói o ataque até o ponto do chute; devolve as batidas */
function lvAttack(s,sh,pat,as){const t=scT(s),K=x=>scK(s,x.i),X=x=>scX(s,x),shk=K(sh),cur=lvFut(shk)||{x:50,y:50},y0=clamp(cur.y,26,74),A=lvN(sh),bs=[];
 const helper=(ps,hx,hy)=>{if(as&&as!==sh&&as.p.pos!=='GOL'&&R()<.5)return as;let L=scOut(s).filter(x=>x!==sh&&ps.includes(x.p.pos));if(!L.length)L=scOut(s).filter(x=>x!==sh);let b=null,bd=1e9;for(const x of L){const f=lvFut(K(x))||{x:50,y:50},dd=Math.hypot(scX(s,f.x)-hx,f.y-hy);if(dd<bd){bd=dd;b=x}}return b};
 if(pat==='tabela'){const B=helper(['MEI','ATA','LAT'],74,y0+(y0<50?7:-7));if(!B)return lvAttack(s,sh,'indiv');const bk=K(B),by=y0<50?7:-7;
  bs.push({s,i:sh.i,d:.5,pass:1,lay:Object.assign(lvL(shk,X(62),y0,18),lvL(bk,X(74),y0+by,16))});
  bs.push({d:.55,dr:shk,addLay:Object.assign(lvL(shk,X(70),y0,13),lvL(bk,X(78),y0+by,16)),txt:`${A} tabela com ${lvN(B)}...`});
  bs.push({s,i:B.i,d:.4,pass:1,addLay:lvL(shk,X(85),y0-by*.3,24)});
  bs.push({s,i:sh.i,d:.45,pass:1,lbl:'TABELA!',txt:`${lvN(B)} devolve de primeira e ${A} entra na área!`});
  bs.push({d:.3,dr:shk,addLay:lvL(shk,X(87.5),y0-by*.3,14)});return bs}
 if(pat==='cruz'){const side0=R()<.5,W=helper(['LAT','MEI','ATA'],66,side0?8:92);if(!W)return lvAttack(s,sh,'indiv');const wk=K(W),wf=lvFut(wk)||{y:50},wy=wf.y<50?rnd(5,10):rnd(90,95),hx=rnd(91,94),hy=rnd(43,57),df=scPick(t,['LAT','VOL'],[]),zg=scPick(t,['ZAG'],[]);
  const l1=Object.assign(lvL(wk,X(66),wy,22),lvL(shk,X(80),50+(wy<50?7:-7),14));if(df)l1[scK(t,df.i)]={x:X(70),y:wy+(wy<50?5:-5),v:14};
  bs.push({s,i:W.i,d:.55,pass:1,lay:l1});
  const l2=Object.assign(lvL(wk,X(89),wy+(wy<50?2:-2),20),lvL(shk,X(86),50+(wy<50?4:-4),15));if(df)l2[scK(t,df.i)]={x:X(87.5),y:wy+(wy<50?4:-4),v:16};if(zg)l2[scK(t,zg.i)]={x:X(hx-1.6),y:hy+2,v:14};
  bs.push({d:1.2,dr:wk,addLay:l2,txt:`${lvN(W)} avança pela ${wy<50===(s==='u')?'esquerda':'direita'} e vai até a linha de fundo...`});
  bs.push({x:X(hx),y:hy,d:.75,fly:{h:3.2,bend:wy<50?1.2:-1.2},kick:1,addLay:lvL(shk,X(hx),hy,24),txt:`...e cruza na área!`});return bs}
 if(pat==='enfiada'){const Pz=helper(['MEI','VOL'],60,50);if(!Pz)return lvAttack(s,sh,'indiv');const pk=K(Pz),y1=clamp(y0+rnd(-8,8),32,68),py0=clamp(50+rnd(-12,12),25,75);
  bs.push({s,i:Pz.i,d:.5,pass:1,lay:Object.assign(lvL(pk,X(60),py0,16),lvL(shk,X(76),y1,14))});
  bs.push({d:.4,dr:pk,addLay:lvL(pk,X(63),py0,12),txt:`${A} pede a bola nas costas da zaga...`});
  bs.push({x:X(86),y:y1,d:.6,fly:{h:0},kick:1,addLay:lvL(shk,X(86),y1,26),txt:`${lvN(Pz)} enfia a bola!`});
  bs.push({d:.25,dr:shk,addLay:lvL(shk,X(87),y1,14)});return bs}
 if(pat==='fora'){const fy=clamp(y0,32,68);bs.push({s,i:sh.i,d:.5,pass:1,lay:lvL(shk,X(67),fy,16)});bs.push({d:.6,dr:shk,addLay:lvL(shk,X(75),fy,13),txt:`${A} ajeita o corpo para o chute...`});return bs}
 /* jogada individual */
 const d=scPick(t,['ZAG','VOL','LAT'],[]),sd=y0<50?1:-1,kd=Object.keys(SKLB).filter(k=>k!=='carretilha'||(sh.p.ovr||0)>=72),sk=pick(kd);
 bs.push({s,i:sh.i,d:.5,pass:1,lay:lvL(shk,X(71),y0,16)});
 bs.push({d:.55,dr:shk,addLay:Object.assign(lvL(shk,X(78),y0,13),d?lvL(scK(t,d.i),X(81),y0,16):{}),txt:`${A} parte para cima da marcação...`});
 bs.push({x:X(81),y:y0+2.4*sd,d:.32,sp:18,fly:sk==='chapeu'?{h:2}:null,lbl:SKLB[sk],txt:lvF(pick(SKL[sk]),{n:A,d:d?lvN(d):'o marcador'}),addLay:Object.assign(lvL(shk,X(81.5),y0+2.4*sd,22),d?lvL(scK(t,d.i),X(80.5),y0-1.2*sd,20):{})});
 bs.push({d:.3,dr:shk,addLay:lvL(shk,X(85.5),y0+1.6*sd,16)});return bs}
/* chute: se o jogador estiver longe, ele conduz até a área antes */
function lvShot(s,kind,line,g,fx,opt){opt=opt||{};const q=M.q,lb=q[q.length-1],sp=s==='u'?'u':'o';let k=null;
 if(line==null&&lb&&lb.txt&&!opt.pat){line=lb.txt;lb.txt=null;if(/longe|fora da área/.test(line))opt.far=1}
 if(lb){if(lb.dr&&lb.dr[0]===sp)k=lb.dr;else if(lb.i!=null&&lb.s===s)k=scK(s,lb.i);else if(lb.who&&lb.who[0]===sp)k=lb.who}
 if(!M.pp||!k||!M.pp[k])return lvShot1(s,kind,line,g,fx);
 const f=lvFut(k)||M.pp[k];let zx=scX(s,f.x),zy=f.y;
 if(!opt.pat&&zx<79){zx=opt.far?rnd(72,77):rnd(79,87.5);zy=clamp(zy+(50-zy)*.45,28,72);lvB({d:.65,dr:k,addLay:lvL(k,scX(s,zx),zy,15)})}
 const t=scT(s),gk=lvGK(t),gkk=gk?scK(t,gk.i):null,hd=opt.pat==='cruz',side=R()<.5?1:-1,gy=50+side*rnd(1.6,3.4),X=x=>scX(s,x),dv=(y,v)=>gkk?{[gkk]:{x:X(99.4),y,v}}:{};
 if(kind==='gol')lvB({x:X(100.8),y:gy,d:.42,fly:{h:hd?.6:.25},kick:1,txt:line,g,fx,net:1,addLay:dv(R()<.65?50-side*2.6:gy,34),lbl:hd?'DE CABEÇA!':zx<80?'GOLAÇO!':null});
 else if(kind==='def'){lvB({x:X(99.3),y:gy,d:.45,fly:{h:hd?.6:.35},kick:1,txt:line,g,addLay:dv(gy,55)});lvB({x:X(rnd(92,97)),y:gy<50?rnd(28,40):rnd(60,72),d:.4,sp:10})}
 else if(kind==='fora'){const oy=50+side*rnd(3,9),over=R()<.55;lvB({x:X(103),y:over?50+side*rnd(0,3):oy+side*3,d:.5,fly:{h:over?(hd?1.5:2.5):.4},kick:1,txt:line,g});lvB({x:X(105),y:oy,d:.2})}
 else if(kind==='trave'){lvB({x:X(100),y:side>0?55.4:44.6,d:.42,fly:{h:.3},kick:1,txt:line,g:1,lbl:'NA TRAVE!'});lvB({x:X(rnd(86,90)),y:rnd(35,65),d:.4,sp:10})}
 else{const df=scPick(t,['ZAG','VOL','LAT'],[]),bx=Math.min(zx+2.4,97);lvB({x:X(bx),y:zy,d:.3,kick:1,txt:line,g,addLay:df?lvL(scK(t,df.i),X(bx),zy,30):{}});lvB({x:X(rnd(66,76)),y:clamp(zy+rnd(-18,18),5,95),d:.45,fly:{h:1.2}})}
 if(fx&&kind!=='gol')fx()}
/* jogada pela lateral sem finalização e tabela cortada (enchimento) */
function lvWingPlay(s){const a=scPick(s,['ATA','ZAG'],[]);if(!a||!M.pp)return false;const bs=lvAttack(s,a,'cruz');if(!bs.length)return false;lvQ(bs);const t=scT(s),gk=lvGK(t),last=bs[bs.length-1],r=R();
 if(r<.45){const zg=scPick(t,['ZAG'],[]);lvB({x:scX(s,rnd(66,76)),y:rnd(20,80),d:.6,fly:{h:2.4},kick:1,who:zg?scK(t,zg.i):null,txt:`${zg?lvN(zg):'A zaga'} sobe mais que ${lvN(a)} e afasta de cabeça.`})}
 else if(r<.75&&gk){lvB({x:last.x,y:last.y,d:.45,addLay:{[scK(t,gk.i)]:{x:last.x,y:last.y,v:45}},who:scK(t,gk.i),txt:`${lvN(gk)} sai do gol e segura firme no alto.`})}
 else{M.S.co[s==='u'?0:1]++;lvB({x:scX(s,100.5),y:last.y<50?-.5:100.5,d:.5,txt:`O zagueiro desvia para escanteio.`})}
 lvB({lay:null,d:.05});return true}
function lvCutPlay(s){const a=scPick(s,['ATA','MEI'],[]);if(!a||!M.pp)return false;const bs=lvAttack(s,a,'tabela');if(bs.length<4)return false;bs.length=3;lvQ(bs);const t=scT(s),d=scPick(t,['ZAG','VOL'],[]);if(!d)return true;
 const lb=bs[2];lvB({d:.4,x:scX(s,80),y:50,who:scK(t,d.i),txt:`${lvN(d)} lê a tabela e intercepta o passe.`,addLay:lvL(scK(t,d.i),scX(s,80),50,30)});lvB({x:scX(s,rnd(55,65)),y:rnd(25,75),d:.5,fly:{h:1.2},kick:1});lvB({lay:null,d:.05});return true}
function lvGoalAtt(g,s,name,last,fx){const st=Math.max(0,M.q.length-g.bs.length);lvShot(s,'gol',last,1,fx,{pat:g.pat});const ly=M.q[M.q.length-1].y;lvB({x:scX(s,101.6),y:ly,d:1.3});lvB({lay:null,d:.05});
 if(M.spd<3){const src=M.q.slice(st,M.q.length-2).map(b=>Object.assign({},b,{txt:null,fx:null,st:0,rep:1,lbl:null,wh:0,g:0}));if(src.length){src[0]=Object.assign({},src[0],{jump:1,lay:Object.assign({},g.bs[0].lay||{})});src.forEach(b=>lvB(b));lvB({rep:1,d:.5,lay:null})}}}
