/* ===== v5.0: clima de verdade (região e época do ano), gramado e seus efeitos ===== */
/* temperatura média e chance de chuva por mês (jan..dez) em cada zona */
const WXZ={
 sul:{T:[25,25,23,19,16,13,13,14,16,19,21,24],P:[.3,.28,.26,.24,.25,.26,.25,.24,.28,.3,.27,.28],sn:[0,0,0,0,0,.03,.04,.025,0,0,0,0],fog:.05},
 sud:{T:[27,27,26,24,21,20,20,21,22,24,25,26],P:[.45,.38,.35,.2,.12,.08,.07,.08,.15,.25,.35,.42],fog:.03},
 co:{T:[27,27,27,26,24,23,23,26,28,28,27,27],P:[.5,.45,.42,.25,.08,.02,.02,.03,.12,.3,.42,.5]},
 nor:{T:[27,27,27,27,27,27,28,28,29,29,28,28],P:[.55,.6,.62,.6,.48,.3,.2,.18,.2,.25,.32,.45]},
 ne:{T:[28,28,28,27,26,25,25,25,26,27,28,28],P:[.15,.2,.3,.35,.35,.32,.28,.15,.08,.05,.06,.1]},
 sulam:{T:[24,23,21,17,14,11,10,12,14,17,20,23],P:[.22,.22,.22,.2,.18,.16,.15,.15,.17,.2,.22,.22],sn:[0,0,0,0,0,.01,.015,.01,0,0,0,0],fog:.05},
 alt:{T:[12,12,12,11,9,7,7,8,10,12,13,13],P:[.4,.35,.3,.12,.05,.03,.03,.05,.1,.15,.2,.32],sn:[0,0,0,0,.01,.02,.02,.02,0,0,0,0],alt:1},
 trop:{T:[27,27,27,27,27,26,26,26,27,27,27,27],P:[.25,.25,.3,.4,.45,.4,.35,.35,.4,.45,.4,.3]},
 med:{T:[10,11,13,16,20,24,27,27,24,19,14,11],P:[.22,.2,.18,.18,.12,.06,.03,.05,.1,.18,.22,.24],sn:[.01,.01,0,0,0,0,0,0,0,0,0,.01]},
 frio:{T:[0,1,5,10,15,18,20,20,16,10,5,1],P:[.28,.26,.26,.27,.28,.3,.3,.3,.28,.3,.3,.3],sn:[.16,.14,.05,0,0,0,0,0,0,.01,.05,.13],fog:.06},
 uk:{T:[5,5,7,9,12,15,17,17,14,11,8,6],P:[.45,.4,.38,.35,.33,.32,.32,.35,.36,.42,.45,.45],sn:[.05,.05,.01,0,0,0,0,0,0,0,.01,.04],fog:.07},
 des:{T:[19,21,25,30,35,38,39,39,36,31,25,20],P:[.04,.04,.04,.03,.01,0,0,0,0,.01,.03,.04]},
 oce:{T:[24,24,22,19,16,13,12,13,15,18,20,22],P:[.2,.2,.2,.18,.18,.2,.2,.2,.18,.18,.18,.2]}};
const WXC={ARG:'sulam',URU:'sulam',CHI:'sulam',BOL:'alt',ESP:'med',POR:'med',ITA:'med',GRE:'med',TUR:'med',CYP:'med',MLT:'med',ISR:'med',ALB:'med',MNE:'med',MKD:'med',CRO:'med',GIB:'med',MAR:'med',ALG:'med',
 ENG:'uk',SCO:'uk',WAL:'uk',NIR:'uk',IRL:'uk',TNS:'uk',SAU:'des',UAE:'des',QAT:'des',IRN:'des',IRQ:'des',EGI:'des',LBY:'des',AUS:'oce',NZL:'oce',RSA:'oce'};
