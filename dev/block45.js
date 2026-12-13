/* ---------- v4.5: expulso sai, maca, catimba, tumulto na torcida, narração ---------- */
/* expulsão: qualquer vermelho tira o jogador andando para fora */
function card(mine,pp,dr){const ux=M.xi.slice(),ox=M.oxi.slice();card1(mine,pp,dr);if(!M.pp)return;
 for(let i=0;i<ux.length;i++)if(ux[i]&&M.xi[i]===null)lvOffK('u',i,ux[i]);
 for(let i=0;i<ox.length;i++)if(!M.oxi.includes(ox[i])){lvOffK('o',i,ox[i]);break}}
function lvOffK(s,i,id){const k=s+i,pp=M.pp[k];if(!pp)return;const p=P(id);(M.offs=M.offs||[]).push({x:pp.x,y:pp.y,u:s==='u'?1:0,n:i,sk:pH(id,3)%6,ph:0,t:0});
 if(s==='o'){for(let n=i;n<10;n++)M.pp['o'+n]=M.pp['o'+(n+1)]||M.pp['o'+n];delete M.pp['o10']}else{pp.x=-50;pp.y=-50}}
function offDraw2(px,py,r,uc,d,T){if(!M.offs||!M.offs.length)return;for(const o of M.offs){o.t+=d;const ty=o.y<50?-5:105,dx=50-o.x,dy=ty-o.y,dd=Math.hypot(dx,dy),mx=3.2*lvSf()*d;if(dd>mx){o.x+=dx/dd*mx;o.y+=dy/dd*mx}else o.done=1;o.ph+=d*6;if(o.t>14)o.done=1;
  ctx.save();ctx.globalAlpha=Math.max(0,Math.min(1,(14-o.t)/2));figDraw(px(o.x),py(o.y),r,{u:o.u,n:o.n,sk:o.sk,ph:o.ph},uc,T,.5,1);ctx.restore()}M.offs=M.offs.filter(o=>!o.done)}
/* maca */
function lvStretcher(s,p){const x=lvOf(s,p.id);if(!x||!M.pp)return;const k=scK(s,x.i),pp=M.pp[k];if(!pp)return;const my=pp.y<50?-3:103;M.str={k,id:p.id,x:pp.x,y:pp.y,sx:clamp(pp.x,10,90),sy:my,mx:clamp(pp.x,10,90),my,ph:0,t:0,sk:pH(p.id,3)%6,u:s==='u'?1:0,n:x.i};
 setTimeout(()=>{if(M&&M.str)say('A maca entra em campo para levar o jogador.')},700)}
function strDraw(px,py,r,uc,d,T){const S=M.str;if(!S)return;const sf=lvSf();S.t+=d;
 if(S.ph===0){const dx=S.x-S.mx,dy=S.y-S.my,dd=Math.hypot(dx,dy),mx=7*sf*d;if(dd>mx){S.mx+=dx/dd*mx;S.my+=dy/dd*mx}else{S.ph=1;S.t=0}}
 else if(S.ph===1){if(S.t>1.1){S.ph=2;S.t=0}}
 else{const dx=S.sx-S.mx,dy=S.sy-S.my,dd=Math.hypot(dx,dy),mx=4*sf*d;if(dd>mx){S.mx+=dx/dd*mx;S.my+=dy/dd*mx}else{M.str=null;return}}
 const X=px(S.mx),Y=py(S.my),w=r*3.4;ctx.save();
 if(S.ph>0){ctx.fillStyle='rgba(0,0,0,.25)';ctx.fillRect(X-w/2+2,Y-r*.5+3,w,r*1.1);ctx.fillStyle='#e9e2c8';ctx.fillRect(X-w/2,Y-r*.6,w,r*1.1);ctx.strokeStyle='#7a6a3a';ctx.lineWidth=1.5;ctx.strokeRect(X-w/2,Y-r*.6,w,r*1.1);figDown(X,Y-r*.1,r*.8,{u:S.u,n:S.n,sk:S.sk},uc)}
 for(const o of[-1,1]){const mx=X+o*w*.62,ph=T*10+(o>0?3:0);figDraw(mx,Y,r*.9,{u:2,n:5,sk:o>0?1:3,ph,sock:'#fff',med:1},uc,T,1,o);ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(mx,Y,r*.85,0,7);ctx.fill();ctx.fillStyle='#d62828';ctx.fillRect(mx-r*.12,Y-r*.5,r*.24,r);ctx.fillRect(mx-r*.5,Y-r*.12,r,r*.24)}
 ctx.restore()}
