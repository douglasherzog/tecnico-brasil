const {chromium}=require('playwright');
(async()=>{const mob=process.argv[2]==='m';const b=await chromium.launch();const pg=await b.newPage(mob?{viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2}:{viewport:{width:1280,height:900}});
await pg.addInitScript(()=>setInterval(()=>{const x=document.querySelector("#modal:not(.hide) [data-pq=\"-1\"]");if(x)x.click();const tg=document.querySelector("#modal:not(.hide)");if(tg&&/Guia rápido/.test(tg.textContent)){const c=tg.querySelector("[data-a=close]");c&&c.click()}},100));
const errs=[];pg.on('pageerror',e=>errs.push(e.message+(e.stack||'').slice(0,300)));
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(300);
await pg.evaluate(()=>{const T=__T;let k=0;while(!T.curUF()&&k<200){k++;T.advance()}document.querySelector('#modal').classList.add('hide');startMatch(T.curUF())});
await pg.waitForTimeout(4000);
console.log('ref',await pg.evaluate(()=>{const M=__T.lvM();return JSON.stringify([M.ref,M.refD,M.refB,M.refK,document.querySelector('#mInfo').textContent.slice(-60)])}));
// força cansaço e abre a tela
await pg.evaluate(()=>{const M=__T.lvM();P(M.xi[7]).fit=55});await pg.click('#mSub');await pg.waitForTimeout(500);await pg.screenshot({path:'t46-sub'+(mob?'-m':'')+'.png'});
const sug=await pg.evaluate(()=>JSON.stringify(__T.subSug()));console.log('sug',sug);
await pg.click('[data-a="subsug"]');await pg.waitForTimeout(500);
console.log('after',await pg.evaluate(()=>{const M=__T.lvM();return [M.subs,M.paused,document.querySelector('#modal').classList.contains('hide')]}));
// atendimento: força lesão leve
await pg.evaluate(()=>{const M=__T.lvM();lvInjury(false,1,'l');});
console.log('trt',await pg.evaluate(()=>{const M=__T.lvM();return JSON.stringify([M.trt,M.xi.filter(x=>x===null).length,!!M.str])}));
await pg.waitForTimeout(3000);await pg.screenshot({path:'t46-trt'+(mob?'-m':'')+'.png'});
await pg.evaluate(()=>{const M=__T.lvM();M.trt.back=M.min;});await pg.waitForTimeout(4000);
console.log('back',await pg.evaluate(()=>{const M=__T.lvM();return JSON.stringify([M.trt,M.xi.filter(x=>x===null).length,M.tk,M.paused,M.q.length,M.hold,document.querySelector('#modal').className])}));
console.log('ERRORS',errs);await b.close()})();
