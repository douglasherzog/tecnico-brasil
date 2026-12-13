/* ===== v4.9: narração mais viva e efeitos sonoros de estádio ===== */
/* ---- importância do jogo: clássico, decisão, casa cheia ---- */
function mBig(){if(!M||!M.f)return 0;let b=0;if(M.clT)b+=1;if(/Final|Semifinal|Quartas|Playoff|Copa do Mundo|Libertadores/i.test(String(M.f.lab||'')))b+=1;if(M.min>=80&&Math.abs(M.gu-M.go)<=1)b+=.5;return Math.min(2,b)}
const sfxV=()=>(sndOn()&&AC&&SN)?nzV():0;
/* ruído reaproveitado */
let SFXN=null;function sfxNoise(){if(SFXN||!AC)return SFXN;const len=AC.sampleRate*2,b=AC.createBuffer(1,len,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<len;i++)d[i]=Math.random()*2-1;SFXN=b;return b}
function sfxNz(t,dur,{type='bandpass',f=1000,f2=null,q=1,v=.2,a=.01,r=null}={}){const s=AC.createBufferSource();s.buffer=sfxNoise();s.loop=true;const fl=AC.createBiquadFilter();fl.type=type;fl.frequency.setValueAtTime(f,t);if(f2)fl.frequency.exponentialRampToValueAtTime(f2,t+dur);fl.Q.value=q;const g=AC.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,v),t+a);g.gain.exponentialRampToValueAtTime(.0001,t+(r||dur));s.connect(fl).connect(g).connect(AC.destination);s.start(t,Math.random());s.stop(t+(r||dur)+.05);return g}
function sfxOsc(t,dur,{type='sine',f=440,f2=null,v=.1,a=.01,det=0}={}){const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);o.detune.value=det;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.0002,v),t+a);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+dur+.05);return o}
/* foguete: assobio subindo, estouro e estalinhos */
function sfxRocket(delay=0){const V=sfxV();if(!V)return;const t=AC.currentTime+delay,up=rnd(.9,1.4);sfxNz(t,up,{f:900,f2:3200,q:6,v:.05*V,a:.05});sfxOsc(t,up,{f:1200,f2:2600,v:.018*V,a:.1});
 sfxNz(t+up,1.2,{type:'lowpass',f:900,f2:120,q:.7,v:.5*V,a:.005,r:1.1});for(let i=0;i<10;i++)sfxNz(t+up+.25+Math.random()*.9,.05,{type:'highpass',f:2500,q:.5,v:.12*V*Math.random(),a:.002})}
/* bomba na arquibancada */
function sfxBomb(delay=0){const V=sfxV();if(!V)return;const t=AC.currentTime+delay;sfxNz(t,.9,{type:'lowpass',f:600,f2:60,q:.8,v:.6*V,a:.004,r:.85});sfxOsc(t,.4,{f:70,f2:35,v:.25*V,a:.004})}
/* assovios da torcida (vaia de assovio) */
function sfxWhistles(n=8,dur=2.2){const V=sfxV();if(!V)return;const t0=AC.currentTime;for(let i=0;i<n;i++){const t=t0+Math.random()*.6,f=rnd(1700,3300),d=rnd(.5,dur);const o=sfxOsc(t,d,{f,f2:f*rnd(.8,1.25),v:.022*V,a:.06});const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=rnd(5,9);lg.gain.value=rnd(20,60);l.connect(lg).connect(o.frequency);l.start(t);l.stop(t+d)}}
/* vaia grave */
function sfxBoo(dur=2.4){const V=sfxV();if(!V)return;const t=AC.currentTime;sfxNz(t,dur,{f:320,f2:260,q:3,v:.22*V,a:.35});sfxNz(t,dur,{f:620,f2:520,q:4,v:.08*V,a:.4})}
/* "uhhh" de quase gol */
function sfxOoh(){const V=sfxV();if(!V)return;const t=AC.currentTime;sfxNz(t,1.8,{f:700,f2:330,q:2.5,v:.3*V,a:.12});sfxNz(t,1.8,{f:1300,f2:700,q:3,v:.08*V,a:.15})}
/* palmas */
function sfxClap(dur=2){const V=sfxV();if(!V)return;const t0=AC.currentTime,n=Math.round(dur*45);for(let i=0;i<n;i++)sfxNz(t0+Math.random()*dur,.06,{type:'bandpass',f:rnd(1200,2400),q:1.2,v:.05*V*Math.random()+.01*V,a:.002})}
/* corneta / buzina de ar */
function sfxHorn(delay=0){const V=sfxV();if(!V)return;const t=AC.currentTime+delay,d=rnd(.7,1.5),f=rnd(220,300);for(const det of[-12,0,9]){const o=sfxOsc(t,d,{type:'sawtooth',f,v:.035*V,a:.04,det})}sfxNz(t,d,{type:'lowpass',f:1800,q:.5,v:.01*V,a:.04})}
/* trave */
function sfxPost(){const V=sfxV();if(!V)return;const t=AC.currentTime;[880,1330,2210].forEach((f,i)=>sfxOsc(t,1.1-i*.25,{f,v:(.09-i*.025)*V,a:.002}))}
/* rede balançando */
function sfxNet(){const V=sfxV();if(!V)return;const t=AC.currentTime;sfxNz(t,.5,{type:'highpass',f:1800,f2:900,q:.6,v:.12*V,a:.01})}
/* canto da torcida: "ô-ô-ô" em coro, no ritmo do bumbo */
const CHANT=[[0,.32,1],[.42,.32,1],[.84,.5,1.12],[1.5,.28,1],[1.84,.28,.94],[2.2,.7,1]];
function sfxChant(rep=2,v0=1){const V=sfxV();if(!V)return;const t0=AC.currentTime+.05,base=rnd(190,230);for(let r=0;r<rep;r++)for(const [d,l,m] of CHANT){const t=t0+r*3+d;for(let k=0;k<5;k++){const o=AC.createOscillator(),f1=AC.createBiquadFilter(),f2=AC.createBiquadFilter(),g=AC.createGain(),mix=AC.createGain();o.type='sawtooth';o.frequency.value=base*m*(k%2?2:1)*rnd(.985,1.015);
  f1.type='bandpass';f1.frequency.value=730;f1.Q.value=6;f2.type='bandpass';f2.frequency.value=1090;f2.Q.value=7;o.connect(f1);o.connect(f2);f1.connect(mix);f2.connect(mix);mix.connect(g).connect(AC.destination);const vv=.05*V*v0;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vv,t+.06);g.gain.setValueAtTime(vv,t+l*.7);g.gain.exponentialRampToValueAtTime(.0001,t+l);o.start(t);o.stop(t+l+.05)}
  sfxNz(t,l,{f:500,q:1,v:.05*V*v0,a:.05})}}
