/* ---------- v4.0: partida mais real (bola parada, dribles, visual) ---------- */
const SKL={caneta:['{n} enfia a bola entre as pernas de {d}: CANETA!','Que caneta de {n} em {d}! A torcida vai ao delírio.'],
 chapeu:['{n} levanta a bola por cima de {d} e pega do outro lado: CHAPÉU!','Chapéu desmoralizante de {n} em {d}!'],
 meialua:['{n} toca de um lado, corre pelo outro e deixa {d} para trás: MEIA-LUA!','Meia-lua de {n}! {d} fica olhando.'],
 elastico:['{n} faz o elástico e {d} vai para o lado errado!','Elástico de {n}! {d} compra a finta.'],
 pedalada:['{n} pedala na frente de {d} e arranca!','Pedaladas de {n}... {d} não sabe para onde ir.'],
 carretilha:['{n} prende a bola entre os pés e faz a carretilha por cima de {d}!','CARRETILHA! {n} passa a bola por cima da própria cabeça e de {d}.'],
 roleta:['{n} gira sobre a bola, a roleta, e se livra de {d}!','Que roleta de {n}! {d} fica no vácuo.'],
 corte:['{n} corta para dentro e {d} passa direto.','Corte seco de {n} e {d} escorrega.'],
 desarme:['{d} dá um carrinho limpo e desarma {n}.','{n} tenta o drible, mas {d} chega antes e rouba a bola.']};
const SKLB={caneta:'CANETA!',chapeu:'CHAPÉU!',meialua:'MEIA-LUA!',elastico:'ELÁSTICO!',pedalada:'PEDALADA!',carretilha:'CARRETILHA!',roleta:'ROLETA!',corte:'CORTE SECO!'};
const scX=(s,x)=>s==='u'?x:100-x,scK=(s,i)=>(s==='u'?'u':'o')+i,scT=s=>s==='u'?'o':'u';
const scLay=(s,o,ls)=>{for(const x of ls)o[scK(s,x.i)]={x:scX(s,x.x),y:x.y,v:x.v};return o};
function sndKick(v){if(typeof AC==='undefined'||!AC||!SN)return;try{const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(45,t+.12);g.gain.setValueAtTime(.35*(v||1),t);g.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+.18)}catch(e){}}
function scPos(s,i){const p=M.pp&&M.pp[scK(s,i)];return p?{x:scX(s,p.x),y:p.y}:{x:50,y:50}}/* posição no referencial de ataque */
const scOut=s=>lvSide(s).filter(x=>x.p.pos!=='GOL');
function scPick(s,ps,ex){const L=scOut(s).filter(x=>!ex.includes(x));const f=L.filter(x=>ps.includes(x.p.pos));return(f.length?pick(f):pick(L))||null}
/* falta perigosa com barreira */
function lvFKScene(s,kind,tk,line,fx,rep){const t=scT(s),bx=rnd(70,79),by=rnd(26,74),X=scX(s,bx);tk=tk||scPick(s,['MEI','ATA'],[]);if(!tk)return[];const used=[tk],lay={},bs=[];
 const dx=(100-bx)*1.05,dy=(50-by)*.68,L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,wx=bx+ux*9.15/1.05,wy=by+uy*9.15/.68,n=Math.abs(by-50)<14?5:4,wall=[];
 for(let k=0;k<n;k++){const d=scPick(t,['ZAG','VOL','LAT','MEI','ATA'],wall);if(!d)break;wall.push(d);const o=(k-(n-1)/2)*.62;wall[k].wp={x:wx-uy*o/1.05,y:wy+ux*o/.68}}
 const ld={};for(const d of wall)ld[scK(t,d.i)]={x:scX(s,d.wp.x),y:d.wp.y,v:30};
 const gk=lvGK(t);if(gk)ld[scK(t,gk.i)]={x:scX(s,99.2),y:50+(by<50?3:-3),v:20};
 ld[scK(s,tk.i)]={x:scX(s,bx-2.2),y:by+(by<50?-1.5:1.5),v:30};
 const box=[];for(let k=0;k<4;k++){const a=scPick(s,['ZAG','ATA','MEI','VOL','LAT'],used.concat(box));if(!a)break;box.push(a);const ax=rnd(88.5,94),ay=rnd(36,64);ld[scK(s,a.i)]={x:scX(s,ax),y:ay,v:26};const m=scPick(t,['ZAG','VOL','LAT','MEI'],scOut(t).filter(x=>ld[scK(t,x.i)]));if(m)ld[scK(t,m.i)]={x:scX(s,ax+1.3),y:ay+(ay<50?.9:-.9),v:26}}
 Object.assign(lay,ld);const spray={x1:scX(s,wx-1.3*ux+uy*2.6/1.05),y1:wy-1.3*uy*1.5-ux*2.6/.68,x2:scX(s,wx-1.3*ux-uy*2.6/1.05),y2:wy-1.3*uy*1.5+ux*2.6/.68,bx:X,by:by};
 bs.push({x:X,y:by,jump:1,d:1.5,lay,txt:line?null:`Falta perigosa para o ${lvTm(s)}. Barreira com ${wall.length} jogadores.`,wh:1});
 bs.push({x:X,y:by,d:1.1,spray,txt:`${esc(M.ref)} marca os 9,15 m com o spray. ${lvN(tk)} ajeita a bola.`,who:scK(s,tk.i)});
 bs.push({x:X,y:by,d:.5,who:scK(s,tk.i),run:{k:scK(s,tk.i),x:scX(s,bx-.6),y:by}});
 const side=R()<.5?1:-1,gy=50+side*rnd(2.5,3.6),bend=(by<50?1:-1)*rnd(2,3.5);let ex=100.8,ey=gy,h=2.4;
 if(kind==='fora'){ex=103;ey=50+side*rnd(5,9);h=3.6}else if(kind==='trave'){ex=100;ey=side>0?55.4:44.6}else if(kind==='def'){ex=99.4;ey=gy}else if(kind==='barr'){const w=wall[0];ex=w?w.wp.x:bx+6;ey=w?w.wp.y:by;h=1.2}
 const dive={};if(gk){dive[scK(t,gk.i)]={x:scX(s,99.4),y:kind==='gol'&&R()<.6?50-side*2:ey,v:kind==='def'?60:34}}
 bs.push({x:scX(s,ex),y:ey,d:.75,fly:{h,bend},kick:1,txt:line||{gol:`${lvN(tk)} cobra por cima da barreira... GOOOL!`,def:`${lvN(tk)} cobra com efeito e ${lvN(gk)} voa para espalmar!`,fora:`${lvN(tk)} cobra a falta por cima do gol.`,barr:`${lvN(tk)} bate e a bola explode na barreira.`,trave:`${lvN(tk)} cobra a falta e a bola carimba a trave!`}[kind],g:kind==='gol'||kind==='trave',fx,addLay:dive,lbl:kind==='gol'?'GOLAÇO DE FALTA!':kind==='trave'?'NA TRAVE!':null,net:kind==='gol'});
 if(kind==='def')bs.push({x:scX(s,rnd(96,102)),y:ey<50?rnd(-2,4):rnd(96,102),d:.5,sp:12,txt:`Escanteio para o ${lvTm(s)}.`});
 else if(kind==='barr'||kind==='trave')bs.push({x:scX(s,rnd(70,84)),y:rnd(30,70),d:.5,fly:{h:1.4},txt:null});
 else if(kind==='fora')bs.push({x:scX(s,104),y:ey,d:.3});
 else bs.push({x:scX(s,101.5),y:ey,d:1.2});
 bs.push({lay:null,d:.05,x:kind==='gol'?scX(s,101.5):undefined,y:kind==='gol'?ey:undefined});
 return bs}
