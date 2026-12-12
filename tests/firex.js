const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message+(e.stack||'').slice(0,300)));
await pg.addInitScript(()=>setInterval(()=>{const tg=document.querySelector('#modal:not(.hide)');if(tg&&/Guia rápido/.test(tg.textContent)){const c=tg.querySelector('[data-a=close]');c&&c.click()}},100));
for(let it=0;it<10;it++){await pg.goto('file:///home/user/tb/index.html');await pg.evaluate(()=>localStorage.clear());await pg.reload();await pg.click('#sGo');
const r=await pg.evaluate(()=>{const T=__T;let q=0;while(!T.curUF()&&q<50){q++;T.advance()}T.G.conf=3;T.quickPlay();let k=0;const out=[];
 while(k<3000){k++;const G=T.G;if(G.jobless){const o=G.inbox.find(m=>m.act&&m.act.k==='job'&&!m.done&&m.act.exp>=G.day);if(o){const c=o.act.club,cc=G.clubs[c];const before={c,n:cc&&cc.n,vac:G.vac.find(v=>v.id===c)};act(o.id,true);return{before,after:G.clubs.USR.n,oid:G.clubs.USR.oid,jobs:G.jobs.map(j=>j.n)}}}
  if(T.curUF())T.quickPlay();else T.advance()}return 'nojob'});
console.log(JSON.stringify(r));}
console.log('ERRORS',errs);await b.close()})();
