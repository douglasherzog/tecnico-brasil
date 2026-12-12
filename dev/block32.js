/* ---------- v3.2 narração e som ---------- */
const NZS={cla:['Clássico','Narração tradicional, firme e animada.'],rad:['Rádio gaúcho','Rápido, cheio de bah e barbaridade.'],mod:['Moderno','Analítico, fala de xG e de execução.']};
const NZG={cla:['Que golaço!','É gol, é gol, é gol!','Balançou a rede!','Abre o placar a emoção!','Ela entrou! Lá onde a coruja dorme!'],rad:['Bah, que golaço, tchê!','Barbaridade! Que pintura!','Gol, gol, gol! Abre o peito, torcida!','É de lavar a alma, tchê!','Mas bah! Estufou o barbante!'],mod:['Finalização perfeita, chance clara convertida.','Gol com assinatura!','Que execução, do passe à conclusão!','Leitura de jogo impecável no lance.']};
const NZQ={cla:['Uhhh! Passou perto!','Quase! A torcida já levantava!','Que chance perdida!'],rad:['Ai, ai, ai! Tirou tinta da trave, tchê!','Bah, por um fio de cabelo!','Mas que coisa, quase o gol!'],mod:['Boa chance, alto valor de xG desperdiçado.','Pressão crescendo, a chance foi real.']};
const NZV=[['Desligada','A voz fica quieta. As frases aparecem só no texto.'],['Só gols e lances','A voz fala os gols e os lances mais importantes.'],['Tudo','A voz narra o jogo inteiro (nas velocidades mais lentas).']],NZL=[['Baixo',.55],['Médio',1],['Alto',1.5]];
function nzD(){if(!G.nar)G.nar={v:0,st:'cla',bum:1,vol:1};return G.nar}
const nzV=()=>{const n=G&&G.nar;return n?NZL[n.vol==null?1:n.vol][1]:1};
const nzOk=()=>typeof window!=='undefined'&&'speechSynthesis' in window&&typeof SpeechSynthesisUtterance!=='undefined';
function nzVoice(){if(!nzOk())return null;const vs=speechSynthesis.getVoices()||[];return vs.find(v=>/pt[-_]BR/i.test(v.lang))||vs.find(v=>/^pt/i.test(v.lang))||null}
function nzClean(t){return String(t).replace(/<[^>]+>/g,'').replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}]/gu,'').replace(/\s+/g,' ').trim()}
const NZIMP=/GOL|PÊNALTI|EXPULSO|TRAVE|DEFENDE|Fim de jogo|Bola rolando|segundo tempo|🎙️/;
function nzSpeak(t,big){const n=nzD();if(!n.v||!nzOk())return;const imp=big||NZIMP.test(t);if(n.v===1&&!imp)return;const fast=(M&&M.spd>=3)||(typeof NL!=="undefined"&&NL&&NL.spd>=2);if(fast&&!big)return;
 if(speechSynthesis.speaking||speechSynthesis.pending){if(!imp)return;if(big)speechSynthesis.cancel()}
 const txt=nzClean(t);if(!txt)return;try{const u=new SpeechSynthesisUtterance(txt),v=nzVoice();u.lang='pt-BR';if(v)u.voice=v;u.rate=(n.st==='rad'?1.25:n.st==='mod'?1:1.08)*(fast?1.2:1);u.pitch=big?1.25:1;u.volume=Math.min(1,.8*nzV());speechSynthesis.speak(u)}catch(e){}}
function nzStopV(){try{if(nzOk())speechSynthesis.cancel()}catch(e){}}
/* frases do narrador no texto da partida e na voz */
function nzAfterSay(t,g,sayF){if(!t||String(t).startsWith('🎙️'))return;const n=nzD(),st=n.st||'cla';
 if(g&&/GOL/.test(t)){const ph=R()<.7?pick(NZG[st]):'';nzSpeak((st==='rad'?'Goooooool! ':'Gooool! ')+(ph?ph+' ':'')+nzClean(t),true);if(ph)sayF(`🎙️ ${ph}`,0,1);return}
 if(/TRAVE|raspando|por cima|Quase|quase/.test(t)&&R()<.35){nzSpeak(t);sayF(`🎙️ ${pick(NZQ[st])}`,0,1);return}
 nzSpeak(t)}
