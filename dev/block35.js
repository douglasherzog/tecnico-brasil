/* ---------- v3.5 abertura e tela inicial ---------- */
const HM={on:false,raf:0,t0:0,mode:'splash',L:[0,0,0,0],Lt:[0,0,0,0],fl:[],cf:[],sm:[],st:[],crowd:null,W:0,H:0,dpr:1,last:0};
const hmRM=()=>window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function hmRs(){const cv=$('#hmStage');if(!cv)return;HM.dpr=Math.min(2,window.devicePixelRatio||1);HM.W=innerWidth;HM.H=innerHeight;cv.width=Math.round(HM.W*HM.dpr);cv.height=Math.round(HM.H*HM.dpr);HM.crowd=null;HM.st=[];for(let i=0;i<90;i++)HM.st.push([Math.random(),Math.random()*.36,Math.random()*6.28,.4+Math.random()*1.2])}
function hmCrowd(){const W=HM.W,H=HM.H,y0=H*.44,top=y0-H*.19,bot=y0+H*.03,o=[],gx=Math.max(5,W/260),gy=Math.max(5,(bot-top)/22);
 for(let y=top;y<bot;y+=gy)for(let x=-gx;x<W+gx;x+=gx){const cv=Math.pow((x/W-.5)*2,2)*H*.05;o.push([x+(Math.random()-.5)*gx*.8,y+cv+(Math.random()-.5)*gy*.6,Math.random(),Math.random()])}
 HM.crowd={o,top,bot,y0,gx};return HM.crowd}
const hmTow=()=>{const W=HM.W,H=HM.H;return[[W*.05,H*.06],[W*.27,H*.03],[W*.73,H*.03],[W*.95,H*.06]]};
function hmFrame(ts){if(!HM.on)return;HM.raf=requestAnimationFrame(hmFrame);if(document.hidden)return;const dt=Math.min(.05,(ts-(HM.last||ts))/1000);HM.last=ts;
 if(HM.mode==='home'&&ts-(HM.lf||0)<30)return;HM.lf=ts;hmDraw((ts-HM.t0)/1000,dt)}
