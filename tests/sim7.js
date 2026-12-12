const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1280,height:900}});
const errs=[];pg.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').slice(0,400)));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');
const N=+process.argv[2]||3;
for(let s=0;s<N;s++){const r=await pg.evaluate(()=>{const T=window.__T,y=T.G.year,t0=performance.now();let n=0;
  while(T.G.year===y&&n<5000){n++;T.G.conf=Math.max(T.G.conf,40);if(T.curUF())T.quickPlay();else T.advance();}
  const G=T.G,sz=T.packG().length;
  const fl=Object.keys(G.F||{}).map(k=>k+':'+JSON.stringify(G.F[k].hist).slice(0,90));
  const H=G.hist[0].lines.filter(l=>/Concacaf|Copa Am|Ouro|Elimin|Mundial|Libert/.test(l));
  const nts=G.nts?Object.keys(G.nts).length:0;
  const nw=G.inbox.filter(m=>/Concacaf|Copa Am|Ouro|Elimin|Sele/.test(m.title)).slice(0,5).map(m=>m.title+': '+m.body.slice(0,80));
  return {y,ms:Math.round(performance.now()-t0),n,KB:Math.round(sz/1024),pl:G.pl.length,clubs:Object.keys(G.clubs).length,lt:Object.values(G.clubs).filter(c=>c.lt).length,cont:Object.keys(G.cont||{}),nts,fl,H,nw}});
 console.log(JSON.stringify(r,null,0));}
const z=await pg.evaluate(async()=>{__T.save();await new Promise(r=>setTimeout(r,1500));return localStorage.getItem('tecnico-brasil-v1').length});
console.log('stored KB',Math.round(z/1024));
console.log('ERRORS',errs.slice(0,10));await b.close()})();
