const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const mob=process.argv[2]==='m';
const pg=await b.newPage(mob?{viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2}:{viewport:{width:1280,height:900},deviceScaleFactor:1});
await pg.addInitScript(()=>setInterval(()=>{const x=document.querySelector("#modal:not(.hide) [data-pq=\"-1\"]");if(x)x.click();const tg=document.querySelector("#modal:not(.hide)");if(tg&&/Guia rápido/.test(tg.textContent)){const c=tg.querySelector("[data-a=close]");c&&c.click()}const sg=document.querySelector("#modal:not(.hide) [data-a=subsug]");if(sg)sg.click()},100));
const errs=[];pg.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').slice(0,400)));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(300);
await pg.evaluate(()=>{const T=__T;let k=0;while(!T.curUF()&&k<200){k++;T.advance()}document.querySelector('#modal').classList.add('hide');startMatch(T.curUF())});
await pg.waitForTimeout(9000);await pg.screenshot({path:'live1'+(mob?'-m':'')+'.png'});
// procura um gol para fotografar o replay
let shot2=false;for(let i=0;i<120&&!shot2;i++){await pg.waitForTimeout(250);shot2=await pg.evaluate(()=>(()=>{const M=__T.lvM();return !!(M&&M.rep)})());if(shot2)await pg.screenshot({path:'live-rep'+(mob?'-m':'')+'.png'})}
await pg.evaluate(()=>{__T.lvM().spd=3;spdUI();});
for(let i=0;i<300;i++){await pg.waitForTimeout(500);const st=await pg.evaluate(()=>{if(document.querySelector('#modal').classList.contains('hide')){const M=__T.lvM();return M&&M.tk}const t=document.querySelector('#modal').innerText;if(/Intervalo/.test(t)){document.querySelector('[data-ht="1"]').click();return 'ht'}return 'end'});if(st==='end')break}
await pg.screenshot({path:'live-end'+(mob?'-m':'')+'.png'});
const r=await pg.evaluate(()=>{const M=__T.lvM();return({log:M.log.slice(0,40),S:M.S,tot:M.tot,ev:M.ev.length,score:[M.gu,M.go]})});
console.log(JSON.stringify(r).slice(0,4000));
console.log("FIM",await pg.evaluate(()=>{const M=__T.lvM();return [M.tk,M.tot,M.paused,M.on,M.q.length,M.q[0]&&Object.keys(M.q[0]).join("|"),document.querySelector("#modal").className]}));await pg.waitForTimeout(500);
console.log('ERRORS',errs.slice(0,10));await b.close()})();
