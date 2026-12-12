/* ---------- v0.3: elencos de todos os clubes, estatísticas e prêmios ---------- */
const CPN={A:'Série A',B:'Série B',C:'Série C',D:'Série D',CB:'Copa do Brasil',G1:'Gauchão',G2:'Gauchão A2',X:'Antes da atualização'};
const CPO=['A','B','C','D','CB','G1','G2','X'];
const PLAN={GOL:3,ZAG:4,LAT:4,VOL:3,MEI:5,ATA:4},NEED={GOL:2,ZAG:3,LAT:3,VOL:2,MEI:3,ATA:3},STN={GOL:1,ZAG:2,LAT:2,VOL:2,MEI:2,ATA:2};
const AIF=['4-4-2','4-3-3','4-2-3-1','4-4-2','4-2-3-1','3-5-2','5-3-2','4-3-3'];
const GW={GOL:0,ZAG:.55,LAT:.75,VOL:1.1,MEI:2.6,ATA:5},AW2={GOL:.15,ZAG:.35,LAT:1.6,VOL:1,MEI:2.8,ATA:1.7},CW={GOL:.25,ZAG:1.5,LAT:1.1,VOL:1.7,MEI:.9,ATA:.7};
const roster=id=>G.pl.filter(p=>p.club===id);
function rosters(){const o={};for(const p of G.pl)if(p.club&&p.club!=='RET')(o[p.club]=o[p.club]||[]).push(p);return o}
const divOf=id=>id==='USR'?G.div:G.lg.A.includes(id)?'A':G.lg.B.includes(id)?'B':G.lg.C.includes(id)?'C':G.dpool.includes(id)?'D':'';
const tgtOf=id=>{const c=C(id),b=BAND[divOf(id)]||48;return b+((c.base??c.r)-(c.b0??b))*.8};
function shiftP(p,d,pt){for(const k of ATT)p.at[k]=clamp(p.at[k]+d,10,99);p.ovr=ovrOf(p);if(pt)p.pot=clamp(Math.round(p.pot+d),p.ovr,95);p.pot=Math.max(p.pot,p.ovr);p.val=pval(p);if(p.club!=='USR')p.sal=psal(p)}
function wpick(ps,wf){let t=0;const w=ps.map(p=>{const v=Math.max(0,wf(p));t+=v;return v});if(!ps.length)return null;if(!t)return pick(ps);let r=R()*t;for(let i=0;i<ps.length;i++){r-=w[i];if(r<=0)return ps[i]}return ps[ps.length-1]}
const gW=q=>GW[q.pos]*(.4+q.at.tec/100)*(q.pos==='ATA'?1+q.at.vel/200:1);
const assist=(on,p)=>R()<.72?wpick(on.filter(q=>q!==p),q=>AW2[q.pos]*(.5+q.at.tec/100)):null;
function bestXI(ps,f){const sl=FORM[f].s,used=new Set(),xi=[];let t=0,n=0;
 for(let i=0;i<11;i++){let best=null,bs=-1e9;for(const p of ps){if(used.has(p))continue;const sc=p.ovr-pen(sl[i][0],p.pos)*1.2;if(sc>bs){bs=sc;best=p}}
  if(best){used.add(best);xi.push(best.id);t+=best.ovr-pen(sl[i][0],best.pos);n++}else xi.push(null)}
 return{xi,f,r:(n?t/n-(11-n)*4:30)+1}}
function lineup(id){if(id==='USR'){fixXI();const xi=G.tac.xi.slice();return{xi,f:G.tac.f,r:userRating(),bench:avail().filter(p=>!xi.includes(p.id)).sort((a,b)=>b.ovr-a.ovr).slice(0,9).map(p=>p.id)}}
 const ps=roster(id).filter(p=>!p.inj&&!p.sus),L=bestXI(ps,C(id).f||'4-4-2');L.bench=ps.filter(p=>!L.xi.includes(p.id)).sort((a,b)=>b.ovr-a.ovr).slice(0,9).map(p=>p.id);return L}
