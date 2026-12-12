/* ---------- v3.4 compartilhar ---------- */
ACH.push(
 ['shr','📲','Resenha','Compartilhar um jogo, uma temporada ou a carreira.',()=>(G.shN||0)>=1],
 ['ami','🤝','Rivalidade saudável','Adicionar o código de carreira de um amigo e estar à frente dele no ranking.',()=>!!G.shA]);
let SHD=null;
function shFit(x,t,max,w,font){x.font=font;let s=String(t);while(s.length>3&&x.measureText(s).width>w)s=s.slice(0,-2);if(s!==String(t))s=s.replace(/\s*\S?$/,'')+'…';return s}
function shWrap(x,t,w){const ws=String(t).split(' '),o=[];let l='';for(const p of ws){const n=l?l+' '+p:p;if(x.measureText(n).width>w&&l){o.push(l);l=p}else l=n}if(l)o.push(l);return o}
const shCol=c=>/^#[0-9a-f]{6}$/i.test(c||'')?c:'#1f7a46';
function shLum(h){h=shCol(h);const n=parseInt(h.slice(1),16);return((n>>16)*299+((n>>8)&255)*587+(n&255)*114)/1000}
function shClub(id){const c=C(id)||{};return{n:c.n||'?',sh:c.sh||'',c1:shCol(c.c1),c2:shCol(c.c2)}}
function shMatchLive(){if(!M||!M.res)return null;const f=M.f,r=M.res,home=f.h==='USR',us=home?0:1,gu=home?r.gh:r.ga,go=home?r.ga:r.gh;
 let o=gu>go?'V':gu<go?'D':'E';if(gu===go&&r.pen)o=(home?r.pen[0]>r.pen[1]:r.pen[1]>r.pen[0])?'V':'D';
 const gl=r.d?r.d.ev.filter(e=>e.s===us&&e.t==='g').map(e=>{const p=P(e.p);return(p?p.n:'?')+' '+e.m+"'"}).join(', '):'';
 let mvp='';if(r.d&&r.d.nt){const ids=[].concat(...(r.d.ap||[]));let b=null;for(const id of ids)if(b===null||r.d.nt[id]>r.d.nt[b])b=id;const p=b&&P(b);if(p)mvp=`${p.n} (${fmtN(r.d.nt[b])})`}
 return{d:G.day,y:G.year,lab:f.lab||'',h:f.h,a:f.a,gh:r.gh,ga:r.ga,pen:r.pen,o,gl,mvp,xg:r.xg}}
