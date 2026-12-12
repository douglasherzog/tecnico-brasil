/* ---------- v3.3 conquistas e objetivos de longo prazo ---------- */
const crias=()=>(G.yth&&G.yth.cria||[]).map(c=>P(c.pid)).filter(Boolean);
{const b=ACH.find(a=>a[0]==='base');if(b)b[4]=()=>G.tac.xi.some(id=>crias().some(p=>p.id===id))}
ACH.push(
 ['fgf','🧉','Copa FGF','Ganhar a Copa FGF.',()=>tit(/Copa FGF/)],
 ['rcg','🔁','Recopa Gaúcha','Ganhar a Recopa Gaúcha.',()=>tit(/Recopa Gaúcha/)],
 ['sup','🛡️','Supercampeão','Ganhar a Supercopa do Brasil.',()=>tit(/Supercopa/)],
 ['sul','🌎','Continental','Ganhar a Sul-Americana.',()=>tit(/Sul-Americana/)],
 ['inv15','🧱','Invencível','Ficar 15 jogos seguidos sem perder.',()=>G.res.length>=15&&G.res.slice(0,15).every(r=>r.o!=='D')],
 ['gol6','🎉','Goleada histórica','Vencer por 6 gols de diferença.',()=>G.res.slice(0,3).some(r=>r.o==='V'&&Math.abs(r.gh-r.ga)>=6)],
 ['g300','📅','Trezentos','Chegar a 300 jogos na carreira.',()=>G.ev&&G.ev.cgt>=300],
 ['g500','🗓️','Meio milhar','Chegar a 500 jogos na carreira.',()=>G.ev&&G.ev.cgt>=500],
 ['fora','✈️','Rodado','Treinar um clube fora do Brasil.',()=>!G.jobless&&!!C('USR').co],
 ['joia','💎','Joia da base','Ter um jogador formado na base com força 80 ou mais.',()=>crias().some(p=>p.ovr>=80)],
 ['cofre','🏦','Cofre cheio','Deixar as finanças do clube em folga.',()=>!G.jobless&&G.fi&&G.fi.lv===3],
 ['fan90','📣','Paixão','Chegar a 90% de apoio da torcida.',()=>!G.jobless&&(G.fan||0)>=90],
 ['std20','🏟️','Casa grande','Ter um estádio com 20 mil lugares.',()=>!G.jobless&&G.std&&G.std.cap>=20000],
 ['xg50','📊','Máquina de chances','Média de 2 gols esperados (xG) por jogo numa temporada, com pelo menos 20 jogos.',()=>{if(!G.an)return false;const x=anSum(G.an.m);return x.j>=20&&x.xf/x.j>=2}],
 ['proj','📐','Projeto cumprido','Cumprir um projeto de longo prazo da diretoria.',()=>(G.projN||0)>=1],
 ['proj3','🏗️','Construtor','Cumprir três projetos de longo prazo.',()=>(G.projN||0)>=3],
 ['drm','🌠','Sonho realizado','Realizar um dos seus sonhos de carreira.',()=>Object.values(G.drm||{}).some(Boolean)],
 ['drm3','✨','Tudo o que sonhei','Realizar três sonhos de carreira.',()=>Object.values(G.drm||{}).filter(Boolean).length>=3]);
/* pontos de legado */
const ACHP={tit1:15,gau:25,acs:25,sA:50,bra:80,cdb:60,lib:100,mun:120,nt:60,wc:150,g100:20,rep55:20,rep80:60,mi1:20,pro:20,chal:30,cl10:20,str5:15,fgf:15,rcg:15,sup:40,sul:70,inv15:25,gol6:15,g300:40,g500:80,fora:20,joia:40,cofre:20,fan90:20,std20:30,xg50:25,proj:40,proj3:80,drm:60,drm3:120};
const LEG=[[0,'Iniciante','🥉'],[100,'Prata','🥈'],[250,'Ouro','🥇'],[500,'Diamante','💎'],[800,'Lenda','👑']];
function legPts(){let s=0;for(const a of ACH)if(G.ach&&G.ach[a[0]])s+=ACHP[a[0]]||10;for(const k of Object.keys(G.drm||{}))if(G.drm[k])s+=50;return s}
const legLv=p=>LEG.filter(l=>p>=l[0]).pop(),legNx=p=>LEG.find(l=>l[0]>p);
/* projeto de longo prazo da diretoria */
const DRK={D:1,C:2,B:3,A:4};
function projNew(){if(G.jobless)return;const c=C('USR'),y=G.year,o={c:uOid(),cn:c.n,y0:y,g:[]};
 if(c.co){o.g.push({k:'tit',t:'Ganhar um título',y:y+2});o.g.push({k:'fin',t:'Deixar as finanças em folga',y:y+2})}
 else{const d=G.div,r=DRK[d]||0;
  if(!d)o.g.push({k:'div',v:1,t:'Colocar o clube na Série D',y:y+1});
  else if(d==='D')o.g.push({k:'div',v:2,t:'Subir para a Série C',y:y+2});
  else if(d==='C')o.g.push({k:'div',v:3,t:'Subir para a Série B',y:y+3});
  else if(d==='B')o.g.push({k:'div',v:4,t:'Subir para a Série A',y:y+3});
  else o.g.push({k:'big',t:'Ganhar a Série A, a Copa do Brasil ou a Libertadores',y:y+3});
  const est=(G.lg.A1||[]).includes('USR');
  o.g.push(est&&r<=3?{k:'gau',t:'Ganhar o Gauchão',y:y+3}:(G.lg.A2||[]).includes('USR')?{k:'a1',t:'Subir para a Série A1 do Gauchão',y:y+2}:{k:'yth',v:3,t:'Lançar 3 jogadores da base no profissional',y:y+3})}
 o.n0=crias().length;o.t0=(G.titles||[]).length;G.proj=o;
 mail(presN(),'Projeto para os próximos anos',`Quero deixar claro o que espero do seu trabalho: ${o.g.map(g=>`${g.t.toLowerCase()} até ${g.y}`).join(' e ')}. Cumprindo, você ganha prestígio, reputação e um bônus. Se o prazo vencer, a cobrança vai ser grande.`)}
