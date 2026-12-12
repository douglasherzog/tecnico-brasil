const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const mob=process.argv[2]==='m',sx=mob?'-m':'';
const ctx=await b.newContext(mob?{...devices['iPhone 13']}:{viewport:{width:1280,height:900}});
await ctx.addInitScript(()=>setInterval(()=>{const x=document.querySelector("#modal:not(.hide) [data-pq=\"-1\"]");if(x)x.click()},100));
const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').slice(0,400)));
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(500);
const N=+process.argv[3]||3;
for(let s=0;s<N;s++){const r=await pg.evaluate(()=>{const T=__T,y=T.G.year,t0=performance.now();let n=0;
 while(T.G.year===y&&n<6000){n++;T.G.conf=Math.max(T.G.conf,50);if(T.curUF())T.quickPlay();else T.advance();T.G.press=null}
 const G=T.G;return{y,ms:Math.round(performance.now()-t0),wb:G.wb[y],coy:G.coy,rec:G.rec,hof:G.hof.length,idol:Object.keys(G.idol).length,tl:G.tl.slice(-4),KB:Math.round(T.packG().length/1024)}});
 console.log(JSON.stringify(r))}
await pg.evaluate(()=>{document.querySelector('#modal').classList.add('hide');__T.G.tab='memoria';__T.render();scrollTo(0,0)});await pg.waitForTimeout(300);
await pg.screenshot({path:'mem'+sx+'.png'});
console.log('ERRORS',errs);await b.close()})();
