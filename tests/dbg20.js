const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1280,height:900}});
const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(500);
const r=await pg.evaluate(()=>{const T=window.__T;let n=0;const seen=new Set(),cnt={man:0,boa:0,rede:0,me:0};
 while(n<200&&T.G.day<T.G.day+999){n++;T.G.conf=99;if(T.curUF())T.quickPlay();else T.advance();if(T.G.press){document.querySelector('#modal').classList.add('hide');T.G.press=null;T.G.press2=null}
  for(const x of T.feedOf()){if(seen.has(x)){continue}seen.add(x);cnt[x.k]++;if(x.me)cnt.me++}}
 return {cnt,day:T.G.day,ex:T.feedOf().slice(0,12).map(x=>x.k+': '+x.t+' | '+x.b)}});
console.log(JSON.stringify(r,null,1));console.log(errs.slice(0,5));await b.close()})();
