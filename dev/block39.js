/* ---------- v3.9 save na nuvem sem sobrescrever ---------- */
const FBC={apiKey:"AIzaSyCq0XVRo_eAisg5hhuUJyA824nWcAzXjPM",authDomain:"tecnico-brasil.firebaseapp.com",projectId:"tecnico-brasil",storageBucket:"tecnico-brasil.firebasestorage.app",messagingSenderId:"401365469244",appId:"1:401365469244:web:7173c8606f2c4daa385b39"}; /* configuração do Firebase (preenchida quando o projeto existir) */
const CS={ad:null,on:false,uid:null,nm:'',st:'off',msg:'',hb:0,tm:0,busy:false,ro:false,slot:0,lockLost:false};
const csDev=(()=>{try{let d=JSON.parse(localStorage.getItem('tb-dev')||'null');if(!d){const m=/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);d={id:'d'+Date.now().toString(36)+Math.random().toString(36).slice(2,7),lb:(m?'celular':'computador')};localStorage.setItem('tb-dev',JSON.stringify(d))}return d}catch(e){return{id:'dx',lb:'aparelho'}}})();
const csLm=n=>{try{return JSON.parse(localStorage.getItem('tb-cs-'+n)||'null')||{rev:0,dirty:false}}catch(e){return{rev:0,dirty:false}}};
const csLs=(n,o)=>{try{localStorage.setItem('tb-cs-'+n,JSON.stringify(o))}catch(e){}};
const csNow=()=>Date.now();
function csMeta(){try{return{c:G.coach,n:G.jobless?'Sem clube':C('USR').n,y:G.year,d:`${fd(G.day)}/${G.year}`,t:(G.titles||[]).length,v:TBV}}catch(e){return{}}}
const csChunks=(s,n)=>{const o=[];for(let i=0;i<s.length;i+=n)o.push(s.slice(i,i+n));return o.length?o:['']};
class CSErr extends Error{constructor(k,r){super(k);this.k=k;this.remote=r}}
/* adaptador: banco de dados do Claude (link do Claude) */
async function csClaude(){if(!(window.claude&&claude.use))return null;const db=await claude.use('db'),us=await claude.use('user');if(!db||!us)return null;const uid=await us.id();if(!uid)return null;const nm=await us.name().catch(()=>'');
 const base=`data/users/${uid}`,mref=n=>db.doc(`${base}/s${n}`),cref=(n,i)=>db.doc(`${base}/s${n}`).collection('c').doc(String(i)),lref=n=>db.doc(`${base}/l${n}`);
 return{name:'claude',uid,nm,
  async head(n){const s=await mref(n).get();return s.exists&&s.data().rev?s.data():null},
  async get(n){const h=await this.head(n);if(!h)return null;const ps=[];for(let i=0;i<h.k;i++){const c=await cref(n,i).get();if(!c.exists)throw new CSErr('incompleto');ps.push(c.data().s)}return{h,s:ps.join('')}},
  async put(n,s,meta,expect,force){const L=await mref(n).acquire({holder:csDev.id,ttlMs:30000}).catch(()=>({acquired:true}));if(!L.acquired)throw new CSErr('ocupado');
   const h=await this.head(n),cur=(h&&h.rev)||0;if(!force&&cur!==expect)throw new CSErr('conflito',h);const ch=csChunks(s,200000);for(let i=0;i<ch.length;i++)await cref(n,i).set({s:ch[i]});
   const nh={rev:cur+1,k:ch.length,meta,dev:csDev.id,lb:csDev.lb,at:csNow()};await mref(n).set(nh);return nh},
  async lock(n,force){const r=lref(n),s=await r.get(),l=s.exists?s.data():null;if(!force&&l&&l.dev!==csDev.id&&l.exp>csNow())return{ok:false,l};await r.set({dev:csDev.id,lb:csDev.lb,exp:csNow()+180000,at:csNow()});return{ok:true}},
  async lockOf(n){const s=await lref(n).get();return s.exists?s.data():null},
  async unlock(n){const r=lref(n),s=await r.get();if(s.exists&&s.data().dev===csDev.id)await r.set({dev:'',lb:'',exp:0,at:csNow()})},
  async rankPut(o){await db.doc(`ranking/${uid}`).set(o)},async rankGet(){const q=await db.collection('ranking').orderBy('lp','desc').limit(50).get();return q.docs.map(d=>Object.assign({id:d.id},d.data()))}}}
