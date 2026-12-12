const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1280,height:900}});const errs=[];pg.on('pageerror',e=>errs.push(e.message+(e.stack||'').slice(0,300)));
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');
await pg.click('#hGo');await pg.click('[data-a=play]');await pg.click('[data-spd="3"]');
for(let i=0;i<6;i++){await pg.waitForTimeout(10000);console.log(await pg.evaluate(()=>{const M=__T.lvM();return JSON.stringify({tk:M&&M.tk,min:M&&M.min,paused:M&&M.paused,on:M&&M.on,ht:M&&M.ht,hold:M&&M.hold,q:M&&M.q&&M.q.length,spd:M&&M.spd,modal:document.querySelector('#modal').className,mdl:document.querySelector('#mdl').innerText.slice(0,80)})}))}
console.log(errs);await b.close()})();