/* ambiente: de tempos em tempos, conforme o tamanho do jogo e o momento */
let SFXA=null;
function sfxAmb(){if(SFXA)clearInterval(SFXA);SFXA=setInterval(()=>{if(!M||!M.on||M.paused||!sfxV()||!M.pp)return;const b=mBig(),heat=typeof lvHeat==='function'?lvHeat():0,r=Math.random();
 const homeSide=M.home?'u':'o',awayAtt=M.pos&&M.pos!==homeSide;
 if(r<.05+.05*b)sfxChant(1+(b>1?1:0),.8+.3*b);
 else if(r<.07+.06*b)sfxHorn();
 else if(b>=1&&r<.1+.05*b)sfxBomb();
 else if(b>=1&&r<.115+.03*b)sfxRocket();
 else if(awayAtt&&r<.15+.06*b+.05*heat)sfxWhistles(4+Math.round(4*b),1.6)},2200)}
/* eventos do jogo -> sons */
function sfxEvent(t,g){if(!sfxV())return;const b=mBig();
 if(g&&/GOL/.test(t)){sfxNet();const homeGoal=(M&&M.lastG&&((M.lastG.s==='u')===!!M.home));if(homeGoal||!M){sfxRocket(.5);sfxRocket(1.4);if(b)sfxRocket(2.1);sfxHorn(.3);sfxBomb(1);setTimeout(()=>sfxChant(2,1.2),3200)}else{sfxBoo(1.6);setTimeout(()=>sfxClap(1.2),300)}return}
 if(/TRAVE|trave/.test(t))sfxPost();
 if(/TRAVE|raspando|por cima|Quase|quase|isola|passa perto|DEFENDE|defesa/.test(t))sfxOoh();
 if(/Cartão amarelo|EXPULSO|vermelho/.test(t)&&Math.random()<.7)sfxWhistles(6+Math.round(4*b),1.8);
 if(/catimba|Catimba|cera|Cera|retarda|demora/.test(t))sfxBoo(2.2);
 if(/POLÊMICA|anula|inventada|Revolta|roubando/i.test(t)){sfxBoo(2.6);sfxWhistles(10,2.4)}
 if(/TUMULTO|bomba|sinalizador|Brigada/i.test(t)){sfxBomb();sfxBomb(.7);sfxWhistles(8,2)}
 if(/Bola rolando/.test(t)&&b){sfxRocket(.2);sfxRocket(.9);sfxBomb(1.5);sfxHorn(.4)}
 if(/É dia de|Arquibancada lotada/.test(t)){sfxRocket(0);sfxRocket(.6);sfxRocket(1.3);setTimeout(()=>sfxChant(2,1.1),1800)}
 if(/Fim de jogo/.test(t)){const w=M&&(M.home?M.gu>M.go:M.go>M.gu),l=M&&(M.home?M.gu<M.go:M.go<M.gu);if(l){sfxBoo(3.5);sfxWhistles(12,2.5)}else if(w){sfxClap(3);sfxRocket(.4);sfxHorn(.2)}}
 if(/Substituição/.test(t)&&/sai/.test(t)&&Math.random()<.5)sfxClap(1.4)}
