const {chromium}=require('playwright');const F=process.argv[2]||'/home/user/tb/index.html';
(async()=>{const b=await chromium.launch();const res=await Promise.all([1,2,3].map(async()=>{const pg=await b.newPage({viewport:{width:1280,height:900}});
await pg.addInitScript(()=>setInterval(()=>{const x=document.querySelector("#modal:not(.hide) [data-pq=\"-1\"]");if(x)x.click();const tg=document.querySelector("#modal:not(.hide)");if(tg&&/Guia rápido/.test(tg.textContent)){const c=tg.querySelector("[data-a=close]");c&&c.click()}const sg=document.querySelector('#modal:not(.hide) [data-a="subsug"]');sg&&sg.click()},100));
await pg.goto('file://'+F);await pg.click('#sGo');await pg.waitForTimeout(300);
await pg.evaluate(()=>{const T=__T;let k=0;while(!T.curUF()&&k<200){k++;T.advance()}document.querySelector('#modal').classList.add('hide');startMatch(T.curUF());__T.lvM().spd=2;
 window.__W={ok:0,bad:0,ex:[]};let lastB=null,prevB=null;setInterval(()=>{const M=__T.lvM();if(!M||!M.q||!M.q.length||M.rep)return;const b=M.q[0];if(b===lastB||!b.st)return;prevB=lastB;lastB=b;const pw=prevB&&prevB.who;if(!pw||b.dr||b.jump||b.by||b.who||!(b.fly||b.kick||b.pass))return;b.s=pw[0];
  let bd=1e9,np=null;for(const k in M.pp){const p=M.pp[k];if(k[0]==='u'&&M.xi[+k.slice(1)]===null)continue;const d=Math.hypot(p.x-M.ball.x,p.y-M.ball.y);if(d<bd){bd=d;np=k}}
  if(np[0]===b.s)__W.ok++;else{__W.bad++;__W.ex.push(np+'/'+b.s+':'+(b.txt||'').slice(0,40))}},16)});
await pg.waitForTimeout(150000);return pg.evaluate(()=>__W)}));
const t=res.reduce((a,r)=>({ok:a.ok+r.ok,bad:a.bad+r.bad,ex:a.ex.concat(r.ex.slice(0,3))}),{ok:0,bad:0,ex:[]});console.log(JSON.stringify(t));await b.close()})();
