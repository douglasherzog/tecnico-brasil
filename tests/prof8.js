const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage();
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(300);
const yr=`(()=>{const T=__T,y=T.G.year;let n=0;const t0=performance.now();while(T.G.year===y&&n<6000){n++;T.G.conf=Math.max(T.G.conf,40);if(T.curUF())T.quickPlay();else T.advance()}return Math.round(performance.now()-t0)})()`;
for(let i=0;i<+process.argv[2];i++)console.log('y',await pg.evaluate(yr));
const cdp=await pg.context().newCDPSession(pg);await cdp.send('Profiler.enable');await cdp.send('Profiler.setSamplingInterval',{interval:200});await cdp.send('Profiler.start');
console.log('prof y',await pg.evaluate(yr));
const {profile}=await cdp.send('Profiler.stop');const self={},byId={};for(const n of profile.nodes)byId[n.id]=n;
const dt=profile.timeDeltas;const cnt={};profile.samples.forEach((s,i)=>{cnt[s]=(cnt[s]||0)+(dt[i]||0)});
for(const id in cnt){const n=byId[id];const k=n.callFrame.functionName+':'+n.callFrame.lineNumber;self[k]=(self[k]||0)+cnt[id]}
console.log(Object.entries(self).sort((a,b)=>b[1]-a[1]).slice(0,25).map(([k,v])=>k+' '+Math.round(v/1000)+'ms').join('\n'));
// inclusive by function
const parent={};for(const n of profile.nodes)for(const c of n.children||[])parent[c]=n.id;const inc={};
for(const id in cnt){let x=+id;const seen=new Set();while(x){const n=byId[x];const k=n.callFrame.functionName+':'+n.callFrame.lineNumber;if(!seen.has(k)){inc[k]=(inc[k]||0)+cnt[id];seen.add(k)}x=parent[x]}}
console.log('--- inclusive');console.log(Object.entries(inc).sort((a,b)=>b[1]-a[1]).slice(0,30).map(([k,v])=>k+' '+Math.round(v/1000)+'ms').join('\n'));
await b.close()})();