function shMatchLast(){const r=(G.res||[])[0];return r?Object.assign({y:r.y||G.year},r):null}
function shData(k,m){const u=shClub('USR'),coach=G.coach||'Técnico';
 if(k==='m'){if(!m)return null;const H=shClub(m.h),A=shClub(m.a),w=m.o==='V'?'VITÓRIA':m.o==='D'?'DERROTA':'EMPATE';
  const lines=[];if(m.gl)lines.push('⚽ '+m.gl);if(m.mvp)lines.push('⭐ Melhor em campo: '+m.mvp);if(m.xg)lines.push(`📊 xG ${(+m.xg[0]).toFixed(1)} × ${(+m.xg[1]).toFixed(1)}`);
  const sc=`${m.gh} × ${m.ga}`,pen=m.pen?`pênaltis ${m.pen[0]}-${m.pen[1]}`:'';
  return{k,file:`jogo-${H.sh||'casa'}-${A.sh||'fora'}-${fd(m.d).replace('/','-')}-${m.y}`,top:`${m.lab} · ${fd(m.d)}/${m.y}`,head:w,H,A,sc,pen,lines,col:u,
   txt:[`⚽ *${H.n} ${m.gh} × ${m.ga} ${A.n}*${pen?' ('+pen+')':''}`,`${m.lab} · ${fd(m.d)}/${m.y}`,...lines,'',`${w==='VITÓRIA'?'💪 Vitória':w==='DERROTA'?'😤 Derrota':'🤝 Empate'} do ${u.n} comandado por ${coach}.`,'_Técnico Brasil_'].join('\n')}}
 if(k==='s'){const s=G.lastSummary;if(!s)return null;const tt=(G.titles||[]).filter(t=>t.endsWith(' '+s.y));const lines=[...tt.map(t=>'🏆 '+t),...(s.lines||[]).slice(0,7-Math.min(3,tt.length))].slice(0,8);
  return{k,file:`temporada-${s.y}`,top:`Temporada ${s.y}`,head:tt.length?'TEMPORADA DE TÍTULO':'TEMPORADA ENCERRADA',big:String(s.y),lines,col:u,
   txt:[`📅 *Temporada ${s.y} do ${u.n}*`,...lines.map(l=>/^🏆/.test(l)?l:'• '+l),'',`Técnico: ${coach}`,'_Técnico Brasil_'].join('\n')}}
 if(k==='c'){const lp=legPts(),lv=legLv(lp),tt=G.titles||[],e=G.ev||{},cls=[...new Set((G.jobs||[]).map(j=>j.n))];
  const lines=[`${lv[2]} Legado: ${lv[1]} (${lp} pontos)`,`⭐ Reputação ${Math.round(G.rep||0)} · ${repTxt(G.rep||0)}`,`🏟️ ${e.cgt||0} jogos na carreira`,`🏆 ${tt.length} título${tt.length===1?'':'s'}`,...tt.slice(-4).reverse().map(t=>'   '+t)];if(cls.length)lines.push('👕 '+cls.slice(-4).join(' · '));
  return{k,file:`carreira-${coach}`,top:`Carreira até ${G.year}`,head:'MINHA CARREIRA',big:coach,lines,col:u,
   txt:[`📋 *Carreira de ${coach}*`,`${lv[2]} Legado: ${lv[1]} (${lp} pontos)`,`⭐ Reputação ${Math.round(G.rep||0)} (${repTxt(G.rep||0)})`,`🏟️ ${e.cgt||0} jogos · 🏆 ${tt.length} títulos`,...tt.slice(-6).reverse().map(t=>'• '+t),cls.length?'Clubes: '+cls.join(', '):'','',`Código para comparar: ${shCode()}`,'_Técnico Brasil_'].filter(x=>x!=='').join('\n')}}
 if(k==='t'){const t=(G.titles||[]).slice(-1)[0];if(!t)return null;const n=(G.titles||[]).length;
  return{k,file:`titulo-${t.replace(/\s+/g,'-')}`,top:`${n}º título da carreira`,head:'CAMPEÃO!',big:'🏆',lines:[t,`Técnico: ${coach}`,`Clube: ${u.n}`],col:u,
   txt:[`🏆 *CAMPEÃO!*`,t,`${u.n} · técnico ${coach}`,`É o ${n}º título da carreira.`,'_Técnico Brasil_'].join('\n')}}
 return null}
