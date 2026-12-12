const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage();
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');
console.log(await pg.evaluate(()=>{const G=__T.G;const c=G.cal.filter(s=>s.c==='cont');return {n:c.length,ci:G.ci,cont:Object.keys(G.cont),f:c.filter(s=>s.k==='f').map(s=>s.id+s.d)}}));
await b.close()})();
