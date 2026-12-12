/* ---------- v0.4: Copa do Brasil e Série D completas ---------- */
const REG={AC:0,AM:0,AP:0,PA:0,RO:0,RR:0,TO:0,MA:1,PI:1,CE:1,RN:1,PB:1,PE:1,AL:1,SE:1,BA:1,MT:2,MS:2,GO:2,DF:2,MG:3,ES:3,RJ:3,SP:3,PR:4,SC:4,RS:4};
const CDBB={2:1380000,3:1530000,4:1680000};
const rk=id=>id==='USR'?userRating():C(id).r;
function pairTies(ids){const s=ids.slice().sort((a,b)=>rk(b)-rk(a)),bye=[];if(s.length%2)bye.push(s.shift());const n=s.length/2,top=s.slice(0,n),bot=shuffle(s.slice(n));return{ties:top.map((h,i)=>({h,a:bot[i]})),bye}}
const seqTies=ids=>{const t=[];for(let i=0;i+1<ids.length;i+=2){const[x,y]=rk(ids[i])>=rk(ids[i+1])?[ids[i],ids[i+1]]:[ids[i+1],ids[i]];t.push({h:x,a:y})}return t};
function koFx(ties,leg,lab,neutral){return ties.map((t,i)=>leg===0?{h:t.h,a:t.a,pens:true,neutral,lab,kind:'s',i}:leg===1?{h:t.a,a:t.h,lab:lab+' (ida)',kind:'l1',i}:{h:t.h,a:t.a,pens:true,first:t.l1,lab:lab+' (volta)',kind:'l2',i})}
function koPost(ties,f){const t=ties[f.i];if(!t)return null;if(f.kind==='l1'){t.l1={h:f.h,a:f.a,gh:f.res.gh,ga:f.res.ga};return null}t.w=winner(f);t.r=[f.res.gh,f.res.ga,f.res.pen||0];return t.w}
const tieTxt=t=>{const sc=t.l1&&t.r?` (${t.l1.ga+t.r[0]}×${t.l1.gh+t.r[1]} no agregado)`:t.r?` ${t.r[0]}×${t.r[1]}`:'';return`<div class="${t.h==='USR'||t.a==='USR'?'me':''}"><span style="display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap">${clk(t.h)}<b>×</b>${clk(t.a)}<span class="mu" style="font-size:13px">${sc}${t.r&&t.r[2]?` pên. ${t.r[2][0]}-${t.r[2][1]}`:''}</span></span><b>${t.w?esc(C(t.w).sh)+' ✓':''}</b></div>`};
/* Copa do Brasil 2026+: 126 clubes; 1ª a 4ª fase jogo único (melhor ranqueado em casa), 5ª fase à semi em ida e volta, final única em campo neutro */
function mkCDB(){const A=G.lg.A.slice(),ue=G.cdbEntry,used=new Set([...A,'USR']),p3=[];
 for(const id of[G.prevCh&&G.prevCh.C,G.prevCh&&G.prevCh.D])if(id&&!used.has(id)){p3.push(id);used.add(id)}
 const nne=shuffle([...G.lg.C,...G.dpool].filter(i=>!used.has(i)&&REG[C(i).uf]<=1));while(p3.length<4&&nne.length){const i=nne.shift();p3.push(i);used.add(i)}
 const B=G.lg.B.filter(i=>!used.has(i));B.forEach(i=>used.add(i));
 const rest=[...G.lg.C,...G.dpool].filter(i=>!used.has(i)).map(i=>[i,C(i).r+rnd(0,6)]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]),n2=74-B.length,ph2=[...B,...rest.slice(0,n2)],ph1=rest.slice(n2,n2+28),ent={1:ph1,2:ph2,3:p3,5:A.filter(i=>i!=='USR')};
 if(ue){const L=ent[ue];if(ue===5)L.push('USR');else if(L.length)L[L.length-1]='USR';else L.push('USR')}
 return{v4:1,entry:ue,alive:ue>0,reached:0,ent,surv:[],ties:[],bye:[]}}