async function shImg(D){const W=1080,Hh=1350,cv=document.createElement('canvas');cv.width=W;cv.height=Hh;const x=cv.getContext('2d');
 try{await Promise.race([document.fonts.load("800 80px 'Barlow Condensed'"),new Promise(r=>setTimeout(r,800))])}catch(e){}
 const BC="'Barlow Condensed',Barlow,system-ui,sans-serif",c1=D.col.c1,c2=D.col.c2,g=x.createLinearGradient(0,0,W,Hh);
 g.addColorStop(0,'#06120c');g.addColorStop(1,'#10251b');x.fillStyle=g;x.fillRect(0,0,W,Hh);
 x.globalAlpha=.10;x.strokeStyle='#fff';x.lineWidth=6;x.strokeRect(60,300,W-120,860);x.beginPath();x.moveTo(60,730);x.lineTo(W-60,730);x.stroke();x.beginPath();x.arc(W/2,730,120,0,7);x.stroke();x.globalAlpha=1;
 x.fillStyle=c1;x.fillRect(0,0,W,22);x.fillStyle=c2;x.fillRect(0,22,W,10);
 x.textAlign='center';x.textBaseline='alphabetic';x.fillStyle='#9fbcaa';x.font=`600 38px Barlow,system-ui,sans-serif`;x.fillText(shFit(x,D.top,0,W-120,x.font),W/2,110);
 x.fillStyle=D.head==='DERROTA'?'#ff8a80':D.head==='EMPATE'?'#ffd54f':'#7cf0a5';x.font=`800 96px ${BC}`;x.fillText(shFit(x,D.head,0,W-100,x.font),W/2,215);
 let y=0;if(D.k==='m'){const crest=(cx,C2)=>{x.fillStyle=C2.c1;x.beginPath();x.arc(cx,420,95,0,7);x.fill();x.lineWidth=12;x.strokeStyle=C2.c2;x.stroke();x.fillStyle=shLum(C2.c1)>150?'#10251b':'#fff';x.font=`800 54px ${BC}`;x.fillText(shFit(x,C2.sh||C2.n.slice(0,3),0,170,x.font),cx,440)};
  crest(230,D.H);crest(W-230,D.A);x.fillStyle='#fff';x.font=`700 40px ${BC}`;x.fillText(shFit(x,D.H.n,0,380,x.font),230,570);x.fillText(shFit(x,D.A.n,0,380,x.font),W-230,570);
  x.font=`800 190px ${BC}`;x.fillText(D.sc,W/2,470);if(D.pen){x.font=`600 40px Barlow,system-ui`;x.fillStyle='#ffd54f';x.fillText(D.pen,W/2,530)}y=680}
 else{x.fillStyle='#fff';x.font=`800 ${D.big.length>14?96:150}px ${BC}`;x.fillText(shFit(x,D.big,0,W-120,x.font),W/2,D.big.length>14?400:430);y=540}
 x.textAlign='left';x.font=`500 40px Barlow,system-ui,sans-serif`;for(const l of D.lines){for(const s of shWrap(x,l,W-160)){if(y>1180)break;x.fillStyle='#eef6f0';x.fillText(s,80,y);y+=54}y+=10}
 x.fillStyle=c1;x.fillRect(0,Hh-110,W,110);x.fillStyle=shLum(c1)>150?'#10251b':'#fff';x.textAlign='center';x.font=`800 48px ${BC}`;x.fillText(shFit(x,`${D.col.n} · TÉCNICO ${String(G.coach||'').toUpperCase()}`,0,W-80,x.font),W/2,Hh-60);
 x.font=`600 28px Barlow,system-ui`;x.fillText('TÉCNICO BRASIL',W/2,Hh-22);
 return cv}
async function shOpen(k,m){const D=shData(k,m);if(!D){toast(k==='t'?'Você ainda não ganhou nenhum título.':k==='s'?'Nenhuma temporada encerrada ainda.':'Nenhum jogo para compartilhar ainda.');return}
 const cv=await shImg(D);SHD={D,cv};const url=cv.toDataURL('image/png');
 shOv(`<h2 style="font-size:30px">📤 Compartilhar</h2><img src="${url}" alt="Cartão para compartilhar" style="display:block;width:100%;max-width:300px;margin:6px auto;border-radius:10px;border:1px solid var(--ln)">
 <textarea id="shT" readonly rows="6" style="width:100%;font:14px/1.4 Barlow,system-ui;background:var(--pn2);color:var(--ink);border:1px solid var(--ln);border-radius:8px;padding:8px;box-sizing:border-box">${esc(D.txt)}</textarea>
 <div class="btns" style="flex-wrap:wrap">${navigator.share?'<button class="pri" data-sha="nat">Compartilhar…</button>':''}<button data-sha="wa">WhatsApp</button><button data-sha="cp">Copiar texto</button><button data-sha="img">Baixar imagem</button><button data-sha="x">Fechar</button></div>
 <p class="mu" style="font-size:13px">No WhatsApp vai o texto. Para mandar o cartão, baixe a imagem e anexe no grupo ou no status.</p>`)}
function shOv(h){let o=$('#shO');if(!o){o=document.createElement('div');o.id='shO';o.className='modal hide';o.style.zIndex=80;o.innerHTML='<div class="card" id="shB"></div>';document.body.appendChild(o);
  o.addEventListener('click',e=>{if(e.target===o){shClose();return}const b=e.target.closest('button');if(!b||!b.dataset.sha)return;e.stopPropagation();shAct(b.dataset.sha)})}
 $('#shB').innerHTML=h;o.classList.remove('hide');$('#shB').scrollTop=0;if(lang()!=='pt'||i18n.used)i18n($('#shB'))}
