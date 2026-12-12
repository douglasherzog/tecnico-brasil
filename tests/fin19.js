const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const mob=process.argv[2]==='m',sx=mob?'-m':'';
const ctx=await b.newContext(mob?{...devices['iPhone 13']}:{viewport:{width:1280,height:900}});
const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').slice(0,400)));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(900);
console.log('tut',await pg.evaluate(()=>document.querySelector('#modal:not(.hide)')?.innerText.slice(0,60)));
await pg.screenshot({path:'tut'+sx+'.png'});
for(let i=0;i<4;i++){await pg.click('#modal [data-tut]:last-of-type');await pg.waitForTimeout(150)}
await pg.screenshot({path:'tut5'+sx+'.png'});
await pg.click('#modal button[data-a="close"].pri');await pg.waitForTimeout(200);
await pg.click('#hTheme');await pg.waitForTimeout(300);await pg.screenshot({path:'day'+sx+'.png'});
await pg.click('[data-tab="tatica"]');await pg.waitForTimeout(300);await pg.screenshot({path:'day-tac'+sx+'.png'});
await pg.click('[data-tab="inicio"]');await pg.waitForTimeout(200);await pg.click('#hGo');await pg.waitForTimeout(600);
await pg.click('[data-a="play"]');await pg.waitForTimeout(3000);await pg.screenshot({path:'day-live'+sx+'.png'});
console.log('snd',await pg.evaluate(()=>document.querySelector('#mSnd').textContent));
await pg.click('#mSnd');await pg.waitForTimeout(200);await pg.click('#mSnd');await pg.waitForTimeout(200);
await pg.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>x.dataset.a==='skip');b.click()});await pg.waitForTimeout(600);
await pg.evaluate(()=>{const x=document.querySelector('[data-a="mdone"]');x&&x.click()});await pg.waitForTimeout(800);
await pg.evaluate(()=>{const x=document.querySelector('#modal:not(.hide) [data-pq="-1"]');x&&x.click()});await pg.waitForTimeout(400);
// seleção
await pg.evaluate(()=>{const T=__T,G=T.G;G.nt.me=true;G.nt.co='BRA';G.nt.cf=60;G.nt.res=G.nt.res||[];const br=G.pl.filter(p=>(p.na||'BRA')==='BRA'&&p.club&&p.club!=='RET').sort((a,b)=>b.ovr-a.ovr).slice(0,23);G.nt.conv=br.map(p=>p.id);G.nt.res.unshift({d:G.day,y:G.year,op:'ARG',gb:2,go:1,home:true,o:'V',sc:[br[10].n,br[12].n],lab:'Eliminatórias · 5ª rodada'});G.tab='inicio';T.render()});
await pg.waitForTimeout(300);await pg.screenshot({path:'ntcard'+sx+'.png'});
await pg.click('[data-ntlv="0"]');await pg.waitForTimeout(4000);await pg.screenshot({path:'ntlive'+sx+'.png'});
await pg.click('[data-nls="0"]');await pg.waitForTimeout(500);
console.log('nl',await pg.evaluate(()=>document.querySelector('#nlS').textContent+' | '+[...document.querySelectorAll('#nlL p')].slice(0,3).map(p=>p.textContent).join(' / ')));
await pg.screenshot({path:'ntlive-end'+sx+'.png'});
await pg.click('[data-a="nlclose"]');await pg.waitForTimeout(300);
console.log('ERRORS',errs);await b.close()})();
