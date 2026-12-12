/* ---------- v2.6: modos extras ---------- */
/* várias carreiras no mesmo aparelho */
const slotKey=n=>+n===1?'tecnico-brasil-v1':'tecnico-brasil-v1-s'+n;
function curSlot(){try{return +(localStorage.getItem('tb-slot')||1)}catch(e){return 1}}
function slotMeta(){try{if(!G)return;const n=curSlot();localStorage.setItem('tb-meta-'+n,JSON.stringify({c:G.coach,n:G.clubs&&G.clubs.USR?G.clubs.USR.n:'',y:G.year,j:!!G.jobless}))}catch(e){}}
function slotInfo(n){try{const m=JSON.parse(localStorage.getItem('tb-meta-'+n)||'null');if(m)return`${m.c} · ${m.j?'sem clube':m.n} · ${m.y}`;return localStorage.getItem(slotKey(n))?'carreira salva':'vazia'}catch(e){return'vazia'}}
function slotSel(n){n=+n||1;try{localStorage.setItem('tb-slot',n)}catch(e){}KEY=slotKey(n);const el=$('#sSlot');if(el)el.value=String(n);const i=$('#sSlotI');if(i)i.textContent='Técnico '+n+': '+slotInfo(n);
 let has=false;try{has=!!localStorage.getItem(KEY)}catch(e){}$('#sMsg').textContent=has?'Há uma carreira salva nesta vaga: clique em “Carregar jogo salvo”. Fundar um clube novo apaga a carreira desta vaga.':'Vaga livre: funde o seu clube.'}
async function slotSwitch(n){if(+n===curSlot())return toast('Você já está nesta carreira.');const o=localStorage.getItem(KEY);save();for(let i=0;i<30&&localStorage.getItem(KEY)===o;i++)await new Promise(r=>setTimeout(r,200));try{localStorage.setItem('tb-slot',n)}catch(e){}location.reload()}
/* desafios */
const CHL={gig:['Salvar o gigante','Assuma um gigante da Série A afundado em dívidas e com o elenco abalado. Meta: não cair na primeira temporada.'],zero:['Começar sem dinheiro','O seu clube nasce com o caixa zerado. Meta: subir da Série D já no primeiro ano.'],nob:['Proibido contratar','Nada de compras nem empréstimos: só o elenco e a base. Meta: chegar à Série C em até dois anos.']};
const chalOn=()=>G&&G.chal&&!G.chal.st;
function chalStart(k){if(!k||!CHL[k])return;G.chal={k,y0:G.year,st:0};
 if(k==='gig'){const top=G.lg.A.filter(id=>G.clubs[id]).sort((a,b)=>(C(b).base??C(b).r)-(C(a).base??C(a).r)).slice(4,12),id=pick(top);takeJob(id);G.chal.club=C('USR').oid;{const out=[];for(const p of squad().sort((a,b)=>b.ovr-a.ovr).slice(0,3)){const to=pick(G.lg.A.filter(c=>c!=='USR'&&G.clubs[c]));if(!to)continue;logTx(p,'USR',to,0);p.club=to;out.push(p.n)}G.tac.xi=[];autoXI();updateAllR();if(out.length)news('Desmanche','Para pagar dívidas, a gestão anterior negociou '+out.join(', ')+'. O dinheiro já foi gasto.')}G.cash=-Math.round(C('USR').r*6e4);teamMor(-15);G.conf=50;G.fan=40}
 if(k==='zero'){G.cash=0;G.conf=55}
 G.chal.club=G.chal.club||uOid();mail(presN(),`Desafio: ${CHL[k][0]}`,CHL[k][1]+' Boa sorte, professor.');tlAdd('🎯',`Desafio aceito: ${CHL[k][0]}`);save();render()}
