const {chromium}=require('playwright');const fs=require('fs');const old=fs.readFileSync('oldsave.json','utf8');
(async()=>{const b=await chromium.launch();const pg=await b.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message+(e.stack||'').slice(0,300)));
await pg.goto('file:///home/user/tb/index.html');await pg.evaluate(s=>localStorage.setItem('tecnico-brasil-v1',s),old);await pg.reload();await pg.click('#sLoad');await pg.waitForTimeout(800);
const r=await pg.evaluate(()=>{const T=__T,G=T.G,a={v:G.v,F:Object.keys(G.F||{}).length,nts:Object.keys(G.nts||{}).length,year:G.year,day:G.day};const y=G.year;let k=0;while(T.G.year<=y+1&&k<9000){k++;T.G.conf=60;if(T.curUF())T.quickPlay();else T.advance()}a.after=T.G.year;a.hist=Object.keys(T.G.F).map(x=>x+JSON.stringify(T.G.F[x].hist).slice(0,40)).slice(0,3);a.cont=Object.keys(T.G.cont);return a});
console.log(JSON.stringify(r));console.log('ERRORS',errs.slice(0,5));await b.close()})();
