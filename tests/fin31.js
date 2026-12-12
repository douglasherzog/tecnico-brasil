const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const mob=process.argv[2]==='m',sx=mob?'-m':'';
const ctx=await b.newContext(mob?{...devices['iPhone 13'],acceptDownloads:true}:{viewport:{width:1280,height:900},acceptDownloads:true});
await ctx.addInitScript(()=>{setInterval(()=>{const m=document.querySelector('#modal:not(.hide)');if(!m)return;const q=m.querySelector('[data-pq="-1"]');if(q){q.click();return}if(/Guia rápido|Quick guide/.test(m.innerText)){const c=m.querySelector('[data-a="close"]');c&&c.click()}},200)});
const pg=await ctx.newPage();const errs=[];pg.on('pageerror',e=>errs.push(e.message+' '+(e.stack||'').slice(0,400)));
await pg.goto('file:///home/user/tb/index.html');await pg.click('#sGo');await pg.waitForTimeout(1500);
await pg.click('[data-tab="editor"]');await pg.waitForTimeout(300);await pg.screenshot({path:'e-tab'+sx+'.png'});
await pg.click('[data-a="edc"][data-id="USR"]');await pg.waitForTimeout(300);
await pg.fill('#edN','Rio Pardo Esporte Clube');await pg.fill('#edS','RPE');await pg.evaluate(()=>{document.querySelector('#edC1').value='#1144aa';document.querySelector('#edC2').value='#ffcc00';document.querySelector('input[name="edPat"][value="1"]').checked=true});
await pg.screenshot({path:'e-club'+sx+'.png'});await pg.click('[data-a="edcsave"]');await pg.waitForTimeout(300);
console.log('hdr',await pg.textContent('#hName'),await pg.evaluate(()=>{const c=__T.G.clubs.USR;return[c.sh,c.c1,c.c2,c.pat]}));
await pg.fill('[data-edq="c"]','grêmio');await pg.press('[data-edq="c"]','Enter');await pg.waitForTimeout(300);
const gid=await pg.evaluate(()=>{const b=document.querySelector('[data-a="edc"]');return b&&b.dataset.id});console.log('search',gid);
await pg.click(`[data-a="edc"][data-id="${gid}"]`);await pg.waitForTimeout(200);await pg.fill('#edN','Tricolor dos Pampas');await pg.click('[data-a="edcsave"]');await pg.waitForTimeout(200);
const pid=await pg.evaluate(()=>__T.G.tac.xi[3]);await pg.click(`[data-a="edp"][data-id="${pid}"]`);await pg.waitForTimeout(200);await pg.fill('#edPN','Doug Craque');await pg.click('[data-a="edpsave"]');await pg.waitForTimeout(200);
console.log('p1',await pg.evaluate(id=>[__T.G.pl.find(p=>p.id===id).n,__T.G.edited||0],pid));
await pg.click(`[data-a="edp"][data-id="${pid}"]`);await pg.waitForTimeout(200);await pg.evaluate(()=>document.querySelector('#modal details').open=true);await pg.fill('#edPO','80');await pg.click('[data-a="edpsave"]');await pg.waitForTimeout(200);
console.log('p2',await pg.evaluate(id=>{const p=__T.G.pl.find(p=>p.id===id);return[p.ovr,p.pot,!!__T.G.edited]},pid));
const [d1]=await Promise.all([pg.waitForEvent('download',{timeout:5000}).catch(()=>null),pg.click('[data-a="edexp"]')]);let pk=null;if(d1){pk=require('fs').readFileSync(await d1.path(),'utf8');console.log('pack',d1.suggestedFilename(),pk.slice(0,160).replace(/\n/g,''))}
await pg.click('[data-a="edauto"]');await pg.waitForTimeout(200);
// persist
const sv=await pg.evaluate(async()=>{const o=localStorage.getItem('tecnico-brasil-v1');__T.save();for(let i=0;i<40&&localStorage.getItem('tecnico-brasil-v1')===o;i++)await new Promise(r=>setTimeout(r,300));return 1});
await pg.reload();await pg.click('#sLoad');await pg.waitForTimeout(1500);console.log('reload',await pg.textContent('#hName'),await pg.evaluate(id=>__T.G.pl.find(p=>p.id===id).n,pid));
// new career uses pack
await pg.evaluate(()=>{localStorage.removeItem('tecnico-brasil-v1')});await pg.reload();await pg.waitForTimeout(500);await pg.click('#sGo');await pg.waitForTimeout(1500);
console.log('new career',await pg.evaluate(gid=>[__T.G.clubs[gid].n,__T.G.clubs.USR.n,__T.G.clubs.USR.sh,!!__T.G.edited],gid));
// import file
await pg.evaluate(()=>{localStorage.removeItem('tb-edpack')});
if(pk){require('fs').writeFileSync('/tmp/pk.json',pk);await pg.click('[data-tab="editor"]');await pg.waitForTimeout(200);await pg.setInputFiles('#edF','/tmp/pk.json');await pg.waitForTimeout(500);console.log('import ok',await pg.evaluate(gid=>__T.G.clubs[gid].n,gid))}
await pg.screenshot({path:'e-tab2'+sx+'.png'});
console.log('ERRORS',errs);await b.close()})()
