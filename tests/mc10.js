const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage();
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(300);
const r=await pg.evaluate(()=>{const T=__T.wcT(2030),cnt={},tl=T.teams;const rs={};for(const c of tl)rs[c]=Math.round(ntR(c));
 const ko=(h,a)=>{const[gh,ga]=ntSim(h,a,true);return gh>ga?h:gh<ga?a:(Math.random()<.5+((ntR(h)-ntR(a))*.01)?h:a)};
 for(let it=0;it<300;it++){const S={tab:{}};S.g=wcDraw(tl,T.host);for(const g of S.g)for(const m of rr(g,false))for(const[h,a] of m){const[gh,ga]=ntSim(h,a,true);addRes(S.tab,h,a,gh,ga)}
  let P=wcR32(S);let W=P.map(([h,a])=>ko(h,a));while(W.length>1){const n=[];for(let i=0;i<W.length;i+=2)n.push(ko(W[i],W[i+1]));W=n}cnt[W[0]]=(cnt[W[0]]||0)+1}
 return{top:Object.entries(cnt).sort((a,b)=>b[1]-a[1]).slice(0,14),rs:Object.entries(rs).sort((a,b)=>b[1]-a[1]).slice(0,12)}});
console.log(JSON.stringify(r));await b.close()})();
