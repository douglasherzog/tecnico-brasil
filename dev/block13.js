/* ---------- v1.3: rivalidades e clássicos ---------- */
const RIVP='GRE-INT FLA-FLU FLA-VAS FLA-BOT FLU-VAS FLU-BOT VAS-BOT COR-PAL COR-SAO COR-SAN PAL-SAO PAL-SAN SAO-SAN CRU-CAM CAM-AME CRU-AME BAH-VIT SPT-NAU SPT-SCZ NAU-SCZ CEA-FOR CAP-CFC CFC-PRN CAP-PRN AVA-FIG GOI-VIL GOI-ACG ACG-VIL PAY-REM CRB-CSA ABC-AMR CMP-TRE BPB-TRE CON-SER ITA-CON SAM-MOT CAX-JUV GUA-PON BRP-PEL AVE-SCR RIB-VES BSE-GAM U01-SCR U01-AVE BOC-RIV RAC-IND ROS-NOB EST-GLP SLO-HUR PEN-NCU CCO-UCH CCO-UCA OLI-CPO BSC-EME ATN-DIM MIL-SFE ALI-UNI BOL-STR AMX-GUD AMX-PUM AMX-CAZ MTY-TIR LGA-LAF SAP-ALJ OLM-MOA COM-MUN RMA-FCB RMA-ATM SEV-REB ABI-RES MAU-MCI MAU-LIV LIV-EVR ARS-TOH INM-MIN JUE-TOR ROM-LAZ JUE-INM GEO-SAI BAY-BVB BVB-SC0 HAM-WEB BEN-SPO BEN-PRT AJA-FEY AJA-PSV CET-RAN PSG-OMA GAA-FEE GAA-BES FEE-BES OLY-PAN ANR-STL AHL-ZAE WAC-RAA KAC-OPI ETU-CAF HIL-NAR HIL-ITT NAR-ITT GAO-CEO SYD-WSW MEB-MEV SSH-SHP NYR-NYC SEA-PTI TOF-CFM'.split(' ').map(x=>x.split('-'));
const RIVN={'GRE-INT':'Gre-Nal','FLA-FLU':'Fla-Flu','COR-PAL':'Dérbi Paulista','CRU-CAM':'Clássico Mineiro','BAH-VIT':'Ba-Vi','CAP-CFC':'Atletiba','CEA-FOR':'Clássico-Rei','PAY-REM':'Re-Pa','BOC-RIV':'Superclássico','RMA-FCB':'El Clásico','INM-MIN':'Derby della Madonnina','ROM-LAZ':'Derby della Capitale','AJA-FEY':'De Klassieker','CET-RAN':'Old Firm','BAY-BVB':'Der Klassiker','PSG-OMA':'Le Classique','PEN-NCU':'Clássico uruguaio','AHL-ZAE':'Clássico do Cairo','AVE-SCR':'Clássico santa-cruzense','CAX-JUV':'Ca-Ju','BRP-PEL':'Bra-Pel','FLA-VAS':'Clássico dos Milhões','SAO-COR':'Majestoso','COR-SAO':'Majestoso','PAL-SAO':'Choque-Rei','SAN-COR':'Clássico Alvinegro','MAU-LIV':'Clássico do Noroeste','MAU-MCI':'Dérbi de Manchester','ARS-TOH':'Dérbi do Norte de Londres','AMX-GUD':'Clásico Nacional','GAA-FEE':'Dérbi Intercontinental','OLY-PAN':'Dérbi dos Eternos Inimigos','SPT-SCZ':'Clássico das Multidões','U01-SCR':'Clássico do Vale do Rio Pardo','U01-AVE':'Clássico do Vale do Rio Pardo','GOI-VIL':'Clássico goiano','CRB-CSA':'Clássico das Multidões alagoano','BEN-SPO':'Dérbi de Lisboa','BEN-PRT':'O Clássico'};
let RIVM=null;
function rivMap(){if(RIVM)return RIVM;RIVM={};for(const [a,b] of RIVP){(RIVM[a]=RIVM[a]||[]).push(b);(RIVM[b]=RIVM[b]||[]).push(a)}return RIVM}
const uOid=()=>(G.clubs.USR&&G.clubs.USR.oid)||'U01';
const realId=id=>id==='USR'?uOid():id;
function rivalsOf(id){const r=rivMap()[realId(id)]||[];return r.map(x=>x===uOid()?'USR':x).filter(x=>G.clubs[x])}
function isCl(a,b){if(!a||!b||!G.clubs[a]||!G.clubs[b])return false;return rivalsOf(a).includes(b)}
function clName(a,b){const x=realId(a),y=realId(b);return RIVN[x+'-'+y]||RIVN[y+'-'+x]||'Clássico'}
const fCl=f=>f&&isCl(f.h,f.a);
function userRivals(){if(G.jobless)return[];return rivalsOf('USR')}
/* registro: G.rivH[uid-rival]={v,e,d,gp,gc}; G.rivY={y,v,e,d} do ano */
function rivRecord(f,out,gu,go,opp){const k=uOid()+'-'+realId(opp),h=(G.rivH=G.rivH||{})[k]||(G.rivH[k]={v:0,e:0,d:0,gp:0,gc:0,n:C(opp).n,last:null});
 h[out==='V'?'v':out==='E'?'e':'d']++;h.gp+=gu;h.gc+=go;h.n=C(opp).n;h.last={y:G.year,s:`${gu}×${go}`,o:out};
 if(!G.rivY||G.rivY.y!==G.year)G.rivY={y:G.year,v:0,e:0,d:0};G.rivY[out==='V'?'v':out==='E'?'e':'d']++}
