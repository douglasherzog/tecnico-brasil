const {chromium}=require('playwright');
(async()=>{const mob=process.argv[2]==='m';const b=await chromium.launch();const pg=await b.newPage(mob?{viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2}:{viewport:{width:1280,height:900}});
await pg.addInitScript(()=>setInterval(()=>{const x=document.querySelector("#modal:not(.hide) [data-pq=\"-1\"]");if(x)x.click();const tg=document.querySelector("#modal:not(.hide)");if(tg&&/Guia rápido/.test(tg.textContent)){const c=tg.querySelector("[data-a=close]");c&&c.click()}},100));
const errs=[];pg.on('pageerror',e=>errs.push(e.message+(e.stack||'').slice(0,300)));
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(300);
await pg.evaluate(()=>{const T=__T;T.G.cam='tat';let k=0;while(!T.curUF()&&k<200){k++;T.advance()}document.querySelector('#modal').classList.add('hide');startMatch(T.curUF())});
await pg.waitForTimeout(3500);
console.log('info',await pg.evaluate(()=>[__T.lvM().var,document.querySelector('#mInfo').textContent.slice(-50)]));
const shot=async(n,ms)=>{await pg.waitForTimeout(ms);await pg.screenshot({path:'t47-'+n+(mob?'-m':'')+'.png'})};
// impedimento
await pg.evaluate(()=>{const M=__T.lvM();M.q=[];M.hold=0;M.spd=1;const bs=lvOffScene('u');for(const x of bs)lvB(x);});
await shot('off',3300);
console.log('flag',await pg.evaluate(()=>JSON.stringify(__T.lvM().flagUp)));
await pg.waitForTimeout(4000);
// VAR
await pg.evaluate(()=>{const M=__T.lvM();M.var=true;M.q=[];M.hold=0;for(const x of lvVarBeats('imp'))lvB(x)});
await shot('var',4200);await shot('tv',2600);
console.log('varS',await pg.evaluate(()=>JSON.stringify(__T.lvM().varS)));
await pg.waitForTimeout(3000);
// vantagem
await pg.evaluate(()=>{const M=__T.lvM();M.q=[];M.hold=0;for(const x of lvAdvScene('u'))lvB(x)});
await shot('adv',1700);await pg.waitForTimeout(3000);
// lesão leve + bola ao chão
await pg.evaluate(()=>{const M=__T.lvM();M.q=[];M.hold=0;lvInjury(false,1,'l')});await pg.waitForTimeout(9000);
// pênalti com VAR
await pg.evaluate(()=>{const M=__T.lvM();M.q=[];M.hold=0;const bs=lvPenScene('u','gol',null,['Pênalti!'],'Gol!',null);console.log(bs.length);for(const x of bs)lvB(x)});await pg.waitForTimeout(6000);
// acréscimos
await pg.evaluate(()=>{const M=__T.lvM();M.ex=3});await shot('ex',800);
const log=await pg.evaluate(()=>[...document.querySelectorAll('#mLog > *')].slice(-25).map(x=>x.textContent).join('\n'));console.log(log);
// segurança e suborno
const r=await pg.evaluate(()=>{const T=__T,G=T.G;G.cash=5e7;const s0=stdD().seg||0;segUp();const s1=stdD().seg;const html=secRow();
 G.brbI=null;evMail('brb',{v:1000});const t0=G.inbox[0].title;act(G.inbox[0].id,true);const a=JSON.stringify([G.brb,!!G.brbI]);G.brbI.d=0;G.brbI.p=1;const c0=G.conf;brbTick();return {s0,s1,html:html.slice(0,120),a,conf:[c0,G.conf],mail:G.inbox[0].title,t0}});
console.log(JSON.stringify(r));
console.log('ERRORS',errs);await b.close()})();
