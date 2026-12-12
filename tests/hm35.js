const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const mob=process.argv[2]==='m',sx=mob?'-m':'';
const ctx=await b.newContext(mob?{...devices['iPhone 13']}:{viewport:{width:1280,height:800}});
await ctx.addInitScript(()=>{window.__splash=1});
const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').slice(0,300)));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await pg.goto('file:///home/user/tb/index.html');
for(const ms of [600,1500,2600,4200]){await pg.waitForTimeout(ms-(ms>600?[600,1500,2600][[1500,2600,4200].indexOf(ms)]:0));await pg.screenshot({path:`hm-sp${ms}${sx}.png`})}
await pg.click('#splash');await pg.waitForTimeout(1500);await pg.screenshot({path:'hm-home'+sx+'.png'});
await pg.screenshot({path:'hm-homefull'+sx+'.png',fullPage:true});
// cria carreira e volta
await pg.click('#sGo');await pg.waitForTimeout(800);await pg.evaluate(()=>{__T.G.tutPend=0;closeModal();for(let i=0;i<30;i++){if(__T.curUF())__T.quickPlay();else __T.advance();__T.G.press=null;__T.G.press2=null}__T.save()});
await pg.waitForTimeout(2500);console.log('stage hidden',await pg.$eval('#hmStage',e=>e.classList.contains('hide')),'HM.on',await pg.evaluate(()=>__T.HM.on));
await pg.reload();await pg.waitForTimeout(800);await pg.keyboard.press('Enter');await pg.waitForTimeout(1200);await pg.screenshot({path:'hm-slots'+sx+'.png'});
console.log('slots',await pg.$$eval('.hmSlot',e=>e.map(x=>x.innerText.replace(/\s+/g,' '))));
await pg.click('.hmSlot[data-hm="c:1"]');await pg.waitForTimeout(1500);console.log('game shown',await pg.$eval('#game',e=>!e.classList.contains('hide')),await pg.evaluate(()=>__T.G.coach+' '+__T.G.year+' '+__T.G.day));
console.log('ERRORS',errs);await b.close()})()