/* escanteio */
function lvCornerScene(s,kind,hd,line,fx,tk){const t=scT(s),cy=R()<.5?0:100,lay={},bs=[];tk=tk||scPick(s,['MEI','LAT'],hd?[hd]:[]);if(!tk)return[];const used=[tk];
 lay[scK(s,tk.i)]={x:scX(s,100.8),y:cy?100.9:-.9,v:34};const hx=rnd(91,95),hy=rnd(42,58);
 hd=hd&&hd!==tk?hd:scPick(s,['ZAG','ATA'],used);if(hd){used.push(hd);lay[scK(s,hd.i)]={x:scX(s,hx-3),y:hy+rnd(-4,4),v:28}}
 const mk=[];for(let k=0;k<4;k++){const a=scPick(s,['ZAG','ATA','MEI','VOL'],used);if(!a)break;used.push(a);const ax=rnd(86,95),ay=rnd(36,64);lay[scK(s,a.i)]={x:scX(s,ax),y:ay,v:28};const m=scPick(t,['ZAG','VOL','LAT','MEI','ATA'],mk);if(m){mk.push(m);lay[scK(t,m.i)]={x:scX(s,ax+1),y:ay+.8,v:28}}}
 if(hd){const m=scPick(t,['ZAG','VOL'],mk);if(m){mk.push(m);lay[scK(t,m.i)]={x:scX(s,hx-2),y:hy+1.5,v:28}}}
 const np=scPick(t,['LAT','MEI','VOL'],mk);if(np)lay[scK(t,np.i)]={x:scX(s,99.6),y:cy?57:43,v:28};const gk=lvGK(t);if(gk)lay[scK(t,gk.i)]={x:scX(s,98.8),y:50+(cy?2:-2),v:20};
 bs.push({x:scX(s,100.4),y:cy?100.2:-.2,jump:1,d:1.5,lay,txt:line&&line.pre?line.pre:`Escanteio para o ${lvTm(s)}. ${lvN(tk)} vai cobrar.`});
 bs.push({x:scX(s,100.4),y:cy?100.2:-.2,d:.6,who:scK(s,tk.i)});
 const hl={};if(hd)hl[scK(s,hd.i)]={x:scX(s,hx),y:hy,v:30};
 bs.push({x:scX(s,hx),y:hy,d:.85,fly:{h:3.8,bend:cy?1.5:-1.5},kick:1,addLay:hl,txt:`${lvN(tk)} levanta na área...`});
 const H=hd?lvN(hd):'';
 if(kind==='gol'||kind==='bic'){const gy=50+(R()<.5?1:-1)*rnd(1.5,3.3),dv={};if(gk)dv[scK(t,gk.i)]={x:scX(s,99.3),y:gy+(R()<.5?3:-3),v:40};bs.push({x:scX(s,100.9),y:gy,d:.45,sp:16,kick:1,who:hd?scK(s,hd.i):null,addLay:dv,txt:line&&line.last||(kind==='bic'?`${H} se joga de costas e acerta uma BICICLETA! GOLAÇO!`:`${H} sobe mais que todo mundo e testa firme pro fundo da rede! GOL!`),g:1,fx,lbl:kind==='bic'?'BICICLETA!':'DE CABEÇA!',net:1});bs.push({x:scX(s,101.6),y:gy,d:1.1});bs.push({lay:null,d:.05})}
 else if(kind==='gk'){bs.push({x:scX(s,hx),y:hy,d:.45,addLay:gk?{[scK(t,gk.i)]:{x:scX(s,hx+.5),y:hy,v:45}}:{},txt:`${lvN(gk)} sai do gol e segura firme no alto.`,who:gk?scK(t,gk.i):null});bs.push({lay:null,x:scX(s,94),y:hy,d:.4})}
 else if(kind==='fora'){const gy=50+(R()<.5?1:-1)*rnd(5,9);bs.push({x:scX(s,103),y:gy,d:.5,fly:{h:1.6},kick:1,who:hd?scK(s,hd.i):null,txt:`${H} cabeceia, mas a bola passa por cima do travessão.`});bs.push({lay:null,d:.05})}
 else{bs.push({x:scX(s,rnd(68,78)),y:rnd(25,75),d:.6,fly:{h:2.4},kick:1,txt:`A zaga do ${lvTm(t)} afasta de cabeça.`});bs.push({lay:null,d:.05})}
 return bs}
/* lateral */
function lvThrowScene(s){const t=scT(s),x=rnd(22,80),cy=R()<.5?0:100,th=scPick(s,['LAT','VOL','MEI'],[]);if(!th)return[];const rc=scPick(s,['MEI','ATA','VOL'],[th]),m=scPick(t,['LAT','VOL','MEI'],[]),lay={};
 lay[scK(s,th.i)]={x:scX(s,x),y:cy?101.4:-1.4,v:30};const rx=x+rnd(2,6),ry=cy?rnd(86,93):rnd(7,14);if(rc)lay[scK(s,rc.i)]={x:scX(s,rx),y:ry,v:26};if(m)lay[scK(t,m.i)]={x:scX(s,rx+1.2),y:ry+(cy?-1.4:1.4),v:26};
 return[{x:scX(s,x),y:cy?101:-1,jump:1,d:1.1,lay,txt:`Lateral para o ${lvTm(s)}. ${lvN(th)} cobra.`,who:scK(s,th.i),thr:scK(s,th.i)},{x:scX(s,rx),y:ry,d:.55,fly:{h:1.3},who:rc?scK(s,rc.i):null},{lay:null,d:.05,thr:null}]}
