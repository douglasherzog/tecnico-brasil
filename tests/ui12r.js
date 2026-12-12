const {chromium,devices}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const errs=[];
const old=fs.readFileSync('oldsave.json','utf8');
for(const [name,opt] of [['pc',{viewport:{width:1280,height:900}}],['cel',{...devices['iPhone 13']}]]){
 const ctx=await b.newContext(opt);await ctx.addInitScript(()=>setInterval(()=>{const x=document.querySelector("#modal:not(.hide) [data-pq=\"-1\"]");if(x)x.click();const tg=document.querySelector("#modal:not(.hide)");if(tg&&/Guia rápido/.test(tg.textContent)){const c=tg.querySelector("[data-a=close]");c&&c.click()}},100));const pg=await ctx.newPage();pg.on('pageerror',e=>errs.push(name+': '+e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(name+' console: '+m.text())});
 await pg.goto('file:///home/user/tb/index.html');
 // migração do save antigo
 await pg.evaluate(s=>localStorage.setItem('tecnico-brasil-v1',s),old);await pg.reload();await pg.click('#sLoad');
 const mig=await pg.evaluate(()=>{const G=__T.G;return{v:G.v,pl:G.pl.length,usr:G.pl.filter(p=>p.club==='USR').length,clubsWithSquad:Object.keys(G.clubs).filter(i=>G.pl.some(p=>p.club===i)).length,X:G.pl.filter(p=>p.s&&p.s.X).length,pend:!!G.pend,v6:[G.rep,G.fid,G.jobs&&G.jobs.length,Object.values(G.clubs).filter(c=>c.tn).length,G.cal.filter(s=>s.c==="nt").length],cont:Object.keys(G.cont||{}),ext:Object.keys(G.clubs).filter(i=>G.clubs[i].co).length,libH:G.libH}});
 console.log(name,'migr',JSON.stringify(mig));
 const shot=async f=>{await pg.waitForTimeout(250);await pg.screenshot({path:`${name}-${f}.png`,fullPage:false})};
 await pg.evaluate(()=>{for(let i=0;i<40;i++){__T.G.conf=60;if(__T.curUF())__T.quickPlay();else __T.advance()}document.querySelector('[data-a=close]')?.click()});
 await pg.click('[data-tab=inicio]');await shot('inicio');
 await pg.click('[data-tab=stats]');await shot('stats');
 await pg.click('[data-st=meu]');await shot('meu');
 await pg.click('[data-tab=mercado]');await shot('mercado');
 await pg.click('[data-tab=comps]');await pg.click('.clb');await shot('clube');
 await pg.click('#mdl [data-p]');await shot('ficha');
 await pg.click('[data-a=close]');
 // jogo ao vivo
 await pg.evaluate(()=>{__T.G.conf=60;let k=0;while(!__T.curUF()&&k++<50)__T.advance();__T.render();document.querySelector("[data-a=close]")?.click()});
 await pg.click('[data-tab=inicio]');await pg.click('[data-a=play]');await pg.waitForTimeout(1500);await shot('aovivo');
 await pg.evaluate(()=>{document.querySelector('[data-a=skip]').click()});await pg.waitForTimeout(400);await shot('fimjogo');
 await pg.click('[data-a=mdone]');
 // fim de temporada até o resumo
 await pg.evaluate(()=>{const y=__T.G.year;let n=0;while(__T.G.year===y&&n++<3000){__T.G.conf=60;if(__T.curUF())__T.quickPlay();else __T.advance()}});
 await pg.waitForTimeout(300);await shot('resumo');
 await pg.evaluate(()=>document.querySelector('[data-a=close]')?.click());
 await pg.click('[data-tab=stats]');await pg.click('[data-st=prem]');await shot('premios');
 // export/import
 const ok=await pg.evaluate(async()=>{const c=await __T.exportCode();const y=__T.G.year,n=__T.G.pl.length;await __T.importCode(c);return{len:Math.round(c.length/1024)+'KB',same:__T.G.year===y&&__T.G.pl.length===n}});console.log(name,'export',JSON.stringify(ok));
 const rl=await pg.evaluate(async()=>{__T.save();await new Promise(r=>setTimeout(r,1500));const n=__T.G.pl.length,h=__T.G.pl.filter(p=>p.h).length;await __T.load();return{n,h,n2:__T.G.pl.length,h2:__T.G.pl.filter(p=>p.h).length,kb:Math.round(localStorage.getItem('tecnico-brasil-v1').length/1024)}});console.log(name,'reload',JSON.stringify(rl));
 await ctx.close()}
console.log('ERRORS',errs);await b.close()})();
