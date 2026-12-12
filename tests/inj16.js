const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];
for(const [file,rot] of [['v15.html',0],['index.html',0],['index.html',1]]){const pg=await b.newPage();pg.on('pageerror',e=>errs.push(file+e.message+' '+(e.stack||'').slice(0,300)));
await pg.goto('file:///home/user/tb/'+file);await pg.click('#sGo');await pg.waitForTimeout(400);
const r=await pg.evaluate(rot=>{const T=__T;T.G.rot=!!rot;let inj=0,days=0,n=0;const y=T.G.year;const prev={};
 while(T.G.year<y+2&&n<9000){n++;T.G.conf=Math.max(T.G.conf,40);if(T.curUF())T.quickPlay();else T.advance();T.G.press=null;
  for(const p of T.G.pl.filter(p=>p.club==='USR')){if(p.inj&&!prev[p.id]){inj++;days+=p.inj}prev[p.id]=p.inj}}
 const sq=T.G.pl.filter(p=>p.club==='USR');return{inj,avgDays:Math.round(days/Math.max(1,inj)),fit:Math.round(sq.reduce((s,p)=>s+p.fit,0)/sq.length),types:Object.values(T.G.injT||{})}},rot);
console.log(file,rot,JSON.stringify(r));await pg.close()}
console.log('ERRORS',errs.slice(0,5));await b.close()})();