function shClose(){const o=$('#shO');if(o)o.classList.add('hide')}
function shDone(){G.shN=(G.shN||0)+1;if(G.shN===1)achTick();save()}
async function shCopy(t){try{if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(t);return true}}catch(e){}
 try{const ta=document.createElement('textarea');ta.value=t;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();const ok=document.execCommand('copy');ta.remove();return ok}catch(e){return false}}
const shBlob=cv=>new Promise(r=>{try{cv.toBlob(b=>r(b),'image/png')}catch(e){r(null)}});
const shName=s=>String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^\w-]+/g,'-').replace(/-+/g,'-').slice(0,60).toLowerCase();
async function shAct(a){
 if(a==='x'){shClose();return}
 if(a.startsWith('del:')){const L=shFr();L.splice(+a.slice(4),1);shFrSave(L);shRank();return}
 if(a==='add'){const v=($('#shIn')||{}).value||'',f=shDec(v);if(!f){toast('Código inválido. Peça para o amigo copiar de novo.');return}{const me=shMe();if(f.n===me.n&&f.d0===me.d0&&f.y===me.y){toast('Esse é o seu próprio código.');return}}const L=shFr().filter(x=>!(x.n===f.n&&x.d0===f.d0));L.unshift(f);shFrSave(L.slice(0,10));toast(`${f.n} entrou no ranking!`);shRank();return}
 if(a==='code'){const ok=await shCopy(shCode());toast(ok?'Código copiado. Mande para seus amigos!':'Não deu para copiar. Selecione o código e copie.');if(ok)shDone();return}
 if(a==='rank'){shRank();return}
 if(!SHD)return;const {D,cv}=SHD;
 if(a==='cp'){const ok=await shCopy(D.txt);toast(ok?'Texto copiado!':'Não deu para copiar. Selecione o texto acima.');if(ok)shDone();return}
 if(a==='wa'){const l=document.createElement('a');l.href='https://wa.me/?text='+encodeURIComponent(D.txt);l.target='_blank';l.rel='noopener';document.body.appendChild(l);l.click();l.remove();shDone();return}
 if(a==='img'){const b=await shBlob(cv);if(!b){toast('Não deu para gerar a imagem.');return}const ok=await dlFile(shName(D.file)+'.png',b,'image/png');toast(ok?'Imagem pronta!':'Não deu para baixar a imagem aqui.');if(ok)shDone();return}
 if(a==='nat'){try{const b=await shBlob(cv),fl=b&&typeof File!=='undefined'?new File([b],shName(D.file)+'.png',{type:'image/png'}):null;
   if(fl&&navigator.canShare&&navigator.canShare({files:[fl]}))await navigator.share({files:[fl],text:D.txt});else await navigator.share({text:D.txt});shDone()}catch(e){if(e&&e.name!=='AbortError')toast('Este aparelho não deixou compartilhar. Use Copiar texto.')}return}}
/* código de carreira e ranking de amigos */
function shMe(){const tt=G.titles||[],e=G.ev||{};return{n:String(G.coach||'Técnico').slice(0,40),cl:G.jobless?'Sem clube':String(C('USR').n).slice(0,40),y:G.year,lp:legPts(),r:Math.round(G.rep||0),t:tt.length,tl:tt.slice(-3).map(s=>String(s).slice(0,60)),j:e.cgt||0,a:ACH.filter(x=>(G.ach||{})[x[0]]).length,d0:(G.jobs&&G.jobs[0]&&G.jobs[0].y0)||0}}
function shCode(){try{return'TB1-'+btoa(unescape(encodeURIComponent(JSON.stringify(shMe()))))}catch(e){return''}}
function shDec(s){s=String(s||'').trim();const m=s.match(/TB1-([A-Za-z0-9+/=]+)/);if(!m)return null;try{const o=JSON.parse(decodeURIComponent(escape(atob(m[1]))));if(!o||typeof o!=='object'||typeof o.n!=='string')return null;
 const N=v=>{v=Number(v);return isFinite(v)?Math.max(0,Math.min(99999,Math.round(v))):0},S=(v,l)=>String(v==null?'':v).slice(0,l);
 return{n:S(o.n,40)||'Amigo',cl:S(o.cl,40),y:N(o.y),lp:N(o.lp),r:N(o.r),t:N(o.t),tl:Array.isArray(o.tl)?o.tl.slice(0,3).map(x=>S(x,60)):[],j:N(o.j),a:N(o.a),d0:N(o.d0),at:Date.now()}}catch(e){return null}}
