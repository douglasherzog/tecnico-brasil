const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const mob=process.argv[2]==='m',sx=mob?'-m':'';
const ctx=await b.newContext(mob?{...devices['iPhone 13']}:{viewport:{width:1280,height:900}});
await ctx.addInitScript(()=>{setInterval(()=>{const m=document.querySelector('#modal:not(.hide)');if(!m)return;const q=m.querySelector('[data-pq="-1"]');if(q){q.click();return}if(/Guia rápido|Quick guide/.test(m.innerText)){const c=m.querySelector('[data-a="close"]');c&&c.click()}},200)});
const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').slice(0,400)));
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(1200);
const r=await pg.evaluate(()=>{const T=__T;let n=0;while(T.G.res.length<22&&n<3000){n++;T.G.conf=90;if(T.curUF())T.quickPlay();else T.advance();T.G.press=null;T.G.press2=null}while(!T.curUF()&&n<4000){n++;T.advance()}T.render();const G=T.G;return{v:G.v,m:G.an.m.length,lp:G.an.lp,gb:G.an.gb,pf:Object.keys(G.pf).length,ins:T.anIns().map(x=>x[1]),mails:G.inbox.filter(m=>m.title==='Relatório do mês').length,pos:T.uLgPos(),last:G.an.m.slice(-3)}});
console.log(JSON.stringify(r,null,1));
await pg.waitForTimeout(300);await pg.evaluate(()=>{const m=document.querySelector('#modal:not(.hide) [data-a="close"]');m&&m.click()});
await pg.click('[data-a="orep"]');await pg.waitForTimeout(300);await pg.screenshot({path:'r-orep'+sx+'.png',fullPage:false});
console.log('orep',(await pg.evaluate(()=>document.querySelector('#modal').innerText)).slice(0,600));
const bt=await pg.$('#modal [data-a="orst"]');if(bt){await bt.click();await pg.waitForTimeout(200);console.log('st',await pg.evaluate(()=>__T.G.tac.st))}else{await pg.click('#modal [data-a="close"]')}
await pg.evaluate(()=>{__T.G.tab='stats';__T.render()});await pg.waitForTimeout(200);await pg.click('[data-st="an"]');await pg.waitForTimeout(300);
await pg.screenshot({path:'r-an'+sx+'.png',fullPage:true});
const pid=await pg.evaluate(()=>Object.keys(__T.G.pf)[0]);await pg.evaluate(id=>playerModal(id),pid);await pg.waitForTimeout(300);await pg.screenshot({path:'r-pl'+sx+'.png'});
console.log('ERRORS',errs);await b.close()})()
