const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1280,height:900}});
const errs=[];pg.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').slice(0,500)));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(500);
const N=+process.argv[2]||2;
for(let s=0;s<N;s++){const r=await pg.evaluate(()=>{const T=window.__T,y=T.G.year,t0=performance.now();let n=0;const ev={},done={};let pre=null;
  while(T.G.year===y&&n<6000){n++;if(T.preOpen()&&!pre){pre=Math.floor(Math.random()*3);T.preChoose(pre)}if(T.curUF())T.quickPlay();else T.advance();T.G.press=null;T.G.press2=null;document.querySelector('#modal').classList.add('hide');
   const G=T.G;if(G.jobless){const o=G.inbox.find(m=>m.act&&m.act.k==='job'&&!m.done&&m.act.exp>=G.day);if(o)act(o.id,true)}
   for(const m of G.inbox)if(m.act&&!m.done&&!m._c&&m.act.k==='evt'){m._c=1;ev[m.act.id]=(ev[m.act.id]||0)+1;act(m.id,Math.random()<.5);done[m.done]=(done[m.done]||0)+1}}
  const G=T.G,e=G.ev;return {y,ms:Math.round(performance.now()-t0),n,KB:Math.round(T.packG().length/1024),jl:!!G.jobless,pre:e.pre&&e.pre.res,ev,done,aw:e.aw.slice(0,5),cgt:e.cgt,cg:e.cg}});
 console.log(JSON.stringify(r));}
console.log('ERRORS',errs.slice(0,10));await b.close()})();