function hmDraw(t,dt){const cv=$('#hmStage');if(!cv)return;const x=cv.getContext('2d'),W=HM.W,H=HM.H;x.setTransform(HM.dpr,0,0,HM.dpr,0,0);
 const cr=HM.crowd||hmCrowd(),y0=cr.y0,c1=shCol(pc1),c2=shCol(pc2),pal=[c1,c2,c1,'#ffffff','#e9dfc6',c2];
 for(let i=0;i<4;i++){const on=HM.mode!=='splash'||t>.7+i*.45;let v=on?1:0;if(HM.mode==='splash'&&t>.7+i*.45&&t<1.05+i*.45)v=Math.random()<.5?1:.15;HM.L[i]=v}
 const Lm=HM.L.reduce((a,b)=>a+b,0)/4;
 let g=x.createLinearGradient(0,0,0,y0);g.addColorStop(0,'#010407');g.addColorStop(1,'#0a2219');x.fillStyle=g;x.fillRect(0,0,W,H);
 for(const s of HM.st){x.globalAlpha=(.25+.35*Math.sin(t*s[3]+s[2]))*(1-Lm*.6);x.fillStyle='#fff';x.fillRect(s[0]*W,s[1]*H,1.4,1.4)}x.globalAlpha=1;
 /* arquibancada */
 x.fillStyle='#07130e';x.beginPath();x.moveTo(0,cr.top-H*.035);for(let i=0;i<=20;i++){const px=W*i/20;x.lineTo(px,cr.top-H*.035+Math.pow((i/20-.5)*2,2)*H*.05)}x.lineTo(W,cr.bot+H*.06);x.lineTo(0,cr.bot+H*.06);x.fill();
 x.fillStyle='#030806';x.beginPath();x.moveTo(0,cr.top-H*.06);for(let i=0;i<=20;i++){const px=W*i/20;x.lineTo(px,cr.top-H*.05+Math.pow((i/20-.5)*2,2)*H*.05)}x.lineTo(W,cr.top-H*.08);x.lineTo(0,cr.top-H*.08);x.fill();
 const sz=Math.max(2,cr.gx*.55);for(const d of cr.o){const wv=Math.pow(Math.max(0,Math.sin(d[0]*.011-t*2.1)),8),b=.18+.55*Lm+.3*wv;x.globalAlpha=Math.min(1,b*(.55+.45*d[3]));x.fillStyle=pal[(d[2]*pal.length)|0];x.fillRect(d[0],d[1]-wv*sz*1.4,sz,sz*1.25)}x.globalAlpha=1;
 /* gramado */
 const pt=cr.bot+H*.035,ph=H-pt,tw=W*.78,bw=W*1.7,n=14;for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n,ya=pt+ph*a*a,yb=pt+ph*b*b;x.fillStyle=i%2?'#1a6b3c':'#1f7a46';const wa=tw+(bw-tw)*a*a,wb=tw+(bw-tw)*b*b;x.beginPath();x.moveTo(W/2-wa/2,ya);x.lineTo(W/2+wa/2,ya);x.lineTo(W/2+wb/2,yb);x.lineTo(W/2-wb/2,yb);x.fill()}
 x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=2;x.beginPath();x.moveTo(W/2-tw/2+W*.03,pt+3);x.lineTo(W/2+tw/2-W*.03,pt+3);x.moveTo(W/2,pt+3);x.lineTo(W/2,H);x.stroke();x.beginPath();x.ellipse(W/2,pt+ph*.42,W*.16,ph*.2,0,0,6.29);x.stroke();
 x.fillStyle=`rgba(0,0,0,${.72*(1-Lm)})`;x.fillRect(0,pt-2,W,ph+2);
 /* refletores */
 const tw4=hmTow();x.globalCompositeOperation='lighter';
 tw4.forEach(([tx,ty],i)=>{if(!HM.L[i])return;const gr=x.createLinearGradient(tx,ty,W/2,H);gr.addColorStop(0,'rgba(255,248,220,.22)');gr.addColorStop(1,'rgba(255,248,220,0)');x.fillStyle=gr;x.beginPath();x.moveTo(tx-8,ty);x.lineTo(tx+8,ty);x.lineTo(W*(.5+(tx/W-.5)*.15)+W*.32,H);x.lineTo(W*(.5+(tx/W-.5)*.15)-W*.32,H);x.fill();
  const rg=x.createRadialGradient(tx,ty,0,tx,ty,Math.max(W,H)*.22);rg.addColorStop(0,'rgba(255,250,235,.55)');rg.addColorStop(.15,'rgba(255,240,200,.12)');rg.addColorStop(1,'rgba(255,240,200,0)');x.fillStyle=rg;x.fillRect(tx-W*.4,ty-W*.4,W*.8,W*.8)});
 x.globalCompositeOperation='source-over';
 tw4.forEach(([tx,ty],i)=>{x.strokeStyle='#0d1813';x.lineWidth=5;x.beginPath();x.moveTo(tx,ty+14);x.lineTo(tx,cr.top);x.stroke();x.fillStyle='#16241d';x.fillRect(tx-22,ty-10,44,26);for(let r=0;r<3;r++)for(let k=0;k<5;k++){x.fillStyle=HM.L[i]?'#fffdf2':'#2b3a32';x.fillRect(tx-19+k*8,ty-7+r*8,6,6)}
  if(HM.L[i]){x.globalCompositeOperation='lighter';const fg=x.createRadialGradient(tx,ty+3,0,tx,ty+3,70);fg.addColorStop(0,'rgba(255,255,240,.9)');fg.addColorStop(1,'rgba(255,255,240,0)');x.fillStyle=fg;x.fillRect(tx-70,ty-67,140,140);x.globalCompositeOperation='source-over'}});
 /* sinalizadores e fumaça */
 const fls=[.16,.41,.63,.86];fls.forEach((fx,i)=>{if(HM.mode==='splash'&&t<2.4+i*.3)return;const px=fx*W,py=cr.top+(cr.bot-cr.top)*(.35+.4*((i*7)%3)/2)+Math.pow((fx-.5)*2,2)*H*.05,fk=.75+.25*Math.sin(t*23+i*5)*Math.sin(t*7+i);
  x.globalCompositeOperation='lighter';const rg=x.createRadialGradient(px,py,0,px,py,46*fk);rg.addColorStop(0,'rgba(255,170,120,.95)');rg.addColorStop(.25,'rgba(255,91,58,.55)');rg.addColorStop(1,'rgba(255,60,30,0)');x.fillStyle=rg;x.fillRect(px-50,py-50,100,100);x.globalCompositeOperation='source-over';
  if(Math.random()<dt*9)HM.sm.push({x:px,y:py,vx:(Math.random()-.5)*12,vy:-18-Math.random()*14,r:8,a:.32,life:0})});
 for(const s of HM.sm){s.life+=dt;s.x+=s.vx*dt+Math.sin(t+s.y*.02)*.2;s.y+=s.vy*dt;s.r+=dt*16;s.a-=dt*.07}HM.sm=HM.sm.filter(s=>s.a>0).slice(-140);
 for(const s of HM.sm){const rg=x.createRadialGradient(s.x,s.y,0,s.x,s.y,s.r);rg.addColorStop(0,`rgba(255,140,110,${s.a*.55})`);rg.addColorStop(1,'rgba(160,120,110,0)');x.fillStyle=rg;x.fillRect(s.x-s.r,s.y-s.r,s.r*2,s.r*2)}
 /* flashes de câmera */
 const rate=HM.mode==='splash'?(t>2?26:6):5;if(Math.random()<rate*dt*Lm)HM.fl.push({x:Math.random()*W,y:cr.top+Math.random()*(cr.bot-cr.top),l:0});
 x.globalCompositeOperation='lighter';for(const f of HM.fl){f.l+=dt;const a=Math.max(0,1-f.l/.14),rg=x.createRadialGradient(f.x,f.y,0,f.x,f.y,16);rg.addColorStop(0,`rgba(255,255,255,${a})`);rg.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=rg;x.fillRect(f.x-16,f.y-16,32,32)}x.globalCompositeOperation='source-over';HM.fl=HM.fl.filter(f=>f.l<.14);
 /* papel picado */
 if(HM.mode==='splash'&&t>2.1&&t<5.5)for(let k=0;k<3;k++)HM.cf.push({x:Math.random()*W,y:-10,vx:(Math.random()-.5)*40,vy:60+Math.random()*90,r:Math.random()*6.28,vr:(Math.random()-.5)*8,c:[c1,c2,'#ffd35a','#ffffff'][(Math.random()*4)|0],s:4+Math.random()*5});
 for(const p of HM.cf){p.x+=(p.vx+Math.sin(t*2+p.r)*20)*dt;p.y+=p.vy*dt;p.r+=p.vr*dt;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.globalAlpha=.9;x.fillRect(-p.s/2,-p.s/4,p.s,p.s/2*Math.abs(Math.cos(p.r*1.7))+1);x.restore()}HM.cf=HM.cf.filter(p=>p.y<H+20).slice(-400);x.globalAlpha=1;
 const vg=x.createRadialGradient(W/2,H*.45,Math.min(W,H)*.3,W/2,H*.45,Math.max(W,H)*.8);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.6)');x.fillStyle=vg;x.fillRect(0,0,W,H)}
