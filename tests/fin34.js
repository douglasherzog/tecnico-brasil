const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const mob=process.argv[2]==='m',sx=mob?'-m':'';
const ctx=await b.newContext(mob?{...devices['iPhone 13']}:{viewport:{width:1280,height:900}});
await ctx.grantPermissions(['clipboard-read','clipboard-write']).catch(()=>{});
await ctx.addInitScript(()=>{setInterval(()=>{const m=document.querySelector('#modal:not(.hide)');if(!m)return;const q=m.querySelector('[data-pq="-1"]');if(q){q.click();return}if(/Guia rápido|Quick guide/.test(m.innerText)){const c=m.querySelector('[data-a="close"]');c&&c.click()}},200)});
const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').slice(0,400)));
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(1200);
// partida ao vivo encerrada à força
await pg.evaluate(()=>{const T=__T;let k=0;while(!T.curUF()&&k<300){k++;T.advance();T.G.press=null;T.G.press2=null}document.querySelector('#modal').classList.add('hide');startMatch(T.curUF())});
await pg.waitForTimeout(1500);await pg.evaluate(()=>{const M=__T.lvM();M.paused=true;clearTimeout(M.tm);endMatch()});await pg.waitForTimeout(500);
await pg.click('#modal [data-a="shm"]');await pg.waitForSelector('#shO:not(.hide) img');await pg.waitForTimeout(300);await pg.screenshot({path:'sh-live'+sx+'.png'});
console.log('live txt',JSON.stringify(await pg.$eval('#shT',e=>e.value)));
await pg.click('#shO [data-sha="cp"]');await pg.waitForTimeout(300);console.log('clip',JSON.stringify((await pg.evaluate(()=>navigator.clipboard.readText().catch(e=>'ERR '+e))).slice(0,60)),'shN',await pg.evaluate(()=>__T.G.shN));
await pg.click('#shO [data-sha="x"]');await pg.click('#modal [data-a="mdone"]');await pg.waitForTimeout(500);
// uma temporada
const r=await pg.evaluate(()=>{const T=__T,y=T.G.year;let n=0;while(T.G.year===y&&n<8000){n++;T.G.conf=Math.max(T.G.conf,70);if(T.curUF())T.quickPlay();else T.advance();T.G.press=null;T.G.press2=null}return{y,titles:T.G.titles,ach:T.G.ach.shr,sum:!!T.G.lastSummary}});console.log(JSON.stringify(r));
await pg.evaluate(()=>{closeModal();if(!__T.G.titles.length)__T.G.titles.push('Campeão gaúcho '+(__T.G.year-1));__T.G.tab='clube';__T.render()});await pg.waitForTimeout(300);
const card=await pg.$('text=📤 Compartilhar');await card.scrollIntoViewIfNeeded();await pg.screenshot({path:'sh-card'+sx+'.png'});
for(const k of ['shl','shs','sht','shc']){await pg.click(`#app [data-a="${k}"], body > :not(#shO) [data-a="${k}"]`);await pg.waitForSelector('#shO:not(.hide) img');await pg.waitForTimeout(300);await pg.screenshot({path:`sh-${k}${sx}.png`});
 const img=await pg.$eval('#shO img',e=>e.src.length);console.log(k,img,JSON.stringify((await pg.$eval('#shT',e=>e.value)).split('\n').slice(0,3)));await pg.click('#shO [data-sha="x"]')}
// baixar imagem (fallback de link)
const [dl]=await Promise.all([pg.waitForEvent('download',{timeout:5000}).catch(()=>null),(async()=>{await pg.click('[data-a="shc"]');await pg.waitForSelector('#shO:not(.hide) img');await pg.click('#shO [data-sha="img"]')})()]);
console.log('download',dl&&dl.suggestedFilename());await pg.click('#shO [data-sha="x"]');
// código e ranking
const fr=await pg.evaluate(()=>{const c=__T.shCode(),d=__T.shDec(c),bad=__T.shDec('TB1-!!!'),evil=__T.shDec('TB1-'+btoa(JSON.stringify({n:'<img src=x onerror=alert(1)>',lp:'9999999',t:-5})));
 localStorage.setItem('tb-amigos',JSON.stringify([{n:'Fulano',cl:'Grêmio',y:2030,lp:0,r:10,t:0,tl:[],j:5,a:0},evil]));return{c:c.slice(0,30),d,bad,evil}});console.log(JSON.stringify(fr));
await pg.click('[data-a="shr"]');await pg.waitForSelector('#shO:not(.hide) table');
await pg.fill('#shIn','oi, meu código: '+await pg.evaluate(()=>__T.shCode().replace('TB1-','TB1-')));await pg.click('#shO [data-sha="add"]');await pg.waitForTimeout(300);
await pg.screenshot({path:'sh-rank'+sx+'.png'});console.log('rows',await pg.$$eval('#shO tr',e=>e.length),'shA',await pg.evaluate(()=>[__T.G.shA,__T.G.ach.ami]),'imgTags',await pg.$$eval('#shO td img',e=>e.length));
await pg.click('#shO [data-sha="del:0"]');await pg.waitForTimeout(200);console.log('rows after del',await pg.$$eval('#shO tr',e=>e.length));
console.log('ERRORS',errs);await b.close()})()