H.cdb={prep(s){const k=G.cdb;
  if(s.leg<=1&&k.cur!==s.ph){k.cur=s.ph;const pool=[...k.surv,...(k.ent[s.ph]||[])],d=s.ph>=6?{ties:seqTies(pool.slice().sort(()=>R()-.5)),bye:[]}:pairTies(pool);k.ties=d.ties;k.bye=d.bye;k.surv=d.bye.slice();
   if(pool.includes('USR')){const t=k.ties.find(t=>t.h==='USR'||t.a==='USR');k.reached=s.ph;const pr=(G.div==='B'&&CDBB[s.ph])||CDBP[s.ph];G.cash+=pr;
    news(`Copa do Brasil: ${PHN[s.ph]}`,t?`Sorteio feito: pegamos o ${C(t.h==='USR'?t.a:t.h).n}${s.ph<=4?(t.h==='USR'?', em casa (jogo único).':', na casa deles (jogo único).'):'.'} Cota da fase: ${money(pr)}.`:`Passamos direto nesta fase. Cota: ${money(pr)}.`)}}
  const lab=`Copa do Brasil · ${PHN[s.ph]}`;return koFx(k.ties,s.leg,lab,s.ph===9)},
 post(s){const k=G.cdb;for(const f of s.fx){const w=koPost(k.ties,f);if(!w)continue;k.surv.push(w);const l=w===f.h?f.a:f.h;
   if(s.ph===9){k.champId=w;k.vice=l;if(w==='USR'){k.champ=true;C('USR').tit++;G.titles.push(`Campeão da Copa do Brasil ${G.year}`);G.cash+=44000000;news('CAMPEÃO DA COPA DO BRASIL!!!','O impossível aconteceu. Prêmio de R$ 78 milhões e vaga direta na fase de grupos da Libertadores.')}else news('Copa do Brasil decidida',`${C(w).n} é o campeão da Copa do Brasil ${G.year}, em cima do ${C(l).n}.`)}
   if(l==='USR'){k.alive=false;news('Fim da linha na Copa do Brasil',`Eliminados na ${PHN[s.ph]} pelo ${C(w).n}.`)}else if(w==='USR'&&s.ph<9)news('Classificados na Copa do Brasil!',`Passamos pelo ${C(l).n} e seguimos vivos.`)}}};
/* Série D: 96 clubes em 16 grupos regionais de 6; 64 no mata-mata; vencedores das quartas sobem e os perdedores das quartas fazem playoff por mais 2 vagas */
function mkSD(){const inD=G.div==='D',used=new Set(['USR',...(inD?G.dgrp:[])]);
 const pool=G.dpool.filter(i=>!used.has(i)).map(i=>[i,C(i).r+rnd(0,8)]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]).slice(0,inD?90:96).sort((a,b)=>REG[C(a).uf]-REG[C(b).uf]||C(a).uf.localeCompare(C(b).uf));
 const groups=[];for(let i=0;i+6<=pool.length;i+=6)groups.push(pool.slice(i,i+6));if(inD)groups.push(G.dgrp.slice());
 return{v4:1,groups,rounds:groups.map(g=>rr(g,true)),tab:{},grp:inD?G.dgrp.slice():[],alive:inD,reached:inD?1:0,mode:'g',ties:[],surv:[],up:[]}}
