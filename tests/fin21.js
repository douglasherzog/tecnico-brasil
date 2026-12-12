const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const mob=process.argv[2]==='m',sx=mob?'-m':'';
const ctx=await b.newContext(mob?{...devices['iPhone 13']}:{viewport:{width:1280,height:900}});
await ctx.addInitScript(()=>{setInterval(()=>{const m=document.querySelector('#modal:not(.hide)');if(!m)return;const q=m.querySelector('[data-pq="-1"]');if(q){q.click();return}if(/Guia rápido/.test(m.innerText)){const c=m.querySelector('[data-a="close"]');c&&c.click()}},200)});
const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').slice(0,400)));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(900);
await pg.evaluate(()=>{const T=__T;let k=0;while(k<10){k++;T.G.conf=90;if(T.curUF())T.quickPlay();else T.advance();T.G.press=null;T.G.press2=null}T.render()});
await pg.waitForTimeout(400);await pg.click('[data-tab="elenco"]');await pg.waitForTimeout(300);await pg.screenshot({path:'p-elenco'+sx+'.png'});
const pid=await pg.evaluate(()=>{const T=__T,sq=T.G.pl.filter(p=>p.club==='USR'&&p.id!==T.capt().id);return sq.sort((a,b)=>T.persOf(b).ld-T.persOf(a).ld)[0].id});
await pg.click(`button.lnk[data-p="${pid}"]`);await pg.waitForTimeout(300);await pg.screenshot({path:'p-ficha'+sx+'.png'});
await pg.click('#modal [data-a="capt"]');await pg.waitForTimeout(300);
const r=await pg.evaluate(pid=>{const T=__T,G=T.G;const out={capt:T.capt().id===pid};
 const v=G.pl.filter(p=>p.club==='USR'&&!G.tac.xi.includes(p.id)).sort((a,b)=>b.ovr-a.ovr)[0];
 // força vaidoso: acha um id cujo hash dá vaid
 out.vaidInSq=G.pl.filter(p=>p.club==='USR'&&T.persOf(p).tr==='vaid').map(p=>p.n);
 const vp=G.pl.filter(p=>p.club==='USR'&&T.persOf(p).tr==='vaid').sort((a,b)=>b.ovr-a.ovr)[0];
 if(vp){G.bnch[vp.id]=2;G.tac.xi=G.tac.xi.filter(i=>i!==vp.id);const sq=G.pl.filter(p=>p.club==='USR');const f={h:'USR',a:'GRE',res:{gh:0,ga:1,d:{ap:[G.tac.xi.slice(),[]]}}};const bef=G.inbox.length;T.persAfter(f);out.agtMail=G.inbox.length>bef?G.inbox[0].title:null}
 G.psT=0;G.clq=0;const gs=T.clqs();out.groups=gs.map(g=>g.n+g.m.length);if(gs.length>1){gs[0].m.forEach(p=>p.mor=30);gs[gs.length-1].m.forEach(p=>p.mor=90)}
 for(let i=0;i<20&&!G.inbox.some(m=>m.act&&m.act.k==='clq');i++){G.psT=0;G.clq=0;T.persTick()}out.clq=G.inbox.find(m=>m.act&&m.act.k==='clq')?.body;G.tab='caixa';T.render();return out},pid);
console.log(JSON.stringify(r,null,1));
await pg.click('[data-tab="elenco"]');await pg.waitForTimeout(300);await pg.screenshot({path:'p-elenco2'+sx+'.png'});
console.log('ERRORS',errs);await b.close()})();
