/* ---------- v1.9: acabamento ---------- */
/* sons da torcida (Web Audio, sem arquivos) */
let AC=null,SN=null;
const sndOn=()=>!(G&&G.snd===false);
function sndStart(){if(!sndOn())return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();if(SN)return;
 const len=AC.sampleRate*2,buf=AC.createBuffer(1,len,AC.sampleRate),d=buf.getChannelData(0);let l=0;for(let i=0;i<len;i++){const w=Math.random()*2-1;l=(l+.02*w)/1.02;d[i]=l*3.5}
 const src=AC.createBufferSource();src.buffer=buf;src.loop=true;const bp=AC.createBiquadFilter();bp.type='bandpass';bp.frequency.value=520;bp.Q.value=.5;const g=AC.createGain();g.gain.value=0;
 src.connect(bp).connect(g).connect(AC.destination);src.start();g.gain.linearRampToValueAtTime(.16,AC.currentTime+1.5);SN={src,g,bp}}catch(e){SN=null}}
function sndSwell(v,dur){if(!SN)return;const t=AC.currentTime,g=SN.g.gain;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(v,t+.25);g.linearRampToValueAtTime(.16,t+dur);SN.bp.frequency.setValueAtTime(v>.5?700:520,t);SN.bp.frequency.linearRampToValueAtTime(520,t+dur)}
function sndWhistle(n){if(!AC||!SN)return;try{for(let k=0;k<n;k++){const t=AC.currentTime+k*.45,last=k===n-1,o=AC.createOscillator(),g=AC.createGain(),lfo=AC.createOscillator(),lg=AC.createGain();
 o.type='sine';o.frequency.value=2900;lfo.frequency.value=38;lg.gain.value=110;lfo.connect(lg).connect(o.frequency);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.1,t+.03);g.gain.setValueAtTime(.1,t+(last?.6:.25));g.gain.linearRampToValueAtTime(0,t+(last?.7:.3));
 o.connect(g).connect(AC.destination);o.start(t);lfo.start(t);o.stop(t+.8);lfo.stop(t+.8)}}catch(e){}}
function sndStop(){if(SN&&AC){const t=AC.currentTime,s=SN.src;SN.g.gain.cancelScheduledValues(t);SN.g.gain.setValueAtTime(SN.g.gain.value,t);SN.g.gain.linearRampToValueAtTime(0,t+.8);setTimeout(()=>{try{s.stop()}catch(e){}},1000)}SN=null}
function sndEv(t,g){if(!SN)return;const now=Date.now();if(now-(sndEv.l||0)<220)return;sndEv.l=now;
 if(g&&/GOL/.test(t))sndSwell(.8,4.5);else if(/TRAVE|DEFENDE|defesa|raspando|por cima|isola|PÊNALTI|EXPULSO/.test(t))sndSwell(.42,1.8);
 if(/Bola rolando/.test(t))sndWhistle(1);if(/Fim de jogo/.test(t))sndWhistle(3)}
function sndLbl(){const b=$('#mSnd');if(b)b.textContent=sndOn()?'🔊 Som da torcida: ligado':'🔈 Som da torcida: desligado'}
function sndToggle(){G.snd=!sndOn();if(sndOn()&&(M||NL))sndStart();else sndStop();sndLbl();save()}
/* tema claro/escuro */
function themeApply(){document.body.classList.toggle('day',localStorage.getItem('tb-theme')==='day');const b=$('#hTheme');if(b)b.textContent=document.body.classList.contains('day')?'🌙':'☀️'}
function themeToggle(){localStorage.setItem('tb-theme',document.body.classList.contains('day')?'night':'day');themeApply();toast(document.body.classList.contains('day')?'Modo dia ligado':'Modo noturno ligado')}
/* tutorial curto */
const TUT=[['Bem-vindo, professor!','Seu objetivo: levar o clube do interior até o topo. O botão <b>Continuar ▸</b> no alto avança o calendário até o próximo jogo. Em dia de jogo ele vira <b>Jogar partida ▸</b>: assista ao vivo ou veja só o resultado.'],
 ['Elenco, Base e Tática','Na aba <b>Tática</b> você escala o time e monta a prancheta: linha defensiva, pressão, amplitude, escanteios ensaiados e instruções individuais. Em <b>Base</b> ficam os garotos da peneira e os olheiros.'],
 ['Treinos e fisiologia','Em <b>Treinos</b> escolha o foco de cada setor e a intensidade. Mais abaixo, veja a carga de jogos e o risco de lesão, invista no departamento médico e ligue o rodízio automático.'],
 ['Caixa de entrada, imprensa e torcida','Propostas de jogadores, patrocínios, relatórios de olheiros e conversas com jogadores chegam na <b>Caixa de entrada</b>. Depois de jogos marcantes há coletiva. No topo da tela, acompanhe a confiança da diretoria e a torcida.'],
 ['Clube, Memória e Seleção','Em <b>Clube</b>: estádio, CT, patrocínios, troféus e vagas de emprego. Em <b>Memória</b>: linha do tempo, recordes e hall da fama. Em <b>Seleção</b>: convites e convocação. O jogo salva sozinho. O botão <b>?</b> no topo reabre este guia, e o <b>☀️</b> troca entre os modos noturno e dia.']];
