const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1280,height:900}});
const errs=[];pg.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').slice(0,500)));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(500);
const N=+process.argv[2]||2;
for(let s=0;s<N;s++){const r=await pg.evaluate(()=>{const T=window.__T,y=T.G.year,t0=performance.now();let n=0;const k={},done={};
  while(T.G.year===y&&n<6000){n++;if(T.curUF())T.quickPlay();else T.advance();T.G.press=null;T.G.press2=null;document.querySelector('#modal').classList.add('hide');
   const G=T.G;if(G.jobless){const o=G.inbox.find(m=>m.act&&m.act.k==='job'&&!m.done&&m.act.exp>=G.day);if(o)act(o.id,true)}
   for(const m of G.inbox)if(m.act&&!m.done&&!m._c&&['mct'].includes(m.act.k)){m._c=1;act(m.id,Math.random()<.8);done[m.done]=(done[m.done]||0)+1}
   for(const m of G.inbox)if(!m._k&&/pedido|Pedido|contrato|Multa|renovar|Fim de contrato|Desligamento/.test(m.title)){m._k=1;k[m.title]=(k[m.title]||0)+1}}
  const G=T.G,m=G.mgr;return {y,ms:Math.round(performance.now()-t0),n,KB:Math.round(T.packG().length/1024),jl:!!G.jobless,club:G.clubs.USR.n,conf:Math.round(G.conf),w:Math.round(m.w/1000)+'k',ct:m.ct,pr:m.pr&&m.pr.k,dm:m.dm&&m.dm.txt,k,done}});
 console.log(JSON.stringify(r));}
console.log('ERRORS',errs.slice(0,10));await b.close()})();
