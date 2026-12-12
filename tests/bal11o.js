const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(300);
const r=await pg.evaluate(()=>{const T=__T;let k=0;while(!T.curUF()&&k<200){k++;T.advance()}startMatch(T.curUF());const M=T.lvM();M.on=false;clearTimeout(M.tm);
 let g=[0,0],sh=[0,0],ot=[0,0],xg=[0,0],fo=0,co=0,cards=0,N=400,t0=performance.now();const lu=M.lu,lo=M.lo,ox=M.oxi.slice(),ro=M.ro,xi0=T.G.tac.xi.slice();
 for(let i=0;i<N;i++){M.tk=0;M.gu=0;M.go=0;M.ev=[];M.log=[];M.q=[];M.yc={};M.xi=xi0.slice();M.oxi=ox.slice();M.ro=ro;calcL();for(const k in M.S)M.S[k]=[0,0];M.osub.forEach(s=>s.done=0);
  M.min=0;while(M.min<90)stepMin0(true);g[0]+=M.gu;g[1]+=M.go;for(let s=0;s<2;s++){sh[s]+=M.S.sh[s];ot[s]+=M.S.ot[s];xg[s]+=M.S.xg[s]}fo+=M.S.fo[0]+M.S.fo[1];co+=M.S.co[0]+M.S.co[1];cards+=M.ev.filter(e=>e.t!=='g').length;M.ro=M.ro}
 const f=x=>Math.round(x/N*100)/100;return{lu:+lu.toFixed(2),lo:+lo.toFixed(2),g:g.map(f),sh:sh.map(f),ot:ot.map(f),xg:xg.map(f),fo:f(fo),co:f(co),cards:f(cards),ms:Math.round(performance.now()-t0)}});
console.log(JSON.stringify(r),errs);await b.close()})();
