/* ---------- v1.8: memória do jogo ---------- */
function memD(){G.idol=G.idol||{};G.hof=G.hof||[];G.rec=G.rec||{};G.tl=G.tl||[];G.wb=G.wb||{};G.coy=G.coy||[];if(G.tlJ==null)G.tlJ=0;return G}
function tlAdd(ic,t,y){memD();G.tl.push({d:G.day,y:y||G.year,ic,t});if(G.tl.length>300)G.tl.splice(0,G.tl.length-300)}
/* ídolos: [n,pos,j,g,a,y0,y1,clube] por jogador que atuou pelo seu clube */
function memAfter(f){memD();const r=f.res,home=f.h==='USR',us=home?0:1,d=r.d;if(!d)return;const cn=C('USR').n;
 for(const id of d.ap[us]||[]){const p=P(id);if(!p)continue;const k=id+'@'+uOid(),x=G.idol[k]||(G.idol[k]=[p.n,p.pos,0,0,0,G.year,G.year,cn]);x[2]++;x[6]=G.year;x[0]=p.n;
  if(x[2]===100||x[2]===200||x[2]===300){news('Marca histórica',`${p.n} chega a ${x[2]} jogos pelo ${cn}.`);tlAdd('🎖️',`${p.n} completa ${x[2]} jogos pelo ${cn}`)}}
 for(const e of d.ev){if(e.s!==us)continue;const k=e.p+'@'+uOid(),x=G.idol[k];if(e.t==='g'&&x){x[3]++;if(x[3]===50||x[3]===100||x[3]===150){const p=P(e.p);news('Marca histórica',`${x[0]} marca o ${x[3]}º gol pelo ${cn}.`);tlAdd('⚽',`${x[0]} chega a ${x[3]} gols pelo ${cn}`)}}if(e.as){const xa=G.idol[e.as+'@'+uOid()];if(xa)xa[4]++}}
 /* recordes */
 const gu=home?r.gh:r.ga,go=home?r.ga:r.gh,R0=G.rec,o=gu>go?'V':gu<go?'D':'E';
 const pU=R0.unb||0,pW=R0.win||0;R0.unb=o==='D'?0:(R0.unb||0)+1;R0.win=o==='V'?(R0.win||0)+1:0;R0.los=o==='D'?(R0.los||0)+1:0;
 const brk=(k,v,txt)=>{const b=R0[k];if(!b||v>b.v){R0[k]={v,y:G.year,c:cn,t:txt};return 1}return 0};
 brk('bUnb',R0.unb,`${R0.unb} jogos sem perder`);brk('bWin',R0.win,`${R0.win} vitórias seguidas`);
 if(o==='D'&&pU>=8&&R0.bUnb&&R0.bUnb.v===pU)tlAdd('⭐',`Recorde: ${pU} jogos sem perder`);if(o!=='V'&&pW>=5&&R0.bWin&&R0.bWin.v===pW)tlAdd('⭐',`Recorde: ${pW} vitórias seguidas`);
 if(gu-go>0&&brk('bMarg',(gu-go)*100+gu,`${gu} × ${go} no ${C(home?f.a:f.h).n}`)&&gu-go>=4)tlAdd('⭐',`Maior goleada: ${gu} × ${go} no ${C(home?f.a:f.h).n}`);
 R0.gy=R0.gy&&R0.gy.y===G.year?R0.gy:{y:G.year,g:0,j:0};R0.gy.g+=gu;R0.gy.j++;brk('bGy',R0.gy.g,`${R0.gy.g} gols`)}
