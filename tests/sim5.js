const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1280,height:900}});
const errs=[];pg.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').slice(0,300)));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');
const N=+process.argv[2]||3;
for(let s=0;s<N;s++){const r=await pg.evaluate(()=>{const T=window.__T,y=T.G.year,t0=performance.now();let n=0;
  while(T.G.year===y&&n<4000){n++;T.G.conf=Math.max(T.G.conf,40);if(T.curUF())T.quickPlay();else T.advance();}
  const G=T.G,avg=ids=>{const a=ids.map(i=>G.clubs[i].r);return (a.reduce((x,y)=>x+y,0)/a.length).toFixed(1)};
  const sz=T.packG().length;const aw=G.aw[0];
  const ar=k=>aw&&aw.c[k]?aw.c[k].art[0].slice(0,3).join(' '):'-';
  const H=G.hist[0].lines.filter(l=>/Libert|Sul-Am|Intercont|Mundial|Recopa/.test(l));
  const nw=G.inbox.filter(m=>/Libertadores|Sul-Americana|Intercontinental|Mundial|Recopa/.test(m.title)).slice(0,6).map(m=>m.title+': '+m.body.slice(0,90));
  const ARG=Object.keys(G.clubs).filter(i=>G.clubs[i].co==='ARG'),EU=Object.keys(G.clubs).filter(i=>['ESP','ENG'].includes(G.clubs[i].co));
  return {y,ms:Math.round(performance.now()-t0),div:G.div,cash:Math.round(G.cash/1e3)+'k',pl:G.pl.length,KB:Math.round(sz/1024),A:avg(G.lg.A),ARG:avg(ARG),EU:avg(EU),libH:G.libH,saH:G.saH,hist:JSON.stringify(G.libHist),cont:Object.keys(G.cont),artLIB:ar('LIB'),artSUL:ar('SUL'),artCWC:ar('CWC'),H,nw,cq:G.cq&&G.cq.d}});
 console.log(JSON.stringify(r));}
const z=await pg.evaluate(async()=>{__T.save();await new Promise(r=>setTimeout(r,1500));return localStorage.getItem('tecnico-brasil-v1').length});
console.log('stored KB',Math.round(z/1024));
console.log('ERRORS',errs.slice(0,10));await b.close()})();
