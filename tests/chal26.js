const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];
for(const mode of ['gig','zero','nob']){const pg=await b.newPage();pg.on('pageerror',e=>errs.push(mode+': '+e.message+' '+(e.stack||'').slice(0,300)));
await pg.addInitScript(()=>setInterval(()=>{const tg=document.querySelector('#modal:not(.hide)');if(tg&&/Guia rápido/.test(tg.textContent)){const c=tg.querySelector('[data-a=close]');c&&c.click()}},100));
await pg.goto('file:///home/user/tb/index.html');await pg.selectOption('#sMode',mode);await pg.click('#sGo');await pg.waitForTimeout(500);
const r=await pg.evaluate(()=>{const T=__T,G=T.G,s0={club:G.clubs.USR.n,div:G.div,cash:G.cash,chal:JSON.stringify(G.chal)};
 if(G.chal.k==='nob'){const p=G.pl.find(p=>p.club&&p.club!=='USR');document.querySelector('#modal').classList.add('hide');suggest('buy',p.id);s0.q=G.q.length}
 let k=0;while(!G.chal.st&&k<8000&&T.G.year<G.chal.y0+3){k++;if(T.curUF())T.quickPlay();else T.advance();T.G.press=null;T.G.press2=null}
 return {s0,chal:T.G.chal,y:T.G.year,div:T.G.div,ach:Object.keys(T.G.ach||{}),tl:T.G.tl.filter(x=>/Desafio|Conquista/.test(x.t)).map(x=>x.t).slice(0,8)}});
console.log(mode,JSON.stringify(r));await pg.close()}
console.log('ERRORS',errs);await b.close()})();