function tutShow(i){i=clamp(i,0,TUT.length-1);const [h,t]=TUT[i];openModal(`<p class="mu" style="margin:0">Guia rápido · ${i+1} de ${TUT.length}</p><h2 style="font-size:30px;margin:6px 0 10px">${h}</h2><p style="font-size:17px;margin:0">${t}</p>
 <div class="btns" style="justify-content:space-between;margin-top:16px"><button class="sm" data-a="close">Fechar</button><span style="display:flex;gap:8px">${i?`<button data-tut="${i-1}">◂ Voltar</button>`:''}${i<TUT.length-1?`<button class="pri" data-tut="${i+1}">Próximo ▸</button>`:'<button class="pri" data-a="close">Começar!</button>'}</span></div>`)}
/* transmissão ao vivo das seleções */
let NL=null;
function ntLiveCard(){if(!(G.nt&&G.nt.me&&G.nt.res&&G.nt.res[0])||G.nt.res[0].seen)return'';const r=G.nt.res[0],co=G.nt.co||'BRA';
 return`<div class="card" style="margin-bottom:14px;display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap"><div><b class="cond" style="font-size:20px">${CN[co]?CN[co][1]:''} Seleção: ${esc(ntName(co))} ${r.gb} × ${r.go} ${esc(ntName(r.op))} ${CN[r.op]?CN[r.op][1]:''}</b><div class="mu" style="font-size:14px">${esc(r.lab||'Amistoso')} · ${fd(r.d)}/${r.y}</div></div><span style="display:flex;gap:8px"><button class="pri sm" data-ntlv="0">▶ Ver a transmissão</button><button class="sm" data-ntok="1">Dispensar</button></span></div>`}
function ntOppNames(op){const c=Object.values(G.clubs).find(x=>x.co===op);return Array.from({length:11},()=>c?nameFor(c.id):pname())}
function ntLive(i){const r=G.nt.res[i];if(!r)return;r.seen=1;const co=G.nt.co||'BRA',me=G.nt.conv.map(P).filter(p=>p&&!p.inj),xi=me.length>=11?bestXI(me,'4-3-3').xi.map(P).filter(Boolean):me.slice(0,11);
 const un=xi.map(p=>p.n),on=ntOppNames(r.op),ev=[],sc=(r.sc||[]).slice();const used=new Set();const mn=()=>{let m;do{m=ri(2,90)}while(used.has(m));used.add(m);return m};
 for(let k=0;k<r.gb;k++)ev.push({m:mn(),s:'u',t:'g',n:sc[k]||pick(un)});for(let k=0;k<r.go;k++)ev.push({m:mn(),s:'o',t:'g',n:pick(on)});
 for(let k=0;k<ri(7,12);k++)ev.push({m:mn(),s:R()<.5?'u':'o',t:'c'});for(let k=0;k<ri(2,5);k++)ev.push({m:mn(),s:R()<.5?'u':'o',t:'y'});for(let k=0;k<ri(6,10);k++)ev.push({m:mn(),s:R()<.5?'u':'o',t:'f'});
 ev.sort((a,b)=>a.m-b.m);const H=r.home?{n:ntName(co),f:CN[co]?CN[co][1]:'',s:'u'}:{n:ntName(r.op),f:CN[r.op]?CN[r.op][1]:'',s:'o'},A=r.home?{n:ntName(r.op),f:CN[r.op]?CN[r.op][1]:'',s:'o'}:{n:ntName(co),f:CN[co]?CN[co][1]:'',s:'u'};
 NL={r,ev,un,on,H,A,min:0,gu:0,go:0,spd:1,tm:null,bx:50,by:50};
 openModal(`<div class="sb" style="border-radius:12px"><div class="tm">${H.f} ${esc(H.n)}</div><div class="sc" id="nlS">0 × 0</div><div class="tm">${esc(A.n)} ${A.f}</div><div class="mn" id="nlM">0'</div></div>
 <p class="mu" style="margin:6px 0">${esc(r.lab||'Amistoso')} · transmissão da partida</p>
 <svg viewBox="0 0 105 68" style="width:100%;border-radius:10px;background:#1b6a3b;display:block"><rect x="2" y="2" width="101" height="64" fill="none" stroke="rgba(255,255,255,.6)" stroke-width=".5"/><line x1="52.5" y1="2" x2="52.5" y2="66" stroke="rgba(255,255,255,.6)" stroke-width=".5"/><circle cx="52.5" cy="34" r="9" fill="none" stroke="rgba(255,255,255,.6)" stroke-width=".5"/><rect x="2" y="20" width="16" height="28" fill="none" stroke="rgba(255,255,255,.6)" stroke-width=".5"/><rect x="87" y="20" width="16" height="28" fill="none" stroke="rgba(255,255,255,.6)" stroke-width=".5"/><circle id="nlB" cx="52.5" cy="34" r="1.6" fill="#fff" style="transition:cx .45s ease,cy .45s ease"/></svg>
 <div class="log" id="nlL" style="height:200px;margin-top:8px"></div>
 <div class="btns"><button class="sm" data-nls="1">1×</button><button class="sm" data-nls="3">3×</button><button class="sm" data-nls="0">Pular para o fim</button><button class="sm" id="mSnd" data-a="snd"></button><button class="sm" data-a="nlclose">Fechar</button></div>`,1);
 sndLbl();sndStart();nlSay('Bola rolando! '+esc(H.n)+' × '+esc(A.n)+'.');nlSched()}
