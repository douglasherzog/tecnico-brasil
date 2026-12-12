const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1280,height:900}});
const errs=[];pg.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').slice(0,500)));
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(500);
console.log(await pg.evaluate(()=>{const T=__T,miss=[];const pairs=`${'x'}`;return JSON.stringify({usr:T.rivalsOf('USR'),gre:T.rivalsOf('GRE'),boc:T.rivalsOf('BOC'),n:T.clName('GRE','INT')})}));
const N=+process.argv[2]||2;
for(let s=0;s<N;s++){const r=await pg.evaluate(()=>{const T=window.__T,y=T.G.year,t0=performance.now();let n=0,cls=[];
  while(T.G.year===y&&n<6000){n++;T.G.conf=Math.max(T.G.conf,40);const f=T.curUF();if(f){if(T.isCl(f.h,f.a))cls.push(f.lab+' '+f.h+'-'+f.a);T.quickPlay()}else T.advance();if(T.G.press){document.querySelector('#modal').classList.add('hide');if(T.pressOpen())for(let k=0;k<3&&document.querySelector('[data-pq]');k++)T.pressAns(0)}}
  const G=T.G;return {y,ms:Math.round(performance.now()-t0),cls,rivY:G.rivY,rivH:G.rivH,fan:Math.round(G.fan),conf:Math.round(G.conf),news:G.inbox.filter(m=>/Cl[aá]ss|Gre-Nal|Clima de|Balanço/.test(m.title)).map(m=>m.title).slice(0,8)}});
 console.log(JSON.stringify(r));}
// take Grêmio job and check rivals
console.log(await pg.evaluate(()=>{const T=__T;T.takeJob('GRE');return JSON.stringify({oid:T.G.clubs.USR.oid,riv:T.rivalsOf('USR'),inter:T.rivalsOf('INT'),fan:T.G.fan,card:T.rivCard().length})}));
console.log('ERRORS',errs.slice(0,10));await b.close()})();