const SDN={2:'2ª fase',3:'3ª fase',4:'Oitavas',5:'Quartas (vale acesso)',po:'Playoff do acesso',sf:'Semifinal',fn:'Final'};
H.sd={prep(s){const k=G.sd;
  if(s.k==='g'){if(s.r===0&&k.alive){G.cash+=500000;news('Série D começa','Cota da CBF de R$ 500 mil depositada. Grupo: '+k.grp.filter(i=>i!=='USR').map(i=>C(i).n).join(', ')+'.')}const fx=[];k.groups.forEach((g,gi)=>(k.rounds[gi][s.r]||[]).forEach(([h,a])=>fx.push({h,a,kind:'g',lab:`Série D · ${s.r+1}ª rodada`})));return fx}
  const tag=s.k==='ko'?s.ph:s.k;
  if(s.leg===1&&k.tag!==tag){k.tag=tag;
   if(tag===2){const q=k.groups.map(g=>rank(k.tab,g));const ids=[];for(let i=0;i<q.length;i+=2){const a=q[i],b=q[i+1]||q[i];if(b===a)ids.push(a[0],a[3],a[1],a[2]);else ids.push(a[0],b[3],a[1],b[2],b[0],a[3],b[1],a[2])}
    k.ties=seqTies(ids);k.mode='ko';
    if(k.alive){const pos=rank(k.tab,k.grp).indexOf('USR')+1;if(pos>4){k.alive=false;news('Eliminados na Série D',`Terminamos o grupo em ${pos}º. Só os 4 primeiros avançavam.`)}else{k.reached=2;G.cash+=SDP[2];news('Classificados na Série D!',`${pos}º lugar no grupo. Agora é mata-mata.`)}}}
   else if(tag===3||tag===4||tag===5)k.ties=seqTies(k.surv);
   else if(tag==='po')k.ties=seqTies(k.qfL);else if(tag==='sf')k.ties=seqTies(k.qfW);else if(tag==='fn')k.ties=seqTies(k.sfW);
   k.surv=[];k.T=k.T||{};k.T[tag]=k.ties}
  const ties=(k.T&&k.T[tag])||[];return koFx(ties,s.leg,'Série D · '+SDN[tag],false).map(f=>Object.assign(f,{tag}))},
 post(s){const k=G.sd;const tag=s.k==='ko'?s.ph:s.k;
  for(const f of s.fx){if(f.kind==='g'){addRes(k.tab,f.h,f.a,f.res.gh,f.res.ga);continue}
   const w=koPost(k.T[tag],f);if(!w)continue;const l=w===f.h?f.a:f.h,me=w==='USR'||l==='USR',o=C(w==='USR'?l:w).n;
   if(tag===5){(k.qfW=k.qfW||[]).push(w);(k.qfL=k.qfL||[]).push(l);k.up.push(w)}else if(tag==='po'){k.up.push(w)}else if(tag==='sf'){(k.sfW=k.sfW||[]).push(w)}else if(tag==='fn'){k.champId=w}else k.surv.push(w);
   if(!me)continue;const won=w==='USR';
   if(typeof tag==='number'){if(won){if(tag<5){k.ph=tag+1;k.reached=tag+1;G.cash+=SDP[tag+1];news('Avançamos na Série D!',`Passamos pelo ${o}.`)}else{k.promoted=true;k.mode='sf';k.reached=6;G.cash+=SDP.sf;news('ACESSO À SÉRIE C!!!',`Vitória sobre o ${o} nas quartas. Ano que vem é Série C!`)}}
    else if(tag===5){k.mode='po';G.cash+=SDP.po;news('Ainda dá: playoff do acesso','Perdemos nas quartas, mas os perdedores disputam mais duas vagas na Série C.')}else{k.alive=false;news('Eliminados na Série D',`Caímos diante do ${o}.`)}}
   if(tag==='po'){if(won){k.promoted=true;news('ACESSO À SÉRIE C!!!',`Venceu o playoff contra o ${o}!`)}else news('Acesso adiado','Perdemos o playoff. Fica para o ano que vem.');k.alive=false}
   if(tag==='sf'){if(won){k.mode='fn';G.cash+=SDP.fn;news('Na final da Série D!',`Passamos pelo ${o}.`)}else{k.alive=false;news('Semifinal da Série D','Eliminados, mas o acesso já está garantido.')}}
   if(tag==='fn'){if(won){k.champ=true;C('USR').tit++;G.titles.push(`Campeão da Série D ${G.year}`);news('CAMPEÕES DA SÉRIE D!','Título nacional e vaga na 3ª fase da Copa do Brasil do ano que vem.')}else news('Vice da Série D','Faltou pouco. Mas o acesso veio.');k.alive=false}}}};
function addClubsV4(){const nat=new Set([...G.lg.A,...G.lg.B,...G.lg.C]);for(const l of CLD.split('\n')){const [id,n,uf,c1,c2,r]=l.split('|');if(G.clubs[id])continue;G.clubs[id]={id,n,sh:id,uf,c1,c2,r:+r,base:+r,b0:BAND.D};genSquad(id,+r);if(!nat.has(id)&&!G.dpool.includes(id))G.dpool.push(id)}}
