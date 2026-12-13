const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1280,height:900}});
await pg.addInitScript(()=>setInterval(()=>{const x=document.querySelector("#modal:not(.hide) [data-pq=\"-1\"]");if(x)x.click();const tg=document.querySelector("#modal:not(.hide)");if(tg&&/Guia rápido/.test(tg.textContent)){const c=tg.querySelector("[data-a=close]");c&&c.click()}},100));
const errs=[];pg.on('pageerror',e=>errs.push(e.message+(e.stack||'').slice(0,300)));
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(300);
await pg.evaluate(()=>{const T=__T;let k=0;while(!T.curUF()&&k<200){k++;T.advance()}document.querySelector('#modal').classList.add('hide');startMatch(T.curUF())});
await pg.waitForTimeout(5000);const cv=await pg.$('#cv');
await pg.evaluate(()=>{const M=__T.lvM();M.paused=true;clearTimeout(M.tm);M.q=[];M.lay=null});
const r1=await pg.evaluate(()=>{const M=__T.lvM();card(false,P(M.oxi[3]),true);return {offs:M.offs&&M.offs.length,oxi:M.oxi.length,pp:Object.keys(M.pp).filter(k=>k[0]==='o').length}});console.log('red',JSON.stringify(r1));
await pg.waitForTimeout(1200);await cv.screenshot({path:'t45-red.png'});
await pg.evaluate(()=>{const M=__T.lvM();lvStretcher('u',P(M.xi[4]))});await pg.waitForTimeout(2500);await cv.screenshot({path:'t45-str1.png'});await pg.waitForTimeout(2500);await cv.screenshot({path:'t45-str2.png'});
for(let i=0;i<3;i++){await pg.evaluate(()=>{const M=__T.lvM();M.q=[];M.lay=null;M.gu=2;lvCatimba('u')});await pg.waitForTimeout(2600);await cv.screenshot({path:'t45-cat'+i+'.png'});await pg.waitForTimeout(3000)}
const r2=await pg.evaluate(()=>{const M=__T.lvM();M.q=[];M.lay=null;M.clT='Clássico';const c0=__T.G.cash;lvRiot(false);return {riot:M.riot,cash:c0-__T.G.cash,intd:__T.G.intd,mail:__T.G.inbox[0].title}});console.log('riot',JSON.stringify(r2));
await pg.waitForTimeout(2500);await cv.screenshot({path:'t45-riot.png'});
console.log(await pg.evaluate(()=>['Placar: RPF 2 × 1 GRE aos 45+2\'','GOOOOL! PÊNALTI convertido, VAR confirma.','O 1º gol do Grêmio FC · xG 1.2'].map(t=>__T.nzPron(t)).join(' | ')));
console.log('ERRORS',errs);await b.close()})();
