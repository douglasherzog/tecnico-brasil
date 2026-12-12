const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const mob=process.argv[2]==='m',sx=mob?'-m':'';
const ctx=await b.newContext(mob?{...devices['iPhone 13']}:{viewport:{width:1280,height:900}});const pg=await ctx.newPage();
const errs=[];pg.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').slice(0,400)));
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(500);
await pg.evaluate(()=>{const T=__T;for(let i=0;i<50;i++){const f=T.curUF();if(f&&T.isCl(f.h,f.a))break;T.G.press=null;if(f)T.quickPlay();else T.advance()}document.querySelector('#modal').classList.add('hide');T.G.tab='inicio';T.render()});
await pg.waitForTimeout(600);
const pq=await pg.evaluate(()=>{const e=document.querySelector('#modal:not(.hide) h2');return e&&e.textContent});console.log('pre modal',pq);
await pg.screenshot({path:'riv-press'+sx+'.png'});
for(let i=0;i<8;i++){const c=await pg.evaluate(()=>{const b=document.querySelector('#modal:not(.hide) [data-pq="0"]');if(b){b.click();return 1}return 0});await pg.waitForTimeout(450);if(!c&&i>2)break}
console.log('prov',await pg.evaluate(()=>JSON.stringify(__T.G.prov)));
await pg.evaluate(()=>scrollTo(0,0));await pg.screenshot({path:'riv-card'+sx+'.png'});
await pg.click('[data-a="play"]');await pg.waitForTimeout(2500);await pg.screenshot({path:'riv-live'+sx+'.png'});
await pg.evaluate(()=>{document.querySelector('[data-a="skip"]').click()});await pg.waitForTimeout(500);
await pg.evaluate(()=>document.querySelector('[data-a="mdone"]').click());await pg.waitForTimeout(800);
const pm=await pg.evaluate(()=>{const e=document.querySelector('#modal:not(.hide)');return e&&e.innerText.slice(0,200)});console.log('post',pm);
await pg.evaluate(()=>{document.querySelector('#modal').classList.add('hide');__T.G.press=null});
await pg.click('[data-tab="clube"]');await pg.waitForTimeout(300);await pg.screenshot({path:'riv-clube'+sx+'.png'});
console.log('ERRORS',errs);await b.close()})();
