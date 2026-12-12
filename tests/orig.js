const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage();
await pg.goto('file:///home/user/tb/orig.html');await pg.click('#sGo');
const r=await pg.evaluate(()=>{const T=window.__T,y=T.G.year;let n=0;while(T.G.year===y&&n<3000){n++;T.G.conf=Math.max(T.G.conf,40);if(T.curUF())T.quickPlay();else T.advance();}return {cash:T.G.cash}});
console.log(r);
// leave a mid-season-2 save for migration test
await pg.evaluate(()=>{const T=window.__T;for(let i=0;i<25;i++){if(T.curUF())T.quickPlay();else T.advance()}});
const s=await pg.evaluate(()=>localStorage.getItem('tecnico-brasil-v1'));require('fs').writeFileSync('oldsave.json',s);console.log('old save KB',Math.round(s.length/1024));
await b.close()})();
