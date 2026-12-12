const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message+(e.stack||'').slice(0,300)));
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(300);
const r=await pg.evaluate(()=>{const T=__T;T.takeJob('CCI');let k=0,u=0;const G0=T.G;while(T.G.day<Date.UTC(2027,6,1)/864e5&&k<4000){k++;T.G.conf=Math.max(T.G.conf,30);if(T.curUF()){u++;T.quickPlay()}else T.advance()}const G=T.G;return{u,day:G.day,jl:!!G.jobless,club:G.clubs.USR.n,euR:G.euR,in:G.inbox.slice(0,6).map(m=>m.title),jobs:G.jobs}});
console.log(JSON.stringify(r));console.log(errs);await b.close()})();