function projMet(g){const p=G.proj;switch(g.k){case'div':return(DRK[G.div]||0)>=g.v;case'big':return(G.titles||[]).slice(p.t0).some(t=>/Série A|Copa do Brasil|Libertadores/.test(t));case'tit':return(G.titles||[]).length>p.t0;case'fin':return G.fi&&G.fi.lv===3;
 case'gau':return(G.titles||[]).slice(p.t0).some(t=>/Campeão gaúcho/.test(t));case'a1':return(G.lg.A1||[]).includes('USR');case'yth':return crias().length-p.n0>=g.v}return false}
function projTick(){if(G.jobless||!G.proj||G.proj.c!==uOid())return;const p=G.proj;for(const g of p.g){if(g.ok||g.fail)continue;if(projMet(g)){g.ok=G.day;G.projN=(G.projN||0)+1;const b=Math.round(ctSal()*3/1000)*1000;G.conf=clamp(G.conf+10,0,100);G.rep=clamp((G.rep||0)+4,0,100);if(G.mgr)G.mgr.w+=b;news('Projeto cumprido!',`${g.t}: meta da diretoria alcançada antes do prazo (${g.y}). Confiança +10, reputação +4 e bônus de ${money(b)} no seu bolso.`);tlAdd('📐',`Projeto cumprido: ${g.t}`)}}}
function projMonthly(mo){if(G.jobless)return;if(!G.proj||G.proj.c!==uOid()){if(G.proj)G.projH=(G.projH||[]).concat([{c:G.proj.cn||'',y0:G.proj.y0,g:G.proj.g.map(g=>[g.t,g.y,g.ok?1:0])}]).slice(-10);projNew();return}projTick();const p=G.proj;
 if(mo===1){for(const g of p.g)if(!g.ok&&!g.fail&&G.year>g.y){g.fail=G.day;G.conf=clamp(G.conf-12,0,100);news('Prazo do projeto venceu',`${g.t} até ${g.y} não aconteceu. A diretoria cobra publicamente: confiança −12.`)}
  if(p.g.every(g=>g.ok||g.fail)){G.projH=(G.projH||[]).concat([{c:p.cn||C('USR').n,y0:p.y0,g:p.g.map(g=>[g.t,g.y,g.ok?1:0])}]).slice(-10);projNew()}}}
/* sonhos do técnico */
const DRM={lib:['🌎','Ganhar a Libertadores',()=>tit(/Libertadores/)],bra:['🇧🇷','Ser campeão brasileiro',()=>tit(/Série A \d/)],cdb:['🥇','Ganhar a Copa do Brasil',()=>tit(/Copa do Brasil/)],
 sel:['🟡','Treinar a Seleção Brasileira',()=>!!(G.nt&&G.nt.me&&(G.nt.co||'BRA')==='BRA')],wc:['🏆','Ganhar a Copa do Mundo',()=>tit(/Copa do Mundo/)],eu:['✈️','Treinar um clube da Europa',()=>!G.jobless&&!!C('USR').co&&!!LSP[flOf('USR')]&&LSP[flOf('USR')].reg==='E'],
 rio:['🏡','Levar o Rio Pardo à Série A',()=>!G.jobless&&uOid()==='U01'&&G.div==='A'],gau5:['🧉','Ganhar 5 Gauchões',()=>(G.titles||[]).filter(t=>/Campeão gaúcho/.test(t)).length>=5],
 g500:['🗓️','Chegar a 500 jogos',()=>G.ev&&G.ev.cgt>=500],leg:['👑','Chegar a 80 de reputação',()=>(G.rep||0)>=80],mun:['🌍','Ganhar o Mundial',()=>tit(/Mundial/)]};