/* adaptador: Firebase (link do GitHub) */
async function csFire(interactive){if(!FBC)return null;const V='10.12.2',B=`https://www.gstatic.com/firebasejs/${V}/`;
 const A=await import(B+'firebase-app.js'),U=await import(B+'firebase-auth.js'),F=await import(B+'firebase-firestore.js');
 const app=A.getApps().length?A.getApp():A.initializeApp(FBC),auth=U.getAuth(app),fs=F.getFirestore(app);
 let user=await new Promise(r=>{const un=U.onAuthStateChanged(auth,u=>{un();r(u)})});
 if(!user&&interactive){try{user=(await U.signInWithPopup(auth,new U.GoogleAuthProvider())).user}catch(e){await U.signInWithRedirect(auth,new U.GoogleAuthProvider());return null}}
 if(!user)return null;const uid=user.uid,mref=n=>F.doc(fs,'u',uid,'s','s'+n),cref=(n,i)=>F.doc(fs,'u',uid,'s','s'+n,'c',String(i)),lref=n=>F.doc(fs,'u',uid,'l','l'+n);
 return{name:'firebase',uid,nm:user.displayName||'',out:()=>U.signOut(auth),
  async head(n){const s=await F.getDoc(mref(n));return s.exists()?s.data():null},
  async get(n){const h=await this.head(n);if(!h)return null;const ps=[];for(let i=0;i<h.k;i++){const c=await F.getDoc(cref(n,i));if(!c.exists())throw new CSErr('incompleto');ps.push(c.data().s)}return{h,s:ps.join('')}},
  async put(n,s,meta,expect,force){const ch=csChunks(s,700000);return F.runTransaction(fs,async tx=>{const m=await tx.get(mref(n)),h=m.exists()?m.data():null,cur=h?h.rev:0;if(!force&&cur!==expect)throw new CSErr('conflito',h);
    ch.forEach((x,i)=>tx.set(cref(n,i),{s:x}));const nh={rev:cur+1,k:ch.length,meta,dev:csDev.id,lb:csDev.lb,at:csNow()};tx.set(mref(n),nh);return nh})},
  async lock(n,force){return F.runTransaction(fs,async tx=>{const s=await tx.get(lref(n)),l=s.exists()?s.data():null;if(!force&&l&&l.dev!==csDev.id&&l.exp>csNow())return{ok:false,l};tx.set(lref(n),{dev:csDev.id,lb:csDev.lb,exp:csNow()+180000,at:csNow()});return{ok:true}})},
  async lockOf(n){const s=await F.getDoc(lref(n));return s.exists()?s.data():null},
  async unlock(n){const s=await F.getDoc(lref(n));if(s.exists()&&s.data().dev===csDev.id)await F.setDoc(lref(n),{dev:'',lb:'',exp:0,at:csNow()})},
  async rankPut(o){await F.setDoc(F.doc(fs,'rank',uid),o)},async rankGet(){const q=await F.getDocs(F.query(F.collection(fs,'rank'),F.orderBy('lp','desc'),F.limit(50)));return q.docs.map(d=>Object.assign({id:d.id},d.data()))}}}
async function csConnect(interactive){try{const ad=window.__csFake?window.__csFake:(await csClaude())||(await csFire(interactive));if(!ad){CS.st=FBC||window.claude?'off':'none';csUI();return false}CS.ad=ad;CS.on=true;CS.uid=ad.uid;CS.nm=ad.nm;CS.st='ok';csUI();hmSlots();return true}catch(e){CS.st='err';CS.msg=String(e&&e.message||e).slice(0,120);csUI();return false}}
const csWhen=t=>{if(!t)return'—';const m=Math.round((csNow()-t)/60000);return m<1?'agora':m<60?`há ${m} min`:m<1440?`há ${Math.round(m/60)} h`:new Date(t).toLocaleDateString('pt-BR')};
function csUI(){const el=$('#csHome');if(el)el.innerHTML=CS.on?`☁️ <b>Nuvem ligada</b>${CS.nm?' · '+esc(CS.nm):''}`:CS.st==='err'?`☁️ Nuvem indisponível agora`:FBC?`<button type="button" class="sm" data-hm="login:0">☁️ Entrar com Google para salvar na nuvem</button>`:'';
 if(G&&G.tab==='clube'&&$('#csCard'))$('#csCard').outerHTML=csCard()}
