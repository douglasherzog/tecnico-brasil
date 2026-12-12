/* ---------- v2.3: partida mais visual ---------- */
const CELE={vaid:['faz pose para as câmeras e manda beijo 📸','faz a dancinha ensaiada na bandeirinha 🕺'],temp:['corre gritando para a arquibancada 🗣️','soca o ar com raiva e cobra a torcida 😤'],alegre:['puxa a coreografia com o time todo 💃','abre os braços e faz o aviãozinho ✈️'],prof:['aponta para quem deu o passe 🤝','comemora contido e já pede a bola no meio'],quieto:['beija o escudo em silêncio ❤️','ajoelha e aponta para o céu 🙏'],ambic:['corre para a câmera e faz o sinal de "é meu" ☝️','salta e dá um soco no ar 💥']};
const camZ=()=>G.cam==='tat'?1:1.5;
function camLbl(){const b=$('#mCam');if(b)b.textContent=G.cam==='tat'?'🎥 Câmera: tática':'🎥 Câmera: TV'}
function camToggle(){G.cam=G.cam==='tat'?'tv':'tat';camLbl();save()}
function camEnd(){const d=cv.width/(cv.clientWidth||1)||1;ctx.setTransform(d,0,0,d,0,0)}
function patOf(id){const c=C(id);return c?(c.pat??(id.charCodeAt(0)+id.charCodeAt(1))%3):0}
function kitDraw(X,Y,r,p,uc){const gk=!p.n;let c1,c2,pt;if(p.u){c1=gk?'#ffd35a':uc.c1;c2=gk?'#1b1b1b':uc.c2;pt=gk?-1:patOf('USR')}else{const oc=C(M.opp);c1=gk?'#9ad0ff':M.oc;c2=gk?'#14335a':M.ocb;pt=gk||!oc||M.oc!==oc.c1?-1:patOf(M.opp)}
 ctx.save();ctx.beginPath();ctx.arc(X,Y,r,0,7);ctx.fillStyle=c1;ctx.fill();ctx.clip();ctx.fillStyle=c2;
 if(pt===1){const w=r*.42;ctx.fillRect(X-r*.75,Y-r,w,r*2);ctx.fillRect(X+r*.33,Y-r,w,r*2)}else if(pt===2){ctx.fillRect(X-r,Y-r*.28,r*2,r*.56)}else if(pt===0){ctx.beginPath();ctx.moveTo(X-r,Y-r*.4);ctx.lineTo(X-r*.4,Y-r);ctx.lineTo(X+r,Y+r*.4);ctx.lineTo(X+r*.4,Y+r);ctx.closePath();ctx.fill()}
 ctx.restore();ctx.lineWidth=Math.max(1.5,r*.22);ctx.strokeStyle='rgba(0,0,0,.55)';ctx.beginPath();ctx.arc(X,Y,r,0,7);ctx.stroke();
 if(r*camZ()>=7){ctx.font=`800 ${Math.round(r*1.05)}px "Barlow Condensed"`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineWidth=Math.max(2,r*.3);ctx.strokeStyle='rgba(0,0,0,.7)';ctx.fillStyle='#fff';const t=String(p.n+1);ctx.strokeText(t,X,Y+.5);ctx.fillText(t,X,Y+.5);ctx.textBaseline='alphabetic'}}
/* arquibancada */
function crowdMk(W){const hc=C(M.f.h),ac=C(M.f.a),n=Math.ceil(W/4.2),dens=clamp(.45+fanOf()/150+(M.clT?.2:0)+(M.f.h==='USR'?.1:0),.35,1),seats=[];
 for(const top of[1,0])for(let row=0;row<2;row++)for(let i=0;i<n;i++){if(R()>dens)continue;const x=(i+(row?.5:0))/n,away=x>.84;const c=away?(R()<.6?ac.c1:ac.c2):(R()<.62?hc.c1:hc.c2);seats.push({x,top,row,c,ph:R()*6.3,fl:!away&&M.clT&&R()<.02})}M.crowd={W,seats}}
