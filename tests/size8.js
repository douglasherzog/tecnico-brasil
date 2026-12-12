const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage();
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(300);
const sz=()=>pg.evaluate(()=>{const g=JSON.parse(__T.packG());const o={};for(const k in g)o[k]=JSON.stringify(g[k]).length;o.NTCk=Object.fromEntries(Object.entries(g.NTC||{}).map(([k,v])=>[k,JSON.stringify(v).length]));o.FSk=Object.fromEntries(Object.entries(g.FS||{}).map(([k,v])=>[k,JSON.stringify(v).length]));o.contk=Object.fromEntries(Object.entries(g.cont||{}).map(([k,v])=>[k,JSON.stringify(v).length]));return o});
const a=await sz();
for(let i=0;i<5;i++)await pg.evaluate(()=>{const T=__T,y=T.G.year;let n=0;while(T.G.year===y&&n<6000){n++;T.G.conf=Math.max(T.G.conf,40);if(T.curUF())T.quickPlay();else T.advance()}});
const z=await sz();const d={};for(const k in z)if(typeof z[k]==='number')d[k]=[a[k]||0,z[k]];console.log(JSON.stringify(Object.entries(d).sort((x,y)=>y[1][1]-x[1][1]).slice(0,20)));console.log(JSON.stringify(z.NTCk),JSON.stringify(z.FSk).slice(0,600),JSON.stringify(z.contk));await b.close()})();