function hmRun(mode){HM.mode=mode;if(hmRM()){hmRs();HM.mode='home';hmDraw(10,0);return}if(HM.on)return;HM.on=true;HM.t0=performance.now();HM.last=0;HM.raf=requestAnimationFrame(hmFrame)}
function hmStop(){HM.on=false;cancelAnimationFrame(HM.raf);const cv=$('#hmStage');if(cv)cv.classList.add('hide');const s=$('#splash');if(s)s.classList.add('hide')}
function hmSound(){try{const A=new(window.AudioContext||window.webkitAudioContext)(),len=A.sampleRate*3,b=A.createBuffer(1,len,A.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<len;i++){l=(l+.02*(Math.random()*2-1))/1.02;d[i]=l*3.5}
 const s=A.createBufferSource();s.buffer=b;const bp=A.createBiquadFilter();bp.type='bandpass';bp.frequency.value=650;bp.Q.value=.6;const g=A.createGain(),t=A.currentTime;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.3,t+.35);g.gain.exponentialRampToValueAtTime(.001,t+2.9);s.connect(bp).connect(g).connect(A.destination);s.start();
 for(let k=0;k<2;k++){const o=A.createOscillator(),og=A.createGain(),tt=t+.05+k*.32;o.frequency.value=2900;og.gain.setValueAtTime(0,tt);og.gain.linearRampToValueAtTime(.06,tt+.02);og.gain.linearRampToValueAtTime(0,tt+(k?.5:.2));o.connect(og).connect(A.destination);o.start(tt);o.stop(tt+.6)}setTimeout(()=>A.close(),3500)}catch(e){}}
