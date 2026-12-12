const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1280,height:900}});
const errs=[];pg.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').slice(0,500)));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await pg.goto('file:///home/user/tb/index.html');const t0=Date.now();await pg.click('#sGo');await pg.waitForTimeout(500);console.log('newgame ms',Date.now()-t0,errs);
const st=await pg.evaluate(()=>{const G=__T.G;return{v:G.v,clubs:Object.keys(G.clubs).length,F:Object.keys(G.F).length,cont:Object.keys(G.cont),acle:G.cont.ACLE&&{W:G.cont.ACLE.e.W.length,E:G.cont.ACLE.e.E.length,tab:Object.keys(G.cont.ACLE.tab).length},caf:G.cont.CAFCL&&Object.keys(G.cont.CAFCL.tab).length,jpn:G.FS.JPN1&&Object.values(G.FS.JPN1.ph.lg.tab).reduce((s,t)=>s+t.j,0)/20,egi:G.FS.EGI1&&Object.values(G.FS.EGI1.ph.lg.tab).reduce((s,t)=>s+t.j,0)/20,nts:Object.keys(G.nts).length,cal:G.cal.filter(s=>s.c==='ntt').map(s=>s.id+s.k).slice(0,12).join(' ')}});console.log(JSON.stringify(st));
const N=+process.argv[2]||2;
for(let s=0;s<N;s++){const r=await pg.evaluate(()=>{const T=window.__T,y=T.G.year,t0=performance.now();let n=0;
  while(T.G.year===y&&n<6000){n++;T.G.conf=Math.max(T.G.conf,40);if(T.curUF())T.quickPlay();else T.advance();}
  const G=T.G,sz=T.packG().length;
  const af=['JPN1','SAU1','AUS1','EGI1','MAR1','RSA1','KOR1','CHN1','OFC1'].map(k=>k+':'+JSON.stringify(G.F[k].hist[y]||'-')+' n'+G.F[k].ids.length+'/'+G.F[k].rsv.length);
  const mv=G.euRes?Object.entries(G.euRes.r).filter(([k])=>/1$/.test(k)&&['JPN1','EGI1','MAR1','RSA1'].includes(k)).map(([k,v])=>k+' dn '+v.down.join(',')+' up '+v.up.join(',')):[];
  const ch=['ACLE','CAFCL','CAFCC','MUN','UCL','CWC'].map(k=>k+':'+((G.chH||{})[k]||{})[y]);
  const nt=Object.keys(G.NTC).filter(k=>/^(WC|IP|CQ|EL|WQ|AQ|FQ|OQ)/.test(k)).map(k=>k+(G.NTC[k].ch?'='+G.NTC[k].ch:'')+(G.NTC[k].q?' q'+G.NTC[k].q.join(','):'')+(G.NTC[k].po?' po'+G.NTC[k].po:''));
  return {y,ms:Math.round(performance.now()-t0),n,KB:Math.round(sz/1024),pl:G.pl.length,nt,wc:(G.NTC['WC'+y]?{ch:G.NTC['WC'+y].ch,v:G.NTC['WC'+y].vice,t:G.NTC['WC'+y].third,n:G.NTC['WC'+y].g.flat().length,f:G.NTC['WC'+y].f,sf:G.NTC['WC'+y].sf}:null)}});
 console.log(JSON.stringify(r));}
const z=await pg.evaluate(async()=>{__T.save();await new Promise(r=>setTimeout(r,2500));return localStorage.getItem('tecnico-brasil-v1').length});
console.log('stored KB',Math.round(z/1024));
console.log('ERRORS',errs.slice(0,10));await b.close()})();