function chalEnd(ok,why){const c=G.chal;c.st=ok?1:-1;c.end=G.year;const t=CHL[c.k][0];if(ok){G.rep=clamp((G.rep||0)+5,0,100);achGive('chal')}
 mail('Técnico Brasil',ok?`🎯 Desafio cumprido: ${t}!`:`Desafio perdido: ${t}`,ok?`Missão cumprida. Reputação +5. A carreira continua normalmente.`:`${why||'A meta não foi atingida.'} A carreira continua normalmente, sem a restrição do desafio.`);tlAdd(ok?'🎯':'❌',`${ok?'Desafio cumprido':'Desafio perdido'}: ${t}`);toast(ok?'🎯 Desafio cumprido!':'Desafio perdido')}
function chalMonthly(mo){if(!chalOn()||mo!==1)return;const c=G.chal,y=G.year;if(G.jobless||uOid()!==c.club)return chalEnd(false,'Você deixou o clube do desafio.');
 if(c.k==='gig'&&y===c.y0+1)chalEnd(G.lg.A.includes('USR'),'O gigante caiu.');
 if(c.k==='zero'&&y===c.y0+1)chalEnd(G.div==='C'||G.div==='B'||G.div==='A','O acesso não veio no primeiro ano.');
 if(c.k==='nob'){const ok=['C','B','A'].includes(G.div);if(ok)chalEnd(true);else if(y>=c.y0+2)chalEnd(false,'Dois anos e o time não chegou à Série C.')}}
function chalCard(){const c=G.chal;if(!c)return'';const t=CHL[c.k];return`<div class="msg" style="padding:10px;margin-bottom:10px;border-color:var(--ac)"><b>🎯 Desafio: ${t[0]}</b> · ${c.st===1?'<b class="ok">cumprido</b>':c.st===-1?'<b class="bad">perdido</b>':'<b class="warn">em andamento</b>'}<div class="mu" style="font-size:14px">${t[1]}</div></div>`}
/* conquistas */
const tit=re=>(G.titles||[]).some(t=>re.test(t));
const ACH=[['win1','✅','Primeira vitória','Vencer o primeiro jogo oficial.',()=>G.res.some(r=>r.o==='V')],
 ['str5','🔥','Embalado','Vencer 5 jogos seguidos.',()=>G.res.length>=5&&G.res.slice(0,5).every(r=>r.o==='V')],
 ['gol5','💥','Atropelo','Vencer por 5 gols de diferença.',()=>G.res.slice(0,3).some(r=>r.o==='V'&&Math.abs(r.gh-r.ga)>=5)],
 ['cl1','🏙️','Dono da região','Vencer um clássico.',()=>Object.values(G.rivH||{}).reduce((s,h)=>s+h.v,0)>=1],
 ['cl10','🐔','Freguês','Vencer 10 clássicos.',()=>Object.values(G.rivH||{}).reduce((s,h)=>s+h.v,0)>=10],
 ['tit1','🏆','Primeira taça','Ganhar o primeiro título.',()=>(G.titles||[]).length>=1],
 ['gau','🧉','Campeão gaúcho','Ganhar o Gauchão.',()=>tit(/Campeão gaúcho/)],
 ['acs','⬆️','Subiu!','Conquistar um acesso nacional.',()=>tit(/Série [BCD]/)||!!(G.achUp&&G.achUp.n)],
 ['sA','⭐','Elite','Levar um clube à Série A pelo acesso.',()=>!!(G.achUp&&G.achUp.a)],
 ['bra','🇧🇷','Campeão brasileiro','Ganhar a Série A.',()=>tit(/Série A \d/)],
 ['cdb','🥇','Copeiro','Ganhar a Copa do Brasil.',()=>tit(/Copa do Brasil/)],
 ['lib','🌎','Glória eterna','Ganhar a Libertadores.',()=>tit(/Libertadores/)],
 ['mun','🌍','Dono do mundo','Ganhar o Mundial.',()=>tit(/Mundial/)],
 ['nt','🟡','Chamado da seleção','Virar técnico de uma seleção.',()=>!!(G.nt&&G.nt.me)],
 ['wc','🏆','Campeão do mundo','Ganhar a Copa do Mundo com uma seleção.',()=>tit(/Copa do Mundo/)],
 ['g100','💯','Cem jogos','Chegar a 100 jogos na carreira.',()=>G.ev&&G.ev.cgt>=100],
 ['tdm','🏅','Técnico do mês','Ser eleito técnico do mês.',()=>G.ev&&G.ev.aw.some(a=>a.startsWith('Técnico'))],
 ['sale','💰','Venda milionária','Vender um jogador por R$ 10 mi ou mais.',()=>(G.tx||[]).some(t=>t.from==='USR'&&t.fee>=1e7)],
 ['base','🌱','Cria da casa','Escalar um jogador formado na base.',()=>G.tac.xi.some(id=>{const p=P(id);return p&&p.ya})],
 ['rep55','📈','Respeitado','Chegar a 55 de reputação.',()=>G.rep>=55],
 ['rep80','👑','Lenda viva','Chegar a 80 de reputação.',()=>G.rep>=80],
 ['mi1','🤑','Primeiro milhão','Ter R$ 1 mi no seu bolso.',()=>G.mgr&&G.mgr.w>=1e6],
 ['pro','🎓','Licença Pro','Concluir a Licença Pro.',()=>G.mgr&&G.mgr.lic>=3],
 ['chal','🎯','Desafiante','Cumprir um desafio.',()=>G.chal&&G.chal.st===1]];
