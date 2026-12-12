/* ---------- v1.1: partida ao vivo com lances detalhados ---------- */
const LVREF='Anderson Daronco|Raphael Claus|Wilton Pereira Sampaio|Ramon Abatti Abel|Bruno Arleu de Araújo|Rafael Rodrigo Klein|Flávio Rodrigues de Souza|Savio Pereira Sampaio|Paulo César Zanovelli|Matheus Candançan|Yuri Elino Ferreira|Davi de Oliveira Lacerda'.split('|');
const LVT={
 build:['{a} sai jogando com {b}, que gira e acha {c}.','{a} toca curto para {b}; a bola chega a {c} pela intermediária.','Troca de passes envolvente: {a}, {b}, {c}...','{a} lança longo para {c}, que domina no peito.','{b} recebe de {a} e conduz pelo meio, procurando {c}.','{a} inverte o jogo para {c}, que avança pela ponta.','{b} rouba a bola no meio e já acha {c}.','Contra-ataque! {b} puxa em velocidade e serve {c}.'],
 build2:['{a} toca para {c}.','{a} lança {c} em profundidade.','{a} acha {c} entre as linhas.','{a} cruza de longe procurando {c}.','{c} recebe de {a} e parte para cima.'],
 g_cab:['{a} cruza na medida e {n} sobe mais que todo mundo: GOOOL!','Escanteio, {a} levanta na área e {n} testa firme pro fundo da rede! GOL!','{a} manda na segunda trave, {n} cabeceia no contrapé do goleiro. GOL!'],
 g_chu:['{n} ajeita e solta a bomba da entrada da área. GOLAÇO!','{n} bate colocado, no ângulo! {k} só olha. GOL!','{n} limpa a marcação e chuta rasteiro, no cantinho. GOL!','{n} arrisca de longe, a bola desvia e engana {k}. GOL!'],
 g_enf:['{a} enfia a bola, {n} sai na cara de {k} e toca por cobertura. GOOOL!','{n} recebe de {a} nas costas da zaga, dribla {k} e empurra pro gol vazio. GOL!','Tabela entre {a} e {n}, que fica livre e bate cruzado. GOL!'],
 g_reb:['{n} chuta, {k} rebate e {n} aproveita o rebote. GOL!','Bate e rebate na área, a bola sobra para {n}, que não perdoa. GOL!'],
 g_fk:['Falta na entrada da área. {n} cobra por cima da barreira, no ângulo! GOLAÇO DE FALTA!','{n} cobra a falta com efeito, a bola beija a trave e entra! GOL!'],
 c_def:['{n} bate forte e {k} faz grande defesa, espalmando para escanteio!','{n} cabeceia no canto e {k} voa para salvar!','{k} sai nos pés de {n} e evita o gol!','Chute colocado de {n}... {k} encaixa firme.'],
 c_fora:['{n} arrisca de fora da área... por cima do travessão.','{n} bate cruzado e a bola sai raspando a trave.','{n} cabeceia sozinho, mas manda para fora!','{n} pega mal na bola e isola.'],
 c_trave:['NA TRAVE! {n} acerta o poste e a bola volta para o campo!','{n} bate de primeira e acerta o travessão! Quase!','Que azar! {n} carimba a trave de {k}.'],
 c_blq:['{n} prepara o chute, mas {d} se atira na frente e bloqueia.','{d} trava o chute de {n} na hora certa.','{n} tenta o drible e {d} desarma com categoria.'],
 dri:['{n} dá uma caneta em {d} e a torcida vai ao delírio.','{n} passa por {d} com um elástico.','{d} dá um carrinho limpo e desarma {n}.','{n} protege a bola e cava a lateral.','{d} intercepta o passe de {n} e sai jogando.'],
 fal:['Falta de {d} em {n} no meio-campo.','{d} chega atrasado e derruba {n}. O árbitro marca falta.','{n} sofre falta de {d} perto da lateral.','Falta dura de {d}; {n} fica caído e recebe atendimento.'],
 imp:['{n} sai em velocidade, mas o assistente levanta a bandeira: impedimento.','Lançamento para {n}, impedido por meio corpo.','Impedimento de {n}. O ataque do {t} para ali.'],
 esc:['Escanteio para o {t}. {a} cobra e a zaga afasta.','{a} cobra escanteio fechado e {k} soca para longe.','Escanteio curto do {t}; a jogada não rende.'],
 tor:['A torcida do {h} canta alto: o estádio está pulsando.','Vaias da arquibancada a cada toque do {v}.','Ola na arquibancada!','A torcida grita o nome de {n}.','Silêncio no estádio depois do susto.','Bandeirão enorme na arquibancada do {h}.'],
 cal:['Jogo truncado no meio-campo.','{t} troca passes com paciência, esperando o espaço.','{t} pressiona a saída de bola.','Bola longa, ninguém alcança. Tiro de meta.','O ritmo cai um pouco; os dois times se estudam.','{k} demora para repor a bola e ouve reclamações.']};
