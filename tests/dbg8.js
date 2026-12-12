const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage();
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(300);
const r=await pg.evaluate(()=>{const T=__T;let n=0;try{while(n<6000){n++;T.G.conf=60;if(T.curUF())T.quickPlay();else T.advance()}}catch(e){const s=T.G.cal[T.G.ci];const S=T.G.FS[s.lg];return{e:e.message,st:e.stack.slice(0,600),s,ph:S&&JSON.stringify(S.ph[s.k]).slice(0,300),day:T.G.day}}return 'noerr'});
console.log(JSON.stringify(r));await b.close()})();