function drmTick(){if(!G.drm||G.edited)return;for(const k of Object.keys(G.drm)){if(G.drm[k]||!DRM[k])continue;let ok=false;try{ok=DRM[k][2]()}catch(e){}if(ok){G.drm[k]=G.day;news('🌠 Sonho realizado!',`${DRM[k][1]}: um sonho de carreira de ${G.coach} virou realidade.`);toast(`🌠 Sonho realizado: ${DRM[k][1]}`);tlAdd('🌠',`Sonho realizado: ${DRM[k][1]}`)}}}
function drmModal(){G.drm=G.drm||{};const sel=Object.keys(G.drm);openModal(`<h2 style="font-size:30px">🌠 Sonhos da carreira</h2><p class="mu">Escolha até 3 sonhos. Eles ficam na aba Clube com o andamento, e cada um realizado vale pontos de legado. Um sonho já realizado não pode ser trocado.</p>
 <div class="grid" style="gap:6px">${Object.entries(DRM).map(([k,d])=>{const on=sel.includes(k),done=G.drm[k];return`<button data-drm="${k}" class="${on?'on':''}" style="text-align:left${done?';opacity:.7':''}">${d[0]} ${d[1]}${done?' · realizado ✓':on?' · escolhido':''}</button>`}).join('')}</div><div class="btns"><button class="pri" data-a="close">Pronto</button></div>`)}
function drmPick(k){G.drm=G.drm||{};if(G.drm[k])return toast('Esse sonho já foi realizado.');if(k in G.drm){delete G.drm[k]}else{if(Object.keys(G.drm).length>=3)return toast('No máximo 3 sonhos. Tire um antes.');G.drm[k]=0}drmTick();save();drmModal();render()}
/* tela */
function projCard(){const p=G.proj&&G.proj.c===uOid()?G.proj:null,pts=legPts(),lv=legLv(pts),nx=legNx(pts),dr=Object.keys(G.drm||{});
 return`<div class="card" style="margin-bottom:14px"><div class="secH"><h3>🎯 Projeto e legado</h3><span class="pill">${lv[2]} ${lv[1]} · ${pts} pontos</span></div>
 <p class="mu" style="font-size:13px;margin:2px 0 8px">Pontos de legado vêm das conquistas e dos sonhos realizados.${nx?` Faltam ${nx[0]-pts} para ${nx[2]} ${nx[1]}.`:' Você está no topo.'}</p>
 ${G.jobless?'':p?`<b style="font-size:15px">Projeto da diretoria (desde ${p.y0})</b><div class="grid" style="gap:4px;margin:6px 0 10px">${p.g.map(g=>`<div>${g.ok?'✅':g.fail?'❌':'⏳'} ${esc(g.t)} <span class="mu" style="font-size:13px">até ${g.y}${g.ok?' · cumprido em '+fd(g.ok)+'/'+yr(g.ok):g.fail?' · prazo vencido':` · ${g.y-G.year<=0?'último ano':'faltam '+(g.y-G.year+1)+' temporadas'}`}</span></div>`).join('')}</div>`:'<p class="mu">O projeto da diretoria chega no próximo mês.</p>'}
 <b style="font-size:15px">Sonhos da carreira</b><div class="grid" style="gap:4px;margin:6px 0">${dr.length?dr.map(k=>DRM[k]?`<div>${G.drm[k]?'🌠':'○'} ${DRM[k][0]} ${esc(DRM[k][1])}${G.drm[k]?` <span class="mu" style="font-size:13px">· realizado em ${fd(G.drm[k])}/${yr(G.drm[k])}</span>`:''}</div>`:'').join(''):'<span class="mu">Nenhum sonho escolhido ainda.</span>'}</div>
 <div class="btns" style="margin-top:4px"><button class="sm" data-a="drm">${dr.length?'Mudar sonhos':'Escolher sonhos'}</button></div>
 ${(G.projH||[]).length?`<details style="margin-top:6px"><summary class="mu" style="cursor:pointer">Projetos anteriores</summary>${G.projH.slice().reverse().map(h=>`<div style="margin-top:6px"><b>${esc(h.c)}</b> (${h.y0}): ${h.g.map(g=>`${g[2]?'✅':'❌'} ${esc(g[0])}`).join(' · ')}</div>`).join('')}</details>`:''}</div>`}
function projLine(){const p=G.proj&&G.proj.c===uOid()?G.proj:null;if(!p||G.jobless)return'';const g=p.g.find(g=>!g.ok&&!g.fail);return g?`<div>📐 Projeto: ${esc(g.t.toLowerCase())} até ${g.y}</div>`:''}