const lvF=(s,o)=>s.replace(/\{(\w)\}/g,(m,k)=>o[k]!=null?o[k]:m);
function lvSide(s){return s==='u'?M.xi.map((id,i)=>id&&P(id)?{p:P(id),i}:null).filter(Boolean):M.oxi.map((id,i)=>P(id)?{p:P(id),i}:null).filter(Boolean)}
const lvBy=(s,ps)=>{const L=lvSide(s),f=L.filter(x=>ps.includes(x.p.pos));return f.length?f:L.filter(x=>x.p.pos!=='GOL').concat(L).slice(0,Math.max(1,L.length))};
const lvGK=s=>lvSide(s).find(x=>x.p.pos==='GOL')||lvSide(s)[0];
const lvOf=(s,id)=>lvSide(s).find(x=>x.p.id===id)||null;
const lvN=x=>x?esc(x.p.n):'';
const lvTm=s=>esc(C(s==='u'?'USR':M.opp).n);
function lvWeather(){const co=C(M.f.h).co||'BRA',m=mon(G.day),south=['BRA','ARG','URU','PAR','CHI','BOL','PER','RSA','AUS','NZL'].includes(co)||CONF[co]==='S',cold=south?[6,7,8].includes(m):[12,1,2].includes(m),hot=south?[12,1,2].includes(m):[6,7,8].includes(m);
 const rain=R()<(cold?.18:.25),night=R()<.62,t=Math.round(cold?rnd(4,14):hot?rnd(25,34):rnd(15,24));return{rain,night,t,txt:`${night?'Noite':'Tarde'} de ${rain?'chuva':t>=28?'calor forte':t<=10?'frio':'tempo firme'}, ${t}°C`}}
function lvPre(){const h=C(M.f.h),r=h.r||60;M.tk=0;M.st1=ri(1,4);M.st2=ri(2,6);M.tot=90+M.st1+M.st2;M.q=[];M.hold=0;M.ex=0;M.pu=.5;M.cc=0;
 {const st=$('#mStats'),sd=document.querySelector('.mside'),lc=document.querySelector('.mbody>div');if(st&&sd&&lc){if(innerWidth<=860)sd.appendChild(st);else lc.appendChild(st)}}M.S={ps:[0,0],sh:[0,0],ot:[0,0],xg:[0,0],co:[0,0],fo:[0,0],of:[0,0],sv:[0,0]};M.wx=lvWeather();M.ref=pick(LVREF);
 const cap=Math.round(clamp((r-42)*1500,2500,78000)),pub=Math.round(cap*clamp(.55+(G.conf||50)/250+(M.f.fin?.3:0)+rnd(-.1,.1),.3,1));M.pub=pub;
 $('#mInfo').textContent+=` · ${M.wx.txt} · público: ${pub.toLocaleString('pt-BR')} · árbitro: ${M.ref}`;
 say(`Estádio do ${esc(h.n)}: ${M.wx.txt[0].toLowerCase()+M.wx.txt.slice(1)}, ${pub.toLocaleString('pt-BR')} torcedores. Árbitro: ${esc(M.ref)}.`);
 const ka=lvSide('u').slice().sort((a,b)=>b.p.ovr-a.p.ovr)[0],ko=lvSide('o').slice().sort((a,b)=>b.p.ovr-a.p.ovr)[0];
 if(ka&&ko)say(`Destaques: ${lvN(ka)} pelo ${lvTm('u')} e ${lvN(ko)} pelo ${lvTm('o')}.`);lvStats()}
