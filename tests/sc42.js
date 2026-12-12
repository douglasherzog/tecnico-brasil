const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const mob=process.argv[2]==='m';
const pg=await b.newPage(mob?{viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2}:{viewport:{width:1280,height:900},deviceScaleFactor:1});
await pg.addInitScript(()=>setInterval(()=>{const x=document.querySelector("#modal:not(.hide) [data-pq=\"-1\"]");if(x)x.click();const tg=document.querySelector("#modal:not(.hide)");if(tg&&/Guia rápido/.test(tg.textContent)){const c=tg.querySelector("[data-a=close]");c&&c.click()}},100));
const errs=[];pg.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').slice(0,300)));
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(300);
await pg.evaluate(()=>{const T=__T;let k=0;while(!T.curUF()&&k<200){k++;T.advance()}document.querySelector('#modal').classList.add('hide');startMatch(T.curUF())});
await pg.waitForTimeout(2500);
await pg.evaluate(c=>{const M=__T.lvM();M.paused=true;clearTimeout(M.tm);__T.G.cam=c},process.env.CAM||'tat');
const cv=await pg.$('#cv');
for(const pat of ['tabela','cruz','enfiada','indiv','fora']){
 await pg.evaluate(p=>{const M=__T.lvM();M.q=[];M.lay=null;const sh=lvSide('u').find(x=>x.p.pos==='ATA')||lvSide('u')[9];lvAttack('u',sh,p).forEach(lvB);lvShot('u','def','chute teste',0,null,{pat:p});lvB({lay:null,d:.05});window.__kx=[];},pat);
 const xs=[];for(let i=0;i<14;i++){await pg.waitForTimeout(250);xs.push(await pg.evaluate(()=>{const M=__T.lvM();return Math.round(M.ball.x)+','+Math.round(M.ball.y)+(M.bf?'*':'')}));if(i===6||i===10)await cv.screenshot({path:`s42-${pat}-${i}${mob?'-m':''}.png`})}
 console.log(pat,xs.join(' '));await pg.waitForTimeout(1200)}
await pg.evaluate(()=>{const M=__T.lvM();M.q=[];M.paused=false;tick()});await pg.waitForTimeout(15000);await cv.screenshot({path:'s42-live.png'});
console.log('ERRORS',errs.slice(0,10));await b.close()})();
