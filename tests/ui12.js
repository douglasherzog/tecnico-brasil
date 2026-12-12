const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const mob=process.argv[2]==='m',sx=mob?'-m':'';
const ctx=await b.newContext(mob?{...devices['iPhone 13']}:{viewport:{width:1280,height:900}});const pg=await ctx.newPage();
const errs=[];pg.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').slice(0,400)));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(500);
// play until a press conference shows
let got=0;for(let i=0;i<40&&!got;i++){await pg.evaluate(()=>{const T=__T;document.querySelector('#modal').classList.add('hide');if(!T.curUF())T.advance();if(T.curUF()){T.G.press=null;T.quickPlay()}});await pg.waitForTimeout(600);
 got=await pg.evaluate(()=>!!document.querySelector('#modal:not(.hide) [data-pq]'));
 if(!got)await pg.evaluate(()=>{document.querySelector('#modal').classList.add('hide');if(Math.random()<.5)__T.G.press={d:__T.G.day,o:'D',opp:__T.G.res[0]&&(__T.G.res[0].h==='USR'?__T.G.res[0].a:__T.G.res[0].h),big:1};__T.render()});await pg.waitForTimeout(600);
 got=await pg.evaluate(()=>!!document.querySelector('#modal:not(.hide) [data-pq]'));}
console.log('press shown',got);
await pg.screenshot({path:'press'+sx+'.png'});
for(let k=0;k<4;k++){const btn=await pg.$('#modal:not(.hide) [data-pq="0"]');if(!btn)break;await btn.click();await pg.waitForTimeout(300)}
console.log('after',await pg.evaluate(()=>({fan:__T.G.fan,open:!document.querySelector('#modal').classList.contains('hide'),hdr:document.querySelector('#hFanT').textContent})));
await pg.evaluate(()=>{document.querySelector('#modal').classList.add('hide');const p=__T.G.pl.find(p=>p.club==='USR'&&!__T.G.tac.xi.includes(p.id));p.mor=20;__T.G.prm=[];window.__pid=p.id;__T.lockerTick=__T.lockerTick;});
await pg.evaluate(()=>{for(let i=0;i<30;i++){__T.lockerTick();if(__T.G.inbox.some(m=>m.act&&m.act.k==='talk'))break}});
await pg.click('[data-tab="caixa"]');await pg.waitForTimeout(300);
await pg.screenshot({path:'talkmail'+sx+'.png'});
await pg.click('button[data-y="1"]:has-text("Conversar")');await pg.waitForTimeout(300);await pg.screenshot({path:'talk'+sx+'.png'});
await pg.click('[data-tk="0"]');await pg.waitForTimeout(300);
console.log('prm',await pg.evaluate(()=>JSON.stringify(__T.G.prm)));
await pg.click('[data-tab="elenco"]');await pg.waitForTimeout(300);await pg.click('[data-a="meet"]');await pg.waitForTimeout(300);await pg.screenshot({path:'meet'+sx+'.png'});
await pg.click('[data-tm="2"]');await pg.waitForTimeout(300);
await pg.click('[data-a="meet"]');await pg.waitForTimeout(300);
await pg.screenshot({path:'top'+sx+'.png'});
console.log('ERRORS',errs);await b.close()})();
