function endSeason(){const Y=G.year,A=G.L.A,B=G.L.B,Cc=G.L.C,lines=[],jl=!!G.jobless,fu=!jl&&C('USR').co?userFL():null,fx=!jl&&!!C('USR').co;const flr=G.F?flEnd(Y):{};if(G.nts)ntSeason();
 const ta=rank(A.tab,A.groups[0]),tb=rank(B.tab,B.groups[0]);
 const aDown=ta.slice(-4),bUp=[tb[0],tb[1],...(B.poW||[tb[2],tb[3]])],bDown=tb.slice(-4);
 const cUp=Cc.quads?Cc.quads.flatMap(q=>rank(q.tab,q.ids).slice(0,2)):[];
 const cDown=Cc.groups.length===2?Cc.groups.flatMap(g=>rank(Cc.tab,g).slice(-3)):rank(Cc.tab,Cc.groups[0]).slice(-2);
 const sd=G.sd,userUp=!jl&&sd&&sd.promoted;const dUp=sd&&sd.v4&&sd.up.length?sd.up.slice(0,6):userUp?['USR']:[];
 const cand=G.dpool.filter(i=>!dUp.includes(i)).sort((a,b)=>C(b).r+rnd(0,6)-C(a).r-rnd(0,6));while(dUp.length<6)dUp.push(cand.shift());
 G.lg.A=[...G.lg.A.filter(i=>!aDown.includes(i)),...bUp];
 G.lg.B=[...G.lg.B.filter(i=>!bUp.includes(i)&&!bDown.includes(i)),...aDown,...cUp];
 G.lg.C=[...G.lg.C.filter(i=>!cUp.includes(i)&&!cDown.includes(i)),...bDown,...dUp];
 G.dpool=[...G.dpool.filter(i=>!dUp.includes(i)),...cDown.filter(i=>i!=='USR')];
 const e1=G.est.A1,e2=G.est.A2,d1=e1.rank.slice(-2),u2=e2.rank.slice(0,2);
 G.lg.A1=[...G.lg.A1.filter(i=>!d1.includes(i)),...u2];G.lg.A2=[...G.lg.A2.filter(i=>!u2.includes(i)),...d1];
 const old=jl?null:G.div,uEst=jl?null:e1.rank.includes('USR')?e1:e2.rank.includes('USR')?e2:null,estPos=uEst?uEst.rank.indexOf('USR')+1:0;
 let nd=jl?null:G.lg.A.includes('USR')?'A':G.lg.B.includes('USR')?'B':G.lg.C.includes('USR')?'C':null;
 if(!nd&&!jl&&!fx){const wasA1=e1.rank.includes('USR');const free=e1.rank.filter(i=>!G.lg.A.includes(i)&&!G.lg.B.includes(i)&&!G.lg.C.includes(i));
  if(cDown.includes('USR')||(sd&&sd.reached>=3)||(wasA1&&free.indexOf('USR')<3)||(!uEst&&G.dpool.filter(i=>C(i).r>userRating()).length<80))nd='D'}
 G.div=nd;
 G.cq=cqOf(ta);G.libH=(G.cont&&G.cont.LIB&&G.cont.LIB.ch)||G.libH;G.saH=(G.cont&&G.cont.SUL&&G.cont.SUL.ch)||G.saH;
 G.prevCh={C:Cc.champ||null,D:sd&&sd.v4?sd.champId||null:null};
 G.cdbEntry=jl||fx?0:nd==='A'?5:(sd&&sd.champ)||Cc.champ==='USR'?3:nd==='B'||nd==='C'?2:(uEst===e1&&estPos<=4)||(!uEst&&nd==='D')?1:0;
 if(nd==='D'){const rg=REG[C('USR').uf]??4,ne=G.dpool.filter(i=>REG[C(i).uf]===rg),rest=G.dpool.filter(i=>!ne.includes(i));G.dgrp=['USR',...shuffle(ne).slice(0,5)];while(G.dgrp.length<6)G.dgrp.push(rest.shift())}
 let lgPos=null;if(old&&old!=='D'){const L=G.L[old],g=L.groups.find(x=>x.includes('USR'));lgPos=g?rank(L.tab,g).indexOf('USR'):null;if(lgPos===0&&L.groups.length===1&&old!=='C'){C('USR').tit++;G.titles.push(`Campeão da Série ${old} ${Y}`);news(`CAMPEÕES DA SÉRIE ${old}!`,'Taça levantada diante da torcida.')}}
 let dc=0;
 if(!jl){const up=['D','C','B','A'],oi=up.indexOf(old),ni=up.indexOf(nd);
  if(fx)dc+=fu?clamp((fu.exp-fu.pos)*2,-20,20):0;else if(old==='D')dc+=sd.reached>=2?8:-15;else if(old)dc+=ni>=oi?8:-20;else dc+=nd?12:-8;
  if(ni>oi)dc+=18;if(uEst===e1&&!d1.includes('USR'))dc+=4;if(d1.includes('USR'))dc-=10;if(u2.includes('USR'))dc+=10;
  G.conf=clamp(G.conf+dc,0,100);
  const divTxt=d=>d?'Série '+d:'sem divisão nacional';
  if(uEst)lines.push(`Gauchão${uEst===e2?' A2':''}: ${estPos}º lugar${u2.includes('USR')?' — subiu para a A1':d1.includes('USR')?' — rebaixado para a A2':''}.`);
  if(old==='D')lines.push(`Série D: ${sd.champ?'CAMPEÃO':sd.promoted?'acesso conquistado':sd.reached>=2?'chegou à '+(sd.reached)+'ª fase':'caiu na fase de grupos'}.`);
  else if(old&&lgPos!=null)lines.push(`${divTxt(old)}: terminou em ${lgPos+1}º${G.L[old].groups.length>1?' no grupo':''}${G.L.C.champ==='USR'&&old==='C'?' e foi CAMPEÃ':''}.`);
  if(fu){lines.push(`${LSP[fu.k].n}: ${fu.pos}º na tabela anual (expectativa: ${fu.exp}º).`);const t=(flr[fu.k]||{chs:[]}).chs.filter(([,w])=>w==='USR').map(([t])=>t);if(t.length)lines.push('Títulos: '+t.join(', ')+'.');if((flr[fu.k]||{down:[]}).down.includes('USR')){lines.push('O clube foi rebaixado.');dc-=40}}
  if(!fx)lines.push(G.cdb.entry?`Copa do Brasil: ${G.cdb.champ?'CAMPEÃO':'chegou até a '+PHN[G.cdb.reached||G.cdb.entry]}.`:'Copa do Brasil: não disputou.');
  if(!fx)lines.push(`${Y+1}: ${divTxt(nd)}${G.cdbEntry?` e Copa do Brasil a partir da ${G.cdbEntry}ª fase`:', sem Copa do Brasil'}.`)}
 else lines.push(G.nt&&G.nt.me?`Temporada só na seleção (${ntName(G.nt.co||'BRA')}), sem clube.`:'Temporada sem clube.');
 const mycps=jl?[]:[fu?fu.k:null,old,uEst?(uEst===e1?'G1':'G2'):null,...['LIB','SUL','CWC'].filter(cp=>squad().some(p=>p.s&&p.s[cp]))].filter(Boolean);lines.push(...seasonAwards(Y,mycps));archiveSeason(Y);
 careerEnd(Y,{jl,dc,lines});if(G.F)flYearSack(flr);
 G.hist.unshift({y:Y,lines});
 aiRollover(Y);
 if(!jl){const gone=[];
  for(const p of G.pl.filter(p=>p.loanFrom&&p.club==='USR')){p.club=p.loanFrom;delete p.loanFrom;gone.push(p.n+' (fim de empréstimo)')}
  for(const p of G.pl.filter(p=>p.loanOwner==='USR')){p.club='USR';delete p.loanOwner;const o=p.ovr;for(const k of ATT)p.at[k]=clamp(p.at[k]+(p.age<=23?rnd(1,4):rnd(-1,1.5)),10,99);p.ovr=ovrOf(p);p.pot=Math.max(p.pot,p.ovr);news('Voltou de empréstimo',`${p.n} retorna ao elenco (${o} → ${p.ovr}).`)}
  for(const p of squad()){p.age++;if(p.age<=23&&R()<.35)p.pot=clamp(p.pot+ri(-2,4),p.ovr,95);p.val=pval(p);p.g=0;p.j=0;p.mor=clamp(p.mor+5,10,99);p.fit=100;
   if(p.age>=35&&R()<.5){p.club='RET';gone.push(p.n+' (aposentou)')}else if(p.ct<Y+1){p.club=null;gone.push(p.n+' (fim de contrato)')}}
  for(let i=0;i<2;i++){const p=mkP('USR',pick(POS),Math.max(44,userRating()-8),ri(17,18));p.ct=Y+3;G.pl.push(p);news('Promessa da base',`${p.n}, ${p.age} anos (${PN[p.pos].toLowerCase()}), sobe para o profissional.`)}
  if(gone.length)news('Saídas do elenco',gone.join(', ')+'.');
  while(avail().length<18){const p=mkP('USR',pick(POS),userRating()-6,ri(18,22));p.ct=Y+2;G.pl.push(p)}}
 G.pl=G.pl.filter(p=>p.club!=='RET');
 G.lastSummary={y:Y,lines,cps:mycps};
 newSeason(Y+1);if(!jl)autoXI();genMarket();updateAllR();if(!jl){const q=contQualNews();if(q)lines.push(`Em ${Y+1} vamos disputar a ${q}!`)}
 if(!jl&&(G.conf<=8||(fu&&flr[fu.k]&&flr[fu.k].down.includes('USR')))){lines.push('A diretoria decidiu não seguir com você.');fireUser()}
}