function updateAllR(){const o=rosters();for(const id in G.clubs){if(id==='USR')continue;const c=C(id);c.r=Math.round(bestXI(o[id]||[],c.f||'4-4-2').r*10)/10}if(G.tac&&G.tac.xi.length)C('USR').r=Math.round(userRating()*10)/10}
function genSquad(id,r){const c=C(id);if(!c.f)c.f=pick(AIF);const ps=[];
 for(const [pos,n] of Object.entries(PLAN))for(let i=0;i<n;i++){const t=i<STN[pos]?0:(i===n-1&&pos!=='GOL'&&pos!=='VOL')?2:1;const p=mkP(id,pos,r+[-1,-6,-12][t],t===0?ri(21,32):t===1?ri(19,34):ri(17,19),3);p.ct=G.year+ri(0,3);ps.push(p)}
 for(let k=0;k<3;k++){const d=r-bestXI(ps,c.f).r;if(Math.abs(d)<.3)break;ps.forEach(p=>shiftP(p,d,1))}
 G.pl.push(...ps)}
function initClubs(){for(const id in G.clubs){if(id==='USR')continue;const c=G.clubs[id];c.base=c.r;c.b0=BAND[divOf(id)]||48;genSquad(id,c.r)}}
/* jogadores livres (substitui o antigo mercado recriado) */
function genMarket(){const ur=userRating();let free=G.pl.filter(p=>!p.club);
 if(free.length>140){const cut=new Set(free.slice().sort((a,b)=>a.ovr-b.ovr).slice(0,free.length-140));G.pl=G.pl.filter(p=>!cut.has(p));free=free.filter(p=>!cut.has(p))}
 for(let i=free.length;i<50;i++)G.pl.push(mkP(null,pick(POS),pick([ur-4,ur-1,ur+2,48,54,60,66]),ri(20,34)))}
function refillClub(id,ps,free){const tg=tgtOf(id),cnt=pos=>ps.filter(p=>p.pos===pos).length;let g=0;
 while((ps.length<22||POS.some(q=>cnt(q)<NEED[q]))&&g++<20){const pos=POS.find(q=>cnt(q)<NEED[q])||pick(POS);let p=null;
  if(R()<.65){let bi=-1,bv=-1;free.forEach((q,i)=>{if(q.pos===pos&&q.age<=33&&q.ovr<=tg+2&&q.ovr>=tg-10&&q.ovr>bv){bv=q.ovr;bi=i}});if(bi>-1){p=free.splice(bi,1)[0];p.club=id;p.ct=G.year+ri(1,2);p.mor=ri(60,75)}}
  if(!p){p=mkP(id,pos,tg-rnd(4,12),ri(17,20),2);p.pot=clamp(Math.round(tg+rnd(-4,10)),p.ovr,95);p.ct=G.year+ri(2,4);G.pl.push(p)}
  ps.push(p)}
 while(ps.length>26){const w=ps.filter(p=>!p.loanOwner&&!p.loanFrom).sort((a,b)=>(a.ovr-a.age*.25)-(b.ovr-b.age*.25))[0];if(!w)break;w.club=null;free.push(w);ps.splice(ps.indexOf(w),1)}}
function refillAll(min=22){const o=rosters(),free=G.pl.filter(p=>!p.club);for(const id in G.clubs)if(id!=='USR'){const ps=o[id]||[];if(ps.length<min||ps.length>26||POS.some(q=>ps.filter(p=>p.pos===q).length<NEED[q]))refillClub(id,ps,free)}}
function logTx(p,from,to,fee){G.tx=G.tx||[];G.tx.unshift({d:G.day,n:p.n,pid:p.id,pos:p.pos,o:p.ovr,from,to,fee});if(G.tx.length>40)G.tx.pop()}
function aiWindow(mo){const ids=Object.keys(G.clubs).filter(i=>i!=='USR'),big=mo===1||mo===7,n=big?16:6,moves=[];
 const pool=G.pl.filter(p=>p.club!=='USR'&&p.club!=='RET'&&!p.loanOwner&&!p.loanFrom&&p.age<=31);
 for(let k=0;k<n*4&&moves.length<n;k++){const b=pick(ids),bc=C(b),tg=tgtOf(b),pos=pick(POS);
  const mine=G.pl.filter(p=>p.club===b&&p.pos===pos).sort((x,y)=>y.ovr-x.ovr),ref=mine[Math.min(mine.length-1,STN[pos]-1)],lv=ref?ref.ovr:tg-6;
  const c=pool.filter(p=>p.pos===pos&&p.club!==b&&p.ovr>=lv+1&&p.ovr<=Math.max(lv+5,tg+3)&&(!p.club||C(p.club).r<=bc.r+1.5));
  if(!c.length)continue;c.sort((x,y)=>y.ovr-x.ovr);const p=pick(c.slice(0,6)),from=p.club,fee=from?Math.round(p.val*rnd(.9,1.35)/1000)*1000:0;
  p.club=b;p.ct=G.year+ri(1,4);p.mor=ri(65,80);pool.splice(pool.indexOf(p),1);moves.push({p,from,to:b,fee});logTx(p,from,b,fee)}
 refillAll(21);updateAllR();
 const top=moves.filter(m=>m.from).sort((a,b)=>b.fee-a.fee).slice(0,2);
 if(top.length)news('Mercado da bola',top.map(m=>`${C(m.to).n} contrata ${m.p.n} (${PN[m.p.pos].toLowerCase()}, força ${m.p.ovr}) do ${C(m.from).n} por ${money(m.fee)}`).join('. ')+'.');
 aiOffer(big)}