for(const c of'AUT BEL BIH BUL CZE DIN EST FIN FRA GER HOL HUN KAZ LTU LUX LVA MDA NOR POL ROU SRB SUI SVK SVN SWE UKR ARM AZE GEO KOS CAN USA JPN KOR CHN UZB ISL'.split(' '))WXC[c]='frio';
function wxZone(c){if(!c)return'sud';if(c.co)return WXC[c.co]||'trop';const uf=c.uf||'SP';if(['RS','SC','PR'].includes(uf))return'sul';if(['SP','RJ','MG','ES'].includes(uf))return'sud';if(['GO','MT','MS','DF','TO'].includes(uf))return'co';if(['AM','PA','AC','RO','RR','AP'].includes(uf))return'nor';return'ne'}
/* gramado: 0 esburacado, 1 irregular, 2 bom, 3 excelente */
const GQN=['esburacado','irregular','bom','excelente'];
function gDef(){return({A:2,B:2,C:1,D:1}[G.div])??1}
function gqOf(id){if(id==='USR'&&!G.jobless){const s=stdD();if(G.intd&&G.intd.n>0)return 1;return s.gram??gDef()}const c=C(id);if(!c)return 2;const r=c.r||55;let q=r<50?0:r<60?1:r<71?2:3;if(c.lt&&q>1)q--;return q}
function lvWeather(){const h=C(M.f.h),z=WXZ[wxZone(h)]||WXZ.sud,m=mon(G.day)-1,tm=z.T[m];let t=Math.round(tm+rnd(-4,4));const hr=R(),night=hr<.6,dusk=!night&&hr<.72;if(night)t-=2;
 let k='sol';const p=z.P[m];if(z.sn&&R()<(z.sn[m]||0)*(night?1.4:1)&&t<=(tm<=14?9:4)){k='nev';t=Math.min(t,rnd(-3,1)|0)}else if(R()<p){k=R()<(tm>=24?.35:.2)?'tem':'chu'}else if(z.fog&&(night||dusk)&&tm<=16&&R()<z.fog*2.5)k='nbl';else if(R()<.35)k='nub';
 if(k==='nev')t=Math.min(t,1);const gq=gqOf(M.f.h),wet=k==='tem'?1:k==='chu'?.6:k==='nev'?.5:0,alt=!!z.alt,rain=k==='chu'||k==='tem';
 const KN={sol:t>=30?'sol forte':'tempo firme',nub:'céu nublado',chu:'chuva',tem:'temporal',nev:'neve',nbl:'neblina'}[k];
 const txt=`${night?'Noite':dusk?'Fim de tarde':'Tarde'} de ${KN}${k==='sol'&&t<=8?' e frio':''}, ${t}°C · gramado ${GQN[gq]}${alt?' · altitude':''}`;
 return{k,rain,night,dusk,t,txt,gq,wet,alt}}
/* efeito no jogo: chuva, neve e gramado ruim nivelam e travam o jogo; calor cansa; altitude ajuda quem mora lá */
function calcL(){calcL2();const w=M&&M.wx;if(!w||w.gq==null||M.lu==null)return;const chaos=(3-w.gq)*.05+w.wet*.08+(w.k==='nev'?.06:0),m=(M.lu+M.lo)/2;M.lu+=(m-M.lu)*chaos;M.lo+=(m-M.lo)*chaos;
 const sc=(w.k==='tem'?.9:w.k==='nev'?.86:w.k==='chu'?.96:1)*(w.gq===0?.94:1)*(w.t>=32?.96:1);M.lu*=sc;M.lo*=sc;if(w.alt){if(M.home)M.lu*=1.12;else M.lo*=1.12}}
function wxMin(){const w=M&&M.wx;if(!w)return;if(w.t>=30){for(const id of M.xi){const p=id&&P(id);if(p&&p.fit!=null)p.fit=Math.max(20,p.fit-.06)}}if(w.alt&&!M.home){for(const id of M.xi){const p=id&&P(id);if(p&&p.fit!=null)p.fit=Math.max(20,p.fit-.05)}}}
/* lances do clima e do gramado */
const WXT={slip:['{n} escorrega no gramado molhado e cai sozinho! A bola sobra para o {o}.','{n} vai dominar, perde o equilíbrio na poça e vai ao chão.','Que tombo! {n} escorrega e o lance se perde.'],
 ref:['O árbitro {r} escorrega e cai sentado no gramado! A torcida não perdoa.','{r} perde o pé ao correr e vai ao chão. Ele se levanta rindo, meio sem graça.'],
 pud:['A bola para numa poça d\'água! {n} chega e quase passa direto.','O passe morre na poça. Gramado encharcado complica tudo.'],
 hole:['A bola quica num buraco do gramado e engana {n}!','Que gramado! A bola dá um pulo estranho e {n} perde o domínio.'],
 snow:['A bola quase não rola na neve. Os jogadores apelam para o chutão.','Flocos de neve caem sem parar. Visibilidade complicada no estádio.'],
 rain:['A chuva aperta! A bola espirra no gramado molhado.','Chuva forte. Os jogadores escorregam a cada dividida.'],
 heat:['Calor sufocante. Os jogadores buscam a sombra e o ritmo cai.','Parada para hidratação: os jogadores correm para a beira do campo.'],
 fog:['A neblina engrossa: da arquibancada mal se vê o outro gol.']};