/* catimba de quem está ganhando */
function lvCatimba(s){if(!M.pp)return false;const t=scT(s),o={t:lvTm(s),ref:esc(M.ref)},r=R();
 if(r<.4){const a=scPick(s,['ATA','MEI','LAT','VOL'],[]);if(!a)return false;const ak=scK(s,a.i),pp=M.pp[ak];if(!pp)return false;const X=pp.x,Y=pp.y,op=scOut(t).slice(0,3).sort(()=>R()-.5).slice(0,2),pr={};op.forEach(x=>pr[scK(t,x.i)]={x:X+rnd(-2,2),y:Y+rnd(-2,2),v:20});o.n=lvN(a);
  const bs=[{x:X,y:Y,d:.5,lay:{[ak]:{x:X,y:Y,v:10}},who:ak},{x:X,y:Y,d:1.4,down:{[ak]:1},txt:pick([`${o.n} cai no gramado sem ninguém encostar e rola de dor. Catimba!`,`${o.n} sente uma "lesão" e pede atendimento. O ${o.t} vai gastando o tempo.`,`${o.n} desaba no chão segurando o rosto. A torcida vaia muito.`])},
   {x:X,y:Y,d:1.4,addLay:pr,bub:Object.fromEntries(op.map(x=>[scK(t,x.i),pick(BUB)])),refT:{x:X+2,y:Y+2},txt:`Os jogadores do ${lvTm(t)} reclamam de cera e pedem cartão.`}];
  if(R()<.25)bs.push({x:X,y:Y,d:1.8,down:{},fx:()=>{lvShowCard('y',s==='u',a.p,a);say(`${o.n} leva amarelo por simulação.`)}});else bs.push({x:X,y:Y,d:1,down:{},txt:`${o.ref} manda ${o.n} levantar e acrescenta o tempo perdido.`});
  bs.push({lay:null,d:.05});lvQ(bs);return true}
 if(r<.7){const gk=lvGK(s);if(!gk)return false;const gkk=scK(s,gk.i),gy=R()<.5?42:58,yc=R()<.3;
  const bs=[{x:scX(s,4),y:gy,jump:1,d:1.2,lay:{[gkk]:{x:scX(s,3.6),y:gy,v:18}},txt:`Tiro de meta para o ${o.t}.`},{x:scX(s,4),y:gy,d:2.2,who:gkk,txt:`${lvN(gk)} ajeita a bola devagar, olha para os lados... Cera! A torcida vaia.`}];
  if(yc)bs.push({x:scX(s,4),y:gy,d:1.8,refT:{x:scX(s,8),y:gy},fx:()=>{lvShowCard('y',s==='u',gk.p,gk);say(`${lvN(gk)} leva amarelo por retardar o jogo.`)}});
  bs.push({x:scX(s,rnd(50,62)),y:rnd(25,75),d:1,fly:{h:5},kick:1,by:gkk});bs.push({lay:null,d:.05});lvQ(bs);return true}
 const a=scPick(s,['ATA','MEI'],[]),d=scPick(t,['LAT','ZAG'],[]);if(!a||!d)return false;const ak=scK(s,a.i),dk=scK(t,d.i),cy=R()<.5?2.5:97.5;
 lvQ([{s,i:a.i,d:.5,pass:1,lay:{[ak]:{x:scX(s,96),y:cy+(cy<50?3:-3),v:20},[dk]:{x:scX(s,94),y:cy+(cy<50?5:-5),v:20}}},{d:1,dr:ak,addLay:{[ak]:{x:scX(s,98.4),y:cy,v:12},[dk]:{x:scX(s,97.6),y:cy+(cy<50?1.4:-1.4),v:14}},txt:`${lvN(a)} leva a bola para a bandeirinha de escanteio e segura o tempo.`},
  {x:scX(s,98.6),y:cy,d:1.6,shk:[ak,dk],who:ak,txt:`${lvN(d)} tenta tirar, mas ${lvN(a)} protege com o corpo. Que catimba!`},{x:scX(s,101),y:cy+(cy<50?1:-1),d:.5,shk:[],txt:R()<.5?`A bola bate em ${lvN(d)} e sai: escanteio para o ${o.t}.`:`${lvN(d)} finalmente tira, e é tiro de meta.`},{lay:null,d:.05}]);return true}
