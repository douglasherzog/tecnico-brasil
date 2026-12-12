const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message+(e.stack||'').slice(0,300)));
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(300);
const r=await pg.evaluate(()=>{const T=__T;T.takeJob('CCI');let k=0;while(T.G.day<Date.UTC(2027,4,1)/864e5&&k<4000){k++;T.G.conf=Math.max(T.G.conf,30);if(T.curUF())T.quickPlay();else T.advance()}
 const G=T.G;G.FS.ENG1.ann.USR.pts=-50;T.euEnd();const fa=G.fireAt;for(let i=0;i<5&&!T.G.jobless;i++){if(T.curUF())T.quickPlay();else T.advance()}
 return{fa,jl:!!T.G.jobless,club:T.G.clubs.USR.n,euR:T.G.euR,cci:T.G.F.ENG2.ids.includes('CCI'),in:T.G.inbox.slice(0,4).map(m=>m.title)}});
console.log(JSON.stringify(r));console.log(errs);await b.close()})();
