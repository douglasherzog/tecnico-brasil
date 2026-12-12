const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1280,height:900}});
const errs=[];pg.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').slice(0,400)));
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');
for(let s=0;s<4;s++){const r=await pg.evaluate(()=>{const T=window.__T,y=T.G.year,t0=performance.now();let n=0;
  while(T.G.year===y&&n<5000){n++;T.G.conf=Math.max(T.G.conf,40);if(T.curUF())T.quickPlay();else T.advance();}
  const G=T.G;const el=Object.keys(G.NTC).map(k=>k+':'+(G.NTC[k].r!==undefined?'r'+G.NTC[k].r:'')+' '+(G.NTC[k].tab?Object.entries(G.NTC[k].tab).sort((a,b)=>(b[1].p||b[1][0]||0)-(a[1].p||a[1][0]||0)).slice(0,4).map(e=>e[0]+JSON.stringify(e[1]).slice(0,30)).join(','):'' ));
  const nw=G.inbox.filter(m=>/Elimin|Copa do Mundo|classifica/i.test(m.title)).slice(0,4).map(m=>m.title);
  return {y,ms:Math.round(performance.now()-t0),el,nw}});console.log(JSON.stringify(r));}
console.log('ERRORS',errs.slice(0,10));await b.close()})();