/* hall da fama: entra quem sai do clube ou se aposenta com história */
function hofScore(x){return x[2]+x[3]*3+x[4]*1.5}
function hofCheck(){memD();const inC=new Set(squad().map(p=>p.id+'@'+uOid()));
 for(const [k,x] of Object.entries(G.idol)){if(inC.has(k))continue;if(hofScore(x)>=180&&x[2]>=60&&!G.hof.some(h=>h.k===k)){G.hof.push({k,n:x[0],pos:x[1],j:x[2],g:x[3],a:x[4],y0:x[5],y1:x[6],c:x[7]});news('Hall da fama',`${x[0]} entra para o hall da fama do ${x[7]}: ${x[2]} jogos e ${x[3]} gols (${x[5]}–${x[6]}).`);tlAdd('🏛️',`${x[0]} entra para o hall da fama`)}
  else if(x[2]<15)delete G.idol[k]}}
/* melhor do mundo e técnico do ano */
function memAwards(Y){memD();troSync();const out=[];const cands=G.pl.filter(p=>p.club&&G.clubs[p.club]&&!C(p.club).lt&&p.s).map(p=>{const t=tot(p);if(t[0]<18)return null;const av=t[5]/t[0]/10;return{p,t,sc:av*10+t[1]*.45+t[2]*.25+p.ovr*.55+(G.lg&&G.lg.A&&G.lg.A.includes(p.club)?2:0)}}).filter(Boolean).sort((a,b)=>b.sc-a.sc).slice(0,3);
 if(cands.length){G.wb[Y]=cands.map(x=>({n:x.p.n,c:C(x.p.club).n,cid:x.p.club,na:x.p.na||'BRA',pos:x.p.pos,j:x.t[0],g:x.t[1],a:x.t[2],pid:x.p.id}));const w=G.wb[Y][0];
  out.push(`Melhor do mundo ${Y}: ${w.n} (${w.c}), ${w.g} gols em ${w.j} jogos.`);news('Melhor do mundo',`${w.n}, do ${w.c}, é eleito o melhor jogador do mundo de ${Y}. Completam o pódio ${G.wb[Y][1]?G.wb[Y][1].n:'—'} e ${G.wb[Y][2]?G.wb[Y][2].n:'—'}.`);
  if(G.wb[Y].some(x=>x.cid==='USR')){const m=G.wb[Y].findIndex(x=>x.cid==='USR'),x=G.wb[Y][m];tlAdd(m?'🥈':'🥇',`${x.n} fica em ${m+1}º no prêmio de melhor do mundo`);effs({fan:3})}}
 const ny=(G.tro||[]).filter(t=>t.y===Y&&t.c===C('USR').n).map(t=>t.t),big=ny.filter(t=>/Série A|Libertadores|Champions|Copa do Brasil|Mundial|Copa do Mundo|Premier|La Liga|Serie A|Bundesliga/i.test(t));
 if(!G.jobless&&(big.length||ny.length>=2)){G.coy.push({y:Y,c:C('USR').n,t:ny.join(', ')});G.rep=(G.rep||0)+2;news('Técnico do ano',`${G.coach} é eleito o técnico do ano por ${ny.join(' e ')}.`);tlAdd('🎙️',`Eleito técnico do ano (${ny.join(', ')})`);out.push(`Você foi eleito o técnico do ano.`)}
 return out}
