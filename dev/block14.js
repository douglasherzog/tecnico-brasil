/* ---------- v1.4: táticas visíveis ---------- */
const TXO={ln:['Linha defensiva',['Baixa','Média','Alta']],pr:['Pressão',['Recuada','Normal','Alta (sufocante)']],wd:['Amplitude',['Pelo meio','Equilibrada','Pelas pontas']],sp:['Escanteios ensaiados',['Curto e troca de passes','Primeiro pau','Cabeçada no segundo pau']]};
const INS={'':'Normal',atk:'Apoiar o ataque',def:'Segurar a posição',mark:'Marcar o craque deles',free:'Liberdade criativa'};
const insOk=(k,pos)=>k===''||(k==='atk'||k==='def')&&pos!=='GOL'||k==='mark'&&['ZAG','VOL','LAT'].includes(pos)||k==='free'&&['MEI','ATA'].includes(pos);
function tacD(){const t=G.tac;if(t.ln==null)t.ln=1;if(t.pr==null)t.pr=1;if(t.wd==null)t.wd=1;if(t.sp==null)t.sp=0;if(t.spT==null)t.spT=30;t.ins=t.ins||{};return t}
const avgAt=(ps,k)=>ps.length?ps.reduce((s,p)=>s+p.at[k],0)/ps.length:50;
function spTaker(xi){const t=tacD(),ps=xi.map(P).filter(Boolean);const k=P(t.tk);if(k&&xi.includes(k.id))return k;return ps.filter(p=>p.pos!=='GOL').sort((a,b)=>b.at.tec-a.at.tec)[0]}
function spQ(xi){const t=tacD(),ps=xi.map(P).filter(Boolean),by=pp=>ps.filter(p=>pp.includes(p.pos));
 const fit=t.sp===0?avgAt(by(['MEI','VOL']),'tec'):t.sp===1?avgAt(by(['ATA','MEI']),'vel'):(avgAt(by(['ZAG','ATA']),'fis'));
 const tk=spTaker(xi),tq=tk?clamp((tk.at.tec-45)/35,.2,1.2):.3;return{fit:clamp((fit-45)/30,0,1.2),tq,tk,b:.07*t.spT/100*clamp((fit-45)/30,0,1.2)*tq}}
/* multiplicadores de gols a favor (a) e contra (b) */
function tacMod(xi,opp){const t=tacD();xi=xi||G.tac.xi;let a=1,b=1;const ps=xi.map(P).filter(Boolean),df=ps.filter(p=>['ZAG','LAT'].includes(p.pos)),vel=avgAt(df,'vel'),fitA=ps.reduce((s,p)=>s+p.fit,0)/Math.max(1,ps.length);
 if(t.ln===2){a*=1.03;b*=1.06-clamp((vel-55)/200,0,.06)}if(t.ln===0){a*=.96;b*=.94}
 if(t.pr===2){a*=1.05+(fitA>85?.02:0);b*=1+(fitA<78?.05:0)}if(t.pr===0){a*=.96;b*=1.01}
 if(t.wd===2){const w=avgAt(ps.filter(p=>p.pos==='LAT'||p.pos==='ATA'),'vel');a*=1+clamp((w-50)/400,-.02,.04);b*=1.01}if(t.wd===0){const m=avgAt(ps.filter(p=>p.pos==='MEI'),'tec');a*=1+clamp((m-55)/500,-.02,.03);b*=.98}
 let st=null;if(opp){const ops=roster(opp);st=ops.slice().sort((x,y)=>y.ovr-x.ovr)[0]}
 for(const p of ps){const k=t.ins[p.id];if(!k||!insOk(k,p.pos))continue;
  if(k==='atk'){a*=1.018;b*=1.016}if(k==='def'){a*=.99;b*=.984}if(k==='free'){a*=1+clamp((p.at.tec-50)/800,.005,.03);b*=1.006}
  if(k==='mark'&&st){const q=(p.at.men+p.at.fis)/2;b*=1-.05*clamp((q-st.ovr+12)/24,0,1);a*=.99}}
 return[clamp(a,.85,1.15),clamp(b,.85,1.15)]}