/* antes de abrir uma carreira: resolve nuvem × aparelho */
async function csBeforeLoad(n){if(!CS.on)return true;let h=null;try{h=await CS.ad.head(n)}catch(e){toast('Sem conexão com a nuvem: abrindo o save deste aparelho.');return true}
 const lm=csLm(n);let has=false;try{has=!!localStorage.getItem(slotKey(n))}catch(e){}
 if(h){try{const l=await CS.ad.lockOf(n);if(l&&l.dev&&l.dev!==csDev.id&&l.exp>csNow()){const go=await csAsk(`<h2 style="font-size:28px">☁️ Carreira aberta em outro aparelho</h2><p>Esta carreira está aberta agora no <b>${esc(l.lb||'outro aparelho')}</b> (sinal ${csWhen(l.at)}). Se continuar aqui, o outro aparelho para de salvar na nuvem e passa a salvar só nele.</p>`,[['go','Continuar aqui','pri'],['no','Voltar']]);if(go!=='go')return false}}catch(e){}}
 if(!h||h.rev===lm.rev)return true;
 if(!has||!lm.dirty&&h.rev>lm.rev){await csDown(n,h);return true}
 return await csConflict(n,h)}
async function csDown(n,h){const r=await CS.ad.get(n);if(!r)return;try{const old=localStorage.getItem(slotKey(n));if(old)csBackup(n,old,'aparelho')}catch(e){}try{localStorage.setItem(slotKey(n),r.s)}catch(e){toast('Sem espaço para baixar o save da nuvem.');return}csLs(n,{rev:r.h.rev,dirty:false,at:csNow()});toast(`Save da nuvem baixado (${r.h.meta&&r.h.meta.n||''} · ${r.h.meta&&r.h.meta.d||''}).`)}
function csLocalMeta(n){try{const m=JSON.parse(localStorage.getItem('tb-meta-'+n)||'null');return m?{c:m.c,n:m.j?'Sem clube':m.n,y:m.y,t:m.t}:{}}catch(e){return{}}}
async function csConflict(n,h){const L=csLocalMeta(n),R=h.meta||{},lm=csLm(n);
 const box=(t,m,ex)=>`<div class="card" style="padding:12px"><b>${t}</b><div style="font:800 22px 'Barlow Condensed';margin:4px 0">${esc(m.n||'?')}</div><div class="mu" style="font-size:14px">Técnico ${esc(m.c||'?')} · temporada ${m.y||'?'}${m.d?' · '+esc(m.d):''}<br>${m.t||0} título(s) · ${ex}</div></div>`;
 const k=await csAsk(`<h2 style="font-size:28px">☁️ Dois saves diferentes</h2><p>Esta carreira foi jogada em dois aparelhos sem sincronizar. Escolha qual vale. O outro vira uma cópia de segurança, que dá para restaurar depois em Clube › Nuvem.</p>
  <div class="stg">${box('Neste aparelho ('+esc(csDev.lb)+')',L,'gravado aqui '+csWhen(lm.at))}${box('Na nuvem ('+esc(h.lb||'outro aparelho')+')',R,'gravado '+csWhen(h.at))}</div>`,[['loc','Ficar com o deste aparelho','pri'],['rem','Ficar com o da nuvem'],['no','Decidir depois']]);
 if(k==='rem'){await csDown(n,h);return true}
 if(k==='loc'){try{const r=await CS.ad.get(n);if(r)csBackup(n,r.s,'nuvem')}catch(e){}const s=localStorage.getItem(slotKey(n));if(s){try{const nh=await CS.ad.put(n,s,L,h.rev,true);csLs(n,{rev:nh.rev,dirty:false,at:csNow()})}catch(e){toast('Não deu para enviar agora; tento de novo depois.')}}return true}
 return false}
function csBackup(n,s,src){try{localStorage.setItem('tb-bak-'+n,s);localStorage.setItem('tb-bakm-'+n,JSON.stringify({src,at:csNow()}))}catch(e){}
 if(CS.on)CS.ad.put('b'+n,s,{src},0,true).catch(()=>{})}
