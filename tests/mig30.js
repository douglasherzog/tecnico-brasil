const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];
const pg=await b.newPage();pg.on('pageerror',e=>errs.push(e.message+(e.stack||'').slice(0,400)));
await pg.goto('file:///home/user/tb/v29.html');await pg.click('#sGo');await pg.waitForTimeout(300);
const save=await pg.evaluate(async()=>{const T=__T;let k=0;while(T.G.day<Date.UTC(2028,4,10)/864e5&&k<5000){k++;T.G.conf=60;if(T.curUF())T.quickPlay();else T.advance()}const o=localStorage.getItem('tecnico-brasil-v1');T.save();for(let i=0;i<60&&localStorage.getItem('tecnico-brasil-v1')===o;i++)await new Promise(r=>setTimeout(r,500));return localStorage.getItem('tecnico-brasil-v1')});
const p2=await b.newPage();p2.on('pageerror',e=>errs.push('new: '+e.message+(e.stack||'').slice(0,400)));
await p2.goto('file:///home/user/tb/index.html');await p2.evaluate(s=>localStorage.setItem('tecnico-brasil-v1',s),save);await p2.reload();await p2.click('#sLoad');await p2.waitForTimeout(1500);
const r=await p2.evaluate(()=>{const T=__T,G=T.G;const a={v:G.v,fan:G.fan,fgf:G.fgf&&G.fgf.n,fgfs:G.cal.filter(s=>s.c==="fgf").length,news:G.inbox.filter(m=>/v3\.0/.test(m.title)).length,hdr:document.querySelector('#hFanT').textContent};const y=G.year;let k=0;while(T.G.year<=y&&k<6000){k++;T.G.conf=60;if(T.curUF())T.quickPlay();else T.advance()}a.after=T.G.year;a.fan2=Math.round(T.G.fan);a.feed2=T.feedOf().length;return a});
console.log(JSON.stringify(r));console.log('ERRORS',errs.slice(0,6));await b.close()})();
