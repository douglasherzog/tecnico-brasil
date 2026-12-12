const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1280,height:900}});
const errs=[];pg.on('pageerror',e=>errs.push(e.message));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');
const N=+process.argv[2]||3;
for(let s=0;s<N;s++){const r=await pg.evaluate(()=>{const T=window.__T,G0=T.G,y=G0.year,t0=performance.now();let n=0;
  while(T.G.year===y&&n<3000){n++;T.G.conf=Math.max(T.G.conf,40);if(T.curUF())T.quickPlay();else T.advance();}
  const G=T.G,avg=L=>{const a=(L==='D'?G.dpool:G.lg[L]).map(i=>G.clubs[i].r);return (a.reduce((x,y)=>x+y,0)/a.length).toFixed(1)};
  const fr=G.pl.filter(p=>!p.club).length;const sz=T.packG().length;
  const aw=G.aw[0];const ss=k=>aw&&aw.c[k]?aw.c[k].art[0].slice(0,3).join(' ')+' | craque '+(aw.c[k].cr?aw.c[k].cr.slice(0,3).join(' '):'-'):'-';
  return {y,ms:Math.round(performance.now()-t0),steps:n,div:G.div,cash:G.cash,conf:Math.round(G.conf),pl:G.pl.length,free:fr,sizeKB:Math.round(sz/1024),A:avg('A'),B:avg('B'),C:avg('C'),D:avg('D'),usr:G.clubs.USR.r,artA:ss('A'),artC:ss('C'),artG:ss('G1'),hist:G.hist[0].lines.slice(0,4).join(" / "),tit:G.titles.join(","),tx:(G.tx||[]).length,cdb:G.hist[0]&&0,cdbC:(G.aw[0]&&G.aw[0].c.CB?G.aw[0].c.CB.art[0].join(" "):"")}});
 console.log(JSON.stringify(r));}
console.log('ERRORS',errs.slice(0,10));await b.close()})();