function aiOffer(big){if(R()>(big?.5:.22))return;const sq=squad().filter(p=>!p.loanFrom&&!G.q.some(x=>x.pid===p.id)).sort((a,b)=>b.ovr-a.ovr).slice(0,6),p=pick(sq);if(!p||avail().length<=17)return;
 const ur=userRating(),club=pick(Object.keys(G.clubs).filter(i=>i!=='USR'&&C(i).r>=Math.max(ur,p.ovr-3)&&C(i).r<=p.ovr+10));if(!club)return;
 const price=Math.round(p.val*rnd(1.05,1.6)/1000)*1000;
 mail('Beto Schneider (diretor de futebol)',`O ${C(club).n} quer ${p.n}`,`Chegou uma proposta de ${money(price)} pelo ${PN[p.pos].toLowerCase()} ${p.n} (valor de mercado: ${money(p.val)}). O presidente topa, mas a palavra final é sua.`,{k:'sell',pid:p.id,price,club})}
function aiRollover(Y){for(const p of G.pl){if(p.club==='USR'||p.loanOwner==='USR'||p.club==='RET')continue;
  p.age++;const a=p.age,gap=p.pot-p.ovr,d=a<=21?gap*rnd(.2,.45):a<=24?gap*rnd(.1,.35)+rnd(-.5,.5):a<=28?gap*.12+rnd(-1.2,1.1):a<=31?rnd(-2.2,.6):rnd(-4,-.5);
  shiftP(p,d);if(a>=31){p.at.vel=clamp(p.at.vel-rnd(.3,1.5),10,99);p.ovr=ovrOf(p)}
  if(a<=23&&R()<.35)p.pot=clamp(p.pot+ri(-2,4),p.ovr,95);p.pot=Math.max(p.pot,p.ovr);p.val=pval(p);p.sal=psal(p);p.mor=ri(58,75);p.fit=100;p.inj=0;
  if((a>=35&&R()<.5)||a>=38){p.club='RET';continue}
  if(!p.club){if(a>=34)p.club='RET';continue}
  if(p.ct<Y+1){if(R()<(a>=32?.5:.78))p.ct=Y+1+ri(0,2);else p.club=null}}
 G.pl=G.pl.filter(p=>p.club!=='RET');refillAll();genMarket();
 /* receitas de cada divisão puxam os elencos para o nível dela, devagar */
 const o=rosters();for(const id in G.clubs){if(id==='USR')continue;const ps=(o[id]||[]).filter(p=>!p.loanOwner),d=(tgtOf(id)-bestXI(ps,C(id).f||'4-4-2').r)*.3;if(Math.abs(d)>.2)ps.forEach(p=>shiftP(p,d))}
 updateAllR()}