function lvWxScene(s){const w=M.wx;if(!w||!M.pp)return null;const t=scT(s),X=x=>scX(s,x),r=R(),bad=w.gq<=1;
 if((w.wet||w.k==='nev')&&r<.42){const a=scPick(s,['MEI','ATA','LAT','VOL'],[]),d=scPick(t,['ZAG','VOL','LAT'],[]);if(!a||!d)return null;const ak=scK(s,a.i),dk=scK(t,d.i),x=rnd(40,70),y=rnd(20,80);
  return[{d:.6,dr:ak,lay:Object.assign(lvL(ak,X(x),y,14),lvL(dk,X(x+7),y+3,14))},{d:1.3,down:{[ak]:1},x:X(x+5),y:y+2,sp:7,txt:lvF(pick(WXT.slip),{n:lvN(a),o:lvTm(t)}),fx:()=>{if(typeof sfxClap==='function'&&R()<.3)sfxClap(.8)}},{d:.5,dr:dk,addLay:lvL(dk,X(x+5),y+2,16)},{down:{},lay:null,d:.05}]}
 if((w.wet||w.k==='nev')&&r<.5){M.refDown=2.4;say(lvF(pick(WXT.ref),{r:esc(M.ref)}));if(typeof sfxClap==='function')sfxClap(1.4);return[]}
 if(w.k==='tem'||w.k==='chu'&&bad){if(r<.75){const a=scPick(s,['MEI','VOL'],[]),b=scPick(s,['ATA','MEI'],[a]);if(!a||!b)return null;const ak=scK(s,a.i),bk=scK(s,b.i),y=rnd(25,75);
  return[{d:.5,dr:ak,lay:Object.assign(lvL(ak,X(48),y,14),lvL(bk,X(66),y,14))},{x:X(57),y,d:.9,fly:{h:0},kick:1,by:ak,txt:lvF(pick(WXT.pud),{n:lvN(b)})},{d:.6,dr:bk,addLay:lvL(bk,X(57),y,22)},{lay:null,d:.05}]}}
 if(bad&&r<.85){const a=scPick(t,['ZAG','LAT','VOL'],[]);if(!a)return null;const ak=scK(t,a.i),y=rnd(25,75);return[{d:.5,lay:lvL(ak,X(70),y,14),x:X(66),y,fly:{h:.4}},{x:X(72),y:y+3,d:.6,fly:{h:1.1},txt:lvF(pick(WXT.hole),{n:lvN(a)})},{lay:null,d:.05}]}
 const pool=w.k==='nev'?WXT.snow:w.k==='nbl'?WXT.fog:w.wet?WXT.rain:w.t>=31?WXT.heat:null;if(pool){say(pick(pool));return[]}return null}
