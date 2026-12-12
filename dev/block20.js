/* ---------- v2.0: mundo vivo ---------- */
const JRN=['Folha do Pampa','Diário da Bola','Gazeta Esportiva do Sul','Placar Online','Jornal do Torcedor','ESPN Brasil (imaginária)','Lance Livre','O Gramado'];
function wD(){G.feed=G.feed||[];G.wq=G.wq||[];G.rum=G.rum||[];if(G.wT==null)G.wT=G.day;if(G.wTx==null)G.wTx=G.day;return G}
function feed(k,t,b,x){wD();G.feed.unshift(Object.assign({d:G.day,k,t,b},x||{}));if(G.feed.length>150){const lim={man:70,boa:35,rede:45},c={man:0,boa:0,rede:0};G.feed=G.feed.filter(x=>++c[x.k]<=lim[x.k])}}
/* resultados do mundo: anota jogos grandes, zebras e clássicos */
function wNote(f,r){if(!G||!r||f.h==='USR'||f.a==='USR')return;const h=C(f.h),a=C(f.a);if(!h||!a)return;const gh=r.gh,ga=r.ga,rh=h.r||50,ra=a.r||50;let imp=0,tag='';
 if(rh>=77&&ra>=77){imp=3+Math.abs(gh-ga);tag='big'}if(Math.abs(rh-ra)>=12&&((rh<ra&&gh>ga)||(ra<rh&&ga>gh))){imp=Math.max(imp,4+Math.abs(rh-ra)/6);tag='zebra'}
 if(typeof isCl==='function'&&isCl(f.h,f.a)&&Math.min(rh,ra)>=62){imp=Math.max(imp,5);tag='cl'}if(gh+ga>=7){imp=Math.max(imp,4);tag=tag||'chuva'}
 if(!imp)return;if(!h.co&&!a.co)imp+=3;wD();G.wq.push({d:G.day,h:f.h,a:f.a,gh,ga,lab:f.lab||'',imp,tag});if(G.wq.length>40)G.wq.splice(0,G.wq.length-40)}
function wHead(x){const H=C(x.h).n,A=C(x.a).n,w=x.gh>x.ga?H:x.ga>x.gh?A:null,l=x.gh>x.ga?A:H,s=`${H} ${x.gh} × ${x.ga} ${A}`;
 if(x.tag==='zebra')return[`Zebra! ${w} derruba o ${l}`,`${s}${x.lab?' · '+x.lab:''}. Ninguém esperava.`];
 if(x.tag==='cl')return[`${clName(x.h,x.a)}: ${w?w+' leva a melhor':'empate e provocação para todo lado'}`,`${s}${x.lab?' · '+x.lab:''}.`];
 if(x.tag==='chuva')return[`Chuva de gols: ${s}`,`${x.lab||'Jogo'} com ${x.gh+x.ga} gols.`];
 return[w?`${w} vence o duelo de gigantes contra o ${l}`:`${H} e ${A} empatam no jogo grande`,`${s}${x.lab?' · '+x.lab:''}.`]}