/* ---------- estatísticas ---------- */
const stOf=(p,cp)=>{p.s=p.s||{};return p.s[cp]||(p.s[cp]=[0,0,0,0,0,0])};
function tot(p,cp){const t=[0,0,0,0,0,0];if(!p.s)return t;for(const k in p.s){if(cp&&k!==cp)continue;p.s[k].forEach((v,i)=>t[i]+=v)}return t}
const avgN=t=>t[0]?t[5]/t[0]/10:0,fmtN=v=>v?v.toFixed(1).replace('.',','):'–';
const cpOf=(s,f)=>s.c==='est'?(f.t==='A1'?'G1':'G2'):s.c==='cdb'?'CB':s.c==='sd'?'D':s.L;
function rateAll(H,A,ev,gh,ga){const nt={};[[H,gh,ga],[A,ga,gh]].forEach(([S,gf,gc])=>{const avg=S.reduce((t,x)=>t+x.p.ovr,0)/(S.length||1);
 for(const x of S){const p=x.p;let v=6.1+clamp((gf-gc)*.25,-1,1)+(p.ovr-avg)*.025+rnd(-.6,.6);
  if(['GOL','ZAG','LAT'].includes(p.pos)){if(gc===0)v+=.5;else if(gc>=3)v-=.4}if(p.pos==='GOL')v+=rnd(-.3,.5);
  for(const e of ev){if(e.p===p.id)v+=e.t==='g'?1:e.t==='y'?-.25:-1.6;if(e.as===p.id)v+=.55}
  if(x.b-x.a<30)v=6+(v-6)*.5;nt[p.id]=Math.round(clamp(v,3,10)*10)/10}});return nt}
function detail(LH,LA,gh,ga){const ev=[],S=[LH,LA].map(L=>{const on=L.xi.filter(Boolean).map(id=>({p:P(id),a:0,b:90})).filter(x=>x.p),bn=shuffle((L.bench||[]).slice(0,7)).slice(0,Math.min((L.bench||[]).length,ri(2,5)));
  for(const id of bn){const cand=on.filter(x=>x.p.pos!=='GOL'&&x.b===90&&x.a===0),q=P(id);if(!cand.length||!q)break;const o=pick(cand),m=ri(46,88);o.b=m;on.push({p:q,a:m,b:90})}return on});
 [gh,ga].forEach((n,s)=>{if(!S[s].length)return;for(let i=0;i<n;i++){const m=ri(1,90),on=S[s].filter(x=>x.a<=m&&x.b>=m).map(x=>x.p);if(!on.length)continue;const p=wpick(on,gW),a=assist(on,p);ev.push({s,t:'g',p:p.id,as:a?a.id:0,m})}
  const all=S[s].map(x=>x.p),ny=poi(1.9);for(let i=0;i<ny;i++)ev.push({s,t:'y',p:wpick(all,q=>CW[q.pos]).id,m:ri(5,90)});
  if(R()<.06)ev.push({s,t:'r',p:wpick(all,q=>CW[q.pos]).id,m:ri(20,90)})});
 ev.sort((a,b)=>a.m-b.m);
 S.forEach(on=>{if(R()<.1){const x=pick(on);if(x&&x.p.club!=='USR'&&x.p.pos!=='GOL')x.p.inj=ri(4,28)}});
 return{ev,ap:S.map(s=>s.map(x=>x.p.id)),nt:rateAll(S[0],S[1],ev,gh,ga)}}
function recordMatch(cp,f){const r=f.res;if(!r)return;if(!r.d)r.d=detail(lineup(f.h),lineup(f.a),r.gh,r.ga);const d=r.d,cl=[f.h,f.a],played=new Set([...d.ap[0],...d.ap[1]]),susp=[];
 for(const c of cl)for(const p of roster(c))if(p.sus&&!played.has(p.id))p.sus--;
 d.ap.forEach((arr,s)=>arr.forEach(id=>{const p=P(id);if(!p)return;const st=stOf(p,cp);st[0]++;st[5]+=Math.round((d.nt[id]||6)*10);p.sc=p.sc||[];if(p.sc[p.sc.length-1]!==cl[s])p.sc.push(cl[s])}));
 for(const e of d.ev){const p=P(e.p);if(p){const st=stOf(p,cp);if(e.t==='g')st[1]++;else if(e.t==='y'){st[3]++;p.ya=(p.ya||0)+1;if(p.ya>=3){p.ya=0;p.sus=(p.sus||0)+1;susp.push(p)}}else if(e.t==='r'){st[4]++;p.sus=(p.sus||0)+(R()<.7?1:2);susp.push(p)}}
  if(e.as){const a=P(e.as);if(a)stOf(a,cp)[2]++}}
 const mine=susp.filter(p=>p.club==='USR');if(mine.length)news('Suspensão',mine.map(p=>`${p.n} (${p.sus} jogo${p.sus>1?'s':''})`).join(', ')+' fica fora por cartões.')}
