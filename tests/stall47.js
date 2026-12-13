const {chromium}=require('playwright');
const run=async(b,id)=>{const pg=await b.newPage({viewport:{width:1280,height:900},deviceScaleFactor:1});
await pg.addInitScript(()=>setInterval(()=>{const x=document.querySelector("#modal:not(.hide) [data-pq=\"-1\"]");if(x)x.click();const tg=document.querySelector("#modal:not(.hide)");if(tg&&/Guia rápido/.test(tg.textContent)){const c=tg.querySelector("[data-a=close]");c&&c.click()}},100));
const errs=[];pg.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').slice(0,500)));
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(300);
for(let mt=0;mt<3;mt++){
await pg.evaluate(()=>{const T=__T;let k=0;while(!T.curUF()&&k<400){k++;T.advance()}document.querySelector('#modal').classList.add('hide');startMatch(T.curUF());__T.lvM().spd=2;spdUI()});
let last=-1,same=0;
for(let i=0;i<900;i++){await pg.waitForTimeout(500);const st=await pg.evaluate(()=>{const md=document.querySelector('#modal');if(!md.classList.contains('hide')){const t=md.innerText;if(/Intervalo/.test(t)){const b=document.querySelector('[data-ht="1"]');b&&b.click();return 'ht'}const sg=md.querySelector('[data-a="subsug"]');if(sg){sg.click();return 'sub'}const x=md.querySelector('[data-a="subx"]');if(x){x.click();return 'subx'}if(/mdone|Fim de jogo|Final/i.test(md.innerHTML)&&!__T.lvM().on)return 'end';return 'modal:'+t.slice(0,60)}const M=__T.lvM();if(!M||!M.on)return 'end';return M.tk});
 if(st==='end')break;if(typeof st==='number'){if(st===last){same++;if(same===16){console.log(id,mt,'STALL',await pg.evaluate(()=>{const M=__T.lvM();return JSON.stringify({tk:M.tk,min:M.min,paused:M.paused,hold:M.hold,q:M.q.length,q0:M.q[0]&&Object.keys(M.q[0]).join('|'),injP:M.injP,ht:M.ht,on:M.on,tm:!!M.tm,trt:M.trt,lay:!!M.lay,gate:M.gate,bf:!!M.bf,riot:!!M.riot,spd:M.spd})}),errs.slice(-3))}}else{same=0;last=st}}else if(String(st).startsWith('modal'))console.log(id,mt,st)}
console.log(id,mt,'done',await pg.evaluate(()=>[__T.lvM().tk,__T.lvM().tot]));
await pg.evaluate(()=>{const b=document.querySelector('#modal:not(.hide) [data-a="mdone"]');b&&b.click();document.querySelector('#modal').classList.add('hide')});await pg.waitForTimeout(500);}
console.log(id,'ERR',errs.slice(0,5));};
(async()=>{const b=await chromium.launch();await Promise.all([1,2,3].map(i=>run(b,i)));await b.close()})();
