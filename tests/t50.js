const {chromium}=require('playwright');
(async()=>{const mob=process.argv[2]==='m';const b=await chromium.launch();const pg=await b.newPage(mob?{viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2}:{viewport:{width:1280,height:900}});
await pg.addInitScript(()=>setInterval(()=>{const x=document.querySelector("#modal:not(.hide) [data-pq=\"-1\"]");if(x)x.click();const tg=document.querySelector("#modal:not(.hide)");if(tg&&/Guia rápido/.test(tg.textContent)){const c=tg.querySelector("[data-a=close]");c&&c.click()}const sg=document.querySelector("#modal:not(.hide) [data-a=subsug]");if(sg)sg.click()},100));
const errs=[];pg.on('pageerror',e=>errs.push(e.message+(e.stack||'').slice(0,300)));
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(300);
await pg.evaluate(()=>{const T=__T;T.G.cam='tat';let k=0;while(!T.curUF()&&k<200){k++;T.advance()}document.querySelector('#modal').classList.add('hide');startMatch(T.curUF())});
await pg.waitForTimeout(2500);
console.log('wx',await pg.evaluate(()=>JSON.stringify(__T.lvM().wx)));
// distribuição por região e mês
console.log('dist',await pg.evaluate(()=>{const M=__T.lvM(),G=__T.G,d0=G.day,h0=M.f.h,out={};const ids={SC:Object.keys(G.clubs).find(i=>G.clubs[i].uf==='SC'&&!G.clubs[i].co),AM:Object.keys(G.clubs).find(i=>G.clubs[i].uf==='AM'&&!G.clubs[i].co),ENG:Object.keys(G.clubs).find(i=>G.clubs[i].co==='ENG'),SAU:Object.keys(G.clubs).find(i=>G.clubs[i].co==='SAU')};
 for(const [z,id] of Object.entries(ids))for(const mo of[1,7]){M.f.h=id;G.day=Date.UTC(2027,mo-1,15)/864e5;const c={};let ts=0;for(let i=0;i<400;i++){const w=lvWeather();c[w.k]=(c[w.k]||0)+1;ts+=w.t}out[z+mo]=JSON.stringify(c)+' T'+Math.round(ts/400)}
 M.f.h=h0;G.day=d0;return JSON.stringify(out,null,0)}));
const set=async(o,name)=>{await pg.evaluate(o=>{const M=__T.lvM();Object.assign(M.wx,o);M.wx.rain=o.k==='chu'||o.k==='tem'},o);await pg.waitForTimeout(1800);await pg.screenshot({path:'t50-'+name+(mob?'-m':'')+'.png'})};
await set({k:'chu',wet:.6,gq:0,night:true,dusk:false,t:14},'chuva');
await set({k:'tem',wet:1,gq:1,night:false,dusk:false,t:22},'temporal');
await set({k:'nev',wet:.5,gq:2,night:true,dusk:false,t:-1},'neve');
await set({k:'nbl',wet:0,gq:1,night:false,dusk:true,t:8},'neblina');
await set({k:'sol',wet:0,gq:3,night:false,dusk:false,t:31},'sol');
// cenas do clima
const sc=await pg.evaluate(()=>{const M=__T.lvM();Object.assign(M.wx,{k:'chu',rain:true,wet:.6,gq:0});let n=0,e=0;for(let i=0;i<60;i++){M.q=[];M.hold=0;try{const b=__T.lvWxScene(i%2?'u':'o');if(b)n++}catch(x){e++}}M.q=[];return [n,e,M.refDown]});console.log('scenes',sc);
await pg.evaluate(()=>{const M=__T.lvM();M.refDown=3});await pg.waitForTimeout(400);await pg.screenshot({path:'t50-juiz'+(mob?'-m':'')+'.png'});
const log=await pg.evaluate(()=>[...document.querySelectorAll('#mLog > *')].slice(-8).map(x=>x.textContent).join('\n'));console.log(log);
// gramado
console.log('gram',await pg.evaluate(()=>{const G=__T.G;G.cash=5e7;const a=stdD().gram;__T.gramUp();return [a,stdD().gram]}));
console.log('ERRORS',errs);await b.close()})();