function achDev(){try{return JSON.parse(localStorage.getItem('tb-ach')||'{}')}catch(e){return{}}}
function achGive(id){G.ach=G.ach||{};if(G.ach[id])return;const a=ACH.find(x=>x[0]===id);if(!a)return;G.ach[id]=G.day;const d=achDev();d[id]=1;try{localStorage.setItem('tb-ach',JSON.stringify(d))}catch(e){}news(`🏆 Conquista: ${a[2]}`,a[3]);toast(`${a[1]} Conquista: ${a[2]}`);tlAdd(a[1],`Conquista: ${a[2]}`)}
function achTick(){if(!G||G.jobless&&!(G.nt&&G.nt.me))return;G.ach=G.ach||{};const RK={A:4,B:3,C:2,D:1},u=G.achUp||(G.achUp={o:uOid(),d:G.div,n:0,a:0});if(!G.jobless){if(u.o===uOid()&&(RK[G.div]||0)>(RK[u.d]||0)&&u.d!==undefined){u.n++;if(G.div==='A')u.a=1}u.o=uOid();u.d=G.div}for(const a of ACH)if(!G.ach[a[0]]){let ok=false;try{ok=a[4]()}catch(e){}if(ok)achGive(a[0])}}
function achCard(){G.ach=G.ach||{};const d=achDev(),n=ACH.filter(a=>G.ach[a[0]]).length,nd=ACH.filter(a=>d[a[0]]).length,cs=curSlot();
 return`<div class="card" style="margin-bottom:14px"><div class="secH"><h3>🏆 Conquistas</h3><span class="mu" style="font-size:14px">${n}/${ACH.length} nesta carreira · ${nd}/${ACH.length} neste aparelho</span></div>${chalCard()}
 <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,190px),1fr));gap:8px;margin-top:8px">${ACH.map(a=>{const on=G.ach[a[0]];return`<div class="msg" style="padding:8px;${on?'border-color:var(--ac)':'opacity:.5'}"><b>${a[1]} ${esc(a[2])}</b><div class="mu" style="font-size:13px">${esc(a[3])}${on?` · ${fd(on)}`:d[a[0]]?' · feita em outra carreira':''}</div></div>`}).join('')}</div>
 <h3 style="font-size:20px;margin-top:12px">👥 Técnicos neste aparelho</h3><p class="mu" style="margin:2px 0 8px;font-size:14px">Até 3 carreiras separadas, uma para cada pessoa. A atual é salva antes de trocar.</p><div class="btns">${[1,2,3].map(i=>`<button class="sm ${i===cs?'on':''}" data-slot="${i}">Técnico ${i}: ${esc(slotInfo(i))}</button>`).join('')}</div></div>`}
{const s=$('#sSlot');if(s)s.onchange=()=>slotSel(s.value)}