/* torcida nas redes */
function hand(){const sh=(C('USR').sh||'fc').toLowerCase(),fn=pick(FN).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');return pick([`@${sh}_raiz`,`@${sh}sempre`,`@torcedor${ri(10,99)}`,`@${fn}_${sh}`,`@resenha${sh}`,`@vozdaarquibancada`,`@cornetaoficial`,`@${fn}${ri(1,99)}`,`@arquibancada_${sh}`,`@${sh}dacabeça`])}
function fanPosts(f){if(G.jobless)return;const r=f.res,home=f.h==='USR',gu=home?r.gh:r.ga,go=home?r.ga:r.gh,opp=C(home?f.a:f.h).n,us=home?0:1,d=r.d||{},nt=d.nt||{},mine=((d.ap&&d.ap[us])||[]).filter(id=>nt[id]!=null).sort((a,b)=>nt[b]-nt[a]);
 const best=P(mine[0]),worst=mine.length>5?P(mine[mine.length-1]):null,o=gu>go?'V':gu<go?'D':'E',fan=fanOf(),cn=C('USR').n,tc=G.coach,fm=G.tac.f,cl=typeof fCl==='function'&&fCl(f);
 const T={V:[`QUE TIME! ${gu} a ${go} no ${opp} e vamos que vamos 🔥`,`${best?best.n+' jogou demais hoje. ':''}Esse ${fm} encaixou!`,`Ninguém segura o ${cn} 💪`,`Respeita o professor ${tc}!`,`Vitória com cara de time grande.`],
  E:[`Empate com gosto amargo... dava pra ganhar.`,`${worst?worst.n+' precisa melhorar urgente. ':''}Faltou caprichar.`,`Ponto é ponto, mas o ${fm} não tá convencendo.`,`Jogo morno. Bora corrigir pro próximo.`],
  D:[`Vergonha. Perder pro ${opp} assim não dá.`,`${worst?'Tira o '+worst.n+' do time, professor! ':''}Inaceitável.`,`${fan<35?'#Fora'+tc.split(' ')[0]+' ':''}Cadê o planejamento?`,`Esse ${fm} não funciona, ${tc}!`,`Dia triste pra quem é ${cn}.`]};
 const n=cl?3:2;const used=new Set();for(let i=0;i<n;i++){let t;do{t=pick(T[o])}while(used.has(t)&&used.size<T[o].length);used.add(t);if(cl)t=(o==='V'?'CLÁSSICO É NOSSO! ':o==='D'?'Perder clássico dói... ':'')+t;
  feed('rede',hand(),t,{lk:Math.round((40+fan*8)*(cl?3:1)*rnd(.5,1.6)*(o==='E'?.6:1)),rt:ri(2,60)})}}
/* boatos */
const RSRC=[['Jornalista da rádio',1],['Perfil de bastidores',1],['Colunista do jornal',2],['Repórter de setorista',2],['Fonte ligada à diretoria',3]];
function rumorTick(){if(G.jobless)return;const sq=squad().filter(p=>!p.loanFrom),star=sq.slice().sort((a,b)=>b.ovr-a.ovr)[R()<.6?0:ri(1,3)];
 if(star&&G.rum.length<2&&!G.rum.some(x=>x.pid===star.id)&&R()<.32){const buyers=Object.keys(G.clubs).filter(c=>c!=='USR'&&!C(c).lt&&C(c).r>=userRating()+2&&Math.abs(C(c).r-star.ovr)<10);const b=pick(buyers);if(b){const s=pick(RSRC);G.rum.push({pid:star.id,club:b,due:G.day+ri(7,21),q:s[1]});feed('boa',`${C(b).n} estaria de olho em ${star.n}`,`${s[0]} afirma que o ${C(b).n} acompanha o ${PN[star.pos].toLowerCase()} do ${C('USR').n}.`,{q:s[1]});if(R()<.5)feed('rede',hand(),`#Fica${star.n.split(' ').slice(-1)[0]} 🙏`,{lk:ri(100,900)*(1+fanOf()/50),rt:ri(10,90)})}}
 if((G.rep||0)>=30&&R()<.12){const big=Object.keys(G.clubs).filter(c=>c!=='USR'&&!C(c).lt&&C(c).r>userRating()+5);const b=pick(big);if(b){const s=pick(RSRC);feed('boa',`${C(b).n} sonda ${G.coach}`,`${s[0]} diz que o nome do técnico do ${C('USR').n} agrada à diretoria do ${C(b).n}.`,{q:s[1]})}}
 if(R()<.2){const xs=G.pl.filter(p=>p.club&&G.clubs[p.club]&&!C(p.club).lt&&p.club!=='USR'&&p.ovr>=74);const p=pick(xs),to=pick(Object.keys(G.clubs).filter(c=>c!=='USR'&&c!==(p&&p.club)&&!C(c).lt&&C(c).r>=74));if(p&&to){const s=pick(RSRC);feed('boa',`${p.n} pode trocar o ${C(p.club).n} pelo ${C(to).n}`,`${s[0]} fala em conversas avançadas.`,{q:s[1]})}}
 G.rum=G.rum.filter(x=>{if(G.day<x.due)return true;const p=P(x.pid);if(!p||p.club!=='USR')return false;
  if(R()<.35+x.q*.1){const pr=Math.round((p.val||100000)*rnd(.9,1.3)/1000)*1000;mail('Beto Schneider (diretor de futebol)',`O ${C(x.club).n} quer ${p.n}`,`O boato era verdade: chegou proposta de ${money(pr)} pelo ${PN[p.pos].toLowerCase()} ${p.n} (valor de mercado: ${money(p.val)}).`,{k:'sell',pid:p.id,price:pr,club:x.club});feed('man',`Proposta oficial do ${C(x.club).n} por ${p.n}`,'A diretoria confirma que recebeu a oferta.')}
  else feed('boa',`Esfriou: ${C(x.club).n} desiste de ${p.n}`,'A negociação não andou.',{q:1});return false})}
/* relógio do mundo: roda a cada 7 dias */
function worldTick(){wD();if(G.day-G.wT<7)return;G.wT=G.day;
 let nf=0;const q=G.wq.filter(x=>G.day-x.d<10).sort((a,b)=>b.imp-a.imp).filter(x=>!(C(x.h).co||C(x.a).co)||nf++<1).slice(0,2);for(const x of q){const [t,b]=wHead(x);feed('man',t,b,{j:pick(JRN)})}G.wq=[];
 const tx=(G.tx||[]).filter(t=>t.d>G.wTx&&t.to!=='USR'&&t.from!=='USR'&&(t.o>=70||t.fee>=5e6)).slice(0,2);for(const t of tx)feed('man',`${t.n} é o novo reforço do ${C(t.to)?C(t.to).n:'—'}`,`O ${(PN[t.pos]||'jogador').toLowerCase()} deixa o ${C(t.from)?C(t.from).n:'mercado'}${t.fee?' por '+money(t.fee):''}.`,{j:pick(JRN)});G.wTx=G.day;
 if(G.L&&G.L.A&&G.L.A.tab){const ids=G.L.A.groups[0],rk=rank(G.L.A.tab,ids),t=G.L.A.tab[rk[0]];if(t&&t.j>=3&&R()<.6)feed('man',`${C(rk[0]).n} lidera a Série A com ${t.pts} pontos`,`Depois de ${t.j} rodadas, o ${C(rk[1]).n} vem logo atrás.`,{j:pick(JRN)})}
 {const a=typeof board==='function'?board('A',1,1):[];if(a.length&&R()<.35)feed('man',`${a[0][0].n} dispara na artilharia do Brasileirão`,`São ${a[0][1]} gols pelo ${C(a[0][0].club)?C(a[0][0].club).n:'—'}.`,{j:pick(JRN)})}
 rumorTick();
 if(!G.jobless&&G.conf<25&&R()<.5)feed('man',`Pressão total sobre ${G.coach}`,`Diretoria do ${C('USR').n} já discute o futuro do técnico.`,{j:pick(JRN)})}
function wAfter(f){wD();fanPosts(f);const r=f.res,home=f.h==='USR',gu=home?r.gh:r.ga,go=home?r.ga:r.gh,opp=C(home?f.a:f.h).n,cn=C('USR').n;
 const t=gu>go?(gu-go>=3?`${cn} atropela o ${opp}`:`${cn} vence o ${opp}`):gu<go?(go-gu>=3?`${cn} é goleado pelo ${opp}`:`${cn} perde para o ${opp}`):`${cn} e ${opp} empatam`;feed('man',t,`${home?cn:opp} ${home?gu:go} × ${home?go:gu} ${home?opp:cn} · ${f.lab||''}`,{j:pick(JRN),me:1})}
/* telas */
let wf='all';
function wItem(x){const dd=`<span class="mu" style="font-size:12px">${fd(x.d)}</span>`;
 if(x.k==='rede')return`<div class="msg" style="padding:10px"><b>${esc(x.t)}</b> ${dd}<div style="margin:2px 0 4px">${esc(x.b)}</div><span class="mu" style="font-size:13px">❤ ${Math.round(x.lk||0).toLocaleString('pt-BR')} · 🔁 ${x.rt||0}</span></div>`;
 if(x.k==='boa')return`<div class="msg" style="padding:10px;border-style:dashed"><span class="pill">🗣️ Boato · confiança ${'★'.repeat(x.q||1)}${'☆'.repeat(3-(x.q||1))}</span> ${dd}<h3 style="font-size:19px;margin-top:4px">${esc(x.t)}</h3><p class="mu" style="margin:2px 0 0">${esc(x.b)}</p></div>`;
 return`<div class="msg" style="padding:10px;${x.me?'border-color:var(--ac)':''}"><span class="mu" style="font-size:12px;text-transform:uppercase;letter-spacing:.06em">📰 ${esc(x.j||'Manchete')}</span> ${dd}<h3 style="font-size:21px;margin-top:2px">${esc(x.t)}</h3><p class="mu" style="margin:2px 0 0">${esc(x.b)}</p></div>`}
V.noticias=()=>{wD();const F={all:['Tudo',()=>1],man:['Manchetes',x=>x.k==='man'],boa:['Boatos',x=>x.k==='boa'],rede:['Torcida nas redes',x=>x.k==='rede']},items=G.feed.filter(F[wf][1]).slice(0,80);
 const tr=G.feed.filter(x=>x.k==='rede'&&G.day-x.d<14).map(x=>(x.b.match(/#\w+/g)||[])).flat();const tc={};tr.forEach(h=>tc[h]=(tc[h]||0)+1);const top=Object.entries(tc).sort((a,b)=>b[1]-a[1]).slice(0,3);
 return`<div class="card"><div class="secH"><h3>📰 O mundo do futebol</h3><div class="seg">${Object.entries(F).map(([k,v])=>`<button data-wf="${k}" class="${wf===k?'on':''}">${v[0]}</button>`).join('')}</div></div>
 ${top.length?`<p class="mu" style="margin:8px 0 0;font-size:14px">Em alta: ${top.map(([h])=>`<b style="color:var(--ac)">${esc(h)}</b>`).join(' · ')}</p>`:''}
 <div class="grid" style="gap:8px;margin-top:10px">${items.map(wItem).join('')||'<p class="mu">Nada por aqui ainda. As notícias chegam conforme o calendário anda.</p>'}</div></div>`};
function wCard(){wD();const m=G.feed.find(x=>x.k==='man'&&G.day-x.d<8),p=G.feed.find(x=>x.k==='rede'&&G.day-x.d<8),b=G.feed.find(x=>x.k==='boa'&&G.day-x.d<8);if(!m&&!p&&!b)return'';
 return`<div class="card" style="margin-bottom:14px;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:12px">${[m,b,p].filter(Boolean).map(x=>`<div>${x.k==='man'?`<span class="mu" style="font-size:12px;text-transform:uppercase">📰 ${esc(x.j||'Manchete')}</span><div class="cond" style="font-size:20px">${esc(x.t)}</div>`:x.k==='boa'?`<span class="mu" style="font-size:12px">🗣️ BOATO</span><div class="cond" style="font-size:20px">${esc(x.t)}</div>`:`<span class="mu" style="font-size:12px">💬 ${esc(x.t)}</span><div>${esc(x.b)}</div>`}</div>`).join('')}<div style="align-self:center"><button class="sm" data-tab="noticias">Ver todas as notícias ▸</button></div></div>`}

function simFx(f){const r=simFx0(f);wNote(f,r);return r}