function tlSync(){memD();while(G.tlJ<(G.jobs||[]).length){const j=G.jobs[G.tlJ++];tlAdd('💼',`Assume o ${j.n}`,j.y0);const e=G.tl[G.tl.length-1];if(j.y0<G.year)e.d=dt(j.y0,1,1)}}
function tlSeason(Y){const g=G.rec&&G.rec.bGy;if(g&&g.y===Y&&g.v>=40)tlAdd('⭐',`Recorde: ${g.v} gols numa temporada`,Y);const h=(G.hist||[])[0];if(h&&h.y===Y&&h.lines&&h.lines[0])tlAdd('📅',`${Y}: ${String(h.lines[0]).replace(/<[^>]+>/g,'').slice(0,140)}`,Y)}
V.memoria=()=>{memD();tlSync();const R0=G.rec,cur=uOid();
 const ids=Object.entries(G.idol).filter(([k])=>k.endsWith('@'+cur)).map(([k,x])=>({k,x})).sort((a,b)=>hofScore(b.x)-hofScore(a.x));
 const tl=G.tl.slice().sort((a,b)=>b.d-a.d).slice(0,80),rec=[['bUnb','Maior invencibilidade'],['bWin','Mais vitórias seguidas'],['bMarg','Maior goleada'],['bGy','Mais gols numa temporada']].filter(([k])=>R0[k]);
 const art=ids.slice().sort((a,b)=>b.x[3]-a.x[3])[0],apr=ids.slice().sort((a,b)=>b.x[2]-a.x[2])[0];
 return`<div class="hero"><div class="card"><h3 style="font-size:24px;margin-bottom:8px">📜 Linha do tempo da carreira</h3>${tl.length?`<div style="display:grid;gap:8px;border-left:2px solid var(--ln);padding-left:12px;max-height:620px;overflow:auto">${tl.map(e=>`<div><span style="font-size:18px">${e.ic}</span> <b class="cond" style="font-size:17px">${e.y}</b> <span class="mu" style="font-size:13px">${fd(e.d)}</span><div>${esc(e.t)}</div></div>`).join('')}</div>`:'<p class="mu">A história começa agora.</p>'}</div>
 <div class="grid" style="align-content:start"><div class="card"><h3 style="font-size:22px">⭐ Recordes da carreira</h3>${rec.map(([k,n])=>`<div><b>${n}:</b> ${esc(R0[k].t)} <span class="mu">(${esc(R0[k].c)}, ${R0[k].y})</span></div>`).join('')||'<p class="mu">Jogue algumas partidas para criar recordes.</p>'}
 ${G.std&&G.std.rec?`<div><b>Maior público:</b> ${G.std.rec.toLocaleString('pt-BR')} <span class="mu">(${esc(G.std.n)}, ${G.std.recT})</span></div>`:''}${art&&art.x[3]?`<div><b>Artilheiro com você:</b> ${esc(art.x[0])}, ${art.x[3]} gols</div>`:''}${apr?`<div><b>Mais jogos com você:</b> ${esc(apr.x[0])}, ${apr.x[2]} jogos</div>`:''}
 ${G.coy.length?`<div><b>Técnico do ano:</b> ${G.coy.map(c=>c.y).join(', ')}</div>`:''}</div>
 <div class="card"><h3 style="font-size:22px">🏛️ Hall da fama</h3>${G.hof.length?G.hof.slice().reverse().map(h=>`<div><b>${esc(h.n)}</b> · ${h.pos} · ${esc(h.c)} <span class="mu">${h.y0}–${h.y1} · ${h.j} jogos, ${h.g} gols</span></div>`).join(''):'<p class="mu">Entra quem fizer história no clube (muitos jogos, gols e assistências) e depois sair ou se aposentar.</p>'}
 <h3 class="cond" style="font-size:19px;margin-top:10px">Ídolos em atividade</h3>${ids.filter(i=>squad().some(p=>p.id+'@'+cur===i.k)).slice(0,6).map(i=>`<div>${esc(i.x[0])} · ${i.x[1]} <span class="mu">${i.x[2]} jogos, ${i.x[3]} gols, ${i.x[4]} assist.</span></div>`).join('')||'<p class="mu">—</p>'}</div>
 <div class="card"><h3 style="font-size:22px">🥇 Melhor do mundo</h3>${Object.keys(G.wb).sort().reverse().slice(0,12).map(y=>{const w=G.wb[y];return`<div><b class="cond" style="font-size:17px">${y}</b> ${w.map((x,i)=>`${['🥇','🥈','🥉'][i]} ${x.cid==='USR'?'<b>':''}${esc(x.n)}${x.cid==='USR'?'</b>':''} <span class="mu">(${esc(x.c)}, ${x.g} gols)</span>`).join(' · ')}</div>`}).join('')||'<p class="mu">O primeiro prêmio sai no fim da temporada.</p>'}</div></div></div>`};
