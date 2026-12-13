const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const pg=await b.newPage({viewport:{width:1280,height:900}});
await pg.addInitScript(()=>setInterval(()=>{const x=document.querySelector("#modal:not(.hide) [data-pq=\"-1\"]");if(x)x.click();const tg=document.querySelector("#modal:not(.hide)");if(tg&&/Guia rápido/.test(tg.textContent)){const c=tg.querySelector("[data-a=close]");c&&c.click()}},100));
const errs=[];pg.on('pageerror',e=>errs.push(e.message+(e.stack||'').slice(0,400)));
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(300);
await pg.evaluate(()=>{const T=__T;let k=0;while(!T.curUF()&&k<200){k++;T.advance()}document.querySelector('#modal').classList.add('hide');startMatch(T.curUF())});
await pg.waitForTimeout(3000);
const st=()=>pg.evaluate(()=>{const M=__T.lvM();return JSON.stringify({tk:M.tk,paused:M.paused,injP:M.injP,q:M.q.length,hold:M.hold,modal:!document.querySelector('#modal').classList.contains('hide'),str:!!M.str,sub:M.subs})});
await pg.evaluate(()=>lvInjury(false,1,'g'));console.log('inj',await st());
await pg.waitForTimeout(2500);console.log('modal?',await st());
await pg.click('[data-a="subsug"]');await pg.waitForTimeout(500);console.log('after sub',await st());
await pg.selectOption('#mStyle',{index:1}).catch(e=>console.log('nost'));await pg.waitForTimeout(300);
const sels=await pg.evaluate(()=>[...document.querySelectorAll('#match select')].map(s=>s.id));console.log(sels);
for(const id of sels){if(id==='mOut'||id==='mIn')continue;await pg.selectOption('#'+id,{index:0}).catch(()=>{});}
for(let i=0;i<5;i++){await pg.waitForTimeout(2000);console.log(i,await st())}
console.log('ERR',errs);await b.close()})();