function tacFat(){const t=tacD();return t.pr===2?3:t.pr===0?-2:0}
const tacSh=()=>((tacD().ln)-1)*4;
function tacSet(k,v){const t=tacD();v=+v;if(k==='sp'&&t.sp!==v)t.spT=Math.min(t.spT,30);t[k]=v;save();render()}
function tacAfter(){const t=tacD();t.spT=Math.min(100,t.spT+5)}
/* prancheta em SVG sobre o campo */
function tacSVG(){const t=tacD(),f=FORM[G.tac.f],sh=tacSh(),pos=f.s.map(([p,x,y],i)=>({p,X:y,Y:100-(x+(i?sh:0)),id:G.tac.xi[i]}));
 let s='';const ln=(x1,y1,x2,y2,c,w,d)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" ${d?`stroke-dasharray="${d}"`:''} vector-effect="non-scaling-stroke" stroke-linecap="round"/>`;
 const zh=t.pr===2?42:t.pr===1?24:0;if(zh)s+=`<rect x="0" y="0" width="100" height="${zh}" fill="rgba(255,91,58,.14)"/><text x="50" y="${zh-2}" font-size="3" fill="rgba(255,255,255,.75)" text-anchor="middle">zona de pressão</text>`;
 const dl=100-(22+sh);s+=ln(4,dl,96,dl,'rgba(255,201,77,.9)',2,'5 4')+`<text x="96" y="${dl-1.5}" font-size="3" fill="#ffc94d" text-anchor="end">linha ${TXO.ln[1][t.ln].toLowerCase()}</text>`;
 for(let i=1;i<pos.length;i++){const a=pos[i],nb=pos.map((b,j)=>[j,Math.hypot(a.X-b.X,(a.Y-b.Y)*1.4)]).filter(([j])=>j!==i&&j>0).sort((x,y)=>x[1]-y[1]).slice(0,2);for(const [j] of nb)if(j>i||!pos[j])s+=ln(a.X,a.Y,pos[j].X,pos[j].Y,'rgba(255,255,255,.22)',1.2)}
 if(t.wd===2)s+=ln(20,52,6,40,'rgba(120,200,255,.9)',2)+ln(80,52,94,40,'rgba(120,200,255,.9)',2);if(t.wd===0)s+=ln(30,48,44,36,'rgba(120,200,255,.9)',2)+ln(70,48,56,36,'rgba(120,200,255,.9)',2);
 for(const a of pos){const k=t.ins[a.id];if(!k)continue;
  if(k==='atk')s+=ln(a.X,a.Y-3,a.X,a.Y-13,'#3ddc84',2.5)+ln(a.X,a.Y-13,a.X-2,a.Y-10,'#3ddc84',2.5)+ln(a.X,a.Y-13,a.X+2,a.Y-10,'#3ddc84',2.5);
  if(k==='def')s+=ln(a.X-4,a.Y+4,a.X+4,a.Y+4,'#9fbcaa',3);
  if(k==='free')s+=`<ellipse cx="${a.X}" cy="${a.Y-2}" rx="9" ry="6" fill="none" stroke="#c9a2ff" stroke-width="1.5" stroke-dasharray="3 3" vector-effect="non-scaling-stroke"/>`;
  if(k==='mark')s+=ln(a.X,a.Y-3,a.X,a.Y-11,'#ff6b6b',2,'2 2')+`<circle cx="${a.X}" cy="${a.Y-13}" r="2" fill="none" stroke="#ff6b6b" stroke-width="2" vector-effect="non-scaling-stroke"/>`}
 return`<svg viewBox="0 0 100 100" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;z-index:1;pointer-events:none">${s}</svg>`}