let csAskR=null;function csAsk(h,bt){return new Promise(r=>{csAskR=r;openModal(h+`<div class="btns" style="flex-wrap:wrap">${bt.map(([k,t,c])=>`<button class="${c||''}" data-csk="${k}">${t}</button>`).join('')}</div>`)})}
document.addEventListener('click',e=>{const b=e.target.closest('[data-csk]');if(!b)return;e.stopPropagation();const r=csAskR;csAskR=null;closeModal();if(r)r(b.dataset.csk)},true);
/* durante o jogo: trava com batimento e envio condicional */
async function csStart(){if(!CS.on)return;CS.slot=curSlot();CS.ro=false;CS.lockLost=false;try{await CS.ad.lock(CS.slot,true)}catch(e){}clearInterval(CS.hb);CS.hb=setInterval(csBeat,60000);csDirty(true)}
async function csBeat(){if(!CS.on||CS.ro)return;try{const l=await CS.ad.lockOf(CS.slot);if(l&&l.dev&&l.dev!==csDev.id&&l.exp>csNow()){csLost(l);return}await CS.ad.lock(CS.slot,true)}catch(e){}}
function csLost(l){CS.ro=true;CS.lockLost=true;clearInterval(CS.hb);toast('Esta carreira foi aberta em outro aparelho. Agora ela salva só aqui.');mail('Nuvem','Carreira aberta em outro aparelho',`A carreira foi aberta no ${l.lb||'outro aparelho'}. Para não apagar o progresso de lá, este aparelho parou de enviar para a nuvem. Ao abrir de novo, o jogo pergunta qual save vale.`)}
function csDirty(now){if(!G)return;const n=curSlot(),lm=csLm(n);if(!now){lm.dirty=true;lm.at=csNow();csLs(n,lm)}if(!CS.on||CS.ro)return;clearTimeout(CS.tm);CS.tm=setTimeout(csPush,now?3000:20000)}
async function csPush(){if(!CS.on||CS.ro||CS.busy)return false;const n=curSlot(),lm=csLm(n);if(!lm.dirty&&lm.rev)return true;let s=null;try{s=localStorage.getItem(slotKey(n))}catch(e){}if(!s)return false;CS.busy=true;
 try{if(lm.force){try{const r=await CS.ad.get(n);if(r)csBackup(n,r.s,'nuvem')}catch(e){}}const nh=await CS.ad.put(n,s,csMeta(),lm.rev||0,lm.force);csLs(n,{rev:nh.rev,dirty:false,at:csNow()});CS.last=csNow();CS.busy=false;csUI();csRank();return true}
 catch(e){CS.busy=false;if(e&&e.k==='conflito'){CS.ro=true;clearInterval(CS.hb);mail('Nuvem','Save diferente na nuvem',`Outro aparelho gravou esta carreira na nuvem (${e.remote&&e.remote.meta?e.remote.meta.n+' · '+e.remote.meta.d:''}). Para não apagar nada, este aparelho parou de enviar. Volte à tela inicial e abra a carreira: o jogo mostra os dois saves para você escolher.`);toast('Save diferente na nuvem: nada foi apagado. Veja a caixa de entrada.');return false}
  if(e&&e.k==='ocupado'){setTimeout(()=>csDirty(true),5000)}return false}}
addEventListener('pagehide',()=>{if(CS.on&&!CS.ro){csPush();CS.ad.unlock(CS.slot).catch(()=>{})}});document.addEventListener('visibilitychange',()=>{if(document.hidden&&CS.on&&!CS.ro)csPush();else if(!document.hidden&&CS.on&&!CS.ro&&G)csBeat()});
addEventListener('online',()=>{if(CS.on&&!CS.ro)csDirty(true)});
async function csRank(){if(!CS.on||!G||G.edited)return;try{await CS.ad.rankPut(Object.assign(shMe(),{at:csNow()}))}catch(e){}}
async function csRankView(){if(!CS.on){toast('Ligue a nuvem para ver o ranking geral.');return}let L=[];try{L=await CS.ad.rankGet()}catch(e){toast('Não deu para carregar o ranking agora.');return}
 shOv(`<h2 style="font-size:30px">🌎 Ranking geral</h2><p class="mu">Todos os técnicos que jogam com a nuvem ligada, por pontos de legado.</p><div style="overflow:auto"><table class="plist" style="width:100%;font-size:15px"><tr class="mu"><th></th><th style="text-align:left">Técnico</th><th>Legado</th><th>Títulos</th><th>Rep.</th></tr>${L.map((f,i)=>{const lv=legLv(+f.lp||0);return`<tr${f.id===CS.uid?' style="background:var(--pn2)"':''}><td><b>${i+1}º</b></td><td><b>${esc(String(f.n||'?').slice(0,40))}</b>${f.id===CS.uid?' <span class="mu">(você)</span>':''}<div class="mu" style="font-size:13px">${esc(String(f.cl||'').slice(0,40))}${f.y?' · '+(+f.y):''}</div></td><td>${lv[2]} ${+f.lp||0}</td><td>${+f.t||0}</td><td>${+f.r||0}</td></tr>`}).join('')}</table></div><div class="btns"><button data-sha="x">Fechar</button></div>`)}
