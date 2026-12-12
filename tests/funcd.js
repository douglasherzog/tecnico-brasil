const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1280,height:900}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.addInitScript(()=>setInterval(()=>{const tg=document.querySelector('#modal:not(.hide)');if(tg&&/Guia rápido/.test(tg.textContent)){const c=tg.querySelector('[data-a=close]');c&&c.click()}},100));
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');
// partida ao vivo completa em 4x com intervalo e substituição
await pg.click('#hGo');await pg.click('[data-a=play]');await pg.click('[data-spd="3"]');
try{await pg.waitForSelector('[data-ht]',{timeout:60000})}catch(e){console.log('HTFAIL',await pg.evaluate(()=>{const M=__T.lvM();return JSON.stringify({tk:M&&M.tk,paused:M&&M.paused,on:M&&M.on,log:M&&M.log.slice(-3),modal:document.querySelector('#modal').className,mdl:document.querySelector('#mdl').innerText.slice(0,150),toast:(document.querySelector('.toast')||{}).textContent})}));process.exit(1)}await pg.click('[data-ht="1"]');
await pg.selectOption('#mIn',{index:0});await pg.click('#mSub');
await pg.waitForSelector('[data-a=mdone]',{timeout:150000});
const sheet=await pg.$eval('#mdl',e=>e.innerText.slice(0,300));console.log(sheet);
await pg.click('[data-a=mdone]');
const r=await pg.evaluate(()=>{const G=__T.G,me=G.pl.filter(p=>p.club==='USR'&&p.s);return{res:G.res[0],withStats:me.length,subs:me.filter(p=>p.s.G1&&p.s.G1[0]).length}});console.log(JSON.stringify(r));
// compra de jogador da IA e venda aceita
const t=await pg.evaluate(()=>{const G=__T.G;G.cash=5e7;const tgt=G.pl.find(p=>p.club==='CAX'&&p.pos==='ATA');const from=tgt.club;
 G.q.push({t:'buy',pid:tgt.id,due:G.day});let k=0;while(G.q.length&&k++<5)__T.advance();
 const m=G.inbox.find(x=>x.act&&x.act.k==='buy'&&!x.done);if(m)document.dispatchEvent(new Event('x'));return{club:tgt.club,from,counter:!!m,tx:G.tx.slice(0,2)}});console.log(JSON.stringify(t).slice(0,300));
await pg.click('[data-tab=elenco]');await pg.click('[data-tab=stats]');await pg.click('[data-st=meu]');
console.log('ERRORS',errs);await b.close()})();
