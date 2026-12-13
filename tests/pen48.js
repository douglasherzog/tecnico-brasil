const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1280,height:900}});
await pg.addInitScript(()=>setInterval(()=>{const x=document.querySelector("#modal:not(.hide) [data-pq=\"-1\"]");if(x)x.click();const tg=document.querySelector("#modal:not(.hide)");if(tg&&/Guia rápido/.test(tg.textContent)){const c=tg.querySelector("[data-a=close]");c&&c.click()}},100));
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(300);
await pg.evaluate(()=>{const T=__T;T.G.cam='tat';let k=0;while(!T.curUF()&&k<200){k++;T.advance()}document.querySelector('#modal').classList.add('hide');startMatch(T.curUF())});
await pg.waitForTimeout(2500);
for(const s of ['o','u']){await pg.evaluate(s=>{const M=__T.lvM();M.q=[];M.hold=0;M.paused=true;const bs=lvPenScene(s,'def',null,['PEN '+s],'fim',null);for(const x of bs)lvB(x);M.paused=false},s);
 await pg.waitForTimeout(3500);await pg.screenshot({path:'pen-'+s+'.png'});await pg.waitForTimeout(4000)}
await b.close()})();
