const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1280,height:900}});const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');
await pg.evaluate(()=>{let n=0;while(__T.G.day<__T.G.cal[0].d+200&&n++<200){__T.G.conf=60;if(__T.curUF())__T.quickPlay();else __T.advance()}document.querySelector('[data-a=close]')?.click()});
await pg.click('[data-tab=comps]');await pg.click('[data-ct=cdb]');await pg.screenshot({path:'cdb.png'});
await pg.click('[data-ct=sd]');await pg.screenshot({path:'sd.png',fullPage:true});
console.log(errs);await b.close()})();
