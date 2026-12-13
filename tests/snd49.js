const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});const pg=await b.newPage({viewport:{width:1280,height:900}});
await pg.addInitScript(()=>{setInterval(()=>{const x=document.querySelector("#modal:not(.hide) [data-pq=\"-1\"]");if(x)x.click();const tg=document.querySelector("#modal:not(.hide)");if(tg&&/Guia rápido/.test(tg.textContent)){const c=tg.querySelector("[data-a=close]");c&&c.click()}},100);
 window.__U=[];const fake={speaking:false,pending:false,getVoices:()=>[],speak:u=>window.__U.push([u.text,+u.rate.toFixed(2),+u.pitch.toFixed(2)]),cancel:()=>window.__U.push(['<cancel>']),addEventListener(){},onvoiceschanged:null};Object.defineProperty(window,'speechSynthesis',{value:fake,configurable:true});window.SpeechSynthesisUtterance=function(t){this.text=t};});
const errs=[];pg.on('pageerror',e=>errs.push(e.message+(e.stack||'').slice(0,300)));
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(300);
await pg.evaluate(()=>{const T=__T;T.G.nar={v:2,st:'cla',bum:1,vol:1};let k=0;while(!T.curUF()&&k<200){k++;T.advance()}document.querySelector('#modal').classList.add('hide');startMatch(T.curUF())});
await pg.waitForTimeout(2000);
// níveis dos efeitos num contexto offline
const lv=await pg.evaluate(async()=>{const out={};const names=['sfxRocket','sfxBomb','sfxWhistles','sfxBoo','sfxOoh','sfxClap','sfxHorn','sfxPost','sfxChant'];
 for(const n of names){const ctx=new OfflineAudioContext(1,44100*7,44100);const o=__T.sfxSwap(ctx);__T[n]();__T.sfxBack(o);const buf=await ctx.startRendering();const d=buf.getChannelData(0);let pk=0,s=0;for(const x of d){pk=Math.max(pk,Math.abs(x));s+=x*x}out[n]=[+pk.toFixed(2),+Math.sqrt(s/d.length).toFixed(3)]}
 return out});
console.log('levels',JSON.stringify(lv));
// narração: gol e lance comum
await pg.evaluate(()=>{const M=__T.lvM();M.lastG={s:'u',n:'Fulano de Tal'};M.gu=1;window.__U=[];nzAfterSay('Fulano de Tal bate cruzado. GOL!',1,say);});
console.log('goal',JSON.stringify(await pg.evaluate(()=>__U)));
await pg.evaluate(()=>{window.__U=[];nzSpeak('Kauã Moraes levanta na área, a bola passa por todo mundo, e Samuel Wolff cabeceia, mas a bola passa por cima do travessão (que perigo).',true)});
console.log('line',JSON.stringify(await pg.evaluate(()=>__U)));
await pg.waitForTimeout(8000);
console.log('ERRORS',errs);await b.close()})();
