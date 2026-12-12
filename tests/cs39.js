const {chromium,devices}=require('playwright');
(async()=>{const b=await chromium.launch();const S={m:{},c:{},l:{},rank:{}};
const op=(o,a)=>{const [n,...r]=a;const k=String(n);
 if(o==='head')return S.m[k]||null;
 if(o==='get')return S.m[k]?{h:S.m[k],s:S.c[k]}:null;
 if(o==='put'){const [s,meta,expect,force,dev,lb]=r;const cur=S.m[k]?S.m[k].rev:0;if(!force&&cur!==expect)return{err:'conflito',remote:S.m[k]};S.c[k]=s;S.m[k]={rev:cur+1,k:1,meta,dev,lb,at:Date.now()};return S.m[k]}
 if(o==='lock'){const [force,dev,lb]=r;const l=S.l[k];if(!force&&l&&l.dev!==dev&&l.exp>Date.now())return{ok:false,l};S.l[k]={dev,lb,exp:Date.now()+180000,at:Date.now()};return{ok:true}}
 if(o==='lockOf')return S.l[k]||null;
 if(o==='unlock'){const [dev]=r;if(S.l[k]&&S.l[k].dev===dev)S.l[k]={dev:'',exp:0};return 1}
 if(o==='rankPut'){S.rank.u1=r[0]||a[0];return 1}if(o==='rankGet')return Object.entries(S.rank).map(([id,v])=>Object.assign({id},v));};
const init=()=>{const call=(o,...a)=>window.csStore(o,a);window.__csFake={name:'fake',uid:'u1',nm:'Doug',
 head:n=>call('head',n),get:n=>call('get',n),
 put:async(n,s,meta,expect,force)=>{const d=JSON.parse(localStorage.getItem('tb-dev'));const r=await call('put',n,s,meta,expect,!!force,d.id,d.lb);if(r&&r.err){const e=new Error('conflito');e.k='conflito';e.remote=r.remote;throw e}return r},
 lock:(n,force)=>{const d=JSON.parse(localStorage.getItem('tb-dev'));return call('lock',n,!!force,d.id,d.lb)},lockOf:n=>call('lockOf',n),unlock:n=>{const d=JSON.parse(localStorage.getItem('tb-dev'));return call('unlock',n,d.id)},
 rankPut:o=>call('rankPut',o),rankGet:()=>call('rankGet')};
 setInterval(()=>{const m=document.querySelector('#modal:not(.hide)');if(!m)return;const q=m.querySelector('[data-pq="-1"]');if(q){q.click();return}if(/Guia rápido/.test(m.innerText)){const c=m.querySelector('[data-a="close"]');c&&c.click()}},200)};
const mk=async(dev)=>{const ctx=await b.newContext(dev?{...devices[dev]}:{viewport:{width:1280,height:900}});await ctx.exposeBinding('csStore',(src,o,a)=>op(o,a));await ctx.addInitScript(init);const pg=await ctx.newPage();pg.errs=[];pg.on('pageerror',e=>pg.errs.push(e.message));return pg};
const play=(pg,n)=>pg.evaluate(n=>{const T=__T;for(let i=0;i<n;i++){if(T.curUF())T.quickPlay();else T.advance();T.G.press=null;T.G.press2=null}T.save();return T.G.day},n);
const wsave=pg=>pg.waitForTimeout(1500);
const A=await mk(null);await A.goto('file:///home/user/tb/index.html');await A.waitForTimeout(800);await A.click('#sGo');await A.waitForTimeout(800);
let dA=await play(A,15);await wsave(A);console.log('A push',await A.evaluate(()=>__T.csPush()),JSON.stringify(S.m['1']&&{rev:S.m['1'].rev,meta:S.m['1'].meta}));
const B=await mk('iPhone 13');await B.goto('file:///home/user/tb/index.html');await B.waitForTimeout(1500);
console.log('B slots',await B.$$eval('.hmSlot',e=>e.map(x=>x.innerText.replace(/\s+/g,' '))));
await B.click('.hmSlot[data-hm="c:1"]');await B.waitForTimeout(800);console.log('B modal',await B.evaluate(()=>{const m=document.querySelector('#modal:not(.hide)');return m&&m.innerText.slice(0,160)}));
await B.screenshot({path:'cs-lock-m.png'});await B.click('[data-csk="go"]');await B.waitForTimeout(1500);
console.log('B loaded',await B.evaluate(()=>__T.G&&[__T.G.day,__T.G.clubs.USR.n,__T.csLm(1)]),'A day',dA,'lock',JSON.stringify(S.l['1']));
await A.evaluate(()=>__T.csBeat());await A.waitForTimeout(300);console.log('A ro',await A.evaluate(()=>__T.CS.ro));
dA=await play(A,10);await wsave(A);console.log('A push while ro',await A.evaluate(()=>__T.csPush()),'rev',S.m['1'].rev);
await play(B,12);await wsave(B);console.log('B push',await B.evaluate(()=>__T.csPush()),'rev',S.m['1'].rev);
await A.reload();await A.waitForTimeout(1500);console.log('A slots',await A.$$eval('.hmSlot',e=>e.map(x=>x.innerText.replace(/\s+/g,' '))[0]));await A.click('.hmSlot[data-hm="c:1"]');await A.waitForTimeout(800);
const mt=await A.evaluate(()=>{const m=document.querySelector('#modal:not(.hide)');return m&&m.innerText.slice(0,400)});console.log('A modal',mt);
if(/outro aparelho/.test(mt)&&/aberta/.test(mt)){await A.click('[data-csk="go"]');await A.waitForTimeout(800);console.log('A modal2',await A.evaluate(()=>{const m=document.querySelector('#modal:not(.hide)');return m&&m.innerText.slice(0,300)}))}
await A.screenshot({path:'cs-conflict.png'});await A.click('[data-csk="loc"]');await A.waitForTimeout(1500);
console.log('after choose local: rev',S.m['1'].rev,'A lm',await A.evaluate(()=>JSON.stringify(__T.csLm(1))),'bak cloud',!!S.m['b1'],'A day',await A.evaluate(()=>__T.G&&__T.G.day),dA);
console.log('ERR A',A.errs,'ERR B',B.errs);await b.close()})()