function nlSay(t,g){if(!NL)return;const el=$('#nlL');sndEv(t,g);if(!el)return;const p=document.createElement('p');if(g)p.className='g';p.innerHTML=`<b>${NL.min}'</b>${t}`;el.prepend(p)}
function nlSched(){if(!NL)return;clearTimeout(NL.tm);if(NL.spd>0)NL.tm=setTimeout(nlTick,NL.spd===1?320:105)}
function nlTick(fast){const L=NL;if(!L)return;if(!fast&&!$('#nlS')){nlEnd(true);return}L.min++;const tmN=s=>s==='u'?ntName(G.nt.co||'BRA'):ntName(L.r.op),pl=s=>pick(s==='u'?L.un:L.on);
 for(const e of L.ev.filter(e=>e.m===L.min)){const n=e.n||pl(e.s);
  if(e.t==='g'){if(e.s==='u')L.gu++;else L.go++;L.bx=(e.s===L.H.s)?100:5;L.by=34;nlSay(`${esc(n)} ${pick(['bate cruzado e marca','sobe de cabeça e manda para a rede','recebe na área, gira e chuta. Marca','acerta um chute de fora da área'])}. GOL ${e.s==='u'?'DA SELEÇÃO':'de '+esc(tmN(e.s))}!`,1)}
  if(e.t==='c'){L.bx=(e.s===L.H.s)?92:13;L.by=ri(22,46);nlSay(`${esc(n)} ${pick(['finaliza e o goleiro defende','chuta raspando a trave','cabeceia por cima','arrisca de longe, para fora','acerta a trave! Quase o gol'])}.`)}
  if(e.t==='y')nlSay(`🟨 Cartão amarelo para ${esc(n)} (${esc(tmN(e.s))}).`);
  if(e.t==='f')nlSay(pick([`${esc(tmN(e.s))} troca passes no meio-campo.`,`Escanteio para ${esc(tmN(e.s))}.`,`${esc(n)} sofre falta perto da área.`,`A torcida canta alto.`]))}
 if(!L.ev.some(e=>e.m===L.min&&(e.t==='g'||e.t==='c'))){L.bx=clamp(L.bx+rnd(-18,18),12,93);L.by=clamp(L.by+rnd(-12,12),8,60)}
 if(L.min===45)nlSay('Fim do primeiro tempo.');
 if(!fast){const b=$('#nlB');if(b){b.setAttribute('cx',L.bx);b.setAttribute('cy',L.by)}const s=$('#nlS');if(s)s.textContent=L.H.s==='u'?`${L.gu} × ${L.go}`:`${L.go} × ${L.gu}`;const m=$('#nlM');if(m)m.textContent=L.min+"'"}
 if(L.min>=90){nlEnd();return}if(!fast)nlSched()}
function nlEnd(silent){const L=NL;if(!L)return;clearTimeout(L.tm);if(!silent){nlSay(`Fim de jogo! ${esc(L.H.n)} ${L.H.s==='u'?L.gu:L.go} × ${L.H.s==='u'?L.go:L.gu} ${esc(L.A.n)}.`);const s=$('#nlS');if(s)s.textContent=L.H.s==='u'?`${L.gu} × ${L.go}`:`${L.go} × ${L.gu}`;const m=$('#nlM');if(m)m.textContent="90'"}setTimeout(()=>{if(NL===L||silent)sndStop()},silent?0:3000);if(silent)NL=null;else L.done=1}
function nlSkip(){if(!NL)return;clearTimeout(NL.tm);NL.spd=0;while(NL&&!NL.done&&NL.min<90)nlTick(true);if(NL&&!NL.done)nlEnd()}