function board(cp,k,n,minJ=1){const a=[];for(const p of G.pl){const s=p.s&&p.s[cp];if(!s||s[0]<minJ)continue;const v=k==='nt'?s[5]/s[0]/10:k==='ct'?s[3]+s[4]*3:s[k];if(v>0)a.push([p,v,s])}a.sort((x,y)=>y[1]-x[1]||x[2][0]-y[2][0]);return a.slice(0,n)}
function maxJ(cp){let m=0;for(const p of G.pl){const s=p.s&&p.s[cp];if(s&&s[0]>m)m=s[0]}return m}
function seasonAwards(Y,mycps){const aw={y:Y,c:{}},lines=[],hon={};
 for(const cp of CPO){if(cp==='X')continue;const art=board(cp,1,3);if(!art.length)continue;const o={art:art.map(([p,v])=>[p.n,p.club,v,p.id])};
  if(['A','B','C','G1','G2'].includes(cp)){const mj=maxJ(cp),nts=board(cp,'nt',600,Math.max(2,Math.ceil(mj*.45))),used=new Set();
   o.sel=FORM['4-3-3'].s.map(([pos])=>{const x=nts.find(([p])=>p.pos===pos&&!used.has(p));if(!x)return null;used.add(x[0]);return[pos,x[0].n,x[0].club,Math.round(x[1]*10)/10,x[0].id]});
   const cr=nts.filter(([,,s])=>s[0]>=Math.max(2,Math.ceil(mj*.5))).map(([p,v,s])=>[p,v+s[1]*.035+s[2]*.02,s]).sort((a,b)=>b[1]-a[1])[0];
   if(cr)o.cr=[cr[0].n,cr[0].club,Math.round(cr[2][5]/cr[2][0])/10,cr[2][1],cr[0].id]}
  aw.c[cp]=o;
  if(mycps.includes(cp)){lines.push(`Artilheiro ${cp[0]==='G'?'do':'da'} ${CPN[cp]}: ${o.art[0][0]} (${C(o.art[0][1])?.n||'sem clube'}), ${o.art[0][2]} gols.`);if(o.cr)lines.push(`Craque ${cp[0]==='G'?'do':'da'} ${CPN[cp]}: ${o.cr[0]} (${C(o.cr[1])?.n||'sem clube'}), nota ${fmtN(o.cr[2])}.`)}
  const pr=(pid,t)=>{const p=P(pid);if(p&&p.club==='USR'){(hon[p.n]=hon[p.n]||[]).push(t);p.mor=clamp(p.mor+8,10,99)}};
  pr(o.art[0][3],`artilheiro ${cp[0]==='G'?'do':'da'} ${CPN[cp]}`);if(o.cr)pr(o.cr[4],`craque ${cp[0]==='G'?'do':'da'} ${CPN[cp]}`);(o.sel||[]).forEach(x=>x&&pr(x[4],`seleção ${cp[0]==='G'?'do':'da'} ${CPN[cp]}`))}
 G.aw=G.aw||[];G.aw.unshift(aw);if(G.aw.length>20)G.aw.pop();
 const hl=Object.entries(hon).map(([n,t])=>`${n} (${t.join(', ')})`);if(hl.length){news('Prêmios da temporada','Nossos premiados: '+hl.join('; ')+'.');lines.push(`Premiados do clube: ${hl.join('; ')}.`)}
 return lines}
function archiveSeason(Y){for(const p of G.pl){if(p.s){const t=tot(p);if(t[0]){p.h=p.h||[];p.h.push([Y,(p.sc&&p.sc.length?p.sc:[p.club||'']).join('/'),t[0],t[1],t[2],t[3],t[4],Math.round(t[5]/t[0]),p.ovr]);if(p.h.length>16)p.h.shift()}}delete p.s;delete p.sc;delete p.ya;delete p.sus}}

