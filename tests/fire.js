const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message+(e.stack||'').slice(0,300)));
await pg.addInitScript(()=>setInterval(()=>{const tg=document.querySelector('#modal:not(.hide)');if(tg&&/Guia rápido/.test(tg.textContent)){const c=tg.querySelector('[data-a=close]');c&&c.click()}},100));
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');
console.log(await pg.evaluate(()=>{const T=__T;let q=0;while(!T.curUF()&&q<50){q++;T.advance()}T.G.conf=3;T.quickPlay();const G=T.G;return{jl:G.jobless,usr:G.clubs.USR.n,old:G.clubs.U01&&G.clubs.U01.n,inA1:G.lg.A1.includes('U01'),rep:G.rep,news:G.inbox.slice(0,3).map(m=>m.title)}}));
// 6 temporadas naturais, aceitando a melhor proposta quando desempregado
const r=await pg.evaluate(()=>{const T=__T,out=[];let k=0;const y0=T.G.year;while(T.G.year<y0+6&&k<30000){k++;const G=T.G;
  if(G.jobless){const o=G.inbox.find(m=>m.act&&m.act.k==='job'&&!m.done&&m.act.exp>=G.day);if(o){T.G.tab='caixa';T.render();document.querySelector('[data-m="'+o.id+'"][data-y="1"]').click();out.push(T.G.year+' -> '+T.G.clubs.USR.n);continue}}
  if(T.curUF())T.quickPlay();else T.advance()}
 const G=T.G;return{k,year:G.year,out,jobs:G.jobs.map(j=>j.n+' '+j.y0+'-'+(j.y1||'')),rep:Math.round(G.rep),jl:G.jobless,vac:G.vac.length}});
console.log(JSON.stringify(r));console.log('ERRORS',errs);await b.close()})();
