const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const mob=process.argv[2]==='m',sx=mob?'-m':'';
const ctx=await b.newContext(mob?{...devices['iPhone 13']}:{viewport:{width:1280,height:900}});
await ctx.addInitScript(()=>setInterval(()=>{const x=document.querySelector("#modal:not(.hide) [data-pq=\"-1\"]");if(x)x.click()},100));
const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').slice(0,400)));
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(500);
await pg.click('[data-tab="base"]');await pg.waitForTimeout(300);
await pg.click('[data-a="schire"]');await pg.waitForTimeout(200);await pg.click('[data-a="schire"]');await pg.waitForTimeout(200);
await pg.selectOption('[data-scr="1"]','ARG');await pg.waitForTimeout(200);
const N=+process.argv[3]||2;
for(let s=0;s<N;s++){const r=await pg.evaluate(()=>{const T=__T,y=T.G.year,t0=performance.now();let n=0,rep=0,sg=0;
 while(T.G.year===y&&n<6000){n++;T.G.conf=Math.max(T.G.conf,40);T.G.cash=Math.max(T.G.cash,3e6);if(T.curUF())T.quickPlay();else T.advance();T.G.press=null;
  for(const m of T.G.inbox)if(m.act&&m.act.k==='ysc'&&!m.done){rep++;if(m.act.j.pot>70&&T.ythD().sq.length<24){m.done='x';T.ythD().sq.push(m.act.j);sg++}else m.done='n'}}
 const Y=T.ythD(),sq=Y.sq.slice().sort((a,b)=>b.ovr-a.ovr);
 return{y,ms:Math.round(performance.now()-t0),n:Y.sq.length,lvl:Y.lvl,net:Math.round(Y.net),rep,sg,top:sq.slice(0,4).map(j=>j.n+' '+j.age+'a '+Math.round(j.ovr)+'/'+Math.round(j.pot)+' k'+j.k.toFixed(2)),news:T.G.inbox.filter(m=>/Copinha|Peneira/.test(m.title)).map(m=>m.body.slice(0,90)).slice(0,2),KB:Math.round(T.packG().length/1024)}});
 console.log(JSON.stringify(r))}
await pg.evaluate(()=>{document.querySelector('#modal').classList.add('hide');__T.G.tab='base';__T.render()});await pg.waitForTimeout(300);
await pg.screenshot({path:'base'+sx+'.png'});
const before=await pg.evaluate(()=>__T.G.pl.filter(p=>p.club==='USR').length);
await pg.click('[data-yp]');await pg.waitForTimeout(300);
await pg.click('[data-a="ythup"]');await pg.waitForTimeout(300);
console.log(await pg.evaluate(b=>JSON.stringify({sq:__T.G.pl.filter(p=>p.club==='USR').length,b,cria:__T.ythD().cria,lvl:__T.ythD().lvl}),before));
await pg.evaluate(()=>scrollTo(0,0));await pg.screenshot({path:'base2'+sx+'.png'});
console.log('ERRORS',errs);await b.close()})();
