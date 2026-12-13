const {chromium}=require('playwright');const F=process.argv[2]||'/home/user/tb/index.html';
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1280,height:900}});
await pg.addInitScript(()=>setInterval(()=>{const x=document.querySelector("#modal:not(.hide) [data-pq=\"-1\"]");if(x)x.click();const tg=document.querySelector("#modal:not(.hide)");if(tg&&/Guia rápido/.test(tg.textContent)){const c=tg.querySelector("[data-a=close]");c&&c.click()}},100));
const errs=[];pg.on('pageerror',e=>errs.push(e.message));
await pg.goto('file://'+F);await pg.click('#sGo');await pg.waitForTimeout(300);
await pg.evaluate(()=>{const T=__T;let k=0;while(!T.curUF()&&k<200){k++;T.advance()}document.querySelector('#modal').classList.add('hide');startMatch(T.curUF());
 window.__W={ok:0,bad:0,ex:[]};let lastB=null;setInterval(()=>{const M=__T.lvM();if(!M||!M.q||!M.q.length)return;const b=M.q[0];if(b===lastB||!b.st||!b._s)return;lastB=b;if(!(b.kick||b.fly||b.pass||b.by))return;
  let bd=1e9,np=null;for(const k in M.pp){const p=M.pp[k];if(k[0]==='u'&&M.xi[+k.slice(1)]===null)continue;const d=Math.hypot(p.x-M.ball.x,p.y-M.ball.y);if(d<bd){bd=d;np=k}}
  const exp=b._first?b._s:null;if(!exp)return;if(np[0]===exp)__W.ok++;else{__W.bad++;__W.ex.push(b._n+':'+np+':'+bd.toFixed(1))}},16)});
await pg.waitForTimeout(2000);
const scenes=["lvCornerScene(s,'cort')","lvCornerScene(s,'gk')","lvThrowScene(s)","lvGKScene(s)","lvFKScene(s,'barr')"];
for(let r=0;r<4;r++)for(const sc of scenes)for(const s of ['u','o']){
 await pg.evaluate(([sc,s])=>{const M=__T.lvM();M.q=[];M.hold=0;const bs=eval(sc);let first=true;bs.forEach(x=>{x._s=s;x._n=sc.slice(2,8);if(first&&!x.jump&&(x.kick||x.fly||x.pass||x.by)){x._first=1;first=false}});for(const x of bs)lvB(x)},[sc,s]);
 for(let i=0;i<40;i++){await pg.waitForTimeout(250);if(await pg.evaluate(()=>!__T.lvM().q.length))break}}
console.log(JSON.stringify(await pg.evaluate(()=>__W)));console.log('ERR',errs);await b.close()})();
