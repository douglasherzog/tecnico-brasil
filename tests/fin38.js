const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const mob=process.argv[2]==='m',sx=mob?'-m':'';
const ctx=await b.newContext(mob?{...devices['iPhone 13']}:{viewport:{width:1280,height:900}});
await ctx.addInitScript(()=>{window.__W=[];window.claude={use:n=>Promise.resolve(n==='db'?{doc:p=>({set:async d=>{window.__W.push([p,JSON.parse(JSON.stringify(d))])}})}:null)};
 setInterval(()=>{const m=document.querySelector('#modal:not(.hide)');if(!m)return;const q=m.querySelector('[data-pq="-1"]');if(q){q.click();return}if(/Guia rápido|Quick guide/.test(m.innerText)){const c=m.querySelector('[data-a="close"]');c&&c.click()}},200)});
const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(800);
await pg.evaluate(()=>{for(let i=0;i<3;i++)setTimeout(()=>{throw new Error('erro de teste')},10);Promise.reject(new Error('promessa de teste'))});await pg.waitForTimeout(500);
await pg.evaluate(()=>{__T.G.tab='clube';__T.render()});await pg.waitForTimeout(200);const el=await pg.$('text=Diário de bordo');await el.scrollIntoViewIfNeeded();await pg.screenshot({path:'dg-card'+sx+'.png'});
await pg.click('[data-a="dgrep"]');await pg.waitForTimeout(200);await pg.fill('#dgT','o botão de proposta não fez nada');await pg.screenshot({path:'dg-modal'+sx+'.png'});await pg.click('[data-a="dgsend"]');await pg.waitForTimeout(800);
const w=await pg.evaluate(()=>window.__W);const last=w[w.length-1];console.log('writes',w.length,last&&last[0],JSON.stringify(last&&last[1].e.map(x=>[x.k,x.m,x.n,x.tab,x.clube,x.data])));
console.log('toast',await pg.evaluate(()=>document.querySelector('.toast')&&document.querySelector('.toast').textContent));
console.log('ERRORS (esperados 4 de teste)',errs.length,errs);await b.close()})()
