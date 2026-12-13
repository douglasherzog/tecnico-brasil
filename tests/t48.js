const {chromium}=require('playwright');
(async()=>{const mob=process.argv[2]==='m';const b=await chromium.launch();const pg=await b.newPage(mob?{viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2}:{viewport:{width:1280,height:900}});
await pg.addInitScript(()=>setInterval(()=>{const x=document.querySelector("#modal:not(.hide) [data-pq=\"-1\"]");if(x)x.click();const tg=document.querySelector("#modal:not(.hide)");if(tg&&/Guia rápido/.test(tg.textContent)){const c=tg.querySelector("[data-a=close]");c&&c.click()}},100));
const errs=[];pg.on('pageerror',e=>errs.push(e.message+(e.stack||'').slice(0,300)));
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(300);
await pg.evaluate(()=>{const T=__T;T.G.cam='tat';let k=0;while(!T.curUF()&&k<200){k++;T.advance()}document.querySelector('#modal').classList.add('hide');startMatch(T.curUF())});
await pg.waitForTimeout(3000);
const st=()=>pg.evaluate(()=>{const M=__T.lvM();return JSON.stringify({tk:M.tk,subs:M.subs,left:__T.subLeft(),pend:(M.subPend||[]).length,paused:M.paused,q:M.q.length,subB:!!M.subB,offs:(M.offs||[]).length,st2:M.st2,tot:M.tot,cool:M.coolT})});
await pg.click('#mSub');await pg.waitForTimeout(400);
await pg.click('[data-so]');await pg.click('[data-si]');await pg.waitForTimeout(200);await pg.click('[data-a="subok"]');await pg.waitForTimeout(300);
console.log('pend',await st());
let shot=false;for(let i=0;i<60;i++){await pg.waitForTimeout(250);const s=JSON.parse(await st());if(s.subB&&!shot){shot=true;await pg.waitForTimeout(600);await pg.screenshot({path:'t48-board'+(mob?'-m':'')+'.png'});console.log('board',await st(),await pg.evaluate(()=>{const M=__T.lvM();return JSON.stringify(M.subB)}))}if(shot&&!s.subB&&s.pend===0)break}
console.log('after',await st(),await pg.evaluate(()=>{const M=__T.lvM();return JSON.stringify(M.xi.map(id=>M.shirt&&M.shirt[id]))}));
// cera
await pg.evaluate(()=>{const M=__T.lvM();M.gu=M.go+1;M.tk=82;M.min=82;M.q=[];M.hold=0});
await pg.evaluate(()=>{const s=__T.subSug();console.log('sug',JSON.stringify(s));if(s)subDo(s.o,s.i)});
console.log('cera pend',await st());
for(let i=0;i<60;i++){await pg.waitForTimeout(300);const s=JSON.parse(await st());if(s.offs&&s.pend===0){await pg.waitForTimeout(1500);await pg.screenshot({path:'t48-cera'+(mob?'-m':'')+'.png'});break}}
await pg.waitForTimeout(3000);console.log('cera after',await st());
// adversário
await pg.evaluate(()=>{const M=__T.lvM();M.osub.forEach(s=>s.m=M.min+1)});await pg.waitForTimeout(8000);console.log('opp',await st());
const log=await pg.evaluate(()=>[...document.querySelectorAll('#mLog > *')].slice(-14).map(x=>x.textContent).join('\n'));console.log(log);
console.log('ERRORS',errs);await b.close()})();