/* ---------- telas novas ---------- */
const plk=p=>`<button class="lnk" data-p="${p.id}">${esc(p.n)}</button>`;
const pnm=(pid,n)=>P(pid)?`<button class="lnk" data-p="${pid}">${esc(n)}</button>`:esc(n);
const clk=id=>id&&C(id)?`<button class="lnk clb" data-club="${id}">${crest(id,18)}<span>${esc(C(id).sh)}</span></button>`:'<span class="mu">livre</span>';
const shOf=id=>C(id)?C(id).sh:'—';
function selPitch(sel){const sl=FORM['4-3-3'].s;return`<div class="pitch sm">${sel.map((x,i)=>{if(!x)return'';const c=C(x[2])||{c1:'#555',c2:'#fff'},[,X,Y]=sl[i];return`<div class="dot" style="left:${Y}%;top:${100-X}%"><i style="background:${c.c1};border-color:${c.c2};color:${c.c2}">${fmtN(x[3])}</i><span>${esc(x[1].split(' ').slice(-1)[0])} · ${esc(shOf(x[2]))}</span></div>`}).join('')}</div>`}
function awCard(cp,o){const de=cp[0]==='G'?'do':'da';return`<div class="card grid" style="gap:8px;align-content:start"><h3 class="cond" style="font-size:22px">${CPN[cp]}</h3>
 ${o.cr?`<div>⭐ Craque: <b>${pnm(o.cr[4],o.cr[0])}</b> <span class="mu">(${esc(shOf(o.cr[1]))}) · nota ${fmtN(o.cr[2])} · ${o.cr[3]} gols</span></div>`:''}
 <div>⚽ Artilharia: ${o.art.map((a,i)=>`${i?'':'<b>'}${pnm(a[3],a[0])}${i?'':'</b>'} <span class="mu">(${esc(shOf(a[1]))}) ${a[2]}</span>`).join(' · ')}</div>
 ${o.sel?`<div class="mu" style="font-size:13px">Seleção ${de} ${CPN[cp]} (4-3-3, pelas notas)</div>${selPitch(o.sel)}`:''}</div>`}
let stab='comp',scp='',mcp='';
V.stats=()=>{const cps=CPO.filter(cp=>G.pl.some(p=>p.s&&p.s[cp]));if(!cps.includes(scp))scp=cps.includes(G.div)?G.div:cps[0]||'';let h='';
 if(stab==='comp'){if(!scp)h='<p class="mu">Nenhum jogo disputado ainda nesta temporada.</p>';else{const mj=maxJ(scp),mn=Math.max(1,Math.ceil(mj*.4));
  const blk=(t,rows,lab,fmt=v=>v)=>`<div class="card"><h3 class="cond" style="font-size:22px;margin-bottom:6px">${t}</h3>${rows.length?`<div class="scroll"><table><thead><tr><th>#</th><th>Jogador</th><th>Clube</th><th class="n">J</th><th class="n">${lab}</th></tr></thead><tbody>${rows.map(([p,v,s],i)=>`<tr class="${p.club==='USR'?'me':''}"><td>${i+1}</td><td>${plk(p)} <span class="mu" style="font-size:12px">${p.pos}</span></td><td>${clk(p.club)}</td><td class="n">${s[0]}</td><td class="n"><b>${fmt(v,s)}</b></td></tr>`).join('')}</tbody></table></div>`:'<p class="mu">Sem dados ainda.</p>'}</div>`;
  h=`<div class="ctabs">${cps.map(c=>`<button class="sm ${c===scp?'on':''}" data-scp="${c}">${CPN[c]}</button>`).join('')}</div>${['CB','D'].includes(scp)?`<p class="mu" style="font-size:14px;margin-top:0">Nesta versão só contam os jogos simulados: ${scp==='CB'?'os confrontos do seu clube':'o seu grupo e o seu mata-mata'}.</p>`:''}
  <div class="stg">${blk('Artilharia',board(scp,1,15),'Gols')}${blk('Assistências',board(scp,2,10),'Assist.')}${blk(`Melhores notas <span class="mu" style="font-size:14px">(mín. ${mn} jogo${mn>1?'s':''})</span>`,board(scp,'nt',10,mn),'Nota',v=>fmtN(v))}${blk('Disciplina',board(scp,'ct',10),'🟨 / 🟥',(v,s)=>s[3]+' / '+s[4])}</div>`}}
 if(stab==='meu'){const sq=squad().concat(G.pl.filter(p=>p.loanOwner==='USR')),my=CPO.filter(cp=>sq.some(p=>p.s&&p.s[cp]));if(mcp&&!my.includes(mcp))mcp='';
  const rows=sq.map(p=>[p,tot(p,mcp||undefined)]).sort((a,b)=>b[1][0]-a[1][0]||b[1][1]-a[1][1]||POS.indexOf(a[0].pos)-POS.indexOf(b[0].pos)),pl=rows.filter(r=>r[1][0]),mx=Math.max(0,...pl.map(r=>r[1][0]));
  const best=(f,min=0)=>pl.filter(r=>r[1][0]>=min).sort((a,b)=>f(b[1])-f(a[1]))[0],hi=(t,r,v)=>r?`<div class="card"><div class="mu" style="font-size:14px">${t}</div><div style="display:flex;gap:10px;align-items:center;margin-top:6px">${face(r[0],48)}<div>${plk(r[0])}<div class="cond" style="font-size:26px">${v(r[1])}</div></div></div></div>`:'';
  h=`<div class="ctabs"><button class="sm ${mcp?'':'on'}" data-mcp="">Todas</button>${my.map(c=>`<button class="sm ${mcp===c?'on':''}" data-mcp="${c}">${CPN[c]}</button>`).join('')}</div>
  <div class="tr3" style="margin:0 0 14px">${hi('Artilheiro do time',best(t=>t[1]),t=>t[1]+' gols')}${hi('Garçom',best(t=>t[2]),t=>t[2]+' assistências')}${hi('Melhor nota (mín. 40% dos jogos)',best(t=>t[5]/t[0],Math.ceil(mx*.4)),t=>'nota '+fmtN(avgN(t)))}</div>
  <div class="card"><div class="scroll"><table class="plist"><thead><tr><th>Pos</th><th>Jogador</th><th class="n">J</th><th class="n">Gols</th><th class="n">Assist.</th><th class="n">🟨</th><th class="n">🟥</th><th class="n">Nota</th></tr></thead><tbody>
  ${rows.map(([p,t])=>`<tr><td>${p.pos}</td><td>${plk(p)}${p.loanOwner?` <span class="pill">emprestado ao ${esc(shOf(p.club))}</span>`:''}</td><td class="n">${t[0]}</td><td class="n">${t[1]}</td><td class="n">${t[2]}</td><td class="n">${t[3]}</td><td class="n">${t[4]}</td><td class="n">${fmtN(avgN(t))}</td></tr>`).join('')}</tbody></table></div></div>`}
 if(stab==='prem'){h=(G.aw||[]).length?G.aw.map((a,i)=>`<details ${i?'':'open'} class="card" style="margin-bottom:12px"><summary class="cond" style="font-size:24px;cursor:pointer">Temporada ${a.y}</summary><div class="stg" style="margin-top:12px">${Object.entries(a.c).sort(([x],[y])=>CPO.indexOf(x)-CPO.indexOf(y)).map(([cp,o])=>awCard(cp,o)).join('')}</div></details>`).join(''):'<div class="card"><p class="mu" style="margin:0">Os prêmios saem no fim de cada temporada: artilheiro, craque e a seleção de cada campeonato, montada pelas notas dos jogos.</p></div>'}
 return`<div class="ctabs">${[['comp','Artilharia e líderes'],['meu','Meu elenco'],['prem','Prêmios e seleções']].map(([k,n])=>`<button class="${stab===k?'on':''}" data-st="${k}">${n}</button>`).join('')}</div>${h}`};
