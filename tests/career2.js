const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];
for(const [name,opt] of [['pc',{viewport:{width:1280,height:900}}],['cel',{...devices['iPhone 13']}]]){
const ctx=await b.newContext(opt);const pg=await ctx.newPage();pg.on('pageerror',e=>errs.push(name+e.message+(e.stack||'').slice(0,300)));
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');
const r=await pg.evaluate(()=>{const T=__T;let k=0;while(T.G.day<T.G.cal.find(s=>s.c==='lg'&&s.L==='A'&&s.r===12).d&&k<800){k++;T.G.conf=60;if(T.curUF())T.quickPlay();else T.advance()}
 if(T.G.pend&&T.curUF())T.quickPlay();
 const ok=T.takeJob('INT');const G=T.G;const out={ok,club:G.clubs.USR.n,div:G.div,sq:G.pl.filter(p=>p.club==='USR').length,A1:G.lg.A1.includes('USR'),sd:G.sd.grp.length,cdb:[G.cdb.entry,G.cdb.alive],old:G.clubs.U01.n,oldInDgrp:G.sd.groups.some(g=>g.includes('U01'))};
 k=0;const y=G.year;while(T.G.year===y&&k<3000){k++;T.G.conf=Math.max(T.G.conf,30);if(T.curUF())T.quickPlay();else T.advance()}
 out.hist=T.G.hist[0].lines.slice(0,5);out.res=T.G.res.slice(0,3).map(r=>r.lab+' '+r.h+'-'+r.a);out.old2=T.G.clubs.U01&&[T.G.clubs.U01.n,T.G.clubs.U01.tn];out.histP=T.G.pl.find(p=>p.h&&p.h.some(r=>r[1].includes('U01')))?.h.slice(-1);return out});
console.log(name,JSON.stringify(r));
await pg.evaluate(()=>{document.querySelector('#modal').classList.add('hide');__T.G.tab='clube';__T.render()});await pg.screenshot({path:`/tmp/${name}_clube.png`});
await pg.evaluate(()=>{__T.G.tab='selecao';__T.render()});await pg.screenshot({path:`/tmp/${name}_sel.png`});
await pg.evaluate(()=>{__T.leaveJob('left');__T.G.tab='inicio';__T.render()});await pg.screenshot({path:`/tmp/${name}_jl.png`});
await pg.evaluate(()=>{__T.G.tab='elenco';__T.render()});
// partida ao vivo como técnico de outro clube
}
console.log('ERRORS',errs);await b.close()})();
