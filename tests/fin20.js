const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const mob=process.argv[2]==='m',sx=mob?'-m':'';
const ctx=await b.newContext(mob?{...devices['iPhone 13']}:{viewport:{width:1280,height:900}});
await ctx.addInitScript(()=>{setInterval(()=>{const m=document.querySelector('#modal:not(.hide)');if(!m)return;const q=m.querySelector('[data-pq="-1"]');if(q){q.click();return}if(/Guia rápido/.test(m.innerText)){const c=m.querySelector('[data-a="close"]');c&&c.click()}},200)});
const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').slice(0,400)));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(900);
await pg.evaluate(()=>{const T=__T;let k=0;while(k<14){k++;T.G.conf=90;if(T.curUF())T.quickPlay();else T.advance();T.G.press=null;T.G.press2=null}T.render()});
await pg.waitForTimeout(500);await pg.screenshot({path:'w-inicio'+sx+'.png'});
await pg.click('[data-tab="noticias"]');await pg.waitForTimeout(300);await pg.screenshot({path:'w-news'+sx+'.png'});
for(const k of ['boa','rede']){await pg.click(`[data-wf="${k}"]`);await pg.waitForTimeout(200);await pg.screenshot({path:'w-'+k+sx+'.png'})}
console.log(await pg.evaluate(()=>document.querySelector('main')?.innerText.slice(0,400)));
console.log('ERRORS',errs);await b.close()})();
