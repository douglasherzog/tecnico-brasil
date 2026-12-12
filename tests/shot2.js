const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1280,height:900}});
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');
await pg.evaluate(()=>{const y=__T.G.year;let n=0;while(__T.G.year===y&&n++<3000){__T.G.conf=60;if(__T.curUF())__T.quickPlay();else __T.advance()}document.querySelector('[data-a=close]')?.click()});
await pg.click('[data-tab=stats]');await pg.click('[data-st=prem]');await pg.waitForTimeout(300);
const el=await pg.$('details .stg');await el.screenshot({path:'premios-pc.png'});
await pg.click('[data-tab=inicio]');await pg.evaluate(()=>{let k=0;while(!__T.curUF()&&k++<50)__T.advance();__T.render()});
await pg.click('[data-a=play]');await pg.waitForTimeout(6000);await pg.screenshot({path:'live-pc.png'});
await b.close()})();
