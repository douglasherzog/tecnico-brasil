const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1280,height:900}});const errs=[];pg.on('pageerror',e=>errs.push(e.message+(e.stack||'').slice(0,300)));
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');
await pg.click('#hGo');await pg.click('[data-a=play]');await pg.click('[data-spd="3"]');
await pg.waitForSelector('[data-ht]',{timeout:60000});await pg.click('[data-ht="1"]');
await pg.selectOption('#mIn',{index:0});await pg.click('#mSub');
await pg.waitForTimeout(30000);
console.log(await pg.evaluate(()=>[...document.querySelectorAll('#mdl button')].map(b=>b.outerHTML.slice(0,140)).join(' | ')));console.log(await pg.evaluate(()=>{const M=__T.lvM();return JSON.stringify({tk:M&&M.tk,tot:M&&M.tot,paused:M&&M.paused,on:M&&M.on,hold:M&&M.hold,q:M&&M.q&&M.q.length,modal:document.querySelector('#modal').className,mdl:document.querySelector('#mdl').innerText.slice(0,200)})}));
console.log(errs);await b.close()})();