/* tumulto na torcida */
const RIOT={l:['Briga na arquibancada! Torcedores do {t} trocam socos no setor {set}.','Objetos atirados no gramado vindo da torcida do {t}.','Sinalizadores e bombas lançados em direção ao campo pela torcida do {t}.'],
 s:['O árbitro {ref} paralisa a partida. Os jogadores vão para o meio-campo.','{pol} entra no setor e tenta conter os torcedores.','Uma grade do alambrado é derrubada pela torcida do {t}!','Gás de pimenta no setor; torcedores correm pelas escadas.'],
 back:['Depois de {m} minutos de paralisação, o jogo recomeça.','Com a situação controlada, {ref} autoriza o reinício após {m} minutos.']};
function lvRiotRoll(){const h=lvHeat(),hm=M.f.h,sec=hm==='USR'?stdSec():clamp(((C(hm).r||60)-40)/30,.6,1.3),p=(.025+.09*h)/sec;return R()<p?ri(18,88):0}
function stdSec(){const s=stdD();return clamp((s.cap>30000?1.25:s.cap>12000?1.05:s.cap>5000?.9:.78)+(s.seg||0)*.2,.6,1.6)}
function lvRiot(fast){if(!M)return;const h=lvHeat(),sev=R()<.12+.1*h?3:R()<.45?2:1,homeLos=M.home?M.gu<M.go:M.go<M.gu,fanHome=R()<(homeLos?.72:.5),club=fanHome?M.f.h:M.f.a,cn=esc(C(club).n),o={t:cn,ref:esc(M.ref),set:pick(['norte','sul','das cadeiras','popular','visitante']),pol:C(M.f.h).co?'A polícia':(C(M.f.h).uf||'RS')==='RS'?'A Brigada Militar':'A Polícia Militar',m:ri(sev*3,sev*9)};
 M.riot={top:R()<.5,x:fanHome?rnd(.15,.75):rnd(.84,.97),t:0,dur:sev*4+4,sev};M.hype=Math.max(M.hype||0,.8);
 const lines=[lvF(pick(RIOT.l),o)];if(sev>=2)lines.push(lvF(pick(RIOT.s),o));if(sev>=2)lines.push(lvF(pick(RIOT.s.filter(x=>x!==lines[1])),o));lines.push(sev>=2?lvF(pick(RIOT.back),o):`A situação é controlada e o jogo segue.`);
 if(fast||!M.pp)lines.forEach(l=>M.log&&M.log.push(l));else{const lay={};if(sev>=2)for(const k in M.pp)lay[k]={x:50+rnd(-7,7),y:50+rnd(-10,10),v:9};const bs=lines.map((l,i)=>({x:50,y:50,d:i===0?1.6:2,txt:l,g:i===0,lay:i===1&&sev>=2?lay:undefined,refT:sev>=2?{x:50,y:52}:undefined,lbl:i===0?'TUMULTO!':null,fx:i===0?()=>{if(typeof sndSwell==='function')sndSwell(.9,2.5)}:null}));bs.forEach(b=>{if(b.lay===undefined)delete b.lay});bs.push({lay:null,d:.05});lvQ(bs)}
 lvPunish(club,sev,fanHome)}
