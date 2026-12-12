const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const mob=process.argv[2]==='m',sx=mob?'-m':'';
const ctx=await b.newContext(mob?{...devices['iPhone 13'],acceptDownloads:true}:{viewport:{width:1280,height:900},acceptDownloads:true});
await ctx.addInitScript(()=>{setInterval(()=>{const m=document.querySelector('#modal:not(.hide)');if(!m)return;const q=m.querySelector('[data-pq="-1"]');if(q){q.click();return}if(/Guia rápido|Quick guide/.test(m.innerText)){const c=m.querySelector('[data-a="close"]');c&&c.click()}},200)});
const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').slice(0,400)));
await pg.goto('file:///home/user/tb/index.html');
await pg.click('[data-lang="en"]');await pg.waitForTimeout(200);await pg.screenshot({path:'q-setup-en'+sx+'.png'});
await pg.selectOption('#sDif','2');await pg.click('#sGo');await pg.waitForTimeout(1200);
await pg.evaluate(()=>{const T=__T;for(let k=0;k<6;k++){if(T.curUF())T.quickPlay();else T.advance();T.G.press=null;T.G.press2=null}T.render()});await pg.waitForTimeout(300);
await pg.screenshot({path:'q-home-en'+sx+'.png'});
console.log('dif',await pg.evaluate(()=>__T.G.dif),'tabs',await pg.evaluate(()=>document.querySelector('#tabs').innerText.replace(/\n/g,' | ')));
await pg.evaluate(()=>{__T.G.tab='clube';__T.render()});await pg.waitForTimeout(300);
await pg.evaluate(()=>document.querySelector('[data-a="rpt"]').scrollIntoView());await pg.screenshot({path:'q-cfg-en'+sx+'.png'});
await pg.click('#game [data-lang="es"]');await pg.waitForTimeout(300);console.log('es tabs',await pg.evaluate(()=>document.querySelector('#tabs').innerText.replace(/\n/g,' | ')));
await pg.click('#game [data-lang="pt"]');await pg.waitForTimeout(300);console.log('pt tabs',await pg.evaluate(()=>document.querySelector('#tabs').innerText.replace(/\n/g,' | ')));
await pg.click('[data-dif="0"]');await pg.waitForTimeout(200);console.log('dif2',await pg.evaluate(()=>__T.G.dif));
await pg.click('[data-a="rpt"]');await pg.waitForTimeout(300);await pg.screenshot({path:'q-rpt'+sx+'.png'});
const [d1]=await Promise.all([pg.waitForEvent('download',{timeout:5000}).catch(()=>null),pg.click('[data-a="rptdl"]')]);console.log('rpt download',d1&&d1.suggestedFilename());
if(d1){const p=await d1.path();console.log(require('fs').readFileSync(p,'utf8').slice(0,200))}
await pg.click('#modal [data-a="close"]');await pg.waitForTimeout(200);
const [d2]=await Promise.all([pg.waitForEvent('download',{timeout:8000}).catch(()=>null),pg.click('[data-a="bak"]')]);console.log('bak',d2&&d2.suggestedFilename());
if(d2){const p=await d2.path();const name0=await pg.evaluate(()=>__T.G.year);await pg.evaluate(()=>{__T.G.coach='Mudado'});await pg.setInputFiles('#impF',p);await pg.waitForTimeout(2000);console.log('restored coach',await pg.evaluate(()=>__T.G.coach))}
console.log('ERRORS',errs);await b.close()})();