const lvLab=()=>M.ex?`${M.min}+${M.ex}'`:`${M.min}'`;
/* fila de lances animados no campinho */
function lvB(o){M.q.push(o);M.hold+=(o.d||.3)}
function lvPath(s,seq,txt){seq.forEach((x,k)=>lvB({s,i:x.i,nm:x.p.n,d:.34,txt:k===0?txt:null}))}
function lvShot(s,kind,line,g,fx){const X=s==='u'?100:0,y=kind==='trave'?(R()<.5?44.5:55.5):kind==='fora'?(R()<.5?rnd(36,42):rnd(58,64)):kind==='def'?rnd(46,54):rnd(45,55),x=kind==='fora'?(s==='u'?103:-3):kind==='def'||kind==='blq'?(s==='u'?95:5):X+(s==='u'?1:-1);
 lvB({x,y,d:kind==='gol'?.5:.45,sp:14,txt:line,g,fx});if(kind==='trave')lvB({x:s==='u'?88:12,y:rnd(35,65),d:.4,sp:10})}
function lvSf(){return M.spd===3?2.4:M.spd===2?1.6:1}
function lvBuild(s,end){const n=ri(1,3),seq=[];let c=pick(lvBy(s,['ZAG','LAT','VOL']));seq.push(c);for(let k=0;k<n;k++){const nx=pick(lvBy(s,k<n-1?['VOL','MEI','LAT']:['MEI','ATA','LAT']).filter(x=>!seq.includes(x)))||c;seq.push(nx);c=nx}
 if(end&&!seq.includes(end))seq.push(end);return seq}
function lvBuildTxt(seq){const a=seq[0],c=seq[seq.length-1],b=seq[1];if(seq.length<3||!b||b===c||a===c)return lvF(pick(LVT.build2),{a:lvN(a),c:lvN(c)});return lvF(pick(LVT.build),{a:lvN(a),b:lvN(b),c:lvN(c)})}
function lvGoal(s,p,a,fast){/* gol já decidido pelo motor; aqui só o lance */const sh=lvOf(s,p.id)||{p,i:-1},as=a?lvOf(s,a.id):null,k=lvGK(s==='u'?'o':'u'),df=pick(lvBy(s==='u'?'o':'u',['ZAG','VOL','LAT']));
 const pen=R()<.09,fk=!pen&&['MEI','ATA'].includes(p.pos)&&R()<.05,kind=pen?'pen':fk?'fk':as&&['LAT','MEI'].includes(as.p.pos)&&R()<.45||p.pos==='ZAG'?'cab':R()<.3?'enf':R()<.15?'reb':'chu';
 const xg={pen:.78,fk:.08,cab:.3,enf:.45,reb:.5,chu:.2}[kind],si=s==='u'?0:1;M.S.sh[si]++;M.S.ot[si]++;M.S.xg[si]+=xg;if(kind==='reb'){M.S.sh[si]++;M.S.ot[si]++;M.S.sv[1-si]++}
 const o={n:lvN(sh),a:lvN(as)||lvN(pick(lvBy(s,['MEI','LAT']))),k:lvN(k),d:lvN(df)};let lines=[];
 if(pen){M.S.fo[1-si]++;lines.push(`PÊNALTI! ${o.d} derruba ${o.n} dentro da área.`);if(R()<.5)lines.push(`O VAR revisa o lance... ${esc(M.ref)} vai ao monitor e confirma o pênalti.`);lines.push(`${o.n} bate ${pick(['no canto esquerdo','no canto direito','no meio, com categoria','forte, no alto'])}, ${o.k} vai no outro canto. GOL!`)}
 else{const seq=lvBuild(s,sh.i>-1?sh:null);if(!fast)lvPath(s,seq.slice(0,-1),lvBuildTxt(seq));lines.push(lvF(pick(LVT['g_'+kind]),o))}
 if(R()<.06){lines.push(`O VAR checa um possível impedimento... gol confirmado!`)}
 return{lines,kind,sh,as:pen?null:a}}