function hmEnter(snd){const s=$('#splash');if(!s||s.classList.contains('out'))return;if(snd)hmSound();s.classList.add('out');HM.mode='home';HM.cf=[];setTimeout(()=>{s.classList.add('hide');$('#setup').classList.add('in')},snd===0?0:650)}
function hmShirt(c1,c2,pat){c1=shCol(c1);c2=shCol(c2);const P='M30 8 L50 2 Q60 12 70 2 L90 8 L112 30 L98 46 L88 38 L88 110 L32 110 L32 38 L22 46 L8 30 Z';
 const body=+pat===1?`<rect width="120" height="120" fill="${c1}"/>${[38,54,70].map(v=>`<rect x="${v}" width="9" height="120" fill="${c2}"/>`).join('')}`:+pat===2?`<rect width="120" height="120" fill="${c1}"/><rect y="40" width="120" height="16" fill="${c2}"/>`:`<rect width="120" height="120" fill="${c1}"/><path d="M84 0 L100 0 L44 120 L28 120 Z" fill="${c2}"/>`;
 return`<svg width="130" height="122" viewBox="0 0 120 112" aria-hidden="true"><defs><clipPath id="hmSc"><path d="${P}"/></clipPath><linearGradient id="hmSg" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset=".45" stop-color="#fff" stop-opacity=".16"/><stop offset="1" stop-color="#000" stop-opacity=".4"/></linearGradient></defs><g clip-path="url(#hmSc)">${body}<rect width="120" height="120" fill="url(#hmSg)"/></g><path d="M50 2 Q60 14 70 2" fill="none" stroke="${c2}" stroke-width="4"/><path d="${P}" fill="none" stroke="rgba(255,255,255,.5)" stroke-width="1.5"/><text x="60" y="84" text-anchor="middle" font-family="Barlow Condensed" font-weight="800" font-size="26" fill="${c2}" stroke="rgba(0,0,0,.35)" stroke-width="1" paint-order="stroke">10</text></svg>`}
function prev(){prev0();const s=$('#sShirt');if(s)s.innerHTML=hmShirt(pc1,pc2,$('#sPat').value)}
function hmCrest(o,s){const g0=G;G={clubs:{USR:{n:o.n||'?',sh:(o.sh||(o.n||'???').slice(0,3)).toUpperCase(),c1:shCol(o.c1),c2:shCol(o.c2||'#ffffff'),pat:+(o.pat||0),tit:o.t||0}}};let h='';try{h=crest('USR',s)}catch(e){}G=g0;return h}
function hmSlots(){const el=$('#hmSlots');if(!el)return;let h='';for(let n=1;n<=3;n++){let m=null,has=false;try{m=JSON.parse(localStorage.getItem('tb-meta-'+n)||'null');has=!!localStorage.getItem(slotKey(n))}catch(e){}
  if(has){const nm=m?(m.j?'Sem clube':m.n):'Carreira salva',sc=m&&m.c1?shCol(m.c1):'#1f7a46';h+=`<button type="button" class="hmSlot" style="--sc:${sc}" data-hm="c:${n}"><div class="cr">${m&&!m.j?hmCrest({n:m.n,sh:m.sh,c1:m.c1||'#1f7a46',c2:m.c2,pat:m.pat,t:m.t},50):'<span style="font-size:34px">🧳</span>'}</div><div class="t"><b>${esc(nm)}</b><span>${m?`${esc(m.c)} · temporada ${m.y}${m.t?` · ${m.t} título${m.t>1?'s':''}`:''}`:'Técnico '+n}</span></div><span class="go">CONTINUAR ▸</span></button>`}
  else h+=`<button type="button" class="hmSlot empty" data-hm="n:${n}"><div class="cr">+</div><div class="t"><b>Vaga ${n} livre</b><span>Funde um clube novo nesta vaga</span></div><span class="go">NOVA ▸</span></button>`}
 el.innerHTML=h}
async function hmCont(n){slotSel(n);if(await load())start();else{$('#sMsg').textContent='Não deu para abrir esta carreira.';toast('Não deu para abrir esta carreira.')}}
function hmInit(){try{history.scrollRestoration='manual'}catch(e){}scrollTo(0,0);hmRs();addEventListener('resize',()=>{hmRs();if(!HM.on&&!$('#setup').classList.contains('hide'))hmDraw(10,0)});hmSlots();prev();
 $('#setup').addEventListener('click',e=>{const b=e.target.closest('[data-hm]');if(!b)return;const[k,n]=b.dataset.hm.split(':');if(k==='c')hmCont(+n);else{slotSel(+n);const f=$('#hmForm');f.scrollIntoView({behavior:'smooth',block:'start'});setTimeout(()=>$('#sName').focus({preventScroll:true}),400)}});
 const sp=$('#splash'),skip=navigator.webdriver&&!window.__splash;
 if(skip){hmRun('home');$('#setup').classList.add('in');return}
 sp.classList.remove('hide');hmRun('splash');requestAnimationFrame(()=>sp.classList.add('go'));sp.focus({preventScroll:true});
 sp.addEventListener('click',()=>hmEnter(1));sp.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();hmEnter(1)}})}