function shFr(){try{const v=JSON.parse(localStorage.getItem('tb-amigos')||'[]');return Array.isArray(v)?v:[]}catch(e){return[]}}
function shFrSave(L){try{localStorage.setItem('tb-amigos',JSON.stringify(L))}catch(e){}}
function shRank(){const me=Object.assign(shMe(),{me:1}),L=shFr(),all=[me,...L.map((f,i)=>Object.assign({},f,{i}))].sort((a,b)=>b.lp-a.lp||b.t-a.t||b.r-a.r);
 const ahead=L.some(f=>me.lp>f.lp||(me.lp===f.lp&&me.t>f.t));if(ahead&&!G.shA){G.shA=1;achTick();save()}
 const row=(f,k)=>{const lv=legLv(f.lp);return`<tr${f.me?' style="background:var(--pn2)"':''}><td><b>${k+1}º</b></td><td><b>${esc(f.n)}</b>${f.me?' <span class="mu">(você)</span>':''}<div class="mu" style="font-size:13px">${esc(f.cl)}${f.y?' · '+f.y:''}${f.tl&&f.tl.length?'<br>🏆 '+f.tl.map(esc).join(' · '):''}</div></td><td>${lv[2]} ${f.lp}</td><td>${f.t}</td><td>${f.r}</td><td>${f.j}</td><td>${f.me?'':`<button data-sha="del:${f.i}" title="Tirar do ranking" style="padding:2px 8px">✕</button>`}</td></tr>`};
 shOv(`<h2 style="font-size:30px">🤝 Ranking de amigos</h2><p class="mu">Mande o seu código de carreira para os amigos que também jogam e cole o código deles aqui. O ranking compara pontos de legado, títulos, reputação e jogos.</p>
 <div style="overflow:auto"><table class="plist" style="width:100%;font-size:15px"><tr class="mu"><th></th><th style="text-align:left">Técnico</th><th>Legado</th><th>Títulos</th><th>Rep.</th><th>Jogos</th><th></th></tr>${all.map(row).join('')}</table></div>
 ${L.length?'':'<p class="mu">Nenhum amigo ainda. Cole o código de alguém abaixo.</p>'}
 <div class="btns" style="flex-wrap:wrap"><button class="pri" data-sha="code">Copiar meu código</button></div>
 <textarea id="shIn" rows="2" placeholder="Cole aqui o código do amigo (começa com TB1-)" style="width:100%;box-sizing:border-box;background:var(--pn2);color:var(--ink);border:1px solid var(--ln);border-radius:8px;padding:8px;font:14px Barlow,system-ui"></textarea>
 <div class="btns"><button data-sha="add">Adicionar amigo</button><button data-sha="x">Fechar</button></div>`)}
function shCard(){const has=(G.res||[]).length>0;return`<div class="card" style="margin-bottom:14px"><h3 style="font-size:22px">📤 Compartilhar</h3><p class="mu" style="margin:4px 0 8px">Gere um cartão com imagem e texto pronto para WhatsApp, Instagram ou para mandar aos amigos.</p>
 <div class="btns" style="flex-wrap:wrap;justify-content:flex-start">${has?'<button data-a="shl">Último jogo</button>':''}${G.lastSummary?'<button data-a="shs">Temporada</button>':''}${(G.titles||[]).length?'<button data-a="sht">Último título</button>':''}<button data-a="shc">Carreira</button><button data-a="shr">🤝 Ranking de amigos</button></div></div>`}
