const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const mob=process.argv[2]==='m',sx=mob?'-m':'';
const ctx=await b.newContext(mob?{...devices['iPhone 13']}:{viewport:{width:1280,height:900}});
await ctx.addInitScript(()=>{setInterval(()=>{const m=document.querySelector('#modal:not(.hide)');if(!m)return;const q=m.querySelector('[data-pq="-1"]');if(q){q.click();return}if(/Guia rápido|Quick guide/.test(m.innerText)){const c=m.querySelector('[data-a="close"]');c&&c.click()}},200)});
const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').slice(0,400)));
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(1200);
const r=await pg.evaluate(()=>{const T=__T,G0=T.G,y=G0.year,lv=[];let n=0,lm=0;while(T.G.year===y&&n<6000){n++;T.G.conf=Math.max(T.G.conf,50);if(T.curUF())T.quickPlay();else T.advance();T.G.press=null;T.G.press2=null;const f=T.G.fi;if(f&&f.mo!==lm){lm=f.mo;lv.push(f.lv+':'+Math.round(T.G.cash/1e3)+'k:'+(f.bud?Math.round(f.bud.left/1e3):'-'))}}
 const G=T.G,tit={};for(const m of G.inbox)if(/Verba|verba|ingresso|Ingresso|estádio|titular|comissão|Balanço|Finanças|Fair|Patrocínio polêmico/.test(m.title))tit[m.title]=(tit[m.title]||0)+1;
 return{lv,tit,cat:G.fi.cat,fp:G.fi.fp,ratio:G.fi.ratio,div:G.div,jl:G.jobless}});
console.log(JSON.stringify(r,null,0));
const r2=await pg.evaluate(()=>{const T=__T,G=T.G;if(G.jobless)return'jobless';const out={};G.cash=-3e6;for(let i=0;i<4;i++){G.fi.op=0;T.fiMonthly(2)}out.lv=G.fi.lv;out.bud=G.fi.bud;out.mails=G.inbox.slice(0,8).map(m=>m.title+(m.act?'['+m.act.id+']':''));
 const p=G.pl.find(p=>p.club&&p.club!=='USR'&&p.val>1e6);out.buy=T.fiBuyOk(p,p.val);out.buyMail=G.inbox[0].title;
 const ev=G.inbox.find(m=>m.act&&m.act.k==='evt'&&!m.done);if(ev){act(ev.id,false);out.evDone=ev.done;out.evNews=G.inbox[0].title+': '+G.inbox[0].body}
 G.cash=5e8;T.fiMonthly(3);out.lv2=G.fi.lv;G.fi.ask='';G.day=G.day;T.fiAsk();out.aq=G.fi.aq;T.fiAns();out.ans=G.inbox[0].title+': '+G.inbox[0].body;out.buy2=T.fiBuyOk(p,p.val);
 return out});
console.log(JSON.stringify(r2,null,1));
await pg.evaluate(()=>{__T.G.tab='clube';__T.render()});await pg.waitForTimeout(300);
await pg.evaluate(()=>{const d=document.querySelector('#game details');if(d)d.open=true});
const el=await pg.$('text=Finanças do clube');if(el)await el.scrollIntoViewIfNeeded();await pg.screenshot({path:'f-clube'+sx+'.png'});
await pg.selectOption('[data-stk]','0');await pg.waitForTimeout(300);console.log('tk',await pg.evaluate(()=>__T.G.std.tk));
console.log('ERRORS',errs);await b.close()})()