/* tiro de meta */
function lvGKScene(s){const t=scT(s),gk=lvGK(s);if(!gk)return[];const gy=R()<.5?40:60,rc=scPick(s,['ATA','MEI'],[]),m=scPick(t,['ZAG','VOL'],[]),lay={};lay[scK(s,gk.i)]={x:scX(s,3.5),y:gy,v:24};
 const rx=rnd(46,60),ry=rnd(25,75);if(rc)lay[scK(s,rc.i)]={x:scX(s,rx),y:ry,v:22};if(m)lay[scK(t,m.i)]={x:scX(s,rx+.9),y:ry+.6,v:22};
 const win=R()<.5;return[{x:scX(s,5.5),y:gy,jump:1,d:1.2,lay,txt:`Tiro de meta para o ${lvTm(s)}. ${lvN(gk)} ajeita a bola.`},{x:scX(s,5.5),y:gy,d:.45,who:scK(s,gk.i),run:{k:scK(s,gk.i),x:scX(s,4.6),y:gy}},
  {x:scX(s,rx),y:ry,d:1.05,fly:{h:5},kick:1,txt:`${lvN(gk)} manda o chutão para o meio-campo.`},{x:scX(s,rx+(win?6:-7)),y:ry+rnd(-6,6),d:.5,fly:{h:1},txt:win?`${lvN(rc)} ganha no alto e ajeita para o time.`:`${lvN(m)} sobe mais e afasta de cabeça.`},{lay:null,d:.05}]}
/* pênalti */
function lvPenScene(s,kind,tk,pre,last,fx){const t=scT(s),gk=lvGK(t),lay={},bs=[];tk=tk||scPick(s,['ATA','MEI'],[]);if(!tk)return[];
 for(const sd of[s,t])for(const x of scOut(sd)){if(x.i===tk.i&&sd===s)continue;lay[scK(sd,x.i)]={x:scX(s,rnd(76,82)),y:rnd(28,72),v:30}}
 lay[scK(s,tk.i)]={x:scX(s,86.6),y:50.5,v:30};if(gk)lay[scK(t,gk.i)]={x:scX(s,99.6),y:50,v:20};
 bs.push({x:scX(s,89.5),y:50,jump:1,d:1.6,lay,txt:pre[0]||`Pênalti para o ${lvTm(s)}!`,g:1,wh:1});for(const l of pre.slice(1))bs.push({x:scX(s,89.5),y:50,d:1.2,txt:l});
 bs.push({x:scX(s,89.5),y:50,d:1.1,who:scK(s,tk.i),txt:`${lvN(tk)} ajeita a bola na marca. ${lvN(gk)} se mexe na linha...`});
 bs.push({x:scX(s,89.5),y:50,d:.45,who:scK(s,tk.i),run:{k:scK(s,tk.i),x:scX(s,88.9),y:50}});
 const cav=kind==='gol'&&R()<.1,side=R()<.5?1:-1,gy=cav?50:50+side*rnd(2.2,3.4),gside=kind==='def'?side:(R()<.75?-side:side),dv={};if(gk)dv[scK(t,gk.i)]={x:scX(s,99.6),y:cav?50+side*3.5:50+gside*3.4,v:kind==='def'?40:30};
 let ex=100.8,ey=gy,h=cav?1.6:.35;if(kind==='def'){ex=99.6}else if(kind==='fora'){ex=103;ey=50+side*rnd(4.5,7);h=1.4}
 bs.push({x:scX(s,ex),y:ey,d:cav?.9:.42,fly:{h},kick:1,addLay:dv,txt:last,g:1,fx,net:kind==='gol',lbl:cav?'CAVADINHA!':null});
 if(kind==='def')bs.push({x:scX(s,rnd(92,97)),y:ey<50?rnd(30,40):rnd(60,70),d:.5,sp:10});else bs.push({x:scX(s,kind==='gol'?101.6:104),y:ey,d:1});
 bs.push({lay:null,d:.05});return bs}
/* cruzamento em jogo corrido */
function lvCrossScene(s,kind,hd,cr,line,fx){const t=scT(s),wy=R()<.5?rnd(6,14):rnd(86,94),wx=rnd(84,92),gk=lvGK(t);cr=cr&&cr!==hd?cr:scPick(s,['LAT','MEI'],hd?[hd]:[]);if(!cr||!hd)return[];const lay={},hx=rnd(91,94),hy=rnd(43,57);
 lay[scK(s,cr.i)]={x:scX(s,wx),y:wy,v:30};lay[scK(s,hd.i)]={x:scX(s,hx-4),y:hy,v:26};const m=scPick(t,['ZAG'],[]);if(m)lay[scK(t,m.i)]={x:scX(s,hx-2),y:hy+2,v:24};
 const gy=50+(R()<.5?1:-1)*rnd(1.5,3.3),dv={};if(gk)dv[scK(t,gk.i)]={x:scX(s,99.3),y:gy+(R()<.5?3:-3),v:40};const vol=kind==='vol';
 return[{x:scX(s,wx),y:wy,d:.8,lay,who:scK(s,cr.i)},{x:scX(s,hx),y:hy,d:.8,fly:{h:vol?1.6:3.4,bend:wy<50?1:-1},kick:1,addLay:{[scK(s,hd.i)]:{x:scX(s,hx),y:hy,v:30}},txt:`${lvN(cr)} cruza na área...`},
  {x:scX(s,100.9),y:gy,d:.42,sp:18,kick:1,who:scK(s,hd.i),addLay:dv,txt:line,g:1,fx,net:1,lbl:kind==='bic'?'BICICLETA!':vol?'DE VOLEIO!':'DE CABEÇA!'},{x:scX(s,101.6),y:gy,d:1.1},{lay:null,d:.05}]}
