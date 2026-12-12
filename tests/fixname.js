const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];
const pg=await b.newPage();pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('file:///home/user/tb/v22.html');await pg.click('#sGo');await pg.waitForTimeout(300);
const save=await pg.evaluate(async()=>{const T=__T;takeJob('ABC');const o=localStorage.getItem('tecnico-brasil-v1');T.save();for(let i=0;i<60&&localStorage.getItem('tecnico-brasil-v1')===o;i++)await new Promise(r=>setTimeout(r,300));return [T.G.clubs.USR.n,localStorage.getItem('tecnico-brasil-v1')]});
console.log('v22 name',save[0]);
const p2=await b.newPage();p2.on('pageerror',e=>errs.push(e.message));await p2.goto('file:///home/user/tb/index.html');await p2.evaluate(s=>localStorage.setItem('tecnico-brasil-v1',s),save[1]);await p2.reload();await p2.click('#sLoad');await p2.waitForTimeout(1200);
console.log(await p2.evaluate(()=>JSON.stringify({n:__T.G.clubs.USR.n,jobs:__T.G.jobs.map(j=>j.n),v:__T.G.v})));console.log('ERRORS',errs);await b.close()})();