/* bumbo da torcida */
let NZB=null;
function nzKick(t,v){try{const o=AC.createOscillator(),g=AC.createGain();o.frequency.setValueAtTime(115,t);o.frequency.exponentialRampToValueAtTime(42,t+.16);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.002,v),t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+.32);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+.34)}catch(e){}}
function nzStart(){nzStop();if(!AC||!nzD().bum)return;NZB=setInterval(()=>{if(!SN||!AC||!M&&!(typeof NL!=='undefined'&&NL))return;if(M&&(M.paused||M.hold>2))return;const h=M?clamp(.5+(M.pu-.5)*1.5+(M.home?.15:0),.2,1):.5,v=.11*h*nzV(),t=AC.currentTime+.05;[0,.42,.84,1.05].forEach(d=>nzKick(t+d,v))},3600)}
function nzStop(){if(NZB){clearInterval(NZB);NZB=null}}
/* telas */
function nzLbl(){const n=nzD();document.querySelectorAll('[data-a="nzv"]').forEach(b=>b.textContent=`🎙️ Narrador: ${['voz desligada','só gols','tudo'][n.v]}`)}
function nzCycle(){const n=nzD();n.v=(n.v+1)%3;if(!n.v)nzStopV();else if(!nzOk())toast('Este navegador não tem voz de narração. As frases continuam no texto.');nzLbl();save()}
function nzSet(k,v){const n=nzD();if(k==='st')n.st=v;if(k==='v'){n.v=+v;if(!n.v)nzStopV()}if(k==='vol')n.vol=+v;if(k==='bum'){n.bum=+v;if(n.bum&&SN)nzStart();else nzStop()}save();render()}
function nzTest(){const n=nzD();if(!nzOk())return toast('Este navegador não tem voz de narração.');const old=n.v;n.v=2;nzStopV();nzSpeak(`${n.st==='rad'?'Goooooool! ':'Gooool! '}${pick(NZG[n.st])}`,true);n.v=old}
function nzCard(){const n=nzD(),ok=nzOk(),vc=ok&&nzVoice();
 return`<div class="card" style="margin-bottom:14px"><h3 style="font-size:22px">🎙️ Narração e som</h3>
 <div class="mu" style="font-size:14px;margin:6px 0 4px">Estilo do narrador: <b style="color:var(--ink)">${NZS[n.st][0]}</b> · ${NZS[n.st][1]}</div><div class="btns" style="margin-top:0">${Object.entries(NZS).map(([k,x])=>`<button class="sm ${k===n.st?'on':''}" data-nz="st:${k}">${x[0]}</button>`).join('')}</div>
 <div class="mu" style="font-size:14px;margin:10px 0 4px">Voz do narrador: <b style="color:var(--ink)">${NZV[n.v][0]}</b> · ${NZV[n.v][1]}${ok?vc?'':' (sem voz em português neste aparelho: usa a voz padrão)':' Este navegador não tem voz de narração.'}</div><div class="btns" style="margin-top:0">${NZV.map((x,i)=>`<button class="sm ${i===n.v?'on':''}" data-nz="v:${i}">${x[0]}</button>`).join('')}<button class="sm" data-a="nztest">▶ Testar</button></div>
 <div class="mu" style="font-size:14px;margin:10px 0 4px">Volume dos sons</div><div class="btns" style="margin-top:0">${NZL.map((x,i)=>`<button class="sm ${i===(n.vol==null?1:n.vol)?'on':''}" data-nz="vol:${i}">${x[0]}</button>`).join('')}<button class="sm ${n.bum?'on':''}" data-nz="bum:${n.bum?0:1}">🥁 Bumbo da torcida: ${n.bum?'ligado':'desligado'}</button></div>
 <p class="mu" style="font-size:13px;margin:8px 0 0">O som da torcida liga e desliga na tela da partida. Ela canta mais alto quando o time pressiona e em casa. Tem apito no início, no intervalo, no segundo tempo, nos cartões e no fim do jogo.</p></div>`}
function say(t,g,nz){say0(t,g);if(!nz&&M)nzAfterSay(t,g,say)}
function nlSay(t,g,nz){nlSay0(t,g);if(!nz&&NL)nzAfterSay(t,g,nlSay)}
