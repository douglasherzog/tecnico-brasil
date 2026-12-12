const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const mob=process.argv[2]==='m',sx=mob?'-m':'';
const ctx=await b.newContext(mob?{...devices['iPhone 13']}:{viewport:{width:1280,height:900}});
await ctx.addInitScript(()=>{setInterval(()=>{const m=document.querySelector('#modal:not(.hide)');if(!m)return;const q=m.querySelector('[data-pq="-1"]');if(q){q.click();return}if(/Guia rápido/.test(m.innerText)){const c=m.querySelector('[data-a="close"]');c&&c.click()}},200)});
const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').slice(0,400)));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(900);
// avança até o dia do fechamento de março
const dl=await pg.evaluate(()=>{const T=__T;let k=0;while(!T.G.dlS&&k<400){k++;T.G.conf=90;if(T.curUF())T.quickPlay();else T.advance();T.G.press=null;T.G.press2=null}T.G.tab='inicio';T.render();return {k,day:T.G.day,dl:T.G.dlS&&T.G.dlS.L}});
console.log(JSON.stringify(dl).slice(0,900));
await pg.waitForTimeout(400);await pg.screenshot({path:'m-inicio'+sx+'.png'});
await pg.click('[data-a="dl"]');await pg.waitForTimeout(3500);await pg.screenshot({path:'m-dl'+sx+'.png'});
await pg.click('[data-a="dlskip"]');await pg.waitForTimeout(200);await pg.click('#modal [data-a="close"]');await pg.waitForTimeout(300);
// cria proposta de compra e negocia pela UI
const info=await pg.evaluate(()=>{const T=__T,G=T.G,ur=T.G.tac?0:0;const p=G.pl.filter(p=>p.club&&p.club!=='USR'&&!G.clubs[p.club].lt&&p.ovr>=50&&p.ovr<=60)[0];G.cash=Math.max(G.cash,5e6);mail('Beto Schneider (diretor de futebol)',`Contraproposta por ${p.n}`,`O ${G.clubs[p.club].n} pede R$ 1 mi. Fechamos?`,{k:'buy',pid:p.id,price:1000000});G.tab='caixa';T.render();return p.id});
await pg.waitForTimeout(300);await pg.screenshot({path:'m-caixa'+sx+'.png'});
await pg.click('[data-neg]');await pg.waitForTimeout(300);await pg.screenshot({path:'m-neg'+sx+'.png'});
await pg.click('[data-ng="1"]');await pg.waitForTimeout(400);
const r1=await pg.evaluate(pid=>{const G=__T.G,m=G.inbox.find(x=>x.act&&x.act.pid===pid&&x.act.k==='buy');return {done:m.done,nr:m.act.nr,price:m.act.price,club:__T.G.pl.find(p=>p.id===pid).club}},info);console.log('neg',JSON.stringify(r1));
// empréstimo com opção e novembro
const r2=await pg.evaluate(()=>{const T=__T,G=T.G;const p=G.pl.filter(p=>p.club&&p.club!=='USR'&&!G.clubs[p.club].lt&&p.ovr>=50)[5];dealLoanIn(p,p.club,500000);T.optMonthly(11);const m=G.inbox.find(x=>x.act&&x.act.k==='opt');act(m.id,true);return {done:m.done,club:p.club,loan:p.loanFrom||null,cls:T.clsOf(p),ct:p.ct}});console.log('opt',JSON.stringify(r2));
// ficha com multa
const pid=await pg.evaluate(()=>{const G=__T.G;G.tab='elenco';__T.render();return G.pl.filter(p=>p.club==='USR').sort((a,b)=>b.ovr-a.ovr)[0].id});
await pg.waitForTimeout(300);await pg.click(`button.lnk[data-p="${pid}"]`);await pg.waitForTimeout(300);
await pg.evaluate(()=>{const e=document.querySelector('#modal [data-a="clsup"]');e&&e.scrollIntoView()});await pg.screenshot({path:'m-ficha'+sx+'.png'});
await pg.click('#modal [data-a="clsup"]');await pg.waitForTimeout(300);
console.log('cls',await pg.evaluate(pid=>__T.G.cls[pid],pid));
await pg.evaluate(()=>{__T.G.tab='mercado';__T.render()});await pg.waitForTimeout(300);await pg.screenshot({path:'m-merc'+sx+'.png'});
console.log('ERRORS',errs);await b.close()})();
