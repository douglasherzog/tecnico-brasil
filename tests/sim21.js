const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1280,height:900}});
const errs=[];pg.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').slice(0,500)));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(500);
console.log(await pg.evaluate(()=>{const T=__T,sq=T.G.pl.filter(p=>p.club==='USR');const tr={};for(const p of T.G.pl.slice(0,3000)){const k=T.persOf(p).tr;tr[k]=(tr[k]||0)+1}return JSON.stringify({tr,ldSq:sq.map(p=>T.persOf(p).ld).sort((a,b)=>b-a).join(','),capt:T.capt().n,clqs:T.clqs().map(g=>g.n+':'+g.m.length+' '+Math.round(g.mor))})}));
const N=+process.argv[2]||2;
for(let s=0;s<N;s++){const r=await pg.evaluate(()=>{const T=window.__T,y=T.G.year,t0=performance.now();let n=0;const k={clq:0,agt:0,raise:0},ans={};
  while(T.G.year===y&&n<6000){n++;T.G.conf=Math.max(T.G.conf,40);if(T.curUF())T.quickPlay();else T.advance();T.G.press=null;T.G.press2=null;
   for(const m of T.G.inbox)if(m.act&&k[m.act.k]!=null&&!m.done&&!m._c){m._c=1;k[m.act.k]++;act(m.id,Math.random()<.5);ans[m.done]=(ans[m.done]||0)+1}}
  const G=T.G,sq=G.pl.filter(p=>p.club==='USR'),mor=sq.reduce((s,p)=>s+p.mor,0)/sq.length;
  return {y,ms:Math.round(performance.now()-t0),n,KB:Math.round(T.packG().length/1024),jl:!!G.jobless,mor:Math.round(mor),k,ans,capt:T.capt()&&T.capt().n,cl:T.clqs().map(g=>g.n.slice(3)+':'+g.m.length+' '+Math.round(g.mor)).join(' | '),boa:G.feed.filter(x=>/Bate-boca|Racha|Clima tenso|pede para sair/.test(x.t)).length}});
 console.log(JSON.stringify(r));}
console.log('ERRORS',errs.slice(0,10));await b.close()})();