function clubModal(id){const c=C(id);if(!c)return;const ps=roster(id).sort((a,b)=>POS.indexOf(a.pos)-POS.indexOf(b.pos)||b.ovr-a.ovr),L=id==='USR'?{xi:G.tac.xi}:bestXI(ps.filter(p=>!p.inj&&!p.sus),c.f||'4-4-2'),d=divOf(id);
 const top=ps.map(p=>[p,tot(p)]).sort((a,b)=>b[1][1]-a[1][1])[0];
 openModal(`<div style="display:flex;gap:14px;align-items:center">${crest(id,64)}<div><h2 style="font-size:32px">${esc(c.n)}</h2><div class="mu">${esc(c.uf)} · ${d?'Série '+d:'sem divisão nacional'} · força ${Math.round(c.r)} · ${id==='USR'?G.tac.f:c.f||'4-4-2'} · ${ps.length} jogadores</div></div></div>
 ${top&&top[1][1]?`<p class="mu" style="margin:10px 0 0">Artilheiro na temporada: <b style="color:var(--ink)">${esc(top[0].n)}</b> (${top[1][1]} gols)</p>`:''}
 <div class="scroll" style="margin-top:10px"><table class="plist"><thead><tr><th>Pos</th><th>Jogador</th><th class="n">Idade</th><th class="n">Força</th><th class="n">J</th><th class="n">G</th><th class="n">Nota</th><th class="n">Valor</th></tr></thead><tbody>${ps.map(p=>{const t=tot(p);return`<tr><td>${p.pos}</td><td>${plk(p)}${L.xi.includes(p.id)?' <span class="pill ok">titular</span>':''}${p.inj?' <span class="pill bad">lesão</span>':''}${p.sus?' <span class="pill warn">suspenso</span>':''}</td><td class="n">${p.age}</td><td class="n"><span class="ovr" style="background:${ovC(p.ovr)}">${p.ovr}</span></td><td class="n">${t[0]}</td><td class="n">${t[1]}</td><td class="n">${fmtN(avgN(t))}</td><td class="n">${money(p.val)}</td></tr>`}).join('')}</tbody></table></div>
 <div class="btns"><button data-a="close">Fechar</button></div>`,1)}
