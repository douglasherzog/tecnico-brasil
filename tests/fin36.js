const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const mob=process.argv[2]==='m',sx=mob?'-m':'';
const ctx=await b.newContext(mob?{...devices['iPhone 13']}:{viewport:{width:1280,height:900}});
await ctx.addInitScript(()=>{setInterval(()=>{const m=document.querySelector('#modal:not(.hide)');if(!m)return;const q=m.querySelector('[data-pq="-1"]');if(q){q.click();return}if(/Guia rápido|Quick guide/.test(m.innerText)){const c=m.querySelector('[data-a="close"]');c&&c.click()}},200)});
const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').slice(0,400)));
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(1000);
const a=await pg.evaluate(()=>{const T=__T,G=T.G;const st=G.est2.st;return{n:Object.keys(st).length,sizes:Object.fromEntries(Object.entries(st).map(([k,e])=>[k,e.ids.length])),fill:Object.keys(G.clubs).filter(i=>i[0]==='Z'&&i.length===4).length,slots:G.cal.filter(s=>s.c==='est2').length,u:T.e2U(),obj:G.obj.est}});console.log(JSON.stringify(a));
// assume o Cruzeiro antes do estadual
const b1=await pg.evaluate(()=>{const T=__T,G=T.G;T.takeJob('CRU');const t0=performance.now();let n=0;const labs=[];while(G.day<T.G.day+1&&n<1)n++;
 let k=0;while(G.mon<G.year*12+5&&k<3000){k++;G.conf=Math.max(G.conf,70);if(T.curUF()){const f=T.curUF();if(/Mineiro/.test(f.lab))labs.push(f.lab);T.quickPlay()}else T.advance();G.press=null;G.press2=null}
 const e=G.est2.st.MG;return{club:G.clubs.USR.n,u:T.e2U(),obj:G.obj.est,labs:labs.length,last:labs.slice(-3),champ:e.champ&&G.clubs[e.champ].n,rank:e.rank&&e.rank.indexOf('USR')+1,titles:G.titles,ms:Math.round(performance.now()-t0),estQ:Object.keys(G.estQ||{}).length,others:['SP','RJ','AC'].map(u=>G.est2.st[u].champ&&G.clubs[G.est2.st[u].champ].n)}});console.log(JSON.stringify(b1));
await pg.evaluate(()=>{closeModal();__T.G.tab='comps';__T.render()});await pg.waitForTimeout(200);
await pg.click('.ctabs [data-ct="e2"], .ctabs button:has-text("Mineiro")').catch(e=>console.log('no tab',e.message.slice(0,80)));await pg.waitForTimeout(300);await pg.screenshot({path:'e2-tab'+sx+'.png',fullPage:false});
await pg.click('.ctabs button:has-text("Estaduais")');await pg.waitForTimeout(300);await pg.selectOption('[data-e2s]','SP');await pg.waitForTimeout(300);await pg.screenshot({path:'e2-all'+sx+'.png',fullPage:true});
const r=await pg.evaluate(()=>{const T=__T,y=T.G.year;let n=0;const t0=performance.now();while(T.G.year<=y+1&&n<12000){n++;T.G.conf=Math.max(T.G.conf,70);if(T.curUF())T.quickPlay();else T.advance();T.G.press=null;T.G.press2=null}const G=T.G;return{y:G.year,ms:Math.round(performance.now()-t0),u:T.e2U(),div:G.div,titles:G.titles,e2H:Object.keys(G.e2H||{}).length,lines:G.lastSummary&&G.lastSummary.lines}});console.log(JSON.stringify(r));
console.log('ERRORS',errs);await b.close()})()
