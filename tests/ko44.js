const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1280,height:900}});
await pg.addInitScript(()=>setInterval(()=>{const x=document.querySelector("#modal:not(.hide) [data-pq=\"-1\"]");if(x)x.click();const tg=document.querySelector("#modal:not(.hide)");if(tg&&/Guia rápido/.test(tg.textContent)){const c=tg.querySelector("[data-a=close]");c&&c.click()}},100));
const errs=[];pg.on('pageerror',e=>errs.push(e.message+(e.stack||'').slice(0,300)));
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(300);
await pg.evaluate(()=>{const T=__T;let k=0;while(!T.curUF()&&k<200){k++;T.advance()}document.querySelector('#modal').classList.add('hide');startMatch(T.curUF())});
const cv=await pg.$('#cv');await pg.waitForTimeout(1600);await cv.screenshot({path:'ko-start.png'});
const st=await pg.evaluate(()=>{const M=__T.lvM();return [M.ko1,M.q.length,Math.round(M.ball.x),Math.round(M.ball.y)]});console.log('start',st);
// salto para o intervalo
await pg.evaluate(()=>{const M=__T.lvM();M.spd=3;spdUI()});
for(let i=0;i<200;i++){await pg.waitForTimeout(500);const h=await pg.evaluate(()=>/Intervalo/.test(document.querySelector('#modal').innerText)&&!document.querySelector('#modal').classList.contains('hide'));if(h)break}
await pg.evaluate(()=>{document.querySelector('#modal').style.opacity='0.15'});await pg.waitForTimeout(1500);await cv.screenshot({path:'ko-ht.png'});
await pg.evaluate(()=>{document.querySelector('#modal').style.opacity='';document.querySelector('[data-ht="1"]').click();__T.lvM().spd=1;spdUI()});await pg.waitForTimeout(1500);await cv.screenshot({path:'ko-2nd.png'});
const r=await pg.evaluate(()=>{const M=__T.lvM();return [M.flip,M.q.length,M.tk]});console.log('2nd',r);
await pg.evaluate(()=>{const M=__T.lvM();M.spd=3;spdUI()});
for(let i=0;i<200;i++){await pg.waitForTimeout(500);const e=await pg.evaluate(()=>!document.querySelector('#modal').classList.contains('hide')&&/Voltar à prancheta/.test(document.querySelector('#modal').innerText));if(e)break}
console.log('ERRORS',errs);await b.close()})();