function crowdDraw(px,py,W,Hh,T){if(!M.crowd||M.crowd.W!==W)crowdMk(W);const t0=py(0),b0=py(100),hb=Math.max(4,t0-1),hy=M.hype||0;
 ctx.fillStyle='rgba(10,20,15,.85)';ctx.fillRect(0,0,W,hb);ctx.fillRect(0,b0+1,W,Hh-b0);
 const rr=Math.max(1.6,Math.min(3,hb/4.5));for(const s of M.crowd.seats){const amp=(.4+hy*3)*(s.top?1:1),bob=Math.abs(Math.sin(T*(5+hy*6)+s.ph))*amp;const y=s.top?(hb*(s.row?.32:.72))-bob:(b0+1+(Hh-b0)*(s.row?.72:.32))-bob;ctx.fillStyle=s.c;ctx.fillRect(s.x*W-rr,y-rr,rr*2,rr*2);
  if(s.fl&&(Math.sin(T*3+s.ph)>.3)){ctx.fillStyle=`rgba(255,${80+Math.round(Math.random()*80)},40,.85)`;ctx.beginPath();ctx.arc(s.x*W,y-rr*2.2,rr*1.6+Math.random()*rr,0,7);ctx.fill()}}
 if(M.hype)M.hype=Math.max(0,M.hype-.004)}
/* comemoração */
function celeStart(s,n){const k=M.min+'|'+n;if(M.celeK===k)return;M.celeK=k;M.hype=1;const uc=C('USR'),cols=s==='u'?[uc.c1,uc.c2,'#ffffff']:[M.oc,M.ocb,'#ffffff'];M.cf=[];const W=cv.clientWidth||600;
 for(let i=0;i<90;i++)M.cf.push({x:R()*W,y:-R()*120,vx:rnd(-30,30),vy:rnd(60,160),r:R()*6.3,vr:rnd(-6,6),c:pick(cols),w:rnd(4,8)});
 let txt='';if(s==='u'){const p=M.xi.map(P).find(q=>q&&q.n===n);const tr=p?persOf(p).tr:'prof';txt=pick(CELE[tr]);if(M.clT&&R()<.6)txt+=' na cara da torcida rival';say(`🎉 ${esc(n)} ${esc(txt)}.`)}
 else{txt=M.f.h==='USR'?'Silêncio na arquibancada…':'A torcida visitante explode!';M.hype=M.f.h==='USR'?0:.8;if(M.f.h==='USR')M.cf=M.cf.slice(0,25)}
 M.ctx=txt}
function celeDraw(d,W,Hh){if(M.cf&&M.cf.length){for(const c of M.cf){c.x+=c.vx*d;c.y+=c.vy*d;c.r+=c.vr*d;ctx.save();ctx.translate(c.x,c.y);ctx.rotate(c.r);ctx.fillStyle=c.c;ctx.fillRect(-c.w/2,-c.w/4,c.w,c.w/2);ctx.restore()}M.cf=M.cf.filter(c=>c.y<Hh+10)}
 if(M.flash>0&&M.ctx){ctx.font=`600 ${Math.max(13,Math.round(W*.03))}px "Barlow"`;ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='rgba(0,0,0,.8)';ctx.fillStyle='#ffd35a';const y=Hh/2+W*.155;ctx.strokeText(M.ctx,W/2,y);ctx.fillText(M.ctx,W/2,y)}}
/* desenho com câmera */
function draw(T,d){const W=cv.clientWidth,Hh=cv.clientHeight;if(!W)return;const z=M&&M.on!==undefined?camZ():1;
 if(z>1&&M){const px=x=>W*(.04+x/100*.92),py=y=>Hh*(.05+y/100*.9);const lead=M.pos==='u'?6:-6;let tx=px(clamp(M.ball.x+lead,0,100)),ty=py(M.ball.y);
  if(M.flash>0){tx=px(M.fl==='u'?92:8);ty=py(50)}const hw=W/(2*z),hh=Hh/(2*z);tx=clamp(tx,hw,W-hw);ty=clamp(ty,hh,Hh-hh);
  if(M.cx==null){M.cx=tx;M.cy=ty}M.cx+=(tx-M.cx)*Math.min(1,d*2.2);M.cy+=(ty-M.cy)*Math.min(1,d*2.2);M.cx=clamp(M.cx,hw,W-hw);M.cy=clamp(M.cy,hh,Hh-hh);
  const dd=cv.width/W||1;ctx.setTransform(dd*z,0,0,dd*z,dd*(W/2-M.cx*z),dd*(Hh/2-M.cy*z))}
 draw0(T,d);camEnd();if(M){celeDraw(d,W,Hh);if(z>1){ctx.fillStyle='rgba(0,0,0,.45)';ctx.fillRect(W-58,8,50,20);ctx.fillStyle='#fff';ctx.font='700 13px "Barlow Condensed"';ctx.textAlign='center';ctx.fillText('● TV',W-33,23)}}}