function rivAfter(f){if(G.jobless||!fCl(f))return;const r=f.res,home=f.h==='USR',gu=home?r.gh:r.ga,go=home?r.ga:r.gh,opp=home?f.a:f.h;let out=gu>go?'V':gu<go?'D':'E';if(gu===go&&r.pen)out=(home?r.pen[0]>r.pen[1]:r.pen[1]>r.pen[0])?'V':'D';const nm=clName(f.h,f.a),big=Math.abs(gu-go)>=3;rivRecord(f,out,gu,go,opp);
 if(out==='V'){effs({fan:big?8:5,conf:big?4:2.5,mor:3});news(nm,`Festa da torcida: ${C('USR').n} vence o ${nm} contra o ${C(opp).n} por ${gu} a ${go}.${big?' Goleada histórica!':''}`)}
 else if(out==='D'){effs({fan:big?-9:-5,conf:big?-6:-3,mor:-3});news(nm,`Derrota no ${nm}: ${C(opp).n} ${go} × ${gu} ${C('USR').n}. A torcida cobra resposta.${big?' Vexame difícil de esquecer.':''}`)}
 else{effs({fan:-.5});news(nm,`Empate no ${nm}: ${C('USR').n} ${gu} × ${go} ${C(opp).n}.`)}
 G.prov=null;if(G.press&&!G.press.pre&&G.press.d===G.day)G.press.cl=1;else if(R()<.8){const us=home?0:1,nt=r.d&&r.d.nt||{},mine=((r.d&&r.d.ap[us])||[]).filter(id=>nt[id]!=null).sort((a,b)=>nt[b]-nt[a]);G.press={d:G.day,o:out,opp,big,best:mine[0],worst:null,lab:f.lab,cl:1}}}
/* provocações antes do clássico */
const PROV=['"Vamos ganhar fácil, eles sabem disso."','"A cidade é nossa. Domingo a gente prova de novo."','"Eles só sabem reclamar da arbitragem."','"Clássico não se joga, se ganha. E quem ganha somos nós."','"Estamos mais preparados. O favoritismo é nosso."'];
function rivPre(f){if(G.jobless||!fCl(f)||G.rivPre===G.day)return;G.rivPre=G.day;const opp=f.h==='USR'?f.a:f.h,nm=clName(f.h,f.a),ops=roster(opp),star=ops.slice().sort((a,b)=>b.ovr-a.ovr)[0];
 const who=star&&R()<.6?`${star.n}, do ${C(opp).n},`:`O técnico do ${C(opp).n}`;
 news(`Clima de ${nm}`,`${who} provocou: ${pick(PROV)} Ingressos esgotados para o clássico.`);
 const pc={d:G.day,pre:1,cl:1,opp,lab:f.lab};if(G.press)G.press2=pc;else G.press=pc}
