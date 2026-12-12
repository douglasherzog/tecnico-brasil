const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const mob=process.argv[2]==='m';
const pg=await b.newPage(mob?{viewport:{width:390,height:844},isMobile:true,hasTouch:true}:{viewport:{width:1280,height:900}});
await pg.addInitScript(()=>{window.__sp=[];const fake={speaking:false,pending:false,speak(u){window.__sp.push(u.text+'|'+u.rate.toFixed(2))},cancel(){window.__spc=(window.__spc||0)+1},getVoices(){return[]}};Object.defineProperty(window,'speechSynthesis',{value:fake,configurable:true});
 setInterval(()=>{const x=document.querySelector("#modal:not(.hide) [data-pq=\"-1\"]");if(x)x.click();const tg=document.querySelector("#modal:not(.hide)");if(tg&&/Guia rápido/.test(tg.textContent)){const c=tg.querySelector("[data-a=close]");c&&c.click()}},100)});
const errs=[];pg.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').slice(0,400)));
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(800);
await pg.evaluate(()=>{__T.G.tab='clube';__T.render()});await pg.waitForTimeout(200);
await pg.click('[data-nz="st:rad"]');await pg.click('[data-nz="v:1"]');await pg.click('[data-nz="vol:2"]');await pg.waitForTimeout(200);
const el=await pg.$('text=Narração e som');await el.scrollIntoViewIfNeeded();await pg.screenshot({path:'n-card'+(mob?'-m':'')+'.png'});
await pg.waitForTimeout(400);await pg.click('[data-a="nztest"]');await pg.waitForTimeout(200);console.log('test',await pg.evaluate(()=>window.__sp.slice()));
console.log('nar',await pg.evaluate(()=>__T.G.nar));
await pg.evaluate(()=>{const T=__T;let k=0;while(!T.curUF()&&k<200){k++;T.advance()}document.querySelector('#modal').classList.add('hide');window.__sp=[];startMatch(T.curUF())});
await pg.waitForTimeout(1500);console.log('btn',await pg.evaluate(()=>[...document.querySelectorAll('[data-a="nzv"]')].map(b=>b.textContent)),'bumbo',await pg.evaluate(()=>!!__T.nzB()));
await pg.evaluate(()=>{__T.lvM().spd=2;spdUI()});
for(let i=0;i<300;i++){await pg.waitForTimeout(400);const st=await pg.evaluate(()=>{if(document.querySelector('#modal').classList.contains('hide')){const M=__T.lvM();return M&&M.tk}const t=document.querySelector('#modal').innerText;if(/Intervalo/.test(t)){document.querySelector('[data-ht="1"]').click();return 'ht'}if(/substitu|Substitu/.test(t)&&!/Fim de jogo|Vitória|Derrota|Empate/.test(t)){const c=document.querySelector('#modal [data-a="close"]');c&&c.click();return 'sub'}return 'end'});if(st==='end')break}
const r=await pg.evaluate(()=>{const M=__T.lvM();return{nz:M?M.log.filter(t=>t.startsWith('🎙️')):[],sp:window.__sp.slice(0,12),n:window.__sp.length,score:M&&[M.gu,M.go]}});console.log(JSON.stringify(r,null,1));
await pg.click('[data-a="mdone"]').catch(()=>{});await pg.waitForTimeout(300);console.log('after',await pg.evaluate(()=>[!!__T.nzB(),window.__spc]));
console.log('ERRORS',errs);await b.close()})()