function tacPanel(){const t=tacD(),[a,b]=tacMod(G.tac.xi,null),q=spQ(G.tac.xi),pc=x=>(x>=1?'+':'−')+Math.abs(Math.round((x-1)*100))+'%';
 const sel=(k)=>`<label class="mu" style="font-size:14px">${TXO[k][0]}<select data-tx="${k}">${TXO[k][1].map((n,i)=>`<option value="${i}" ${i===t[k]?'selected':''}>${n}</option>`).join('')}</select></label>`;
 const xi=G.tac.xi.map(P).filter(Boolean);
 return`<div class="card" style="margin-top:14px"><h3 style="font-size:24px;margin-bottom:8px">Prancheta: instruções</h3><div class="row2">${sel('ln')}${sel('pr')}</div><div class="row2" style="margin-top:8px">${sel('wd')}${sel('sp')}</div>
 <div class="row2" style="margin-top:8px"><label class="mu" style="font-size:14px">Cobrador de bola parada<select data-tkr="x">${xi.filter(p=>p.pos!=='GOL').sort((x,y)=>y.at.tec-x.at.tec).map(p=>`<option value="${p.id}" ${q.tk&&q.tk.id===p.id?'selected':''}>${esc(p.n)} · técnica ${Math.round(p.at.tec)}</option>`).join('')}</select></label>
 <div class="mu" style="font-size:14px;align-self:end">Jogada ensaiada: <b style="color:var(--ink)">${Math.round(t.spT)}%</b> treinada · encaixe com o elenco <b style="color:var(--ink)">${Math.round(q.fit/1.2*100)}%</b></div></div>
 <p class="mu" style="font-size:14px;margin:10px 0 0">Efeito estimado no ataque <b class="${a>=1?'ok':'bad'}">${pc(a)}</b> · gols sofridos <b class="${b<=1?'ok':'bad'}">${pc(b)}</b>${t.pr===2?' · cansaço extra depois do jogo':t.pr===0?' · time poupa energia':''}. A jogada ensaiada melhora a cada jogo e volta a 30% se você trocar de jogada.</p>
 <h3 style="font-size:20px;margin:14px 0 6px">Instruções individuais</h3><div class="grid" style="gap:6px">${xi.map(p=>`<div class="slot" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr)"><span>${p.pos} · ${esc(p.n)}</span><select data-ti="${p.id}">${Object.entries(INS).filter(([k])=>insOk(k,p.pos)).map(([k,n])=>`<option value="${k}" ${(t.ins[p.id]||'')===k?'selected':''}>${n}</option>`).join('')}</select></div>`).join('')}</div>
 <p class="mu" style="font-size:13px;margin:8px 0 0">Setas verdes: sobe ao ataque. Traço: segura a posição. Círculo roxo: liberdade. Alvo vermelho: marcação individual (só um por vez).</p></div>`}
function tacIns(pid,k){const t=tacD();if(k==='mark')for(const x in t.ins)if(t.ins[x]==='mark')delete t.ins[x];if(k)t.ins[pid]=k;else delete t.ins[pid];save();render()}
/* mudanças no jogo ao vivo */
function mTacUI(){const t=tacD();if($('#mLn'))$('#mLn').value=t.ln;if($('#mPr'))$('#mPr').value=t.pr;if($('#mFm'))$('#mFm').value=G.tac.f}
function mTac(k,v){const t=tacD();if(!M)return;if(k==='f'){if(G.tac.f===v)return;G.tac.f=v;M.xi=remapXI(M.xi,v);G.tac.xi=remapXI(G.tac.xi,v);say(`O técnico muda o desenho para o ${v}. O time leva alguns minutos para se ajustar.`);}else{t[k]=+v;say(k==='ln'?`Ordem do banco: linha defensiva ${TXO.ln[1][t.ln].toLowerCase()}.`:`Ordem do banco: pressão ${TXO.pr[1][t.pr].toLowerCase()}.`)}calcL()}
function remapXI(xi,f){const sl=FORM[f].s,ps=xi.filter(x=>x!=null&&P(x)),out=Array(11).fill(null),used=new Set();
 const order=sl.map((s,i)=>i).sort((a,b)=>(sl[a][0]==='GOL'?-1:0)-(sl[b][0]==='GOL'?-1:0));
 for(const i of order){let best=null,bs=1e9;for(const id of ps){if(used.has(id))continue;const p=P(id),c=pen(sl[i][0],p.pos)*10-p.ovr/10;if(c<bs){bs=c;best=id}}if(best){out[i]=best;used.add(best)}}return out}
