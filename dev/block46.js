/* ---------- v4.6: substituição nova, atendimento à beira do campo, árbitros humanos ---------- */
const SUBG={GOL:['GOL'],ZAG:['ZAG','LAT','VOL'],LAT:['LAT','ZAG','MEI'],VOL:['VOL','MEI','ZAG'],MEI:['MEI','VOL','ATA'],ATA:['ATA','MEI']};
let SUBS={o:null,i:null,wp:null};
const subBench=()=>avail().filter(p=>!M.xi.includes(p.id)&&!(M.used||[]).includes(p.id)&&!(M.trt&&M.trt.id===p.id));
const subField=()=>{const f=M.xi.map(P).filter(Boolean);if(M.trt&&P(M.trt.id))f.push(P(M.trt.id));return f};
const fitOf=p=>Math.round(p.fit==null?100:p.fit);
function subSug(){if(!M||!M.subs)return null;const field=subField(),bench=subBench();if(!bench.length)return null;let out=null,why='',want=null;
 const inj=field.find(p=>p.inj>0)||(M.trt&&P(M.trt.id));if(inj){out=inj;why=`${inj.n} está machucado`}
 if(!out){const tired=field.filter(p=>p.pos!=='GOL').sort((a,b)=>fitOf(a)-fitOf(b))[0],yel=field.filter(p=>M.yc&&M.yc[p.id]&&p.pos!=='GOL').sort((a,b)=>fitOf(a)-fitOf(b))[0];
  if(tired&&fitOf(tired)<70){out=tired;why=`${tired.n} está cansado (${fitOf(tired)}% de fôlego)`}
  else if(yel&&M.min>=50){out=yel;why=`${yel.n} tem cartão amarelo e corre risco de ser expulso`}
  else if(M.gu<M.go&&M.min>=58){const d=field.filter(p=>['VOL','ZAG','LAT'].includes(p.pos)).sort((a,b)=>a.ovr-b.ovr)[0];if(d){out=d;want=['ATA','MEI'];why=`estamos perdendo, e trocar ${d.n} por um atacante deixa o time mais ofensivo`}}
  else if(M.gu>M.go&&M.min>=70){const a=field.filter(p=>p.pos==='ATA').sort((a,b)=>fitOf(a)-fitOf(b))[0];if(a){out=a;want=['VOL','ZAG'];why=`estamos ganhando, e mais um volante ajuda a segurar o resultado`}}
  else if(tired&&fitOf(tired)<80&&M.min>=55){out=tired;why=`${tired.n} já está perdendo o fôlego (${fitOf(tired)}%)`}}
 if(!out)return null;const tg=want||SUBG[out.pos]||[out.pos],sc=p=>p.ovr*(fitOf(p)/100)+(p.pos===out.pos?3:0);const inn=bench.filter(p=>tg.includes(p.pos)).sort((a,b)=>sc(b)-sc(a))[0]||(out.pos==='GOL'?null:bench.filter(p=>p.pos!=='GOL').sort((a,b)=>sc(b)-sc(a))[0]);
 if(!inn)return null;return{o:out.id,i:inn.id,why}}
function subRow(p,sel,attr,extra){const f=fitOf(p),fc=f>=80?'var(--ok)':f>=60?'var(--warn)':'var(--bad)';return`<button class="subp ${sel?'on':''}" ${attr}="${p.id}"><b>${esc(p.n)}</b><span>${p.pos} · ${p.ovr}${extra||''}</span><i><em style="width:${f}%;background:${fc}"></em></i></button>`}
function subModal(auto){if(!M||!M.on)return;if(SUBS.wp==null){SUBS.wp=M.paused;M.paused=true;clearTimeout(M.tm);spdUI()}const sg=subSug();if(auto&&sg&&!SUBS.o){SUBS.o=sg.o;SUBS.i=sg.i}
 const field=subField(),bench=subBench(),tag=p=>(M.yc&&M.yc[p.id]?' · 🟨':'')+(p.inj>0||(M.trt&&M.trt.id===p.id)?' · 🚑':'');
 openModal(`<h2 style="font-size:30px">🔄 Substituição <span class="mu" style="font-size:18px">· ${M.subs} troca${M.subs===1?'':'s'} restante${M.subs===1?'':'s'}</span></h2>
 ${sg?`<div class="card" style="margin:8px 0;border-color:var(--acc)"><div style="font-size:15px">🗣️ <b>Auxiliar:</b> “Professor, ${esc(sg.why)}. Sugiro tirar <b>${esc(P(sg.o).n)}</b> e colocar <b>${esc(P(sg.i).n)}</b> (${P(sg.i).pos}, ${P(sg.i).ovr}).”</div><div class="btns" style="margin-top:6px"><button class="sm pri" data-a="subsug">Fazer a troca sugerida</button></div></div>`:`<p class="mu" style="margin:6px 0">🗣️ Auxiliar: “O time está bem, professor. Se quiser mexer, escolha abaixo.”</p>`}
 <div class="subg"><div><div class="mu" style="font-size:14px;margin-bottom:4px">1. Quem sai</div>${field.map(p=>subRow(p,SUBS.o===p.id,'data-so',tag(p))).join('')}</div>
 <div><div class="mu" style="font-size:14px;margin-bottom:4px">2. Quem entra</div>${bench.length?bench.map(p=>subRow(p,SUBS.i===p.id,'data-si','')).join(''):'<p class="mu">Ninguém disponível no banco.</p>'}</div></div>
 <div class="btns"><button data-a="subx">Fechar</button><button class="pri" data-a="subok" ${SUBS.o&&SUBS.i&&M.subs?'':'disabled'}>${SUBS.o&&SUBS.i?`Confirmar: sai ${esc(P(SUBS.o).n.split(' ').slice(-1)[0])}, entra ${esc(P(SUBS.i).n.split(' ').slice(-1)[0])}`:'Escolha quem sai e quem entra'}</button></div>`,true)}
