const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext();
await ctx.addInitScript(()=>{setInterval(()=>{const m=document.querySelector('#modal:not(.hide)');if(!m)return;const q=m.querySelector('[data-pq="-1"]');if(q){q.click();return}const c=m.querySelector('[data-a="close"]');c&&c.click()},200)});
const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('file:///home/user/tb/v36.html');await pg.click('#sGo');await pg.waitForTimeout(500);await pg.evaluate(()=>{__T.takeJob('FLA');__T.save()});await pg.waitForTimeout(2500);
const p2=await ctx.newPage();p2.on('pageerror',e=>errs.push(e.message));await p2.goto('file:///home/user/tb/index.html');await p2.click('#sLoad');await p2.waitForTimeout(800);
console.log(JSON.stringify(await p2.evaluate(()=>{const T=__T,G=T.G;const a={v:G.v,day:G.day,nc:G.nc?Object.keys(G.nc.c).length:0,ncs:G.cal.filter(s=>s.c==="ncup").length,est2:!!G.est2,u:T.e2U(),slots:G.cal.filter(s=>s.c==='est2').length,obj:G.obj.est};let k=0;const labs=[];while(G.mon<G.year*12+4&&k<3000){k++;G.conf=80;const f=T.curUF();if(f){if(/Copa|Carioca/.test(f.lab))labs.push(f.lab);T.quickPlay()}else T.advance();G.press=null;G.press2=null}a.labs=labs.length;a.rank=T.e2Pos();return a})));
console.log('ERRORS',errs);await b.close()})()
