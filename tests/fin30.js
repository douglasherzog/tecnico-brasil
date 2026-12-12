const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const mob=process.argv[2]==='m',sx=mob?'-m':'';
const ctx=await b.newContext(mob?{...devices['iPhone 13']}:{viewport:{width:1280,height:900}});
await ctx.addInitScript(()=>{setInterval(()=>{const m=document.querySelector('#modal:not(.hide)');if(!m)return;const q=m.querySelector('[data-pq="-1"]');if(q){q.click();return}if(/Guia rápido|Quick guide/.test(m.innerText)){const c=m.querySelector('[data-a="close"]');c&&c.click()}},200)});
const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').slice(0,400)));
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(1200);
const r0=await pg.evaluate(()=>{const G=__T.G;return{v:G.v,fgf:G.fgf&&{n:G.fgf.n,groups:G.fgf.groups},slots:G.cal.filter(s=>['fgf','sup','rcg'].includes(s.c)).map(s=>s.c+(s.k||'')+'@'+s.d)}});console.log(JSON.stringify(r0));
const r=await pg.evaluate(()=>{const T=__T,y=T.G.year,days={};let n=0,mid=null;while(T.G.year===y&&n<8000){n++;T.G.conf=90;const f=T.curUF();if(f){days[T.G.day]=(days[T.G.day]||0)+1;T.quickPlay()}else T.advance();T.G.press=null;T.G.press2=null;if(!mid&&T.G.fgf&&T.G.fgf.st==='sf')mid={tab:Object.keys(T.G.fgf.tab).length,qf:T.G.fgf.qf}}
 const G=T.G;const dup=Object.entries(days).filter(([d,c])=>c>1);const fgfRes=G.res.filter(r=>r.lab.startsWith('Copa FGF')).map(r=>r.lab+' '+r.gh+'-'+r.ga);
 return{year:G.year,chH:G.chH,supQ:G.supQ,rcgQ:G.rcgQ,dup,fgfRes,mid,titles:G.titles,cdbEntry:G.cdbEntry,div:G.div,fgfNew:G.fgf&&G.fgf.n}});
console.log(JSON.stringify(r,null,0));
const r2=await pg.evaluate(()=>{const T=__T;let n=0;while(T.G.day<Date.UTC(T.G.year,1,5)/864e5&&n<3000){n++;T.G.conf=90;if(T.curUF())T.quickPlay();else T.advance();T.G.press=null;T.G.press2=null}const G=T.G;return{chH:G.chH,sup:G.supQ,rcg:G.rcgQ,news:G.inbox.filter(m=>/Supercopa|Recopa/.test(m.title)).map(m=>m.title+': '+m.body)}});
console.log(JSON.stringify(r2,null,0));
await pg.evaluate(()=>{closeModal();__T.G.lastSummary=null;__T.G.tab='comps';__T.render()});await pg.waitForTimeout(300);await pg.click('[data-ct="camp"]');await pg.waitForTimeout(300);await pg.screenshot({path:'c-camp'+sx+'.png',fullPage:!mob});
await pg.click('[data-ct="fgf"]');await pg.waitForTimeout(300);await pg.screenshot({path:'c-fgf'+sx+'.png',fullPage:!mob});
const aw=await pg.evaluate(()=>__T.G.aw&&__T.G.aw[0]&&Object.keys(__T.G.aw[0].c));console.log('aw comps',aw);
console.log('ERRORS',errs);await b.close()})()
