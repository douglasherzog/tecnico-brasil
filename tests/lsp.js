const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage();await pg.goto('file:///home/user/tb/tmpL.html');await pg.click('#sGo');await pg.waitForTimeout(800);
console.log(await pg.evaluate(()=>{const G=__T.G,LSP=__LSP;return Object.keys(LSP).map(k=>{const F=G.F[k];return `${k}|${LSP[k].n}|${LSP[k].co.join(',')}|x${LSP[k].x||0}|own${LSP[k].own||0}|reg${LSP[k].reg||''}|ids${F?F.ids.length:'-'}|rsv${F&&F.rsv?F.rsv.length:'-'}`}).join('\n')}));
console.log(await pg.evaluate(()=>{const s=G=>0;return JSON.stringify(Object.keys(__LSP.ENG||{}))}));
await b.close()})()
