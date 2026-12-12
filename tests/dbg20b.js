const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage();
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(500);
console.log(await pg.evaluate(()=>{const G=__T.G;return JSON.stringify([G.clubs.FLA||Object.values(G.clubs)[3],G.clubs.FCB].map(c=>Object.fromEntries(Object.entries(c).filter(([k,v])=>typeof v!=='object'))))}));await b.close()})();