/* drible */
function lvSkillScene(s,kind,c,d,line){if(!c||!d)return[];const ck=scK(s,c.i),dk=scK(scT(s),d.i),p=scPos(s,c.i),cx=clamp(p.x,25,80),cy=clamp(p.y,12,88),u=(a,b)=>({x:scX(s,a),y:b}),sd=cy<50?1:-1;
 const L=(o)=>{const r={};for(const k in o)r[k]=Object.assign(u(o[k][0],o[k][1]),{v:o[k][2]||14});return r};
 const bs=[{x:scX(s,cx),y:cy,d:.55,lay:L({[ck]:[cx,cy,16],[dk]:[cx+3.4,cy,16]}),who:ck}];const lb=SKLB[kind];
 if(kind==='caneta'){bs.push({x:scX(s,cx+3.4),y:cy,d:.25,sp:16,kick:1,txt:line,lbl:lb,addLay:L({[ck]:[cx+2.6,cy+1.8*sd,20]})});bs.push({x:scX(s,cx+6.5),y:cy,d:.4,sp:12,addLay:L({[ck]:[cx+6.5,cy,22]}),who:ck})}
 else if(kind==='chapeu'||kind==='carretilha'){if(kind==='carretilha')bs.push({x:scX(s,cx-.6),y:cy,d:.25,who:ck});bs.push({x:scX(s,cx+6.5),y:cy,d:.7,fly:{h:kind==='carretilha'?2.6:2.2},kick:1,txt:line,lbl:lb,addLay:L({[ck]:[cx+6.5,cy+.2,16]})});bs.push({x:scX(s,cx+7),y:cy,d:.25,who:ck})}
 else if(kind==='meialua'){bs.push({x:scX(s,cx+6.5),y:cy-2.2*sd,d:.55,sp:10,kick:1,txt:line,lbl:lb,addLay:L({[ck]:[cx+6.5,cy+2.6*sd,20]})});bs.push({x:scX(s,cx+7.5),y:cy,d:.4,addLay:L({[ck]:[cx+7.5,cy,20]}),who:ck})}
 else if(kind==='elastico'||kind==='pedalada'||kind==='corte'){bs.push({x:scX(s,cx+1),y:cy+1.4*sd,d:.3,sp:16,addLay:L({[ck]:[cx+1,cy+1.4*sd,18],[dk]:[cx+3,cy+2.6*sd,22]})});bs.push({x:scX(s,cx+1.4),y:cy-2*sd,d:.25,sp:18,txt:line,lbl:lb,addLay:L({[ck]:[cx+1.4,cy-2*sd,22]})});bs.push({x:scX(s,cx+6),y:cy-1.6*sd,d:.45,addLay:L({[ck]:[cx+6,cy-1.6*sd,22]}),who:ck})}
 else if(kind==='roleta'){bs.push({x:scX(s,cx+1.5),y:cy,d:.2,addLay:L({[ck]:[cx+1.6,cy-1.2*sd,16],[dk]:[cx+2.6,cy,18]})});bs.push({x:scX(s,cx+2),y:cy+1.4*sd,d:.3,txt:line,lbl:lb,addLay:L({[ck]:[cx+2.6,cy+1.6*sd,18]})});bs.push({x:scX(s,cx+6.5),y:cy+1*sd,d:.4,addLay:L({[ck]:[cx+6.5,cy+1*sd,20]}),who:ck})}
 else{/* desarme */bs.push({x:scX(s,cx+1.6),y:cy,d:.35,txt:line,addLay:L({[dk]:[cx+1.2,cy,30]}),who:dk});bs.push({x:scX(s,cx-3),y:cy+rnd(-6,6),d:.4,sp:10,who:dk})}
 bs.push({lay:null,d:.05});return bs}
function lvSkillKind(p){const r=R(),f=(p.ovr||60)>=72;return r<.15?'caneta':r<.27?'chapeu':r<.38?'meialua':r<.5?'elastico':r<.6?'pedalada':r<.66&&f?'carretilha':r<.73?'roleta':r<.85?'corte':'desarme'}
function lvSkill(s,c){const t=scT(s);c=c||scPick(s,['ATA','MEI','LAT'],[]);const d=scPick(t,['ZAG','LAT','VOL'],[]);if(!c||!d)return null;const k=lvSkillKind(c.p);return{k,bs:lvSkillScene(s,k,c,d,lvF(pick(SKL[k]),{n:lvN(c),d:lvN(d)}))}}
const lvQ=bs=>{for(const b of bs)lvB(b)};
const lvLong=()=>M.spd<3;
/* lances sem gol: substitui parte do enchimento por cenas */
function lvFiller(fast){if(fast||!M.pp)return lvFiller1(fast);const s=R()<M.pu?'u':'o',si=s==='u'?0:1,r=R();
 if(r<.12){const k=lvSkill(s);if(k){lvQ(k.bs);return}}
 else if(r<.17&&lvLong()){M.S.fo[1-si]++;const q=R(),kind=q<.4?'barr':q<.68?'fora':q<.9?'def':'trave';M.S.sh[si]++;M.S.xg[si]+=.05;if(kind==='def'){M.S.ot[si]++;M.S.sv[1-si]++;M.S.co[si]++}lvQ(lvFKScene(s,kind));return}
 else if(r<.24&&lvLong()){M.S.co[si]++;const q=R(),kind=q<.5?'cort':q<.75?'gk':'fora';if(kind==='fora'){M.S.sh[si]++;M.S.xg[si]+=.04}lvQ(lvCornerScene(s,kind));return}
 else if(r<.31){lvQ(lvThrowScene(s));return}
 else if(r<.35&&lvLong()){lvQ(lvGKScene(s));return}
 return lvFiller1(fast)}
/* chances: mesma estatística, com pênalti e escanteio encenados */
function lvChance(s,fast){if(fast||!M.pp)return lvChance1(s,fast);const si=s==='u'?0:1,att=s==='u'?wpick(lvSide('u').map(x=>x.p),gW):wpick(oPl(),gW),sh=att?lvOf(s,att.id):null;if(!sh)return;
 const k=lvGK(scT(s)),df=pick(lvBy(scT(s),['ZAG','VOL','LAT'])),o={n:lvN(sh),k:lvN(k),d:lvN(df),t:lvTm(s),a:lvN(pick(lvBy(s,['MEI','LAT'])))};
 const r=R();let kind=r<.32?'def':r<.62?'fora':r<.72?'trave':r<.92?'blq':r<.965?'var':'penP';
 const xg={def:.2,fora:.1,trave:.22,blq:.08,var:.3,penP:.76}[kind];M.S.sh[si]++;M.S.xg[si]+=xg;if(kind==='def'||kind==='penP'){M.S.ot[si]++;M.S.sv[1-si]++}
 if(kind==='penP'){M.S.fo[1-si]++;lvQ(lvPenScene(s,'def',sh,[`PÊNALTI para o ${o.t}! ${o.d} derruba ${o.n} dentro da área.`],`${o.n} bate e ${o.k} DEFENDE! Que defesa!`,null));return}
 const fk=sh.p.pos!=='GOL'&&R()<.12&&lvLong();if(fk&&kind!=='var'&&kind!=='blq'){M.S.fo[1-si]++;lvQ(lvFKScene(s,kind==='def'?'def':kind==='trave'?'trave':'fora',sh));return}
 let line;if(kind==='var')line=`${o.n} recebe em profundidade e marca... mas o VAR anula por impedimento!`;else line=lvF(pick(LVT['c_'+(kind==='def'?'def':kind==='fora'?'fora':kind==='trave'?'trave':'blq')]),o);
 const corner=kind==='def'&&R()<.5||kind==='blq'&&R()<.4;if(corner)M.S.co[si]++;
 const seq=lvBuild(s,sh);lvPath(s,seq.slice(0,-1),lvBuildTxt(seq));if(sh.p.pos!=='GOL'&&R()<.3){const sk=lvSkill(s,sh);if(sk&&sk.k!=='desarme')lvQ(sk.bs)}
 lvShot(s,kind==='var'?'gol':kind,line,kind==='trave'||kind==='var');if(kind==='trave')M.q[M.q.length-2].lbl='NA TRAVE!';
 if(corner){if(lvLong()){const q=R();lvQ(lvCornerScene(s,q<.55?'cort':q<.8?'gk':'fora'))}else lvB({x:s==='u'?100:0,y:R()<.5?0:100,d:.5,txt:`Escanteio para o ${o.t}.`})}}