function lvPunish(club,sev,home){const us=club==='USR'||(G.jobless?false:club===uOid()),div=typeof ecoDiv==='function'?ecoDiv():'D',base={A:60000,B:30000,C:15000,D:8000}[div]||6000,fine=Math.round(base*sev*rnd(.8,1.3)/1000)*1000,intd=home&&(sev===3||(sev===2&&R()<.35))?(sev===3?ri(2,4):1):0;
 const cn=C(club).n;if(!us){if(sev>=2)news(`Tumulto: ${cn} será julgado`,`A torcida do ${cn} causou confusão no jogo. O clube deve ser multado${intd?` e pode perder o mando de campo por ${intd} jogo${intd>1?'s':''}`:''}.`);return}
 G.cash-=fine;fiAdd('out',fine);const ce=C(club);
 if(intd){const L=Object.values(G.clubs||{}).filter(c=>c&&c.id!=='USR'&&!c.co&&c.uf===(ce.uf||'RS')&&!c.lt&&c.r).sort(()=>R()-.5);const vn=L[0]?`Estádio do ${L[0].n}`:'um estádio alugado';G.intd={n:(G.intd&&G.intd.n||0)+intd,vn}}
 mail('Tribunal','Punição pela torcida',`O tribunal julgou o tumulto causado pela torcida do ${esc(cn)}. Multa de ${money(fine)}${intd?`, e o estádio está interditado por ${intd} jogo${intd>1?'s':''}. Os jogos em casa serão no ${esc(G.intd.vn)}, com menos público e custo de aluguel`:''}. Investir em segurança no estádio diminui o risco.`)}
function stdAtt(att0,price,r){if(G.intd&&G.intd.n>0){const s=stdD();const att=Math.round(Math.min(att0*TKA[s.tk],stdCap())*.4),v=Math.round(att*price*TKP[s.tk]*.6),rent=Math.round(v*.5+3000);G.cash+=v-rent;fiAdd('bil',v);fiAdd('out',rent);r.att=att;G.intd.n--;if(G.intd.n<=0){news('Estádio liberado','A interdição acabou: o próximo jogo em casa volta para o nosso estádio.');G.intd=null}return att}return stdAtt0(att0,price,r)}
function riotDraw(px,py,W,Hh,d){const R1=M.riot;if(!R1)return;R1.t+=d;if(R1.t>R1.dur){M.riot=null;return}const t0=py(0),b0=py(100),y=R1.top?Math.max(2,t0/2):b0+(Hh-b0)/2,x=R1.x*W,T=performance.now()/1000;
 ctx.save();for(let i=0;i<6;i++){const a=T*3+i;ctx.fillStyle=`rgba(${200+Math.round(55*Math.sin(a))},${60+Math.round(40*Math.sin(a*1.7))},30,.55)`;ctx.beginPath();ctx.arc(x+Math.sin(a*1.3)*W*.03,y+Math.cos(a)*3,4+3*Math.abs(Math.sin(a*2)),0,7);ctx.fill()}
 ctx.fillStyle='rgba(200,200,200,.18)';ctx.beginPath();ctx.ellipse(x,y-(R1.top?-6:6),W*.06,12,0,0,7);ctx.fill();
 const n=R1.sev*4;for(let i=0;i<n;i++){const ph=((T*.6+i/n)%1),sx=x+(i%5-2)*W*.012,ex=sx+((i*37)%11-5)*W*.01,ey=R1.top?py(4+(i%4)*3):py(96-(i%4)*3),X=sx+(ex-sx)*ph,Y=y+(ey-y)*ph-Math.sin(ph*Math.PI)*20;ctx.fillStyle=i%3?'#ddd':'#ff7a1a';ctx.fillRect(X-1.5,Y-1.5,3,3)}
 if(R1.sev>=2){ctx.fillStyle='#1c3f9e';for(let i=0;i<5;i++){ctx.beginPath();ctx.arc(x-W*.05+i*W*.025+Math.sin(T*4+i)*2,y+(R1.top?6:-6),3,0,7);ctx.fill()}}ctx.restore()}