function pAwards(pid){const o=[];for(const a of G.aw||[])for(const [cp,x] of Object.entries(a.c)){const de=cp[0]==='G'?'do':'da';if(x.art[0][3]===pid)o.push(`⚽ Artilheiro ${de} ${CPN[cp]} ${a.y}`);if(x.cr&&x.cr[4]===pid)o.push(`⭐ Craque ${de} ${CPN[cp]} ${a.y}`);if(x.sel&&x.sel.some(s=>s&&s[4]===pid))o.push(`🏅 Seleção ${de} ${CPN[cp]} ${a.y}`)}return o}
function statBlock(p){const row=(l,s)=>`<tr><td>${l}</td><td class="n">${s[0]}</td><td class="n">${s[1]}</td><td class="n">${s[2]}</td><td class="n">${s[3]}</td><td class="n">${s[4]}</td><td class="n">${fmtN(avgN(s))}</td></tr>`,th=`<thead><tr><th></th><th class="n">J</th><th class="n">G</th><th class="n">A</th><th class="n">🟨</th><th class="n">🟥</th><th class="n">Nota</th></tr></thead>`;
 const cps=p.s?CPO.filter(k=>p.s[k]):[],t=tot(p),aw=pAwards(p.id);let h='';
 if(aw.length)h+=`<div style="margin:10px 0 0">${aw.map(x=>`<span class="badge">${esc(x)}</span>`).join('')}</div>`;
 h+=`<h3 class="cond" style="font-size:20px;margin:12px 0 4px">Temporada ${G.year}${p.sus?` <span class="pill warn">suspenso ${p.sus} jogo${p.sus>1?'s':''}</span>`:''}${p.ya?` <span class="pill">${p.ya} amarelo${p.ya>1?'s':''} pendurado</span>`:''}</h3>`;
 h+=cps.length?`<div class="scroll"><table>${th}<tbody>${cps.map(k=>row(CPN[k],p.s[k])).join('')}${cps.length>1?row('<b>Total</b>',t):''}</tbody></table></div>`:'<p class="mu" style="margin:0">Ainda não jogou nesta temporada.</p>';
 if(p.h&&p.h.length){const c=[0,0,0,0,0,0];p.h.forEach(r=>{c[0]+=r[2];c[1]+=r[3];c[2]+=r[4];c[3]+=r[5];c[4]+=r[6];c[5]+=r[7]*r[2]});[0,1,2,3,4,5].forEach(i=>c[i]+=t[i]);
  h+=`<h3 class="cond" style="font-size:20px;margin:12px 0 4px">Histórico por temporada</h3><div class="scroll"><table><thead><tr><th>Ano</th><th>Clube</th><th class="n">J</th><th class="n">G</th><th class="n">A</th><th class="n">Nota</th><th class="n">Força</th></tr></thead><tbody>${p.h.slice().reverse().map(r=>`<tr><td>${r[0]}</td><td>${r[1].split('/').map(shOf).map(esc).join(' / ')}</td><td class="n">${r[2]}</td><td class="n">${r[3]}</td><td class="n">${r[4]}</td><td class="n">${fmtN(r[7]/10)}</td><td class="n">${r[8]}</td></tr>`).join('')}<tr><td colspan="2"><b>Carreira</b> <span class="mu" style="font-size:13px">(com ${G.year})</span></td><td class="n"><b>${c[0]}</b></td><td class="n"><b>${c[1]}</b></td><td class="n"><b>${c[2]}</b></td><td class="n"><b>${fmtN(c[0]?c[5]/c[0]/10:0)}</b></td><td></td></tr></tbody></table></div>`}
 return h}
