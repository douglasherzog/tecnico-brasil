const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage();
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(500);
console.log(await pg.evaluate(()=>{const T=__T,G=T.G;const t={};const run=(k,f)=>{const t0=performance.now();for(let i=0;i<200;i++)f();t[k]=((performance.now()-t0)/200).toFixed(3)};
 run('world',()=>{G.wT=-99;T.worldTick()});run('pers',()=>{G.psT=-99;T.persTick()});run('cls',()=>{T.clsTick()});run('save',()=>{T.packG()});return JSON.stringify(t)}));await b.close()})();