/* gols: o motor já decidiu; aqui escolhemos como encenar */
function lvGoal(s,p,a,fast){const q0=M.q?M.q.length:0,G1=lvGoal1(s,p,a,fast);M.gsc=null;if(fast||!M.pp)return G1;const sh=G1.sh,as=a?lvOf(s,a.id):null;
 if(G1.kind==='pen'){M.gsc={k:'pen',s,sh,lines:G1.lines.slice()};return G1}
 if(G1.kind==='fk'){M.gsc={k:'fk',s,sh,lines:G1.lines.slice()};return G1}
 if(G1.kind==='cab'&&sh.i>-1){M.q.length=q0;const q=R(),k=q<.45?'corner':'cross',bic=R()<.08,vol=!bic&&k==='cross'&&R()<.2;const o={n:lvN(sh),a:lvN(as||pick(lvBy(s,['MEI','LAT'])))};
  M.gsc={k,s,sh,as,sub:bic?'bic':vol?'vol':'gol',lines:[bic?`${o.a} cruza e ${o.n} se joga de costas: BICICLETA! GOLAÇO!`:vol?`${o.a} cruza e ${o.n} pega de voleio, sem deixar cair! GOLAÇO!`:k==='corner'?`${o.n} sobe mais que todo mundo e testa firme pro fundo da rede! GOL!`:pick(LVT.g_cab.filter(x=>!/Escanteio/.test(x))).replace('{a}',o.a).replace('{n}',o.n)]};return G1}
 if((G1.kind==='chu'||G1.kind==='enf')&&sh.i>-1&&sh.p.pos!=='GOL'&&R()<.35){const sk=lvSkill(s,sh);if(sk&&sk.k!=='desarme'){lvQ(sk.bs);M.gsk=1}}
 return G1}
function lvGoalOut(s,name,lines,fast){const g=M.gsc;M.gsc=null;if(fast||!g||!M.pp){return lvGoalOut1(s,name,lines,fast)}
 const fx=()=>goalFx(s,name),q0=M.q.length,last=lines[lines.length-1];let bs=[];
 if(g.k==='pen')bs=lvPenScene(s,'gol',g.sh.i>-1?g.sh:null,lines.slice(0,-1),last,fx);
 else if(g.k==='fk')bs=lvFKScene(s,'gol',g.sh.i>-1?g.sh:null,last,fx);
 else if(g.k==='corner')bs=lvCornerScene(s,g.sub==='gol'?'gol':'bic',g.sh,{last:lines[lines.length-1]},fx);
 else bs=lvCrossScene(s,g.sub,g.sh,g.as,last,fx);
 if(!bs.length)return lvGoalOut1(s,name,lines,fast);lvQ(bs);
 if(M.spd<3){const sk=g.k==='pen'?bs.slice(-4):g.k==='fk'?bs.slice(-3):bs.filter(b=>b.fly||b.who).slice(-3);const rp=sk.map(b=>Object.assign({},b,{txt:null,fx:null,st:0,rep:1,lbl:null,wh:0,g:0}));if(rp.length){const f0=bs.find(b=>b.lay);rp[0]=Object.assign({},rp[0],{jump:1,lay:f0?f0.lay:null});rp.forEach(b=>lvB(b));lvB({rep:1,d:.5,lay:null})}}}
/* comemoração em grupo */
function goalFx(s,n){goalFx0(s,n);if(!M.pp)return;const cy=R()<.5?4:96,lay={};const sc=lvSide(s).find(x=>x.p.n===n);let k=0;
 for(const x of lvSide(s)){if(x.p.pos==='GOL')continue;const sc1=x===sc;lay[scK(s,x.i)]={x:scX(s,sc1?97:95-(k%4)*1.6),y:cy+(cy<50?1:-1)*(sc1?0:1.5+Math.floor(k/4)*1.6),v:26};if(!sc1)k++}
 M.clay=lay;M.clayT=2.6;M.net={s,t:1}}
/* bola parada / movimento dos jogadores */
function mBeat(pts,d){const q=M.q;if(!q||!q.length){if(M.lay&&!M.clay){M.lay=null;M.spray=null}return false}const b=q[0];
 if(!b.st){if('lay' in b){M.lay=b.lay?Object.assign({},b.lay):null;if(!b.lay){M.spray=null;M.thr=null}}if(b.addLay)M.lay=Object.assign({},M.lay||{},b.addLay);if(b.run)M.lay=Object.assign({},M.lay||{},{[b.run.k]:{x:b.run.x,y:b.run.y,v:12}});
  if('spray' in b)M.spray=b.spray;if('thr' in b)M.thr=b.thr;if(b.wh&&typeof sndWhistle==='function')sndWhistle(1);if(b.kick)sndKick(b.fly&&b.fly.h>3?1:.7);if(b.lbl)M.lb={txt:b.lbl,t:0,g:b.g};if(b.net)M.netP=1}
 let tx=b.x,ty=b.y;if(b.i!=null){const p=pts.find(p=>p.u===(b.s==='u'?1:0)&&p.n===b.i);if(p){tx=p.x;ty=p.y;M.car=p;M.carN=b.nm||''}}else if(b.who){const p=pts.find(p=>p.k===b.who);if(p){M.car=p;M.carN=p.nm||''}}else{M.car=null;M.carN=''}
 if(!b.st){b.st=1;b.t=0;if(b.txt)say(b.txt,b.g);if(b.fx)b.fx();if(b.s)M.pos=b.s;else if(tx!=null)M.pos=tx>=50?'u':'o';if(b.jump&&b.rep&&M.lay&&M.pp)for(const k in M.lay){const pp=M.pp[k];if(pp){pp.x=M.lay[k].x;pp.y=M.lay[k].y}}if(b.jump&&tx!=null){M.ball.x=M.ball.tx=tx;M.ball.y=M.ball.ty=ty;M.bf=null;M.ball.z=0}
  if(b.fly&&tx!=null){M.bf={x0:M.ball.x,y0:M.ball.y,x1:tx,y1:ty,t:0,d:Math.max(.2,b.d*.95),h:b.fly.h||0,bd:b.fly.bend||0}}}
 b.t+=d*lvSf();if(tx!=null&&!M.bf){M.ball.tx=tx;M.ball.ty=ty}M.bsp=b.sp||(b.who&&!b.fly?14:9);M.rep=!!b.rep;if(b.t>=b.d){q.shift();if(!q.length){M.bsp=6;M.carN='';M.rep=false}}return true}