function lvRules(s){const w=M.wx;if(w&&(w.wet||w.gq<=1||w.k==='nev'||w.k==='nbl'||w.t>=31)&&R()<.02+.035*(w.wet||0)+(w.gq===0?.02:0)+(w.k==='nev'?.03:0)){const b=lvWxScene(s);if(b){for(const x of b)lvB(x);return true}}return lvRules0(s)}
/* gramado desenhado conforme qualidade, lama, poças e neve */
let PGC2=null;
function pitchBg(W,Hh,px,py){const w=M&&M.wx,key=W+'x'+Hh+(w?w.k+w.gq+(w.night?'n':'d')+(M.f&&M.f.h):'');if(PGC2&&PGC2.k===key)return PGC2.c;const base=pitchBg0(W,Hh,px,py);if(!w)return base;
 const c=document.createElement('canvas'),dpr=Math.min(2,devicePixelRatio||1);c.width=W*dpr;c.height=Hh*dpr;const g=c.getContext('2d');g.scale(dpr,dpr);g.drawImage(base,0,0,W,Hh);let sd=pH(String(M.f&&M.f.h)+w.k,9)+1;const rr=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
 const blot=(x,y,rx,ry,col,n)=>{for(let i=0;i<n;i++){g.fillStyle=col;g.beginPath();g.ellipse(px(x+(rr()-.5)*rx*2),py(y+(rr()-.5)*ry*2),W*.006*(1+rr()*3),W*.004*(1+rr()*2.5),rr()*3,0,7);g.fill()}};
 const wear=w.gq===0?1:w.gq===1?.5:w.gq===2?.12:0;
 if(wear){for(const [x,y] of[[6,50],[94,50],[50,50]])blot(x,y,x===50?6:5,x===50?10:14,`rgba(140,110,60,${.35*wear})`,Math.round(60*wear));if(w.gq===0){for(let i=0;i<40;i++)blot(rr()*100,rr()*100,3,3,'rgba(120,95,55,.28)',3);for(let i=0;i<14;i++){g.fillStyle='rgba(40,30,15,.45)';g.beginPath();g.ellipse(px(rr()*100),py(rr()*100),W*.004,W*.0028,0,0,7);g.fill()}}}
 if(w.wet&&w.gq<=1)for(const [x,y] of[[7,50],[93,50],[50,50]])blot(x,y,5,12,'rgba(70,50,25,.35)',40);
 if(w.wet){for(let i=0;i<Math.round(6+w.wet*10+(3-w.gq)*3);i++){const x=px(rr()*100),y=py(rr()*100),rx=W*(.01+rr()*.025),ry=rx*.45;g.fillStyle='rgba(60,80,95,.35)';g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill();g.strokeStyle='rgba(220,235,255,.25)';g.lineWidth=1;g.beginPath();g.ellipse(x-rx*.15,y-ry*.2,rx*.6,ry*.4,0,Math.PI*1.1,Math.PI*1.8);g.stroke()}g.fillStyle='rgba(30,50,70,.10)';g.fillRect(0,0,W,Hh)}
 if(w.k==='nev'){g.fillStyle='rgba(240,245,250,.55)';g.fillRect(px(0),py(0),px(100)-px(0),py(100)-py(0));for(let i=0;i<900;i++){g.fillStyle=`rgba(255,255,255,${rr()*.5})`;g.fillRect(px(rr()*100),py(rr()*100),2,2)}g.strokeStyle='rgba(255,90,40,.55)';g.lineWidth=2;g.strokeRect(px(0),py(0),px(100)-px(0),py(100)-py(0));g.beginPath();g.moveTo(px(50),py(0));g.lineTo(px(50),py(100));g.stroke()}
 if(w.gq===3){g.fillStyle='rgba(40,140,70,.06)';g.fillRect(0,0,W,Hh)}
 PGC2={k:key,c};return c}
/* céu, chuva, neve, neblina, raios e refletores, quadro a quadro */
let WXP=null;
function wxDraw(px0,py0,W,Hh,d,T){const w=M&&M.wx;if(!w)return;if(M.refDown>0)M.refDown-=d;
 if(w.night){for(const [cx,cy] of[[0,0],[W,0],[0,Hh],[W,Hh]]){const gr=ctx.createRadialGradient(cx,cy,0,cx,cy,W*.55);gr.addColorStop(0,'rgba(255,250,220,.10)');gr.addColorStop(1,'rgba(255,250,220,0)');ctx.fillStyle=gr;ctx.fillRect(0,0,W,Hh)}}
 if(w.dusk){ctx.fillStyle='rgba(255,140,60,.10)';ctx.fillRect(0,0,W,Hh)}
 if(w.k==='nub'||w.wet&&!w.night){ctx.fillStyle=`rgba(90,100,115,${w.k==='tem'?.22:w.wet?.14:.12})`;ctx.fillRect(0,0,W,Hh)}
 if(w.k==='sol'&&!w.night&&!w.dusk){const gr=ctx.createLinearGradient(0,0,W,Hh);gr.addColorStop(0,'rgba(255,240,180,.10)');gr.addColorStop(1,'rgba(255,240,180,0)');ctx.fillStyle=gr;ctx.fillRect(0,0,W,Hh)}
 if(!WXP||WXP.W!==W||WXP.k!==w.k){const n=w.k==='tem'?220:w.k==='chu'?110:w.k==='nev'?160:0;WXP={W,k:w.k,p:Array.from({length:n},()=>({x:R()*W,y:R()*Hh,s:rnd(.6,1.4),ph:R()*6})),spl:[],fl:0}}
 const sf=typeof lvSf==='function'?lvSf():1;
 if(w.rain){const sl=w.k==='tem'?.35:.2;ctx.strokeStyle=`rgba(200,220,255,${w.k==='tem'?.45:.32})`;ctx.lineWidth=1;ctx.beginPath();for(const p of WXP.p){p.y+=d*Hh*1.6*p.s*sf;p.x+=d*Hh*1.6*p.s*sl*sf;if(p.y>Hh){p.y-=Hh+10;p.x=R()*W;if(R()<.5)WXP.spl.push({x:R()*W,y:R()*Hh,t:0})}if(p.x>W)p.x-=W;ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-sl*W*.012*p.s,p.y-W*.012*p.s)}ctx.stroke();
  ctx.strokeStyle='rgba(220,235,255,.5)';for(const s of WXP.spl){s.t+=d;ctx.beginPath();ctx.arc(s.x,s.y,W*.004*(1+s.t*6),0,7);ctx.globalAlpha=Math.max(0,1-s.t*4);ctx.stroke()}ctx.globalAlpha=1;WXP.spl=WXP.spl.filter(s=>s.t<.25)}
 if(w.k==='nev'){ctx.fillStyle='rgba(255,255,255,.9)';for(const p of WXP.p){p.y+=d*Hh*.12*p.s*sf;p.x+=Math.sin(T*1.2+p.ph)*.4;if(p.y>Hh){p.y=-4;p.x=R()*W}ctx.beginPath();ctx.arc(p.x,p.y,Math.max(1.2,W*.0022*p.s),0,7);ctx.fill()}}
 if(w.k==='nbl'){const gr=ctx.createLinearGradient(0,0,W,0),a=.28+.06*Math.sin(T*.3);gr.addColorStop(0,`rgba(225,230,235,${a+.12})`);gr.addColorStop(.5,`rgba(225,230,235,${a-.08})`);gr.addColorStop(1,`rgba(225,230,235,${a+.12})`);ctx.fillStyle=gr;ctx.fillRect(0,0,W,Hh)}
 if(w.k==='tem'){if(WXP.fl>0){WXP.fl-=d;ctx.fillStyle=`rgba(235,240,255,${Math.min(.55,WXP.fl*3)})`;ctx.fillRect(0,0,W,Hh)}else if(R()<d*.06){WXP.fl=.18;setTimeout(()=>wxThunder(),rnd(300,1400))}}}
