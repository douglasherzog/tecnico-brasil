const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const mob=process.argv[2]==='m',sx=mob?'-m':'';
const ctx=await b.newContext(mob?{...devices['iPhone 13']}:{viewport:{width:1280,height:900}});
await ctx.addInitScript(()=>{setInterval(()=>{const m=document.querySelector('#modal:not(.hide)');if(!m)return;const q=m.querySelector('[data-pq="-1"]');if(q){q.click();return}if(/Guia rápido|Quick guide/.test(m.innerText)){const c=m.querySelector('[data-a="close"]');c&&c.click()}},200)});
const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').slice(0,400)));
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(1200);
await pg.evaluate(()=>{const T=__T;let n=0;while(!T.G.proj&&n<500){n++;if(T.curUF())T.quickPlay();else T.advance();T.G.press=null;T.G.press2=null}T.G.tab='clube';T.render()});await pg.waitForTimeout(300);
await pg.click('[data-a="drm"]');await pg.waitForTimeout(200);for(const k of ['rio','gau5','sel'])await pg.click(`[data-drm="${k}"]`);await pg.waitForTimeout(200);await pg.screenshot({path:'d-modal'+sx+'.png'});await pg.click('#modal [data-a="close"]');
console.log('proj',JSON.stringify(await pg.evaluate(()=>[__T.G.proj,__T.G.drm])));
for(let s=0;s<3;s++){const r=await pg.evaluate(()=>{const T=__T,y=T.G.year;let n=0;while(T.G.year===y&&n<8000){n++;T.G.conf=Math.max(T.G.conf,70);if(T.curUF())T.quickPlay();else T.advance();T.G.press=null;T.G.press2=null}const G=T.G;return{y,div:G.div,jl:G.jobless,proj:G.proj&&G.proj.g.map(g=>g.t+':'+(g.ok?'ok':g.fail?'fail':'..')+g.y),projN:G.projN||0,projH:(G.projH||[]).length,pts:T.legPts(),ach:Object.keys(G.ach||{}).join(','),titles:G.titles}});console.log(JSON.stringify(r))}
await pg.evaluate(()=>{closeModal();__T.G.lastSummary=null;__T.G.tab='clube';__T.render()});await pg.waitForTimeout(300);
const el=await pg.$('text=Projeto e legado');if(el)await el.scrollIntoViewIfNeeded();await pg.screenshot({path:'d-card'+sx+'.png'});
console.log('ERRORS',errs);await b.close()})()
