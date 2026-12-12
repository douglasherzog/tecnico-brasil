const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(400);
console.log(await pg.evaluate(()=>{const G=__T.G;const same=Object.values(G.clubs).filter(c=>c.n===c.id&&!c.lt).map(c=>c.id);const id=same[0];if(!id)return 'none';takeJob(id);return JSON.stringify({same,usr:G.clubs.USR.n,old:G.clubs.U01&&G.clubs.U01.n})}));
console.log('ERRORS',errs);await b.close()})();
