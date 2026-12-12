const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1280,height:900}});
const errs=[];pg.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').slice(0,500)));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(500);
const N=+process.argv[2]||2;
for(let s=0;s<N;s++){const r=await pg.evaluate(()=>{const T=window.__T,y=T.G.year,t0=performance.now();let n=0,pr=0,mails=0,ans=0;
  while(T.G.year===y&&n<6000){n++;T.G.conf=Math.max(T.G.conf,40);if(T.curUF())T.quickPlay();else T.advance();
   if(T.G.press){pr++;T.closeModal&&0;document.querySelector('#modal').classList.add('hide');if(T.pressOpen()){for(let k=0;k<3&&document.querySelector('[data-pq]');k++){T.pressAns(Math.floor(Math.random()*3));ans++}}}
   for(const m of T.G.inbox)if(m.act&&m.act.k==='talk'&&!m.done&&!m._c){m._c=1;mails++;}
  }
  const G=T.G,sq=G.pl.filter(p=>p.club==='USR'),mor=sq.reduce((s,p)=>s+p.mor,0)/sq.length;
  return {y,ms:Math.round(performance.now()-t0),n,KB:Math.round(T.packG().length/1024),press:pr,ans,talks:mails,fan:Math.round(G.fan),conf:Math.round(G.conf),mor:Math.round(mor),prm:(G.prm||[]).length,feed:['man','boa','rede'].map(k=>(G.feed||[]).filter(x=>x.k===k).length).join('/'),rum:(G.rum||[]).length,offers:G.inbox.filter(m=>/O boato/.test(m.body||'')).length}});
 console.log(JSON.stringify(r));}
console.log('ERRORS',errs.slice(0,10));await b.close()})();