function csCard(){const lm=G?csLm(curSlot()):{};let bk=null;try{bk=JSON.parse(localStorage.getItem('tb-bakm-'+curSlot())||'null')}catch(e){}
 const st=!CS.on?(FBC?'Desligada. Entre com Google para guardar a carreira na nuvem e jogar em mais de um aparelho.':'Indisponível neste link.'):CS.ro?'Pausada: esta carreira foi aberta em outro aparelho. Salvando só aqui.':lm.dirty?'Com alterações para enviar.':`Sincronizada (versão ${lm.rev||0}, ${csWhen(lm.at)}).`;
 return`<div class="card" id="csCard" style="margin-bottom:14px"><h3 style="font-size:22px">☁️ Nuvem</h3><p class="mu" style="margin:4px 0 8px">${st} Aparelho: ${esc(csDev.lb)}.</p><div class="btns" style="flex-wrap:wrap;justify-content:flex-start">${CS.on&&!CS.ro?'<button data-a="cspush">Sincronizar agora</button>':''}${!CS.on&&FBC?'<button data-a="cslogin">Entrar com Google</button>':''}${CS.on?'<button data-a="csrank">🌎 Ranking geral</button>':''}${bk?`<button data-a="csbak">Restaurar cópia de segurança (${bk.src==='nuvem'?'da nuvem':'deste aparelho'}, ${csWhen(bk.at)})</button>`:''}</div></div>`}
async function csRestore(){const n=curSlot();let s=null;try{s=localStorage.getItem('tb-bak-'+n)}catch(e){}if(!s){toast('Nenhuma cópia de segurança.');return}const k=await csAsk('<h2 style="font-size:28px">Restaurar cópia de segurança?</h2><p>O save atual desta vaga vira a nova cópia de segurança, e a cópia antiga volta a ser a carreira. O jogo recarrega em seguida.</p>',[['ok','Restaurar','pri'],['no','Cancelar']]);if(k!=='ok')return;
 const cur=localStorage.getItem(slotKey(n));try{localStorage.setItem(slotKey(n),s);if(cur){localStorage.setItem('tb-bak-'+n,cur);localStorage.setItem('tb-bakm-'+n,JSON.stringify({src:'aparelho',at:csNow()}))}}catch(e){}const lm=csLm(n);lm.dirty=true;lm.force=1;csLs(n,lm);location.reload()}
function hmSlots(){hmSlots0();if(CS.on)csSlotsAug()}
async function csSlotsAug(){for(let n=1;n<=3;n++){let h=null;try{h=await CS.ad.head(n)}catch(e){return}const b=document.querySelector(`#hmSlots [data-hm$=":${n}"]`);if(!b||!h)continue;const m=h.meta||{},lm=csLm(n);
 if(b.classList.contains('empty')){b.classList.remove('empty');b.dataset.hm='c:'+n;b.innerHTML=`<div class="cr"><span style="font-size:34px">☁️</span></div><div class="t"><b>${esc(m.n||'Carreira na nuvem')}</b><span>${esc(m.c||'')} · temporada ${m.y||'?'} · salva no ${esc(h.lb||'outro aparelho')} ${csWhen(h.at)}</span></div><span class="go">BAIXAR ▸</span>`}
 else{const t=b.querySelector('.t');if(t&&!t.querySelector('.cs')){const sp=document.createElement('span');sp.className='cs';sp.style.fontSize='13px';sp.textContent=h.rev===lm.rev?'☁️ igual à nuvem':h.rev>lm.rev?`☁️ a nuvem tem uma versão mais nova (${h.lb||'outro aparelho'}, ${csWhen(h.at)})`:'☁️ falta enviar para a nuvem';t.appendChild(sp)}}}}