function subClose(){closeModal();const wp=SUBS.wp;SUBS={o:null,i:null,wp:null};if(!M||!M.on)return;const injP=M.xi.some(id=>id&&P(id)&&P(id).inj>0)&&M.subs>0&&subBench().length;if(!wp&&!injP||(wp&&!injP&&M.injP)){M.paused=false;M.injP=0;spdUI();sched()}}
function subDo(o,i){if(!M.subs||!o||!i)return;let k=M.xi.indexOf(o);if(k<0&&M.trt&&M.trt.id===o){k=M.trt.idx;M.trt=null}if(k<0)return;
 const pp=M.pp&&M.pp['u'+k];if(pp){(M.offs=M.offs||[]).push({x:pp.x,y:pp.y,u:1,n:k,sk:pH(o,3)%6,ph:0,t:0});const sy=pp.y<50?-1.5:101.5;M.pp['u'+k]={x:clamp(pp.x,10,90),y:sy,ph:0,st:0}}
 M.xi[k]=i;M.used=[...(M.used||[]),o];if(M.uap[o])M.uap[o].b=M.min;M.uap[i]={a:M.min,b:90};M.subs--;say(`🔄 Substituição: sai ${esc(P(o).n)}, entra ${esc(P(i).n)}.`);calcL();subUI();if(M.injP&&!M.xi.some(id=>id&&P(id)&&P(id).inj>0))M.injP=0}
/* lesão: leve (atendimento) ou grave (substituição) */
function lvInjury(fast,k,force){const grave=force?force==='g':R()<.0025*k*injMul(M.xi),light=!grave&&!fast&&M.pp&&!M.trt&&(force==='l'||R()<.003*k);if(!grave&&!light)return;const p=P(injPick(M.xi.slice(1)));if(!p||p.inj||(M.trt&&M.trt.id===p.id))return;
 if(light){const idx=M.xi.indexOf(p.id);if(idx<0)return;p.fit=Math.max(30,fitOf(p)-15);lvStretcher('u',p);M.trt={id:p.id,idx,back:M.min+ri(2,5)};M.xi[idx]=null;calcL();subUI();
  say(`🚑 ${esc(p.n)} leva uma pancada e fica no chão. Ele sai para ser atendido à beira do campo; o time fica com um a menos por alguns minutos.`,1);toast(`${p.n} está sendo atendido. Ele volta em alguns minutos, ou você pode substituí-lo.`);return}
 const tn=injSet(p);p.fit=40;say(`${esc(p.n)} sente e pede para sair: ${tn}. (${p.inj} dias fora)`,1);if(!fast&&M.pp)lvStretcher('u',p);
 if(!fast&&M.subs>0&&subBench().length){M.paused=true;M.injP=1;setTimeout(()=>{if(M&&M.on)subModal(true)},900)}}
function lvTrtBack(fast){const T=M.trt;if(!T)return;M.trt=null;if(M.xi[T.idx]!==null)return;const p=P(T.id);if(!p)return;M.xi[T.idx]=T.id;calcL();subUI();
 if(M.pp){const pp=M.pp['u'+T.idx];if(pp){pp.x=clamp(pp.x,10,90);pp.y=pp.y<50?-1.5:101.5}}if(!fast)say(`✅ Com autorização do árbitro ${esc(M.ref)}, ${esc(p.n)} volta ao campo.`)}
