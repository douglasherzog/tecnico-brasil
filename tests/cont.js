const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1280,height:900}});
const errs=[];pg.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').slice(0,300)));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');
await pg.evaluate(()=>{const T=window.__T,G=T.G;
 for(const p of G.pl.filter(p=>p.club==='USR')){for(const k in p.at)p.at[k]=Math.min(99,p.at[k]+30);p.ovr+=30}
 G.cq={d:['USR'],p2:[],sa:[],order:G.lg.A.slice()};G.cont=T.mkCont(2027);
 const add=[];contSlots(2027,add);const rest=G.cal.slice(G.ci).filter(s=>s.c!=='cont').concat(add);rest.forEach((s,i)=>s.o=i);rest.sort((a,b)=>a.d-b.d||a.o-b.o);G.cal=G.cal.slice(0,G.ci).concat(rest);
 // checa datas duplicadas do usuário: simula e registra
 window.__ud={};});
const r=await pg.evaluate(()=>{const T=window.__T;let n=0;const days={};
 while(T.G.year===2027&&n<4000){n++;T.G.conf=Math.max(T.G.conf,40);const f=T.curUF();if(f){const d=T.G.day;days[d]=(days[d]||0)+1;T.quickPlay()}else T.advance()}
 const G=T.G,dup=Object.entries(days).filter(([d,c])=>c>1);
 const nw=G.inbox.filter(m=>/Libertadores|Sul-Am|Intercont|Mundial|Recopa|grupo|Sorteio/i.test(m.title)).map(m=>m.title+': '+m.body.slice(0,110)).reverse();
 const ls=G.lastSummary;return{dup,nw,lines:ls.lines,cps:ls.cps,tit:G.titles,res:G.res.filter(r=>/Libert|Intercont/.test(r.lab)).slice(0,4).map(r=>r.lab+' '+r.gh+'x'+r.ga)}});
console.log(JSON.stringify(r,null,1));
// telas
await pg.evaluate(()=>{document.querySelector('#modal').classList.add('hide');__T.G.tab='comps';__T.render()});await pg.keyboard.press('Escape');
for(const k of ['LIB','SUL','MUN']){const bt=await pg.$(`[data-ct=${k}]`);if(bt){await bt.click();await pg.screenshot({path:`/tmp/c_${k}.png`,fullPage:false})}}
await pg.evaluate(()=>{__T.G.tab='stats';__T.render()});await pg.screenshot({path:'/tmp/c_stats.png'});
const ctx=await b.newContext({...require('playwright').devices['iPhone 13']});const m=await ctx.newPage();m.on('pageerror',e=>errs.push(e.message));
await m.goto('file:///home/user/tb/index.html');await m.click('#sGo');
await m.evaluate(()=>{const T=__T;let n=0;while(T.G.day<T.G.cal.find(s=>s.c==='cont'&&s.id==='LIB'&&s.k==='g'&&s.r===2).d&&n<3000){n++;if(T.curUF())T.quickPlay();else T.advance()}document.querySelector('#modal').classList.add('hide');T.G.tab='comps';T.render()});
await (await m.$('[data-ct=LIB]')).click();await m.screenshot({path:'/tmp/m_LIB.png'});
await m.evaluate(()=>window.scrollTo(0,600));await m.screenshot({path:'/tmp/m_LIB2.png'});
await (await m.$('[data-ct=SUL]')).click();await m.screenshot({path:'/tmp/m_SUL.png'});
console.log('ERRORS',errs.slice(0,10));await b.close()})();
