const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1280,height:900}});
const errs=[];pg.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').slice(0,400)));pg.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');
const step=async(label,fn)=>{const r=await pg.evaluate(fn);console.log(label,JSON.stringify(r));};
const play=`(n)=>{const T=__T;let k=0;while(k<n){k++;if(T.curUF())T.quickPlay();else T.advance()}const G=T.G;return{day:G.day,year:G.year,div:G.div,jl:!!G.jobless,club:G.clubs.USR.n,rep:Math.round(G.rep),vac:G.vac.length,offers:G.inbox.filter(m=>m.act&&m.act.k==='job'&&!m.done).length,sq:G.pl.filter(p=>p.club==='USR').length}}`;
await step('inicio',`(${play})(1)`);
// joga até maio
await step('maio',`(()=>{const T=__T;let k=0;while(T.G.day<T.G.cal.find(s=>s.c==='lg'&&s.L==='A'&&s.r===10).d&&k<500){k++;T.G.conf=60;if(T.curUF())T.quickPlay();else T.advance()}return{day:T.G.day,res:T.G.res.length}})()`);
// assume o Grêmio no meio do ano
await step('takeGRE',`(()=>{const T=__T;const before=T.G.clubs.GRE.n;const ok=T.takeJob('GRE');const G=T.G;return{ok,before,usr:G.clubs.USR.n,div:G.div,cash:G.cash,sq:G.pl.filter(p=>p.club==='USR').length,xi:G.tac.xi.length,old:G.clubs.U01&&G.clubs.U01.n,oldSq:G.pl.filter(p=>p.club==='U01').length,inA:G.lg.A.includes('USR'),greInA:G.lg.A.includes('GRE'),dpoolU01:G.dpool.includes('U01'),sdgrp:G.sd.grp.length,cdb:[G.cdb.entry,G.cdb.alive],A1:G.lg.A1.includes('USR')}})()`);
await step('ate-fim',`(()=>{const T=__T;let k=0;const y=T.G.year;while(T.G.year===y&&k<3000){k++;T.G.conf=Math.max(T.G.conf,30);if(T.curUF())T.quickPlay();else T.advance()}const G=T.G;return{year:G.year,div:G.div,club:G.clubs.USR.n,rep:Math.round(G.rep),hist:G.hist[0].lines.slice(0,6),vac:G.vac.length,offers:G.inbox.filter(m=>m.act&&m.act.k==='job'&&!m.done).map(m=>m.title)}})()`);
// demissão
await step('resign',`(()=>{const T=__T;T.leaveJob('left');const G=T.G;return{jl:G.jobless,usr:G.clubs.USR.n,greBack:G.clubs.GRE&&G.clubs.GRE.n,greInA:G.lg.A.includes('GRE'),inA:G.lg.A.includes('USR')}})()`);
// avança desempregado
await step('desempregado',`(()=>{const T=__T;let k=0,stops=0;const y=T.G.year;while(T.G.year===y&&k<200){k++;T.advance();stops++;const o=T.G.inbox.find(m=>m.act&&m.act.k==='job'&&!m.done&&m.act.exp>=T.G.day);if(o){T.G.inbox.indexOf(o);return{stops,offer:o.title,day:T.G.day,rep:Math.round(T.G.rep)}}}return{stops,none:true,rep:Math.round(T.G.rep),vac:T.G.vac.map(v=>v.id)}})()`);
// aceita a proposta (se houver)
await step('aceita',`(()=>{const T=__T,G=T.G;const o=G.inbox.find(m=>m.act&&m.act.k==='job'&&!m.done&&m.act.exp>=G.day);if(!o)return'sem';document.querySelector('[data-tab=caixa]').click();const bt=document.querySelector('[data-m="'+o.id+'"][data-y="1"]');bt.click();const H=__T.G;return{jl:H.jobless,usr:H.clubs.USR.n,div:H.div,sq:H.pl.filter(p=>p.club==='USR').length}})()`);
await step('3 temporadas',`(()=>{const T=__T;let k=0;const y=T.G.year;const out=[];while(T.G.year<y+3&&k<9000){k++;if(T.curUF())T.quickPlay();else T.advance();}const G=T.G;return{year:G.year,club:G.clubs.USR.n,jl:G.jobless,rep:Math.round(G.rep),jobs:G.jobs,hist:G.hist.slice(0,3).map(h=>h.lines.join(' | ').slice(0,300)),nt:G.nt.res.length,ntc:G.nt.tn}})()`);
// seleção
await step('nt',`(()=>{const T=__T,G=T.G;G.rep=80;G.nt.vac=true;G.nt.off=0;let k=0;while(!G.inbox.find(m=>m.act&&m.act.k==='nt'&&!m.done)&&k<400){k++;if(T.curUF())T.quickPlay();else T.advance()}const H=T.G;const o=H.inbox.find(m=>m.act&&m.act.k==='nt'&&!m.done);return{k,o:o&&o.title,nt:H.nt.vac}})()`);
await pg.evaluate(()=>{const G=__T.G;const o=G.inbox.find(m=>m.act&&m.act.k==='nt'&&!m.done);if(o){G.tab='caixa';__T.render();document.querySelector('[data-m="'+o.id+'"][data-y="1"]').click()}});
await step('ntme',`(()=>{const T=__T;let k=0;const G0=T.G;const d0=T.G.day;while(T.G.day<d0+200&&k<600){k++;if(T.curUF())T.quickPlay();else T.advance()}const G=T.G;return{me:G.nt.me,jl:G.jobless,club:G.clubs.USR.n,conv:G.nt.conv.length,res:G.nt.res.slice(0,4).map(r=>r.op+' '+r.gb+'x'+r.go),cf:G.nt.cf}})()`);
await pg.evaluate(()=>{__T.G.tab='selecao';__T.render()});await pg.screenshot({path:'/tmp/sel.png'});
await pg.evaluate(()=>{__T.G.tab='clube';__T.render()});await pg.screenshot({path:'/tmp/clube.png'});
await pg.evaluate(()=>{__T.G.tab='inicio';__T.render()});await pg.screenshot({path:'/tmp/ini.png'});
const z=await pg.evaluate(async()=>{__T.save();await new Promise(r=>setTimeout(r,1500));const n=__T.G.clubs.USR.n;await __T.load();return [n,__T.G.clubs.USR.n,localStorage.getItem('tecnico-brasil-v1').length]});console.log('reload',z);
console.log('ERRORS',errs.slice(0,10));await b.close()})();
