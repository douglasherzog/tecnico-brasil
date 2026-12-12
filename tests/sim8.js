const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1280,height:900}});
const errs=[];pg.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').slice(0,500)));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await pg.goto('file:///home/user/tb/index.html');const t0=Date.now();await pg.click('#sGo');await pg.waitForTimeout(500);console.log('newgame ms',Date.now()-t0,errs);
const st=await pg.evaluate(()=>{const G=__T.G;return{v:G.v,clubs:Object.keys(G.clubs).length,F:Object.keys(G.F).length,cont:Object.keys(G.cont),ucl:G.cont.UCL&&{n:G.cont.UCL.e.all.length,ed:G.cont.UCL.ed,tab:Object.keys(G.cont.UCL.tab).length,top:G.cont.UCL.ord?0:Object.entries(G.cont.UCL.tab).sort((a,b)=>b[1].pts-a[1].pts).slice(0,3).map(x=>x[0]+x[1].pts)},eng:G.FS.ENG1&&Object.values(G.FS.ENG1.ph.lg.tab).reduce((s,t)=>s+t.j,0)/20,nts:Object.keys(G.nts).length,nl:G.NTC.NL2026&&G.NTC.NL2026.qf}});console.log(JSON.stringify(st));
const N=+process.argv[2]||2;
for(let s=0;s<N;s++){const r=await pg.evaluate(()=>{const T=window.__T,y=T.G.year,t0=performance.now();let n=0;
  while(T.G.year===y&&n<6000){n++;T.G.conf=Math.max(T.G.conf,40);if(T.curUF())T.quickPlay();else T.advance();}
  const G=T.G,sz=T.packG().length;
  const eu=['ENG1','ENG2','ESP1','ITA2','GER1','FRA1','SCO1','AUT1'].map(k=>k+':'+JSON.stringify(G.F[k].hist[y]||'-'));
  const mv=G.euRes?Object.entries(G.euRes.r).slice(0,4).map(([k,v])=>k+' dn '+v.down.join(',')+' up '+v.up.join(',')):[];
  const ch=['UCL','UEL','UECL','MUN','CCC','LIB'].map(k=>k+':'+((G.chH||{})[k]||{})[y]);
  const H=G.hist[0].lines.slice(0,3);
  const nt=Object.keys(G.NTC).map(k=>k+(G.NTC[k].ch?'='+G.NTC[k].ch:'')+(G.NTC[k].q?' q'+G.NTC[k].q.length:''));
  return {y,ms:Math.round(performance.now()-t0),n,KB:Math.round(sz/1024),pl:G.pl.length,eu,mv,ch,nt,H}});
 console.log(JSON.stringify(r));}
const z=await pg.evaluate(async()=>{__T.save();await new Promise(r=>setTimeout(r,2500));return localStorage.getItem('tecnico-brasil-v1').length});
console.log('stored KB',Math.round(z/1024));
console.log('ERRORS',errs.slice(0,10));await b.close()})();