/* narração: pronúncia em português e jeito gaúcho */
const NZO=['primeiro','segundo','terceiro','quarto','quinto','sexto','sétimo','oitavo','nono','décimo'];
const NZKEEP=new Set(['VAR']);
function nzPron(t){let s=nzClean(t);
 s=s.replace(/(\d+)\s*[×x]\s*(\d+)/g,'$1 a $2').replace(/\b(\d+)\+(\d+)'/g,'$1 mais $2').replace(/\b(\d{1,3})'/g,'$1 minutos').replace(/\b(\d{1,2})[ºª]/g,(m,n)=>NZO[n-1]||n).replace(/R\$\s?/g,'').replace(/\bxG\b/g,'gols esperados')
  .replace(/\bVAR\b/g,'vár').replace(/\bFC\b/g,'éfe cê').replace(/\bSC\b/g,'esse cê').replace(/\bEC\b/g,'é cê').replace(/\bAC\b/g,'á cê').replace(/\bvs\.?\b/gi,'contra').replace(/[“”"«»]/g,'').replace(/[·•|→]/g,', ').replace(/\.\.\./g,', ').replace(/…/g,', ');
 s=s.replace(/(\d)\.(\d)/g,'$1 vírgula $2').replace(/\b([A-ZÁÉÍÓÚÂÊÔÃÕÇ]{3,})\b/g,(m)=>NZKEEP.has(m)||(m.length<4&&!/^GO+L$/.test(m))?m:m.charAt(0)+m.slice(1).toLowerCase()).replace(/\bG(o{2,})l\b/g,(m,o)=>'Go'+'o'.repeat(Math.min(o.length,6))+'l');
 return s.replace(/\s+/g,' ').trim()}
const NZGA=['Bah, ','Mas bah, ','Barbaridade, ','Tchê, ','Capaz! ','Olha só, tchê, '];
function nzGaucho(s,big){if(R()<(big?.75:.28))s=pick(NZGA)+s.charAt(0).toLowerCase()+s.slice(1);if(R()<.18)s=s.replace(/[.!]$/,'')+', tchê!';return s.replace(/\bmenino\b/g,'guri').replace(/\bmuito bom\b/g,'tri bom').replace(/\bdinheiro\b/g,'pila')}
function nzVoice(){if(!nzOk())return null;const vs=speechSynthesis.getVoices()||[],n=G&&G.nar;if(n&&n.vn){const v=vs.find(v=>v.name===n.vn);if(v)return v}
 const sc=v=>(/pt[-_]BR/i.test(v.lang)?100:/^pt/i.test(v.lang)?20:0)+(/natural|neural|online/i.test(v.name)?30:0)+(/google/i.test(v.name)?20:0)+(/francisca|antonio|thalita|luciana|felipe|daniel|maria/i.test(v.name)?10:0);
 const best=vs.filter(v=>/^pt/i.test(v.lang)).sort((a,b)=>sc(b)-sc(a))[0];return best||null}
function nzSpeak(t,big){const n=nzD();if(!n.v||!nzOk())return;const imp=big||NZIMP.test(t);if(n.v===1&&!imp)return;const fast=(M&&M.spd>=3)||(typeof NL!=="undefined"&&NL&&NL.spd>=2);if(fast&&!big)return;
 if(speechSynthesis.speaking||speechSynthesis.pending){if(!imp)return;if(big)speechSynthesis.cancel()}
 let txt=nzPron(t);if(!txt)return;if(n.st==='rad')txt=nzGaucho(txt,big);
 try{const u=new SpeechSynthesisUtterance(txt),v=nzVoice();u.lang=v&&v.lang?v.lang:'pt-BR';if(v)u.voice=v;u.rate=(n.st==='rad'?1.12:n.st==='mod'?.98:1.04)*(fast?1.15:1);u.pitch=(big?1.2:1)*(n.st==='rad'?.92:1);u.volume=Math.min(1,.85*nzV());speechSynthesis.speak(u)}catch(e){}}
function nzVoices(){if(!nzOk())return'';const vs=(speechSynthesis.getVoices()||[]).filter(v=>/^pt/i.test(v.lang));if(!vs.length)return'';const cur=nzVoice(),n=nzD();
 return`<div class="mu" style="font-size:14px;margin:10px 0 4px">Voz em português: <b style="color:var(--ink)">${esc(cur?cur.name:'padrão')}</b> · escolha a que soar melhor no seu aparelho</div><div class="btns" style="margin-top:0;flex-wrap:wrap">${vs.slice(0,8).map(v=>`<button class="sm ${cur&&cur.name===v.name?'on':''}" data-nzv="${esc(v.name)}">${esc(v.name.replace(/Microsoft |Google /,'').slice(0,28))}${/BR/i.test(v.lang)?'':' (PT)'}</button>`).join('')}</div>`}