function sndEv(t,g){sndEv0(t,g);try{sfxEvent(t,g)}catch(e){}}
/* ---- narração: frases curtas, emoção, pausas e variação de tom ---- */
function nzInt(){if(!M)return 0;const d=Math.abs(M.gu-M.go);return clamp((M.min>=75?.5:0)+(d<=1?.3:0)+mBig()*.3,0,1)}
function nzSeq(parts,cut){const n=nzD();if(!n.v||!nzOk())return;if(cut)speechSynthesis.cancel();const v=nzVoice(),st=n.st||'cla';
 for(const p of parts){let txt=nzPron(p.t);if(!txt)continue;if(st==='rad')txt=nzGaucho(txt,p.big);try{const u=new SpeechSynthesisUtterance(txt);u.lang=v&&v.lang?v.lang:'pt-BR';if(v)u.voice=v;
  const base=st==='rad'?1.1:st==='mod'?.98:1.04;u.rate=clamp(base*(p.r||1)*(1+rnd(-.04,.04)),.6,2);u.pitch=clamp((p.p||1)*(st==='rad'?.94:1)*(1+rnd(-.05,.05)),.5,2);u.volume=Math.min(1,.9*nzV());speechSynthesis.speak(u)}catch(e){}}}
function nzShort(t){let s=nzClean(t).replace(/\([^)]*\)/g,'').replace(/\s+/g,' ').trim();const fr=s.match(/[^.!?…]+[.!?…]*/g)||[s];let o=fr[0];if(fr[1]&&(o.length<45||/\.\.\.$/.test(o)))o+=' '+fr[1];return o.trim()}
function nzSpeak(t,big){const n=nzD();if(!n.v||!nzOk())return;const imp=big||NZIMP.test(t);if(n.v===1&&!imp)return;const fast=(M&&M.spd>=3)||(typeof NL!=="undefined"&&NL&&NL.spd>=2);if(fast&&!big)return;
 if(speechSynthesis.speaking||speechSynthesis.pending){if(!imp)return;if(big)speechSynthesis.cancel()}
 const s=nzShort(t);if(!s)return;const it=nzInt(),exc=/!/.test(s),sus=/\.\.\.$/.test(s);
 /* frase de suspense sobe o tom; exclamação acelera; o resto varia um pouco */
 const parts=s.split(/(?<=[,;:])\s+/).filter(Boolean);if(parts.length>1&&s.length>70){nzSeq(parts.map((x,i)=>({t:x,r:(exc?1.08:1)+it*.08+(i===parts.length-1&&exc?.05:0),p:(sus?1.1:1)+(exc?.08:0)+it*.06+(i===parts.length-1?.04:0),big})));return}
 nzSeq([{t:s,r:(exc?1.1:1)+it*.1,p:(sus?1.12:1)+(exc?.1:0)+it*.08,big}])}
const NZT={cla:['Gol do {t}!','É do {t}!','Pro {t}!'],rad:['Gol do {t}, tchê!','É do {t}, barbaridade!','Pro {t}, bah!'],mod:['Gol do {t}.','{t} marca.','Vantagem do {t}.']};
function nzGoal(t,st){const L=M&&M.lastG,ph=R()<.75?pick(NZG[st]):'';if(!M||!L){nzSeq([{t:'Gooool!',r:.85,p:1.4,big:1},{t:nzShort(t),big:1}],true);return ph}
 const tm=L.s==='u'?C('USR').n:C(M.opp).n,hn=C(M.f.h).n,an=C(M.f.a).n,gh=M.home?M.gu:M.go,ga=M.home?M.go:M.gu,o=st==='rad'?'Goooooooooool!':st==='mod'?'Gol!':'Gooooooool!';
 const P2=[{t:o,r:st==='mod'?1:.82,p:1.45,big:1},{t:pick(NZT[st]).replace('{t}',tm),r:1.15,p:1.35,big:1}];if(L.n)P2.push({t:L.n+'!',r:1.05,p:1.3,big:1});if(ph)P2.push({t:ph,r:1.1,p:1.2,big:1});P2.push({t:`${hn} ${gh}, ${an} ${ga}.`,r:.98,p:1,big:1});nzSeq(P2,true);return ph}
function nzAfterSay(t,g,sayF){if(!t||String(t).startsWith('🎙️'))return;const n=nzD(),st=n.st||'cla';
 if(g&&/GOL/.test(t)){if(!n.v||!nzOk()){if(R()<.7)sayF(`🎙️ ${pick(NZG[st])}`,0,1);return}const ph=nzGoal(t,st);if(ph)sayF(`🎙️ ${ph}`,0,1);return}
 if(/TRAVE|raspando|por cima|Quase|quase/.test(t)&&R()<.4){const q=pick(NZQ[st]);nzSeq([{t:q,r:1.12,p:1.25,big:1}],true);sayF(`🎙️ ${q}`,0,1);return}
 nzSpeak(t)}
function lvGoal(s,p,a,fast){if(M)M.lastG={s,n:p&&p.n};return lvGoal3(s,p,a,fast)}