/* árbitros: honestidade e qualidade variáveis */
function refOf(n){G.refs=G.refs||{};if(!G.refs[n]){const r=R();G.refs[n]={h:+(r<.7?rnd(.62,1):r<.9?rnd(.35,.62):rnd(.05,.35)).toFixed(2),q:+rnd(.4,1).toFixed(2),j:0,pol:0,cd:0}}return G.refs[n]}
function refTag(r){if(!r.j)return'estreante na competição';if(r.pol/r.j>.9)return'polêmico';if(r.cd/r.j>5.5)return'rigoroso';if(r.pol/r.j<.25&&r.j>=4)return'elogiado';return'experiente'}
function lvRefInit(){const r=refOf(M.ref);M.refD=r;M.refPol=0;M.refB=null;M.refK=0;if(r.h<.45){const hb=C(M.f.h).r||60,ab=C(M.f.a).r||60,favH=R()<.6||hb>ab+6;const fav=favH?M.f.h:M.f.a;M.refB=fav==='USR'?'u':'o';M.refK=+((.45-r.h)/.45).toFixed(2)}
 calcL();const tag=refTag(r);$('#mInfo').textContent+=` (${tag})`;if(tag==='polêmico')say(`A escala de ${esc(M.ref)} preocupa: ele é conhecido por apitos polêmicos.`)}
function calcL(){calcL0();if(M&&M.refB&&M.refK){const f=.1*M.refK;if(M.refB==='u'){M.lu*=1+f;M.lo*=1-f}else{M.lu*=1-f;M.lo*=1+f}}}
const REFP={pen:['Pênalti claro em {n} e {ref} manda o jogo seguir! O VAR não chama. Revolta no {t}!','{n} é derrubado na área e {ref} dá tiro de meta. O banco do {t} explode!'],
 inv:['{ref} marca uma falta que ninguém viu a favor do {f}. Vaias no estádio.','Falta inventada a favor do {f}. Os jogadores do {t} cercam o árbitro.'],
 imp:['Gol do {t} anulado por impedimento duvidoso! O replay mostra {n} em posição legal.','{ref} anula o gol do {t} alegando falta no goleiro. Lance muito discutível.'],
 err:['{ref} erra feio e inverte uma lateral. Os dois times reclamam.','Lance confuso: {ref} marca falta e depois volta atrás. Arbitragem perdida em campo.','{ref} deixa de dar um cartão claro e perde o controle do jogo por alguns minutos.']};
function lvRefPol(){if(!M.refD||!M.pp)return false;const k=M.refK||0,q=M.refD.q;if(!(R()<.06*k+(1-q)*.025))return false;let line,st=R()<.5?'u':'o';
 if(k>0&&R()<.85){const vic=M.refB==='u'?'o':'u',fav=M.refB;const ty=pick(['pen','inv','imp']),a=scPick(vic,['ATA','MEI'],[]);line=lvF(pick(REFP[ty]),{n:a?lvN(a):'o atacante',ref:esc(M.ref),t:lvTm(vic),f:lvTm(fav)});st=vic;
  if(M.min>=80&&M.min<90&&((fav==='u'&&M.gu<=M.go)||(fav==='o'&&M.go<=M.gu))&&!M.refX){M.refX=1;M.st2+=ri(2,4);M.tot=90+M.st1+M.st2;setTimeout(()=>{if(M&&M.on)say(`⏱️ ${esc(M.ref)} sinaliza um acréscimo muito longo, para revolta do ${lvTm(vic)}.`)},1500)}}
 else line=lvF(pick(REFP.err),{ref:esc(M.ref)});M.refPol++;
 const ks=scOut(st).slice(0,3),bub={};ks.forEach(x=>bub[scK(st,x.i)]=pick(BUB));const rf=M.ref2||{x:50,y:50},lay={};ks.forEach(x=>lay[scK(st,x.i)]={x:rf.x+rnd(-2,2),y:rf.y+rnd(-2,2),v:24});
 lvQ([{x:clamp(rf.x,5,95),y:clamp(rf.y,5,95),d:1.8,lay,bub,txt:line,g:1,lbl:'POLÊMICA!'},{x:clamp(rf.x,5,95),y:clamp(rf.y,5,95),d:1,txt:R()<.4?`O técnico reclama na beira do campo.`:null},{lay:null,d:.05}]);return true}
function lvRefEnd(){if(!M||!M.refD||M.refDone)return;M.refDone=1;const r=M.refD;r.j++;r.pol+=M.refPol||0;r.cd+=M.ev.filter(e=>e.t==='y'||e.t==='r').length;
 if(M.refK>.5&&M.refPol>=1&&R()<.18){news(`Escândalo na arbitragem: ${M.ref} é afastado`,`Depois de denúncias e análise das imagens, a comissão de arbitragem afastou ${M.ref}, que vai ser investigado por possível manipulação de resultados.`);r.h=Math.min(1,r.h+.4);r.pol+=3}
 else if(M.refB==='o'&&M.refPol>=2&&M.go>=M.gu)mail('Diretoria','Reclamação contra a arbitragem',`A diretoria ficou revoltada com a arbitragem de ${esc(M.ref)} e vai entrar com uma representação na federação.`)}
