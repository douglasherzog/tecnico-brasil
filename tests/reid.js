const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');
const r=await pg.evaluate(()=>{const T=__T;for(let k=0;k<300;k++){T.G.conf=60;if(T.curUF())T.quickPlay();else T.advance()}
 const out={};for(const X of ['GRE','BOC','POR','LIB']){const map={USR:'U01',[X]:'USR'};map.U01=undefined;const m={USR:X,[X]:'USR'};
  const re=new RegExp('(["/])('+Object.keys(m).join('|')+')(?=["/])','g');const t=T.packG().replace(re,(q0,q,id)=>q+m[id]);
  reId(m);const canon=x=>JSON.stringify(x,(k,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.keys(v).filter(kk=>kk!=='sh').sort().reduce((o,kk)=>(o[kk]=v[kk],o),{}):v);const n=canon(JSON.parse(T.packG()));const t2=canon(JSON.parse(t));let d=0,first=-1;const t_=t2;for(let i=0;i<Math.max(t_.length,n.length);i++)if(t_[i]!==n[i]){d++;if(first<0)first=i}
  out[X]={same:t2===n,len:[t2.length,n.length],first,ctxOld:first>=0?t2.slice(first-60,first+40):'',ctxNew:first>=0?n.slice(first-60,first+40):''};reId(m)}
 return out});
console.log(JSON.stringify(r,null,1));console.log(errs);await b.close()})();