function lvChance(s,fast){const si=s==='u'?0:1,att=s==='u'?wpick(lvSide('u').map(x=>x.p),gW):wpick(oPl(),gW),sh=att?lvOf(s,att.id):null;if(!sh)return;
 const k=lvGK(s==='u'?'o':'u'),df=pick(lvBy(s==='u'?'o':'u',['ZAG','VOL','LAT'])),o={n:lvN(sh),k:lvN(k),d:lvN(df),t:lvTm(s),a:lvN(pick(lvBy(s,['MEI','LAT'])))};
 const r=R();let kind=r<.32?'def':r<.62?'fora':r<.72?'trave':r<.92?'blq':r<.965?'var':'penP';
 const xg={def:.2,fora:.1,trave:.22,blq:.08,var:.3,penP:.76}[kind];M.S.sh[si]++;M.S.xg[si]+=xg;if(kind==='def'||kind==='penP'){M.S.ot[si]++;M.S.sv[1-si]++}
 let line;if(kind==='var')line=`${o.n} recebe em profundidade e marca... mas o VAR anula por impedimento!`;
 else if(kind==='penP'){M.S.fo[1-si]++;line=`Pênalti para o ${o.t}! ${o.n} bate e ${o.k} DEFENDE! Que defesa!`}
 else line=lvF(pick(LVT['c_'+(kind==='def'?'def':kind==='fora'?'fora':kind==='trave'?'trave':'blq')]),o);
 const corner=kind==='def'&&R()<.5||kind==='blq'&&R()<.4;if(corner)M.S.co[si]++;
 if(fast){M.log.push(line);return}
 const seq=lvBuild(s,sh);lvPath(s,seq.slice(0,-1),lvBuildTxt(seq));lvShot(s,kind==='var'?'gol':kind==='penP'?'def':kind,line,kind==='trave'||kind==='penP'||kind==='var');
 if(corner)lvB({x:s==='u'?100:0,y:R()<.5?0:100,d:.5,txt:`Escanteio para o ${o.t}.`})}
function lvFiller(fast){const s=R()<M.pu?'u':'o',t=s==='u'?'o':'u',si=s==='u'?0:1,a=pick(lvBy(s,['MEI','ATA','LAT','VOL'])),d=pick(lvBy(t,['ZAG','VOL','LAT'])),o={n:lvN(a),d:lvN(d),t:lvTm(s),k:lvN(lvGK(t)),a:lvN(a),h:esc(C(M.f.h).n),v:esc(C(M.f.a).n)};
 const r=R();let line,b=null;
 if(r<.3){M.S.fo[1-si]++;line=lvF(pick(LVT.fal),o);b={s,i:a&&a.i}}
 else if(r<.37){M.S.of[si]++;line=lvF(pick(LVT.imp),o);b={s,i:a&&a.i}}
 else if(r<.5){line=lvF(pick(LVT.dri),o);b={s,i:a&&a.i}}
 else if(r<.62){M.S.co[si]++;line=lvF(pick(LVT.esc),o);b={x:s==='u'?100:0,y:R()<.5?0:100}}
 else if(r<.82){const sh=lvBy(s,['MEI','ATA','VOL','LAT']).filter(x=>x!==a);const x=pick(sh)||a;M.S.sh[si]++;M.S.xg[si]+=.05;const bl=R()<.45;line=lvF(pick(bl?LVT.c_blq:LVT.c_fora),Object.assign({},o,{n:lvN(x)}));if(fast)return;if(x){lvB({s,i:x.i,nm:x.p.n,d:.35,txt:line});lvShot(s,bl?'blq':'fora',null,0)}else say(line);return}
 else if(r<.9)line=lvF(pick(LVT.tor),Object.assign({},o,{n:lvN(pick(lvSide(M.home?'u':'o')))}));
 else line=lvF(pick(LVT.cal),o);
 if(fast)return;if(b&&a)lvB({s:b.s,i:b.i,x:b.x,y:b.y,nm:a.p.n,d:.5,txt:line});else if(b)lvB({x:b.x,y:b.y,d:.5,txt:line});else say(line)}
function lvCoach(){/* comentários do auxiliar técnico */const d=M.gu-M.go,m=M.min,si=0,os=M.S.sh[1],us=M.S.sh[0];if(M.cc>=4||R()>.5)return;let t=null;
 if(m>=25&&m<35&&os>=us+4)t='O adversário está chegando muito. Que tal fechar mais o time?';
 else if(m>=60&&m<75&&d<0&&M.st!=2)t=`Estamos perdendo. Se quiser arriscar, a postura ofensiva pode abrir o jogo.`;
 else if(m>=70&&m<85&&d>0&&M.st==2)t='Estamos na frente. Talvez valha segurar o resultado com a postura equilibrada.';
 else if(m>=55&&m<70&&M.subs>=4){const c=lvSide('u').filter(x=>x.p.pos!=='GOL').sort((a,b)=>a.p.fit-b.p.fit)[0];if(c&&c.p.fit<80)t=`${esc(c.p.n)} está cansado, professor. Tem gente boa no banco.`}
 else if(m>=35&&m<45&&M.S.xg[0]>M.S.xg[1]+.8&&d<=0)t='Estamos criando mais, o gol vai sair. Paciência.';
 if(t){M.cc++;M.lastCC=m;say(`🗣️ Auxiliar: “${t}”`)}}