function mInitPP(sl,os){M.pp={};sl.forEach(([,x,y],i)=>{if(M.xi[i]!==null)M.pp['u'+i]={x,y,ph:R()*6,st:0}});os.forEach(([,x,y],i)=>M.pp['o'+i]={x:100-x,y:100-y,ph:R()*6,st:0});M.ref2={x:50,y:56};M.ball.z=0}
const SKN4=['#f1c9a5','#e0ac80','#c68b5e','#9a6440','#6e4529','#4a2e1b'];
function figDraw(X,Y,r,p,uc,T,mv,face){const sk=SKN4[p.sk%6],st=Math.sin(p.ph)*r*.42*mv;
 ctx.fillStyle='rgba(0,0,0,.32)';ctx.beginPath();ctx.ellipse(X+r*.35,Y+r*1.45,r*1.05,r*.42,0,0,7);ctx.fill();
 ctx.strokeStyle='#111';ctx.lineCap='round';ctx.lineWidth=Math.max(1.6,r*.34);ctx.beginPath();ctx.moveTo(X-r*.32,Y+r*.6);ctx.lineTo(X-r*.32+st,Y+r*1.4);ctx.moveTo(X+r*.32,Y+r*.6);ctx.lineTo(X+r*.32-st,Y+r*1.4);ctx.stroke();
 ctx.fillStyle=p.sock||'#eee';ctx.beginPath();ctx.arc(X-r*.32+st,Y+r*1.42,r*.2,0,7);ctx.arc(X+r*.32-st,Y+r*1.42,r*.2,0,7);ctx.fill();
 if(p.thr){ctx.strokeStyle=sk;ctx.lineWidth=Math.max(1.4,r*.26);ctx.beginPath();ctx.moveTo(X-r*.7,Y-r*.3);ctx.lineTo(X-r*.55,Y-r*1.55);ctx.moveTo(X+r*.7,Y-r*.3);ctx.lineTo(X+r*.55,Y-r*1.55);ctx.stroke()}
 if(p.u===2){ctx.fillStyle='#161616';ctx.beginPath();ctx.arc(X,Y,r,0,7);ctx.fill();ctx.strokeStyle='#e8c400';ctx.lineWidth=Math.max(1.2,r*.18);ctx.stroke()}else kitDraw(X,Y,r,p,uc);
 ctx.fillStyle=sk;ctx.beginPath();ctx.arc(X+face*r*.12,Y-r*1.12,r*.5,0,7);ctx.fill();ctx.fillStyle=p.sk>3?'#120c08':p.sk%2?'#3a2414':'#1d140d';ctx.beginPath();ctx.arc(X+face*r*.12,Y-r*1.22,r*.5,Math.PI*1.05,Math.PI*1.95);ctx.fill()}
let PGC=null;
function pitchBg(W,Hh,px,py){const k=W+'x'+Hh+(M&&M.wx&&M.wx.night?'n':'d');if(PGC&&PGC.k===k)return PGC.c;const c=document.createElement('canvas'),dpr=Math.min(2,devicePixelRatio||1);c.width=W*dpr;c.height=Hh*dpr;const g=c.getContext('2d');g.scale(dpr,dpr);
 const night=M&&M.wx&&M.wx.night;g.fillStyle='#174f2c';g.fillRect(0,0,W,Hh);
 for(let i=0;i<14;i++){g.fillStyle=i%2?'#23864a':'#1e7841';g.fillRect(px(i*100/14),py(0),px((i+1)*100/14)-px(i*100/14)+.5,py(100)-py(0))}
 for(let i=0;i<2600;i++){g.fillStyle=`rgba(${R()<.5?'255,255,255':'0,0,0'},${R()*.05})`;g.fillRect(R()*W,R()*Hh,1.2,1.2)}
 const rx=m=>m/105*(px(100)-px(0)),ry=m=>m/68*(py(100)-py(0));g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=Math.max(1.5,W*.0026);
 g.strokeRect(px(0),py(0),px(100)-px(0),py(100)-py(0));g.beginPath();g.moveTo(px(50),py(0));g.lineTo(px(50),py(100));g.stroke();
 g.beginPath();g.ellipse(px(50),py(50),rx(9.15),ry(9.15),0,0,7);g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(px(50),py(50),Math.max(1.5,W*.003),0,7);g.fill();
 for(const s of[0,1]){const x0=s?px(100):px(0),dir=s?-1:1,pa=rx(16.5),ga=rx(5.5);g.strokeRect(Math.min(x0,x0+dir*pa),py(50)-ry(20.16),pa,ry(40.32));g.strokeRect(Math.min(x0,x0+dir*ga),py(50)-ry(9.16),ga,ry(18.32));
  const sx=x0+dir*rx(11);g.beginPath();g.arc(sx,py(50),Math.max(1.5,W*.003),0,7);g.fill();
  g.save();g.beginPath();g.rect(s?0:x0+dir*pa,0,s?x0+dir*pa:W,Hh);g.clip();g.beginPath();g.ellipse(sx,py(50),rx(9.15),ry(9.15),0,0,7);g.stroke();g.restore();
  for(const yy of[0,100]){g.beginPath();g.ellipse(x0,py(yy),rx(1),ry(1),0,yy?(s?Math.PI:Math.PI*1.5):(s?Math.PI/2:0),yy?(s?Math.PI*1.5:Math.PI*2):(s?Math.PI:Math.PI/2));g.stroke()}}
 const vg=g.createRadialGradient(W/2,Hh/2,W*.2,W/2,Hh/2,W*.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,night?'rgba(0,0,0,.42)':'rgba(0,0,0,.22)');g.fillStyle=vg;g.fillRect(0,0,W,Hh);
 if(night){for(const [lx,ly] of[[0,0],[W,0],[0,Hh],[W,Hh]]){const l=g.createRadialGradient(lx,ly,5,lx,ly,W*.55);l.addColorStop(0,'rgba(255,255,225,.16)');l.addColorStop(1,'rgba(255,255,225,0)');g.fillStyle=l;g.fillRect(0,0,W,Hh)}}
 else{const l=g.createLinearGradient(0,0,W,Hh);l.addColorStop(0,'rgba(255,250,210,.10)');l.addColorStop(1,'rgba(0,0,0,.08)');g.fillStyle=l;g.fillRect(0,0,W,Hh)}
 PGC={k,c};return c}
