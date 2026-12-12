const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage();await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(400);
console.log(await pg.evaluate(()=>{const T=__T;let n=0;while(n++<8){if(T.curUF())T.quickPlay();else T.advance();T.G.press=null}const sq=T.G.pl.filter(p=>p.club==='USR');return JSON.stringify({day:T.G.day,ld:Object.keys(T.G.ld).length,res:T.G.res.slice(0,4).map(r=>r.d),loads:sq.map(p=>T.loadOf(p)).join(',')})}));await b.close()})();