function rivQ(ctx){const o=C(ctx.opp).n,nm=clName('USR',ctx.opp);
 if(ctx.pre)return{q:`O ${o} provocou durante a semana. Qual a resposta para o ${nm}?`,a:[['"Respondemos dentro de campo. E vamos responder."',{mor:4,fan:3,prov:1},`Técnico do ${C('USR').n} responde à provocação do rival`],['"Respeito o adversário, clássico é outra história."',{mor:1,conf:1},`Técnico pede respeito no ${nm}`],['"Nem ouvi. Estou preocupado com o meu time."',{mor:2},`Técnico ignora provocação do rival`]]};
 if(ctx.o==='V')return{q:`Vencer o ${nm} tem gosto especial?`,a:[['"É para a nossa torcida. Ela merecia."',{fan:4},`"Vitória da torcida", diz técnico após o ${nm}`],['"Clássico vale três pontos como qualquer jogo."',{conf:1,fan:-1},`Técnico minimiza o ${nm}`],['"Agora eles vão ter que ouvir a cidade inteira."',{fan:6,mor:2,conf:-2},`Técnico provoca rival após vencer o ${nm}`]]};
 if(ctx.o==='D')return{q:`Perder o ${nm} dói mais. Você deve uma resposta ao torcedor?`,a:[['"Peço desculpas à torcida. Clássico não se perde assim."',{fan:3,mor:-1},`Técnico pede desculpas pela derrota no ${nm}`],['"Foram melhores hoje, temos que reconhecer."',{conf:1,fan:-2},`Técnico reconhece superioridade do rival`],['"No returno a história vai ser outra."',{mor:3,fan:1,prov:1},`Técnico promete revanche no ${nm}`]]};
 return{q:`Empate no ${nm}. Deu para sair satisfeito?`,a:[['"Clássico é sempre equilibrado, o ponto vale."',{conf:1},`Técnico valoriza ponto no ${nm}`],['"Era jogo para ganhar. Faltou coragem."',{mor:-2,fan:2},`Técnico lamenta empate no ${nm}`],['"Nosso torcedor pode ter orgulho do time."',{mor:2,fan:1},`Técnico elogia entrega no ${nm}`]]}}
/* meta da diretoria e balanço anual */
function rivGoal(){const rv=userRivals();if(!rv.length)return'';const y=G.rivY&&G.rivY.y===G.year?G.rivY:{v:0,e:0,d:0},n=y.v+y.e+y.d;
 return`<div>🔥 Clássico: ${rv.slice(0,3).map(x=>esc(C(x).n)).join(', ')}${n?` · no ano ${y.v}V ${y.e}E ${y.d}D`:' · a diretoria quer vencer'}</div>`}
function rivEnd(){if(G.jobless||!G.rivY||G.rivY.y!==G.year)return;const y=G.rivY,b=y.v-y.d;if(!(y.v+y.e+y.d))return;
 if(b>0){effs({conf:4,fan:3});news('Balanço dos clássicos',`Temporada de domínio nos clássicos (${y.v}V ${y.e}E ${y.d}D). A diretoria e a torcida aprovam.`)}
 else if(b<0){effs({conf:-4,fan:-3});news('Balanço dos clássicos',`Ano ruim nos clássicos (${y.v}V ${y.e}E ${y.d}D). A diretoria cobra mudança.`)}
 else news('Balanço dos clássicos',`Clássicos equilibrados no ano: ${y.v}V ${y.e}E ${y.d}D.`)}
function rivCard(){const rv=userRivals(),H=G.rivH||{},u=uOid();const rows=Object.entries(H).filter(([k])=>k.startsWith(u+'-'));
 const extra=rv.filter(x=>!H[u+'-'+realId(x)]);if(!rows.length&&!extra.length)return'';
 return`<div class="card" style="margin-top:14px"><h3 style="font-size:24px;margin-bottom:8px">🔥 Rivalidades</h3><div class="scroll"><table><thead><tr><th>Rival</th><th>Clássico</th><th class="n">J</th><th class="n">V</th><th class="n">E</th><th class="n">D</th><th class="n">Gols</th><th>Último</th></tr></thead><tbody>
 ${rows.map(([k,h])=>{const id=k.slice(u.length+1),cid=G.clubs[id]?id:(id===u?'USR':null);return`<tr><td>${cid?crest(cid,20)+' ':''}${esc(h.n)}</td><td class="mu">${esc(clName('USR',cid||id))}</td><td class="n">${h.v+h.e+h.d}</td><td class="n">${h.v}</td><td class="n">${h.e}</td><td class="n">${h.d}</td><td class="n">${h.gp}:${h.gc}</td><td class="mu">${h.last?h.last.y+' · '+h.last.s:''}</td></tr>`}).join('')}
 ${extra.map(x=>`<tr><td>${crest(x,20)} ${esc(C(x).n)}</td><td class="mu">${esc(clName('USR',x))}</td><td class="n" colspan="6">ainda sem jogos</td></tr>`).join('')}</tbody></table></div></div>`}
const rivPv=()=>G.prov&&G.prov.d===G.day&&M&&fCl(M.f)?1.5:0;