function goalDraw(px,py,W,s,T){const rx=m=>m/105*(px(100)-px(0)),ry=m=>m/68*(py(100)-py(0)),x0=s?px(100):px(0),dir=s?1:-1,dp=rx(2.2),y1=py(50)-ry(3.66),y2=py(50)+ry(3.66);
 let sh=0;if(M.net&&M.net.t>0&&(M.net.s==='u')===!!s)sh=Math.sin(T*40)*M.net.t*rx(.6);
 ctx.fillStyle='rgba(255,255,255,.07)';ctx.fillRect(Math.min(x0,x0+dir*dp+sh),y1,Math.abs(dp+sh*dir),y2-y1);
 ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=.8;ctx.beginPath();for(let k=0;k<=8;k++){const y=y1+(y2-y1)*k/8;ctx.moveTo(x0,y);ctx.lineTo(x0+dir*dp+sh,y)}for(let k=0;k<=3;k++){const x=x0+dir*(dp*k/3)+sh*k/3;ctx.moveTo(x,y1);ctx.lineTo(x,y2)}ctx.stroke();
 ctx.strokeStyle='#fff';ctx.lineWidth=Math.max(2.2,W*.0045);ctx.beginPath();ctx.moveTo(x0+dir*dp,y1);ctx.lineTo(x0,y1);ctx.lineTo(x0,y2);ctx.lineTo(x0+dir*dp,y2);ctx.stroke()}
function ballDraw(bx,by,z,r,T){ctx.fillStyle=`rgba(0,0,0,${.35-Math.min(.2,z*.03)})`;ctx.beginPath();ctx.ellipse(bx+2+z*1.2,by+3,r*(1+z*.05),r*.5*(1+z*.05),0,0,7);ctx.fill();
 const Y=by-z*r*2.1,R1=r*(1+z*.09);ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(bx,Y,R1,0,7);ctx.fill();ctx.save();ctx.beginPath();ctx.arc(bx,Y,R1,0,7);ctx.clip();ctx.fillStyle='#222';const a=(M.bspin||0);for(let k=0;k<5;k++){const an=a+k*1.2566;ctx.beginPath();ctx.arc(bx+Math.cos(an)*R1*.75,Y+Math.sin(an)*R1*.75,R1*.32,0,7);ctx.fill()}ctx.beginPath();ctx.arc(bx,Y,R1*.3,0,7);ctx.fill();ctx.restore();ctx.strokeStyle='rgba(0,0,0,.6)';ctx.lineWidth=1;ctx.beginPath();ctx.arc(bx,Y,R1,0,7);ctx.stroke()}
