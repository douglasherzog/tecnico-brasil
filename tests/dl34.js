const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({acceptDownloads:true});const pg=await ctx.newPage();
await pg.addInitScript(()=>{setInterval(()=>{const m=document.querySelector('#modal:not(.hide)');if(!m)return;const c=m.querySelector('[data-a="close"]');c&&c.click()},200)});
const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>errs.push(m.text()));
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(1200);
await pg.evaluate(()=>{__T.G.tab='clube';__T.render()});await pg.click('[data-a="shc"]');await pg.waitForSelector('#shO:not(.hide) img');
const p=pg.waitForEvent('download',{timeout:8000}).catch(e=>null);await pg.click('#shO [data-sha="img"]');const dl=await p;await pg.waitForTimeout(500);
console.log('dl',dl&&dl.suggestedFilename(),await pg.evaluate(()=>{const t=document.querySelector('.toast');return t&&t.textContent}));if(dl){await dl.saveAs('/tmp/sh.png')}console.log(errs);await b.close()})()
