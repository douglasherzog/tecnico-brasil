const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const mob=process.argv[2]==='m',sx=mob?'-m':'';
const ctx=await b.newContext(mob?{...devices['iPhone 13']}:{viewport:{width:1280,height:900}});
await ctx.addInitScript(()=>{setInterval(()=>{const m=document.querySelector('#modal:not(.hide)');if(!m)return;const q=m.querySelector('[data-pq="-1"]');if(q){q.click();return}if(/Guia rápido|Quick guide/.test(m.innerText)){const c=m.querySelector('[data-a="close"]');c&&c.click()}},200)});
const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').slice(0,400)));
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(1000);
const a=await pg.evaluate(()=>{const T=__T,G=T.G;return{cups:Object.fromEntries(Object.entries(G.nc.c).map(([k,c])=>[k,c.ids.length+c.ty])),slots:G.cal.filter(s=>s.c==='ncup').map(s=>s.ty+s.r+':'+s.d).join(' ')}});console.log(JSON.stringify(a));
const b1=await pg.evaluate(()=>{const T=__T,G=T.G;const id=G.F.ESP1.ids.slice().sort((x,y)=>G.clubs[y].r-G.clubs[x].r)[1];T.takeJob(id);const labs=[];const t0=performance.now();let k=0;
 while(G.mon<G.year*12+6&&k<4000){k++;G.conf=Math.max(G.conf,70);const f=T.curUF();if(f){if(/Copa del Rey/.test(f.lab))labs.push(f.lab+' '+G.clubs[f.h===`USR`?f.a:f.h].n);T.quickPlay()}else T.advance();G.press=null;G.press2=null}
 const c=G.nc.c.ESP;return{club:G.clubs.USR.n,u:T.ncU(),labs,champ:c.champ&&G.clubs[c.champ].n,ncQ:G.ncQ,titles:G.titles,ms:Math.round(performance.now()-t0),others:['ENG','ITA','JPN'].map(u=>G.nc.c[u]&&G.nc.c[u].champ&&G.clubs[G.nc.c[u].champ].n)}});console.log(JSON.stringify(b1));
await pg.evaluate(()=>{closeModal();__T.G.tab='comps';__T.render()});await pg.waitForTimeout(200);
await pg.click('.ctabs button:has-text("Copa del Rey")');await pg.waitForTimeout(300);await pg.screenshot({path:'nc-tab'+sx+'.png',fullPage:true});
await pg.click('.ctabs button:has-text("Copas nacionais")');await pg.waitForTimeout(300);await pg.selectOption('[data-ncs]','ENG');await pg.waitForTimeout(300);await pg.screenshot({path:'nc-all'+sx+'.png',fullPage:true});
const r=await pg.evaluate(()=>{const T=__T,G=T.G;const y=G.year;let n=0;const t0=performance.now();while(G.year<=y+1&&n<14000){n++;G.conf=Math.max(G.conf,70);if(T.curUF())T.quickPlay();else T.advance();G.press=null;G.press2=null}return{y:G.year,ms:Math.round(performance.now()-t0),club:G.clubs.USR.n,u:T.ncU(),titles:G.titles,ncH:Object.keys(G.ncH||{}).length,arg:G.nc&&G.nc.c.ARG&&G.nc.c.ARG.champ}});console.log(JSON.stringify(r));
console.log('ERRORS',errs);await b.close()})()