function draw0(T,d){const W=cv.clientWidth,Hh=cv.clientHeight;if(!W)return;const px=x=>W*(.04+x/100*.92),py=y=>Hh*(.05+y/100*.9);
 ctx.drawImage(pitchBg(W,Hh,px,py),0,0,W,Hh);if(!M)return;crowdDraw(px,py,W,Hh,T);
 const sl=FORM[G.tac.f].s,os=FORM[M.of||'4-4-2'].s,uc=C('USR');if(!M.pp)mInitPP(sl,os);
 const sh=M.pos==='u'?6:-6,bx0=M.ball.x,by0=M.ball.y,lay=M.lay,cl=M.rep?null:M.clay,sf=lvSf();if(M.clayT>0){M.clayT-=d;if(M.clayT<=0)M.clay=null}if(M.net&&M.net.t>0)M.net.t=Math.max(0,M.net.t-d*.8);
 const tg={};sl.forEach(([pos,x,y],i)=>{if(M.xi[i]===null)return;let X=x+(i?tacSh():0)+sh,Y=y;if(i){X+=(bx0-50)*.22;Y+=(by0-50)*.18}else{X=Math.min(X,5);Y=50+(by0-50)*.22}tg['u'+i]={x:X,y:Y}});
 os.forEach(([pos,x,y],i)=>{let X=100-x+sh,Y=100-y;if(i){X+=(bx0-50)*.22;Y+=(by0-50)*.18}else{X=Math.max(X,95);Y=50+(by0-50)*.22}tg['o'+i]={x:X,y:Y}});
 if(!lay&&!cl&&!M.q.length){for(const u of['u','o']){const keys=Object.keys(tg).filter(k=>k[0]===u&&k!==u+'0').sort((a,b)=>Math.hypot(tg[a].x-bx0,tg[a].y-by0)-Math.hypot(tg[b].x-bx0,tg[b].y-by0));const def=(u==='u')!==(M.pos==='u');keys.slice(0,def?2:1).forEach((k,j)=>{const t=tg[k];t.x+=(bx0-t.x)*(def?.75-j*.3:.5);t.y+=(by0-t.y)*(def?.75-j*.3:.5)})}}
 const pts=[];for(const k in M.pp){const pp=M.pp[k],u=k[0]==='u'?1:0,n=+k.slice(1);if(u&&M.xi[n]===null)continue;let t=tg[k]||pp,v=10;const o=cl&&cl[k]||lay&&lay[k];if(o){t=o;v=o.v||16}
  const dx=t.x-pp.x,dy=t.y-pp.y,dd=Math.hypot(dx,dy),mx=v*sf*d;if(dd>mx){pp.x+=dx/dd*mx;pp.y+=dy/dd*mx}else{pp.x=t.x;pp.y=t.y}const mv=clamp(Math.min(dd,mx)/(d||1)/12,0,1);pp.mv=(pp.mv||0)+(mv-(pp.mv||0))*Math.min(1,d*8);pp.ph+=d*(4+pp.mv*14)*sf;if(Math.abs(dx)>.05)pp.fc=dx>0?1:-1;
  const id=u?M.xi[n]:M.oxi[n],pl=id&&P(id);pts.push({x:pp.x+(pp.mv<.2?Math.sin(T*1.3+n)*.35:0),y:pp.y+(pp.mv<.2?Math.cos(T*1.1+n*2)*.35:0),u,n,k,nm:pl?pl.n:'',sk:pl?pH(pl.id,3)%6:n%6,ph:pp.ph,mv:pp.mv,fc:pp.fc||(u?1:-1),thr:M.thr===k})}
 if(!mBeat(pts,d)){passT-=d;if(passT<=0&&M.flash<=0&&!M.clay){passT=rnd(.45,.95)/sf;if(R()<.18)M.pos=R()<(M.pu||.5)?'u':'o';const cand=pts.filter(p=>p.u===(M.pos==='u'?1:0)&&p.n>0);const q=pick(cand);if(q){M.ball.tx=q.x;M.ball.ty=q.y;sndKick(.25)}}}
 if(M.bf){const f=M.bf;f.t+=d*sf;const a=Math.min(1,f.t/f.d),dx=f.x1-f.x0,dy=f.y1-f.y0,L=Math.hypot(dx,dy)||1;M.ball.x=f.x0+dx*a-dy/L*f.bd*Math.sin(Math.PI*a);M.ball.y=f.y0+dy*a+dx/L*f.bd*Math.sin(Math.PI*a);M.ball.z=4*f.h*a*(1-a);M.ball.tx=f.x1;M.ball.ty=f.y1;M.bspin=(M.bspin||0)+d*14;if(a>=1){M.bf=null;M.ball.z=0}}
 else{const ox=M.ball.x,oy=M.ball.y;M.ball.x+=(M.ball.tx-M.ball.x)*Math.min(1,d*(M.bsp||6));M.ball.y+=(M.ball.ty-M.ball.y)*Math.min(1,d*(M.bsp||6));M.ball.z=0;M.bspin=(M.bspin||0)+Math.hypot(M.ball.x-ox,M.ball.y-oy)*.5}
 {const rf=M.ref2,tx=clamp(M.ball.x+(M.ball.y<50?-8:8)*.6,8,92),ty=clamp(M.ball.y+(M.ball.y<50?14:-14),6,94),dx=tx-rf.x,dy=ty-rf.y,dd=Math.hypot(dx,dy),mx=9*sf*d;if(dd>mx){rf.x+=dx/dd*mx;rf.y+=dy/dd*mx}rf.ph=(rf.ph||0)+d*(dd>1?12:4)*sf;rf.mv=dd>1?1:0}
 goalDraw(px,py,W,0,T);
 if(M.spray){ctx.strokeStyle='rgba(255,255,255,.9)';ctx.lineCap='round';ctx.lineWidth=Math.max(3,W*.006);ctx.setLineDash([2,5]);ctx.beginPath();ctx.moveTo(px(M.spray.x1),py(M.spray.y1));ctx.lineTo(px(M.spray.x2),py(M.spray.y2));ctx.stroke();ctx.setLineDash([]);ctx.fillStyle='rgba(255,255,255,.9)';ctx.beginPath();ctx.arc(px(M.spray.bx),py(M.spray.by),Math.max(2,W*.004),0,7);ctx.fill()}
 const r=Math.max(5,W*.0105),aux=[{x:clamp(Math.max(...pts.filter(p=>!p.u&&p.n).map(p=>p.x),50),50,96),y:-1.6},{x:clamp(Math.min(...pts.filter(p=>p.u&&p.n).map(p=>p.x),50),4,50),y:101.6}];
 const all=pts.map(p=>({p,y:p.y})).concat([{ref:1,y:M.ref2.y}],aux.map(a=>({ax:a,y:a.y})));all.sort((a,b)=>a.y-b.y);
 const bz={x:px(M.ball.x),y:py(M.ball.y)};let ballDrawn=false;
 for(const e of all){if(!ballDrawn&&e.y>M.ball.y){ballDraw(bz.x,bz.y,M.ball.z||0,Math.max(3.4,W*.0062),T);ballDrawn=true}
  if(e.p)figDraw(px(e.p.x),py(e.p.y),r,e.p,uc,T,e.p.mv,e.p.fc);
  else if(e.ref){const rf=M.ref2;const X=px(rf.x),Y=py(rf.y);figDraw(X,Y,r*.92,{n:5,u:2,sk:2,ph:rf.ph,sock:'#111'},uc,T,rf.mv,1)}
  else{const X=px(e.ax.x),Y=py(e.ax.y);figDraw(X,Y,r*.85,{n:5,u:2,sk:1,ph:T*3,sock:'#111'},uc,T,0,1);ctx.fillStyle='#ffd400';ctx.fillRect(X+r*.6,Y-r*1.6,r*.8,r*.55);ctx.strokeStyle='#ddd';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(X+r*.6,Y-r*1.6);ctx.lineTo(X+r*.6,Y-r*.2);ctx.stroke()}}
 if(!ballDrawn)ballDraw(bz.x,bz.y,M.ball.z||0,Math.max(3.4,W*.0062),T);
 goalDraw(px,py,W,1,T);
 mOverlay(px,py,W,Hh);
 if(M.lb){M.lb.t+=d;const a=M.lb.t,sc=Math.min(1,a*5),al=a<1.3?1:Math.max(0,1-(a-1.3)*2);if(al<=0)M.lb=null;else{const X=clamp(px(M.ball.x),W*.18,W*.82),Y=clamp(py(M.ball.y)-W*.06,W*.06,Hh*.85);ctx.save();ctx.globalAlpha=al;ctx.translate(X,Y);ctx.scale(sc,sc);ctx.font=`800 ${Math.round(W*.05)}px "Barlow Condensed"`;ctx.textAlign='center';ctx.lineWidth=5;ctx.strokeStyle='rgba(0,0,0,.85)';ctx.fillStyle=M.lb.g?'#ffd35a':'#fff';ctx.strokeText(M.lb.txt,0,0);ctx.fillText(M.lb.txt,0,0);ctx.restore()}}
 if(M.flash>0){M.flash-=d;ctx.fillStyle=`rgba(0,0,0,${Math.min(.45,M.flash)})`;ctx.fillRect(0,0,W,Hh);ctx.font=`800 ${Math.round(W*.12)}px "Barlow Condensed"`;ctx.textAlign='center';ctx.fillStyle=M.fl==='u'?uc.c1:M.oc;ctx.strokeStyle='#fff';ctx.lineWidth=4;ctx.strokeText('GOL!',W/2,Hh/2+W*.04);ctx.fillText('GOL!',W/2,Hh/2+W*.04);if(M.fn){ctx.font=`700 ${Math.round(W*.045)}px "Barlow Condensed"`;ctx.lineWidth=3;ctx.strokeStyle='#000';ctx.fillStyle='#fff';ctx.strokeText(M.fn,W/2,Hh/2+W*.1);ctx.fillText(M.fn,W/2,Hh/2+W*.1)}if(M.flash<=0){M.ball.x=M.ball.tx=50;M.ball.y=M.ball.ty=50;M.ball.z=0;M.bf=null;M.pos=M.fl==='u'?'o':'u'}}}