function lvStats(){const el=$('#mStats');if(!el||!M||!M.S)return;el.innerHTML=lvStatsHTML()}
function lvStatsHTML(){const S=M.S,h=M.home?0:1,a=1-h,ps=S.ps[0]+S.ps[1]||1,yc=s=>M.ev.filter(e=>e.t!=='g'&&e.s===s).length;
 const row=(l,x,y,f)=>{const tt=(+x)+(+y)||1,p=Math.round(100*(+x)/tt);return`<div class="lvr"><b>${f?f(x):x}</b><span>${l}</span><b>${f?f(y):y}</b><i><em style="width:${p}%"></em></i></div>`};
 return`<div class="lvs">${row('Posse de bola',Math.round(100*S.ps[h]/ps),Math.round(100*S.ps[a]/ps),v=>v+'%')}${row('Finalizações',S.sh[h],S.sh[a])}${row('No gol',S.ot[h],S.ot[a])}${row('Gols esperados (xG)',S.xg[h].toFixed(2),S.xg[a].toFixed(2))}${row('Escanteios',S.co[h],S.co[a])}${row('Faltas',S.fo[h],S.fo[a])}${row('Impedimentos',S.of[h],S.of[a])}${row('Defesas do goleiro',S.sv[h],S.sv[a])}${row('Cartões',yc(0),yc(1))}</div>`}
function stepMin(fast){M.tk++;const t=M.tk;if(t<=45){M.min=t;M.ex=0}else if(t<=45+M.st1){M.min=45;M.ex=t-45}else if(t<=90+M.st1){M.min=t-M.st1;M.ex=0}else{M.min=90;M.ex=t-90-M.st1}
 const u=C('USR').n,o=C(M.opp).n,us=M.home?0:1,k=90/M.tot;
 M.pu=clamp(.5+(M.ru-M.ro)*.012+(M.st==2?.04:M.st==0?-.05:0)+(M.gu<M.go?.03:M.gu>M.go?-.03:0)+rnd(-.08,.08),.25,.75);M.S.ps[0]+=M.pu;M.S.ps[1]+=1-M.pu;
 if(t===46+M.st1&&!fast)say('Começa o segundo tempo!');
 if(t===45&&!fast)say(`Placa levantada: mais ${M.st1} minuto${M.st1>1?'s':''} de acréscimo.`);if(t===90+M.st1&&!fast)say(`Acréscimos: mais ${M.st2} minutos.`);
 if(R()<M.lu*k/90*90/90){M.gu++;const ps=M.xi.map(P).filter(Boolean),p=scorer(),a0=assist(ps,p),G1=lvGoal('u',p,a0,fast),a=G1.as;M.ev.push({s:us,t:'g',p:p.id,as:a?a.id:0,m:M.min});M.sc.push(`${p.n} ${lvLab()}`);
  lvGoalOut('u',p.n,G1.lines,fast)}
 else if(R()<M.lo*k/90*90/90){M.go++;const ps=oPl(),p=wpick(ps,gW),a0=p&&assist(ps,p);if(p){const G1=lvGoal('o',p,a0,fast),a=G1.as;M.ev.push({s:1-us,t:'g',p:p.id,as:a?a.id:0,m:M.min});lvGoalOut('o',p.n,G1.lines.map(l=>l+` (${esc(o)})`),fast)}else lvGoalOut('o',o,[`GOL do ${esc(o)}!`],fast)}
 else if(R()<M.lu*k/90*2.6)lvChance('u',fast);
 else if(R()<M.lo*k/90*2.6)lvChance('o',fast);
 else if(R()<.55)lvFiller(fast);
 if(R()<.042*k){const mine=R()<.5,ps=mine?M.xi.map(P).filter(Boolean):oPl(),p=ps.length?wpick(ps,q=>CW[q.pos]):null;if(p){const vs=pick(lvSide(mine?'o':'u'));M.S.fo[mine?0:1]++;if(!fast)say(`${esc(p.n)} chega forte em ${vs?lvN(vs):'adversário'}. ${esc(M.ref)} para o jogo...`);card(mine,p)}}
 if(R()<.0025*k){const p=P(pick(M.xi.slice(1)));if(p&&!p.inj){p.inj=ri(5,30);p.fit=40;say(`${esc(p.n)} sente a coxa e pede para sair! (${p.inj} dias fora)`,1);if(!fast&&M.subs>0){M.paused=true;toast('Jogador machucado: faça a substituição')}}}
 for(const s of M.osub)if(s.m===M.min&&!s.done&&!M.ex){s.done=1;const out=pick(M.oxi.filter(id=>P(id).pos!=='GOL'));if(out&&P(s.id)){M.oxi[M.oxi.indexOf(out)]=s.id;M.oap[out].b=M.min;M.oap[s.id]={a:M.min,b:90};if(!fast)say(`Substituição no ${esc(o)}: sai ${esc(P(out).n)}, entra ${esc(P(s.id).n)}.`)}}
 if(!fast){lvCoach();lvStats()}
 $('#mS').textContent=`${M.home?M.gu:M.go} × ${M.home?M.go:M.gu}`;$('#mM').textContent=lvLab()}