/* som da chuva e trovões */
let WXS=null;
function wxSnd(){wxSndStop();const w=M&&M.wx;if(!w||!w.rain||!AC||!SN||!sndOn())return;try{const s=AC.createBufferSource();s.buffer=sfxNoise();s.loop=true;const f=AC.createBiquadFilter();f.type='highpass';f.frequency.value=2200;const g=AC.createGain();g.gain.value=0;s.connect(f).connect(g).connect(AC.destination);s.start();g.gain.linearRampToValueAtTime((w.k==='tem'?.09:.05)*nzV(),AC.currentTime+2);WXS={s,g}}catch(e){WXS=null}}
function wxSndStop(){if(WXS){try{WXS.s.stop()}catch(e){}WXS=null}}
function wxThunder(){if(!AC||!SN||!sndOn())return;const t=AC.currentTime,V=nzV();sfxNz(t,3.2,{type:'lowpass',f:380,f2:60,q:.7,v:.5*V,a:.08,r:3.1});sfxNz(t+.05,.5,{type:'lowpass',f:1200,f2:200,q:.5,v:.25*V,a:.005})}
/* investimento no gramado */
const GRN=['Esburacado','Irregular','Bom','Excelente (híbrido)'];
function gramCost(){const lv=stdD().gram??gDef();return Math.round((ECO(7e5)+25000)*(lv+1)/1000)*1000}
function gramRow(){const s=stdD(),lv=s.gram??gDef();return`<div class="mu" style="font-size:14px">🌱 Gramado: <b style="color:var(--ink)">${GRN[lv]}</b>${lv<=1?' · a bola quica, os jogadores escorregam e o jogo fica mais travado':lv===3?' · drenagem e grama híbrida: a bola rola perfeita mesmo na chuva':''}</div>
 ${lv<3?`<div class="btns" style="margin-top:0"><button class="sm" data-a="gramup">Reformar o gramado (${GRN[lv+1]}) · ${money(gramCost())}</button></div>`:''}`}
function gramUp(){const s=stdD(),lv=s.gram??gDef(),c=gramCost();if(lv>=3)return;if(G.cash<c){toast('Dinheiro insuficiente em caixa para a reforma do gramado.');return}G.cash-=c;fiAdd('out',c);s.gram=lv+1;news('Gramado novo',`O ${C('USR').n} investiu ${money(c)} no gramado: agora ele é ${GRN[s.gram].toLowerCase()}. O time técnico agradece.`);toast(`Gramado agora: ${GRN[s.gram]}.`);render()}
