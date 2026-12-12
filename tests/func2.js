const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');
const t=await pg.evaluate(()=>{const G=__T.G;G.cash=5e7;const out=[];
 for(let i=0;i<6;i++){const tgt=G.pl.find(p=>p.club&&p.club!=='USR'&&p.ovr<55&&!G.q.some(x=>x.pid===p.id));G.q.push({t:'buy',pid:tgt.id,due:G.day+1});}
 const sell=G.pl.find(p=>p.club==='USR');G.inbox.unshift({id:'mx',d:G.day,from:'x',title:'x',body:'x',act:{k:'sell',pid:sell.id,price:100000,club:'FLA'}});
 for(let k=0;k<8;k++){if(__T.curUF())__T.quickPlay();else __T.advance()}
 return{mine:G.pl.filter(p=>p.club==='USR').length,tx:G.tx.slice(0,4).map(x=>x.n+' '+x.from+'>'+x.to),sellId:sell.id}});
console.log(JSON.stringify(t));
await pg.click('[data-tab=caixa]');const btn=await pg.$('[data-m=mx][data-y="1"]');await btn.click();
console.log(await pg.evaluate(id=>{const p=__T.G.pl.find(x=>x.id===id);return p.club+' '+__T.G.tx[0].n},t.sellId));
await pg.click('[data-tab=elenco]');await pg.click('[data-tab=treino]');await pg.click('[data-tab=tatica]');await pg.click('[data-tab=clube]');
console.log('ERRORS',errs);await b.close()})();