function lvGoalOut(s,name,lines,fast){if(fast){lines.forEach(l=>M.log.push(l));return}
 const last=lines.pop();lines.forEach((l,i)=>lvB({x:s==='u'?88:12,y:50,d:.9,txt:l,g:i===0&&/PÊNALTI/.test(l)}));
 const path=M.q.filter(b=>b.i!=null).map(b=>Object.assign({},b,{txt:null,st:0,rep:1,d:.42}));
 lvShot(s,'gol',last,1,()=>goalFx(s,name));lvB({x:s==='u'?101:-1,y:50,d:1.5});
 if(M.spd<3&&path.length){path[0].jump=1;path.forEach(b=>lvB(b));lvB({x:s==='u'?101:-1,y:50,rep:1,d:.6,sp:14})}}
function tick(){if(!M)return;stepMin(false);const w=Math.round((M.hold||0)/lvSf()*1000);M.hold=0;
 const ht=M.tk===45+M.st1&&!M.ht,end=M.tk>=M.tot;
 if(ht){M.ht=true;M.paused=true;setTimeout(()=>{if(M&&M.on){M.q=[];halftime()}},w);return}
 if(end){setTimeout(()=>{if(M&&M.on){M.q=[];endMatch()}},w);return}
 clearTimeout(M.tm);if(!M.on||M.paused)return;M.tm=setTimeout(tick,([650,300,110][M.spd-1]||650)+w)}
function mBeat(pts,d){const q=M.q;if(!q||!q.length)return false;const b=q[0];
 let tx=b.x,ty=b.y;if(b.i!=null){const p=pts.find(p=>p.u===(b.s==='u'?1:0)&&p.n===b.i);if(p){tx=p.x;ty=p.y;M.car=p;M.carN=b.nm||''}}else{M.car=null;M.carN=''}
 if(!b.st){b.st=1;b.t=0;if(b.txt)say(b.txt,b.g);if(b.fx)b.fx();if(b.s)M.pos=b.s;if(b.jump&&tx!=null){M.ball.x=tx;M.ball.y=ty}}
 b.t+=d*lvSf();if(tx!=null){M.ball.tx=tx;M.ball.ty=ty}M.bsp=b.sp||9;M.rep=!!b.rep;if(b.t>=b.d){q.shift();if(!q.length){M.bsp=6;M.carN='';M.rep=false}}return true}
function mOverlay(px,py,W,Hh){if(M.carN&&M.car){const X=px(M.car.x),Y=py(M.car.y)-Math.max(12,W*.024);ctx.font=`700 ${Math.max(11,Math.round(W*.022))}px "Barlow Condensed"`;ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='rgba(0,0,0,.75)';ctx.fillStyle='#fff';const n=M.carN.split(' ').slice(-1)[0];ctx.strokeText(n,X,Y);ctx.fillText(n,X,Y)}
 if(M.rep){ctx.fillStyle='rgba(0,0,0,.55)';ctx.fillRect(10,10,96,26);ctx.fillStyle='#ffd35a';ctx.font='700 16px "Barlow Condensed"';ctx.textAlign='left';ctx.fillText('▶ REPLAY',18,29)}
 if(M.wx&&M.wx.rain){ctx.strokeStyle='rgba(200,220,255,.25)';ctx.lineWidth=1;ctx.beginPath();const t=performance.now()/400;for(let i=0;i<40;i++){const x=((i*97+t*60)%W),y=((i*53+t*180)%Hh);ctx.moveTo(x,y);ctx.lineTo(x-3,y+9)}ctx.stroke()}}
