const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const mob=process.argv[2]==='m',sx=mob?'-m':'';
const ctx=await b.newContext(mob?{...devices['iPhone 13']}:{viewport:{width:1280,height:900}});
await ctx.addInitScript(()=>setInterval(()=>{const x=document.querySelector("#modal:not(.hide) [data-pq=\"-1\"]");if(x)x.click()},100));
const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').slice(0,400)));
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(500);
await pg.click('[data-tab="clube"]');await pg.waitForTimeout(300);
await pg.selectOption('[data-stk]','0');await pg.waitForTimeout(200);
await pg.evaluate(()=>{__T.G.cash=5e6});await pg.click('[data-stb="0"]');await pg.waitForTimeout(200);await pg.click('[data-a="ctup"]');await pg.waitForTimeout(200);
const N=+process.argv[3]||2;
for(let s=0;s<N;s++){const r=await pg.evaluate(()=>{const T=__T,y=T.G.year;let n=0,offers=0;
 while(T.G.year===y&&n<6000){n++;T.G.conf=Math.max(T.G.conf,50);if(T.curUF())T.quickPlay();else T.advance();T.G.press=null;
  for(const m of T.G.inbox)if(m.act&&m.act.k==='spo'&&!m.done){offers++;document.querySelector('#modal').classList.add('hide');m.done=null;const sl=m.act.sl;if(!(T.G.spo||{})[sl]){T.G.spo[sl]={n:m.act.n,val:m.act.val,until:T.G.year+m.act.yrs-1,bon:m.act.bon};m.done='Assinado'}else m.done='x'}}
 const G=T.G;return{y,std:G.std,ctl:G.ctl,spo:G.spo,offers,tro:G.tro,titles:G.titles,bigW:G.bigW,fin:(G.fin||[]).slice(-1),fan:Math.round(G.fan)}});
 console.log(JSON.stringify(r))}
await pg.evaluate(()=>{document.querySelector('#modal').classList.add('hide');__T.G.tab='clube';__T.render();scrollTo(0,0)});await pg.waitForTimeout(300);
await pg.evaluate(()=>document.querySelector('#stdN').scrollIntoView({block:'center'}));await pg.waitForTimeout(200);
await pg.screenshot({path:'club'+sx+'.png'});
await pg.fill('#stdN','Arena do Vale');await pg.click('[data-a="stdname"]');await pg.waitForTimeout(200);console.log(await pg.evaluate(()=>__T.G.std.n));
console.log('ERRORS',errs);await b.close()})();
