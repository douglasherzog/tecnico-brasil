/* ---------- v3.8 diário de bordo ---------- */
const TBV='3.8';
const DG={db:null,ses:'s'+Date.now().toString(36)+Math.random().toString(36).slice(2,6),e:[],seen:{},tm:0,busy:false,dirty:false,t0:new Date().toISOString()};
try{if(window.claude&&claude.use)claude.use('db').then(x=>{DG.db=x;if(DG.e.length)dgSched()},()=>{DG.db=null})}catch(e){}
function dgCtx(){try{if(!G||!G.clubs)return{v:TBV,tela:'inicial'};return{v:TBV,tab:G.tab||'',data:`${fd(G.day)}/${G.year}`,clube:G.clubs.USR?G.clubs.USR.n:'',div:G.div||'',jl:!!G.jobless,gv:G.v}}catch(e){return{v:TBV}}}
function dgLog(k,m,st){m=String(m||'').slice(0,300);const key=k+'|'+m;if(k==='erro'&&DG.seen[key]){DG.seen[key].n++;DG.dirty=true;dgSched();return}if(DG.e.length>=120)return;
 const o=Object.assign({t:new Date().toISOString(),k,m,st:String(st||'').slice(0,700),n:1},dgCtx());DG.e.push(o);if(k==='erro')DG.seen[key]=o;DG.dirty=true;
 try{const L=JSON.parse(localStorage.getItem('tb-diario')||'[]');L.push(o);localStorage.setItem('tb-diario',JSON.stringify(L.slice(-60)))}catch(e){}dgSched()}
function dgSched(){clearTimeout(DG.tm);DG.tm=setTimeout(dgFlush,2500)}
async function dgFlush(){if(!DG.db||!DG.dirty||!DG.e.length)return false;if(DG.busy){dgSched();return false}DG.busy=true;DG.dirty=false;
 try{await DG.db.doc('diario/'+DG.ses).set({ses:DG.ses,ini:DG.t0,fim:new Date().toISOString(),v:TBV,disp:/Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)?'celular':'computador',n:DG.e.length,e:DG.e});DG.busy=false;return true}
 catch(e){DG.busy=false;if(e&&e.code==='unavailable'){DG.dirty=true;setTimeout(dgSched,8000)}return false}}
addEventListener('error',e=>{const m=e.message||(e.error&&e.error.message)||'erro';if(/ResizeObserver/.test(m))return;dgLog('erro',m+(e.filename?'':''),e.error&&e.error.stack?e.error.stack:`linha ${e.lineno||'?'}:${e.colno||'?'}`)});
addEventListener('unhandledrejection',e=>{const r=e.reason;dgLog('erro','Promessa rejeitada: '+(r&&r.message?r.message:String(r)),r&&r.stack)});
addEventListener('pagehide',()=>{if(DG.dirty)dgFlush()});document.addEventListener('visibilitychange',()=>{if(document.hidden&&DG.dirty)dgFlush()});
setTimeout(()=>dgLog('inicio','Jogo aberto'),1500);
function dgCard(){let n=0;try{n=JSON.parse(localStorage.getItem('tb-diario')||'[]').filter(x=>x.k==='erro').length}catch(e){}
 return`<div class="card" style="margin-bottom:14px"><h3 style="font-size:22px">🛠️ Diário de bordo</h3><p class="mu" style="margin:4px 0 8px">O jogo anota sozinho os erros que acontecem para o Claude corrigir depois. Viu algo estranho? Conte em uma frase.${n?` Erros anotados neste aparelho: ${n}.`:' Nenhum erro anotado neste aparelho.'}</p><div class="btns" style="justify-content:flex-start"><button data-a="dgrep">Relatar problema</button></div></div>`}
function dgModal(){openModal(`<h2 style="font-size:30px">🛠️ Relatar problema</h2><p class="mu">Conte o que aconteceu: em que tela, o que você clicou e o que esperava. O jogo junta a data, o clube e a versão automaticamente.</p>
 <textarea id="dgT" rows="4" maxlength="600" style="width:100%;box-sizing:border-box;background:var(--pn2);color:var(--ink);border:1px solid var(--ln);border-radius:8px;padding:8px;font:15px Barlow,system-ui" placeholder="Ex.: na aba Mercado o botão de proposta não fez nada"></textarea>
 <div class="btns"><button class="pri" data-a="dgsend">Enviar para o diário</button><button data-a="close">Cancelar</button></div>`)}
async function dgSend(){const t=($('#dgT')||{}).value||'';if(t.trim().length<3){toast('Escreva pelo menos uma frase.');return}dgLog('relato',t.trim());closeModal();const ok=DG.db?await dgFlush():false;toast(ok?'Relato salvo no diário. Obrigado!':'Relato anotado neste aparelho. Obrigado!')}
