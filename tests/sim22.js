const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1280,height:900}});
const errs=[];pg.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').slice(0,500)));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(500);
const N=+process.argv[2]||2;
for(let s=0;s<N;s++){const r=await pg.evaluate(()=>{const T=window.__T,y=T.G.year,t0=performance.now();let n=0;const k={},done={},dl=[];
  while(T.G.year===y&&n<6000){n++;T.G.conf=Math.max(T.G.conf,40);if(T.curUF())T.quickPlay();else T.advance();T.G.press=null;T.G.press2=null;document.querySelector('#modal').classList.add('hide');
   if(T.G.dlS&&!dl.includes(T.G.dlS.k))dl.push(T.G.dlS.k+':'+T.G.dlS.L.length);
   for(const m of T.G.inbox)if(m.act&&!m.done&&!m._c&&['buy','sell','opt'].includes(m.act.k)){m._c=1;k[m.act.k]=(k[m.act.k]||0)+1;
     if(m.act.k!=='opt'&&Math.random()<.7){for(let r=0;r<3&&!m.done;r++){T.negModal(m.id);T.negAns(Math.floor(Math.random()*4))}}else act(m.id,Math.random()<.6);done[m.done]=(done[m.done]||0)+1}}
  const G=T.G;return {y,ms:Math.round(performance.now()-t0),n,KB:Math.round(T.packG().length/1024),jl:!!G.jobless,cash:Math.round(G.cash/1000),sq:G.pl.filter(p=>p.club==='USR').length,k,done,dl,opt:Object.keys(G.opt).length,optOut:Object.keys(G.optOut).length,sel:Object.keys(G.sel).length,owe:Object.keys(G.selOwe).length,cls:Object.keys(G.cls).length,multa:G.inbox.filter(m=>/saiu pela multa/.test(m.title)).length}});
 console.log(JSON.stringify(r));}
console.log('ERRORS',errs.slice(0,10));await b.close()})();
