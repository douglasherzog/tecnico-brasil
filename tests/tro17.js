const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({...devices['iPhone 13']});const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(400);
await pg.evaluate(()=>{const T=__T;T.G.spo={camisa:{n:'Seguros Minuano',val:250000,until:2029,bon:30000}};T.G.titles.push('Campeão gaúcho 2027','Campeão da Série D 2027','Campeão gaúcho 2028');T.G.tab='clube';T.render()});await pg.waitForTimeout(300);
console.log(await pg.evaluate(()=>JSON.stringify({tro:__T.G.tro,cash:__T.G.cash})));
await pg.evaluate(()=>{const h=[...document.querySelectorAll('h3')].find(e=>/Sala de troféus/.test(e.textContent));h.scrollIntoView()});await pg.waitForTimeout(200);await pg.screenshot({path:'tro-m.png'});
console.log('ERRORS',errs);await b.close()})();
