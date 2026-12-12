/* ---------- v0.9: Ásia, África e Oceania ---------- */
const AFC_=['JPN','KOR','IRN','AUS','SAU','QAT','UZB','IRQ','UAE','JOR','OMA','BHR','CHN','SYR','PLE','KUW','KGZ','TJK','PRK','THA','VIE','IDN','SIN','YEM','MAS','IND','LBN','HKG','PHI','TKM'];
const CAF_=['MAR','SEN','EGI','CIV','NGA','ALG','TNS','CMR','MLI','RSA','GHA','COD','BFA','CPV','GUI','GAB','ZAM','ANG','BEN','UGA','EQG','MOZ','KEN','TAN','MTN','NAM','MAD','SUD','LBY','GAM','TOG','NIG','CTA','RWA','ZIM','SLE','MWI','GNB','LBR','COM','BDI','BOT','LES','ETH','SSD','CGO','ESW','MRI','CHA','STP','DJI','SOM','ERI','SEY'];
const OFC_=['NZL','NCL','TAH','FIJ','SOL','VAN','PNG','SAM'];
for(const co of AFC_)CONF[co]=CONF[co]||'A';for(const co of CAF_)CONF[co]=CONF[co]||'F';for(const co of OFC_)CONF[co]=CONF[co]||'O';
const AFW_=['SAU','UAE','QAT','IRN','UZB','IRQ','JOR','KUW','BHR','OMA','SYR','IND','TJK','KGZ','TKM','LBN','PLE','YEM'];
Object.assign(NMP,{JPN:['Takumi Kaoru Takefusa Daichi Wataru Ritsu Junya Ko Hidemasa Ayase Keito Yuki Kyogo Daizen Shogo Reo Yukinari Hiroki Kota Sota','Tanaka Suzuki Sato Takahashi Watanabe Ito Yamamoto Nakamura Kobayashi Kato Yoshida Yamada Sasaki Matsumoto Inoue Kimura Hayashi Shimizu Mitoma Endo'],
 KOR:['Kim Lee Park Choi Jung Kang Cho Yoon Jang Lim Han Oh Seo Shin Kwon Hwang Ahn Song Hong Jeon','Heung-min Min-jae Kang-in Hee-chan Woo-yeong Seung-ho Jae-sung Gue-sung Young-woo Jin-su Hyun-woo Ji-sung Tae-hwan Dong-gyeong Sang-ho Jun-ho Min-kyu Seol-young Yong-woo Chul-soo'],
 CHN:['Wang Li Zhang Liu Chen Yang Huang Zhao Wu Zhou Xu Sun Ma Zhu Hu Guo He Lin Gao Wei','Lei Wei Jun Hao Yu Peng Tao Xin Bin Long Chao Jie Kai Ming Yang Fei Bo Rui Xiang Hang'],
 ARA:['Mohammed Ahmed Salem Abdullah Fahad Saud Ali Omar Hassan Khalid Yasser Nasser Faisal Hamad Sultan Ayman Mahmoud Youssef Karim Tarek','Al-Dawsari Al-Shehri Al-Qahtani Al-Ghamdi Al-Harbi Al-Otaibi Al-Malki Kanno Al-Buraikan Afif Hassan Salah Abdelaziz Mansour Haddad Khalil Saleh Nasser Ibrahim Mostafa'],
 MAG:['Achraf Hakim Youssef Sofiane Riyad Ismaël Azzedine Brahim Nayef Bilal Amine Yassine Hamza Ilyes Ayoub Anis Ellyes Montassar Wahbi Ramy','Hakimi Ziyech En-Nesyri Amrabat Mahrez Bennacer Aguerd Bounou Saïss Belaïli Slimani Msakni Skhiri Laïdouni Talbi Ounahi Benrahma Zerrouki Mandi Chaïbi'],
 AFW:['Sadio Kalidou Idrissa Ismaila Victor Wilfried Franck Serge Moses Samuel Ademola Kelechi Yves Amadou Seko Mohammed Thomas Jordan Andre Edouard','Mané Koulibaly Gueye Sarr Osimhen Zaha Kessié Aurier Simon Chukwueze Lookman Iheanacho Bissouma Diallo Fofana Kudus Partey Ayew Onana Mendy'],
 AFS:['Percy Teboho Themba Ronwen Thulani Patson Fashion Kelvin Emmanuel Simon Mbwana Feisal Clatous Joseph Tendai Khama Ruben Sipho Lebo Bongani','Tau Mokoena Zwane Williams Hlongwane Serero Daka Sakala Mwepu Kayembe Msuva Samatta Chama Salum Mavuso Nkosi Dlamini Mbatha Phiri Banda'],
 IRN:['Mehdi Sardar Alireza Saman Ali Hossein Morteza Milad Ehsan Omid Majid Saeid Ramin Karim Ahmad Shoja Vahid Rouzbeh Mohammad Amir','Taremi Azmoun Jahanbakhsh Ghoddos Karimi Pouraliganji Mohammadi Hajsafi Ezatolahi Nourollahi Beiranvand Rezaeian Ansarifard Gholizadeh Cheshmi Khalilzadeh Hosseini Rahimi Safari Moharrami'],
 SEA:['Chanathip Theerathon Supachok Quang Tien Marselino Witan Safawi Arif Ikhsan Pratama Teerasil Supachai Akmal Rizky Hoang Van Dang Asnawi Ekanit','Songkrasin Bunmathan Sarachat Hai Linh Dung Ferdinan Sulaeman Rasid Aiman Fandi Arhan Dangda Jaided Shah Ridho Duc Hau Lam Panya']});
for(const k of['JPN','KOR','CHN','ARA','MAG','AFW','AFS','IRN','SEA'])if(typeof NMP[k][0]==='string')NMP[k]=NMP[k].map(s=>s.split(' '));
{const al={ARA:'SAU UAE QAT IRQ JOR KUW BHR OMA SYR PLE YEM LBN EGI LBY SUD UZB TJK KGZ TKM',MAG:'MAR ALG TNS MTN',AFW:'SEN CIV NGA GHA CMR MLI BFA GUI GAB BEN TOG NIG CTA SLE LBR GAM GNB COD CGO EQG CPV CHA',AFS:'RSA ZAM ANG UGA KEN TAN MOZ NAM MAD RWA ZIM MWI BDI BOT LES ETH SSD ESW MRI COM STP DJI SOM ERI SEY',ENG:'AUS NZL NCL TAH FIJ SOL VAN PNG SAM',SEA:'THA VIE IDN MAS SIN PHI IND HKG',KOR:'PRK'};
 for(const k in al)for(const co of al[k].split(' '))if(!NMP[co])NMP[co]=NMP[k]}
/* ligas */
const AFX=(n,co,sz,ph,o)=>Object.assign({n,co:[co],sz,x:1,reg:'X',ph,rel:null,rl:0},o||{});
const AFI=(n,co,sz,ph,o)=>Object.assign({n,co:[co],sz,own:1,reg:'X',ph,rel:null},o||{});
Object.assign(LSP,{
 JPN1:AFX('J1 League','JPN',20,[{k:'lg',lab:'J1 League',t:'rr',r:'d',w:[[8,7],[12,12],[2,20],[6,6]],ch0:'J1 League'}],{rl:3,rpoR:[],txt:'20 clubes em turno e returno (38 rodadas). A partir de 2026/27 a J.League joga de agosto a junho, com pausa no inverno. Caem os 3 últimos para a J2.'}),
 SAU1:AFX('Saudi Pro League','SAU',18,[{k:'lg',lab:'Saudi Pro League',t:'rr',r:'d',w:[[8,13],[12,24],[2,7],[5,29]],ch0:'Saudi Pro League'}],{rl:3,txt:'18 clubes em turno e returno (34 rodadas), de agosto a maio, com pausa para a Copa da Ásia em janeiro de 2027. Caem os 3 últimos.'}),
 AUS1:AFX('A-League','AUS',12,[{k:'lg',lab:'Temporada regular',t:'rr',r:'a26',w:[[10,16],[12,28],[1,2],[4,26]],ch0:'A-League (Premiers)'},{k:'po',lab:'Finals Series',t:'ko',from:'lg',n:6,legs:[0,2,0],m:[5,2],ch:'A-League (Grande Final)'}],{txt:'12 clubes (inclusive o Auckland FC, da Nova Zelândia), 26 rodadas de outubro a abril; o 1º é o Premier. Os 6 primeiros jogam a Finals Series: 3º×6º e 4º×5º em jogo único, semifinais em ida e volta contra 1º e 2º e Grande Final. Sem acesso nem rebaixamento.'}),
 EGI1:AFX('Premier League','EGI',20,[{k:'lg',lab:'1ª fase',t:'rr',r:'s',w:[[8,15],[12,20],[1,9],[2,20]]},{k:'sp',lab:'2ª fase',t:'sp',from:'lg',g:[[0,6],[6,20]],gl:['Grupo do título','Grupo de rebaixamento'],r:'d',rm:['d','s'],m:[3,6],ch:'Campeonato Egípcio'}],{rl:4,txt:'20 clubes. 1ª fase em turno único (19 rodadas); depois os 6 primeiros jogam o grupo do título em ida e volta e os outros 14 o grupo de rebaixamento em turno único, levando os pontos. Caem os 4 últimos.'}),
 MAR1:AFX('Botola Pro','MAR',16,[{k:'lg',lab:'Botola Pro',t:'rr',r:'d',w:[[9,24],[12,20],[1,10],[6,7]],ch0:'Botola Pro'}],{rl:2,rpoR:[12,13],txt:'16 clubes em turno e returno (30 rodadas). Caem os 2 últimos; 13º e 14º jogam a repescagem contra clubes da Botola 2.'}),
 RSA1:AFX('Premiership','RSA',16,[{k:'lg',lab:'Betway Premiership',t:'rr',r:'d',w:[[8,1],[12,13],[1,24],[5,22]],ch0:'Premiership sul-africana'}],{rl:1,rpoR:[14],txt:'16 clubes em turno e returno (30 rodadas). Cai o último; o 15º vai aos playoffs de acesso com clubes da segunda divisão.'}),
 KOR1:AFI('K League 1','KOR',12,[{k:'lg',lab:'Fase de classificação',t:'rr',r:'t3',m:[2,28]},{k:'sp',lab:'Final A e B',t:'sp',from:'lg',g:[[0,6],[6,12]],gl:['Final A','Final B'],r:'s',m:[10,17],ch:'Campeonato Coreano'}],{rel:{ann:1},rpoR:[9,10],txt:'12 clubes (lista de 2026): 33 rodadas (cada um enfrenta os outros 3 vezes) e depois a divisão em Final A (título) e Final B, com mais 5 rodadas, de março a novembro. Cai o último; 10º e 11º jogam a repescagem contra clubes da K League 2. A ampliação para 14 clubes em 2027 ainda não está no jogo.'}),
 CHN1:AFI('Super League','CHN',16,[{k:'lg',lab:'Super League',t:'rr',r:'d',m:[3,6],ch0:'Campeonato Chinês'}],{rel:{ann:2},txt:'16 clubes (lista de 2026) em turno e returno (30 rodadas), de março a novembro. Caem os 2 últimos para a League One.'}),
 OFC1:AFI('OFC Pro League','OFC',8,[{k:'lg',lab:'Temporada regular',t:'rr',r:'d',m:[1,23]},{k:'po',lab:'Fase final',t:'ko',from:'lg',n:8,legs:0,m:[5,23],ch:'OFC Pro League'}],{txt:'Liga profissional da Oceania criada em 2026: 8 clubes de 7 países em turno e returno (14 rodadas) e depois mata-mata com todos (quartas, semifinal e final em junho). O campeão representa a Oceania. Sem rebaixamento.'})});
const AFL=['JPN1','SAU1','AUS1','EGI1','MAR1','RSA1','KOR1','CHN1','OFC1'];
for(const k of AFL){CPN[k]=LSP[k].n+' '+CN[LSP[k].co[0]][1];CPO.splice(CPO.indexOf('X'),0,k)}
function initAF(){G.F=G.F||{};G.AP=G.AP||[];G.AFP=G.AFP||[];const add=[];
 for(const l of FAD.split('\n')){const [id,n,co,c1,c2,r,lg]=l.split('|');if(!G.clubs[id]){G.clubs[id]={id,n,sh:id,uf:co,co,c1,c2,r:+r,base:+r,lt:1,tit:0,tn:null};add.push(id)}
  if(lg.startsWith('PA')){if(!G.AP.includes(id))G.AP.push(id);continue}if(lg==='PF'){if(!G.AFP.includes(id))G.AFP.push(id);continue}
  const k=lg.replace('R-','');if(!G.F[k]||G.F[k]._new){G.F[k]=G.F[k]||{ids:[],rsv:[],hist:{},_new:1};(lg.startsWith('R-')?G.F[k].rsv:G.F[k].ids).push(id)}}
 for(const k of AFL)if(G.F[k])delete G.F[k]._new;
 for(const id of add){const c=G.clubs[id];c.tn=coachName(id);c.tr=clamp(reqRep(id)+ri(-8,8),1,99);c.ts=G.year}G.E9=1}
/* copas: AFC Champions League Elite, Liga dos Campeões e Copa das Confederações da CAF */
const AFCUP=['ACLE','CAFCL','CAFCC'];
CSP.ACLE={n:'Champions League da AFC',st:{lp:{rg:8,lab:'Fase de liga',pr:4.4e6},r16:{ko:2,lab:'Oitavas',t:K=>rgR16(K),pr:1.6e6},qf:{ko:1,neutral:1,lab:'Quartas',t:K=>seqTies(K.S.r16||[]),pr:2.2e6},sf:{ko:1,neutral:1,lab:'Semifinal',t:K=>seqTies(K.S.qf||[]),pr:3.3e6},f:{ko:1,neutral:1,fin:1,lab:'Final',t:K=>seqTies(K.S.sf||[]),pr:5.5e6,win:55e6}}};
const cafSt=(p)=>({g:{g:4,dbl:1,lab:'Fase de grupos',teams:K=>K.e.all,pr:p[0]},qf:{ko:2,lab:'Quartas',t:K=>wrTies(K),pr:p[1]},sf:{ko:2,lab:'Semifinal',t:K=>seqTies(K.S.qf||[]),pr:p[2]},f:{ko:2,fin:1,lab:'Final',t:K=>seqTies(K.S.sf||[]),pr:p[3],win:p[4]}});
CSP.CAFCL={n:'Liga dos Campeões da CAF',st:cafSt([3.85e6,1.4e6,2.2e6,3.3e6,22e6])};
CSP.CAFCC={n:'Copa das Confederações da CAF',st:cafSt([2.2e6,.8e6,1.2e6,1.8e6,11e6])};
Object.assign(CPN,{ACLE:'Champions da AFC',CAFCL:'Champions da CAF',CAFCC:'Confederações CAF'});CPO.splice(CPO.indexOf('X'),0,'ACLE','CAFCL','CAFCC');
Object.assign(CRULES,{ACLE:'AFC Champions League Elite: 24 clubes em 2025/26 e, no jogo, 32, divididos em Oeste e Leste (16 cada). Na fase de liga cada um faz 8 jogos contra rivais da própria região; os 8 primeiros de cada lado vão às oitavas, em ida e volta (1º×8º, 2º×7º...). Quartas, semifinal e final em jogo único, numa sede central na Arábia Saudita (abril e maio). Oeste e Leste só se encontram na final. O campeão vai à Copa Intercontinental e ao Mundial de Clubes.',
 CAFCL:'Liga dos Campeões da CAF: as fases preliminares ficam de fora no jogo. 16 clubes em 4 grupos de 4 (ida e volta, de novembro a janeiro); os 2 primeiros vão às quartas. Mata-mata em ida e volta, inclusive a final (maio). O campeão vai à Copa Intercontinental e ao Mundial de Clubes.',
 CAFCC:'Copa das Confederações da CAF: 16 clubes em 4 grupos de 4 (ida e volta); os 2 primeiros vão às quartas. Mata-mata e final em ida e volta. As fases preliminares ficam de fora no jogo.'});
function rgR16(K){const o=K.ord||K.rg.map(g=>rank(K.tab,g)),t=[];for(const q of o)for(const [a,b] of[[0,7],[3,4],[1,6],[2,5]])if(q[a]&&q[b])t.push({h:q[a],a:q[b]});return t}
function rgPrep(K,s,cs,sp,id){if(!K.rg){K.rg=[K.e.W.filter(i=>G.clubs[i]),K.e.E.filter(i=>G.clubs[i])];K.R=K.rg.map(t=>swDraw(t,sp.rg));contEnter(id,sp,K.rg.flat());
  if(K.rg.flat().includes('USR'))news(`Sorteio da ${cs.n}`,`Nossos adversários na fase de liga: ${K.R.flatMap(R=>R.map(r=>{const x=r.find(p=>p.includes('USR'));return x?nmf(x[0]==='USR'?x[1]:x[0]):''})).filter(Boolean).join(', ')}.`)}
 const fx=[];K.R.forEach((R,gi)=>(R[s.r]||[]).forEach(([h,a])=>fx.push({h,a,kind:'g',lab:`${cs.n} · ${gi?'Leste':'Oeste'} (${s.r+1}ª rodada)`})));return fx}
function rgPost(K,s,cs,sp){for(const f of s.fx)addRes(K.tab,f.h,f.a,f.res.gh,f.res.ga);
 if(s.r===sp.rg-1){K.ord=K.rg.map(g=>rank(K.tab,g));for(const o of K.ord){const p=o.indexOf('USR')+1;if(p)news(`${cs.n}: fim da fase de liga`,p<=8?`Terminamos em ${p}º e vamos às oitavas!`:`Terminamos em ${p}º e fomos eliminados.`)}}}
const rgTable=K=>K.rg?`<details ${K.last==='lp'?'open':''} style="margin-top:10px"><summary class="cond" style="font-size:20px;cursor:pointer">Fase de liga</summary><div class="stg" style="margin-top:8px">${K.rg.map((g,i)=>`<div><h3 class="cond" style="font-size:18px">${i?'Leste':'Oeste'}</h3>${tableHTML(K.tab,g,j=>j<8?' ✓':'')}</div>`).join('')}</div></details>`:'';
function mkAF(Y){const o={},taken=new Set(),ed=`${Y}/${String(Y+1).slice(2)}`;
 const ord=k=>{const F=G.F[k];if(!F)return[];const q=G.FQ&&G.FQ[k];return q&&q.length?q.filter(i=>G.clubs[i]&&F.ids.includes(i)):topPick(F.ids)};
 const pool=(P,co)=>topPick((P||[]).filter(i=>G.clubs[i]&&coOf(i)===co));
 const take=(L,n,out)=>{for(const c of L){if(n<=0)break;if(!c||taken.has(c)||!G.clubs[c])continue;out.push(c);taken.add(c);n--}};
 for(const id of[...(G.AP||[]),...(G.AFP||[])]){const c=C(id);if(c&&c.lt)c.r=Math.round(clamp(c.r+rnd(-1.6,1.6)+(c.base-c.r)*.3,40,90)*10)/10}
 const W=[],E=[];take(ord('SAU1'),5,W);for(const [co,n] of[['UAE',3],['QAT',3],['IRN',2],['UZB',2],['IRQ',1]])take(pool(G.AP,co),n,W);
 take(ord('JPN1'),5,E);take(ord('KOR1'),3,E);take(ord('CHN1'),2,E);take(ord('AUS1'),1,E);for(const [co,n] of[['THA',3],['MAS',1],['VIE',1]])take(pool(G.AP,co),n,E);
 take(topPick((G.AP||[]).filter(i=>G.clubs[i]&&AFW_.includes(coOf(i)))),16-W.length,W);take([...ord('SAU1')],16-W.length,W);
 take(topPick((G.AP||[]).filter(i=>G.clubs[i]&&!AFW_.includes(coOf(i)))),16-E.length,E);take([...ord('JPN1'),...ord('KOR1')],16-E.length,E);
 o.ACLE={e:{W,E,all:[...W,...E]},S:{},Lo:{},T:{},tab:{},ed};
 const CL=[],CC=[];for(const k of['EGI1','MAR1','RSA1'])take(ord(k),2,CL);for(const [co,n] of[['TNS',2],['ALG',2],['COD',1],['TAN',1],['SUD',1],['LBY',1],['NGA',1],['ANG',1]])take(pool(G.AFP,co),n,CL);take(topPick((G.AFP||[]).filter(i=>G.clubs[i])),16-CL.length,CL);
 for(const k of['EGI1','MAR1','RSA1'])take(ord(k),2,CC);take(topPick((G.AFP||[]).filter(i=>G.clubs[i])),16-CC.length,CC);take(ord('EGI1'),16-CC.length,CC);
 o.CAFCL={e:{all:CL},S:{},Lo:{},T:{},tab:{},ed};o.CAFCC={e:{all:CC},S:{},Lo:{},T:{},tab:{},ed};
 const u=AFCUP.find(id=>o[id].e.all.includes('USR'));if(u)news(`Vamos à ${CSP[u].n}!`,`O ${C('USR').n} está na ${CSP[u].n} ${ed}.`);
 return o}
function afCupSlots(Y,c){const W=(m,d,w)=>onDow(dt(Y,m,d),w),P=(id,k,arr,w,two)=>arr.forEach(([m,d],i)=>c.push({c:'cont',id,k,leg:two?i%2+1:0,r:two?i%2:i,d:W(m,d,w)}));
 [[6,2,9],[7,2,16],[0,9,15],[1,10,13],[2,10,27],[3,11,3],[4,11,24],[5,12,1]].forEach(([r,m,d])=>c.push({c:'cont',id:'ACLE',k:'lp',leg:0,r,d:W(m,d,2)}));
 P('ACLE','r16',[[3,2],[3,9]],2,1);P('ACLE','qf',[[4,23]],4);P('ACLE','sf',[[4,27]],1);P('ACLE','f',[[5,1]],5);
 for(const [id,w] of[['CAFCL',5],['CAFCC',0]]){[[3,1,8],[4,1,15],[5,1,22],[0,11,27],[1,12,4],[2,12,18]].forEach(([r,m,d])=>c.push({c:'cont',id,k:'g',leg:0,r,d:W(m,d,w)}));
  P(id,'qf',[[2,26],[3,5]],w,1);P(id,'sf',[[4,9],[4,16]],w,1);P(id,'f',[[5,14],[5,21]],w,1)}}
CSP.MUN.st.aap.t=K=>{const y=G.year,h=G.chH||{},c=(h.CAFCL&&h.CAFCL[y]&&G.clubs[h.CAFCL[y]])?h.CAFCL[y]:K.e.caf,a=(h.ACLE&&h.ACLE[y]&&G.clubs[h.ACLE[y]])?h.ACLE[y]:K.e.afc;return c&&a&&c!==a?[{h:c,a}]:[]};
/* entrada no jogo (jogo novo ou save antigo) */
function afBoot(mig){const Y=G.year;initAF();G.FQ=G.FQ||{};G.FS=G.FS||{};G.cont=G.cont||{};G.NTC=G.NTC||{};
 for(const k of AFL)if(G.F[k]&&!G.FS[k])G.FS[k]=mkFL1(k);
 const late=G.day>=dt(Y,6,25),a1=dt(Y,7,1);/* depois de 25/jun a temporada x já virou: começa direto na nova */
 for(const id of AFCUP)delete G.cont[id];Object.assign(G.cont,mkAF(late?Y:Y-1));
 const X=AFL.filter(k=>LSP[k].x&&G.F[k]),I=AFL.filter(k=>!LSP[k].x&&G.F[k]);
 if(!late){const pre=[];for(const k of X)for(const p of LSP[k].ph)euPhSlots(k,p,Y-1,pre);afCupSlots(Y-1,pre);const a0=dt(Y-1,7,1);
  for(const s of pre.filter(s=>s.d>=a0).sort((a,b)=>a.d-b.d))fastRun(s)}
 const cur=[];for(const k of X)for(const p of LSP[k].ph)euPhSlots(k,p,Y,cur);afCupSlots(Y,cur);if(mig){flSlots(Y,cur,I);tourSlots(Y,cur,[acOf(Y),anOf(Y)].filter(Boolean))}
 cur.forEach((s,i)=>s.o=i);cur.sort((a,b)=>a.d-b.d||a.o-b.o);const isX=s=>s.c==='cont'||s.c==='fl'&&LSP[s.lg].x,past=cur.filter(s=>s.d<G.day&&!(late&&isX(s)&&s.d<a1)),fut=cur.filter(s=>s.d>=G.day);for(const s of past)fastRun(s);
 return mig?fut:[]}
/* ---------- seleções: Copa da Ásia, Copa Africana e Eliminatórias ---------- */
const AC27=[['SAU','KUW','OMA','PLE'],['UZB','BHR','PRK','JOR'],['IRN','SYR','KGZ','CHN'],['AUS','TJK','IRQ','SIN'],['KOR','UAE','VIE','YEM'],['JPN','QAT','THA','IDN']];
const topNT=(L,n,ex)=>L.filter(c=>!(ex||[]).includes(c)).sort((a,b)=>ntR(b)-ntR(a)).slice(0,n);
const acOf=Y=>Y===2027?{id:'AC2027',n:'Copa da Ásia',teams:AC27.flat(),fg:AC27,g:6,m:[1,7]}:Y>=2031&&(Y-2031)%4===0?{id:'AC'+Y,n:'Copa da Ásia',teams:topNT(AFC_,24),g:6,m:[1,9]}:null;
const anOf=Y=>Y===2027||Y===2028||Y>=2031&&Y%2===1?{id:'AN'+Y,n:'Copa Africana de Nações',teams:Y===2027?['KEN','UGA','TAN',...topNT(CAF_,21,['KEN','UGA','TAN'])]:topNT(CAF_,24),g:6,m:[6,19]}:null;
function snake(t,n){const g=Array.from({length:n},()=>[]);t.forEach((c,i)=>{const p=Math.floor(i/n);g[p%2?n-1-(i%n):i%n].push(c)});return g}
function aqGet(w){const id='AQ'+w;if(G.NTC[id])return G.NTC[id];const host=w===2034?['SAU']:[],g=snake(topNT(AFC_,18,host),3);
 return G.NTC[id]={id,n:`Eliminatórias asiáticas da Copa ${w}`,lb:'Eliminatórias asiáticas',w,g,R:g.map(x=>rr(shuffle(x),true)),tab:{},r:0,host,q:null}}
function fqGet(w){const id='FQ'+w;if(G.NTC[id])return G.NTC[id];const host=w===2030?['MAR']:[],g=snake(topNT(CAF_,60,host),9);
 return G.NTC[id]={id,n:`Eliminatórias africanas da Copa ${w}`,lb:'Eliminatórias africanas',w,g,R:g.map(x=>rr(shuffle(x),true)),tab:{},r:0,host,q:null}}
function oqGet(w){const id='OQ'+w;if(G.NTC[id])return G.NTC[id];const g=snake(topNT(OFC_,8),2);return G.NTC[id]={id,n:`Eliminatórias da Oceania para a Copa ${w}`,lb:'Eliminatórias da Oceania',w,g,R:g.map(x=>rr(shuffle(x),false)),tab:{},r:0,host:[],q:null}}
const byPts=S=>(a,b)=>{const x=S.tab[a]||T0(),y=S.tab[b]||T0();return(y.pts/Math.max(1,y.j))-(x.pts/Math.max(1,x.j))||((y.gp-y.gc)/Math.max(1,y.j))-((x.gp-x.gc)/Math.max(1,x.j))};
function afQualNews(S){news(S.n,`Classificados para a Copa do Mundo: ${S.q.map(ntName).join(', ')}.${S.po?' Repescagem intercontinental: '+ntName(S.po)+'.':''}`);
 if(G.nt.me&&S.g.flat().includes(G.nt.co)){if(S.q.includes(G.nt.co)){G.rep=clamp(G.rep+6,0,100);G.nt.cf=clamp(G.nt.cf+15,0,100)}else if(S.po!==G.nt.co)G.nt.cf=clamp(G.nt.cf-25,0,100)}}
function afRound(Y,k){if(!G.NTC)return null;const pl=new Set(),mark=(h,a)=>{pl.add(h);pl.add(a)};
 const w=[2030,2034,2038,2042,2046].find(x=>Y===x-2&&k>=4||Y===x-1);if(!w)return null;
 const wi=Y===w-2?k-4:k<=3?6+k:-1;
 if(wi>=0)for(const S of[aqGet(w),fqGet(w)]){const L='ABCDEFGHI';S.g.forEach((g,gi)=>(S.R[gi][wi]||[]).forEach(([h,a])=>{ntRes(S,h,a,`${S.lb} · Grupo ${L[gi]}`);mark(h,a)}));S.r=wi+1;
  if(wi===9){const q=S.g.map(g=>rankNT(S.tab,g));if(S.id[0]==='A'){S.q=[...S.host,...q.flatMap(x=>x.slice(0,2))];const r4=snake([...q.map(x=>x[2]),...q.map(x=>x[3])].filter(Boolean).sort((a,b)=>ntR(b)-ntR(a)),2);S.r4={g:r4,R:r4.map(x=>rr(x,false)),tab:{}};news(`${S.lb}: fim da 3ª fase`,`Classificados direto para a Copa ${w}: ${S.q.map(ntName).join(', ')}. ${r4.flat().map(ntName).join(', ')} vão à 4ª fase em outubro.`)}
   else{const W=q.map(x=>x[0]).sort(byPts(S)),cut=S.host.length?W.length-S.host.length:W.length;S.q=[...S.host,...W.slice(0,cut)];S.ru=[...W.slice(cut),...q.map(x=>x[1]).filter(Boolean).sort(byPts(S))].slice(0,4);news(`${S.lb} encerradas`,`Classificados para a Copa ${w}: ${S.q.map(ntName).join(', ')}. Os 4 melhores segundos (${S.ru.map(ntName).join(', ')}) decidem em novembro a vaga na repescagem intercontinental.`)}
   if(G.nt.me&&S.g.flat().includes(G.nt.co)&&S.q.includes(G.nt.co)){G.rep=clamp(G.rep+6,0,100);G.nt.cf=clamp(G.nt.cf+15,0,100)}}}
 if(Y===w-1){const A=G.NTC['AQ'+w],F=G.NTC['FQ'+w];
  if(A&&A.r4&&k>=6&&k<=8){const r=k-6;A.r4.g.forEach((g,gi)=>(A.r4.R[gi][r]||[]).forEach(([h,a])=>{ntRes(A.r4,h,a,`${A.lb} · 4ª fase (Grupo ${'AB'[gi]})`);mark(h,a)}));
   if(k===8){const q=A.r4.g.map(g=>rankNT(A.r4.tab,g));const w4=[q[0][0],q[1][0]].sort(byPts(A.r4));if(A.host.length){A.q.push(w4[0]);A.r5=[w4[1],[q[0][1],q[1][1]].sort(byPts(A.r4))[0]]}else{A.q.push(...w4);A.r5=[q[0][1],q[1][1]]}if(G.nt.me&&[q[0][0],q[1][0]].includes(G.nt.co)){G.rep=clamp(G.rep+6,0,100);G.nt.cf=clamp(G.nt.cf+15,0,100)}}}
  if(A&&A.r5&&k===9&&!A.po){A.r5.forEach(x=>pl.add(x));A.po=ntKO(A.r5[0],A.r5[1],`${A.lb} · 5ª fase`,true);A.done=1;afQualNews(A)}
  if(F&&F.ru&&k===8&&!F.poW){const r=F.ru;r.forEach(x=>pl.add(x));F.poW=[ntKO(r[0],r[3],`${F.lb} · Playoff (semifinal)`),ntKO(r[1],r[2],`${F.lb} · Playoff (semifinal)`)]}
  if(F&&F.poW&&k===9&&!F.po){mark(...F.poW);F.po=ntKO(F.poW[0],F.poW[1],`${F.lb} · Playoff (final)`);F.done=1;afQualNews(F)}
  if(k===0){const O=oqGet(w);if(!O.sf){O.g.forEach((g,gi)=>O.R[gi].forEach(m=>m.forEach(([h,a])=>{ntRes(O,h,a,`${O.lb} · Grupo ${'AB'[gi]}`);mark(h,a)})));const q=O.g.map(g=>rankNT(O.tab,g));O.sf=[[q[0][0],q[1][1]],[q[1][0],q[0][1]]];O.r=3}}
  if(k===1){const O=G.NTC['OQ'+w];if(O&&O.sf&&!O.ch){const f=O.sf.map(([a,b])=>{mark(a,b);return ntKO(a,b,`${O.lb} · Semifinal`)});O.fin=f;O.ch=ntKO(f[0],f[1],`${O.lb} · Final`);O.vice=O.ch===f[0]?f[1]:f[0];O.q=[O.ch];O.po=O.vice;O.done=1;afQualNews(O)}}}
 return pl.size?pl:null}
function afView(){const rk=k=>+k.replace(/\D/g,'')+(/^OQ/.test(k)?.1:/^AQ/.test(k)?.3:.2);const ks=Object.keys(G.NTC||{}).filter(k=>/^(AQ|FQ|OQ)/.test(k)).sort((a,b)=>rk(b)-rk(a));let h='';const L='ABCDEFGHI';
 for(const k of ks.slice(0,3)){const S=G.NTC[k];if(!S||!S.g)continue;const mine=G.nt.me&&S.g.flat().includes(G.nt.co);
  h+=`<div class="card"><h3 style="font-size:22px">${esc(S.n)}</h3>${S.ch?`<p style="font-size:18px">🏆 ${CN[S.ch]?CN[S.ch][1]:''} ${esc(ntName(S.ch))}</p>`:''}${S.q&&S.q.length?`<p class="mu" style="font-size:14px">Classificados: ${S.q.map(ntName).join(', ')}.${S.po?' Repescagem intercontinental: '+esc(ntName(S.po))+'.':''}</p>`:''}
  <details ${mine?'open':''}><summary class="cond" style="cursor:pointer;font-size:18px">Grupos</summary><div class="stg">${S.g.map((g,i)=>`<div><h3 class="cond" style="font-size:17px">Grupo ${L[i]}</h3>${ntTable(S.tab,g)}</div>`).join('')}</div>
  ${S.r4?`<h3 class="cond" style="font-size:18px;margin-top:8px">4ª fase</h3><div class="stg">${S.r4.g.map((g,i)=>`<div><h3 class="cond" style="font-size:17px">Grupo ${'AB'[i]}</h3>${ntTable(S.r4.tab,g)}</div>`).join('')}</div>`:''}</details></div>`}
 return(h||'<p class="mu">As Eliminatórias da Copa de 2030 na Ásia, na África e na Oceania começam em setembro de 2028.</p>')+`<p class="mu" style="font-size:14px">Copa da Ásia 2027 na Arábia Saudita (7 de janeiro a 5 de fevereiro), com os grupos reais do sorteio; próxima em 2031. Copa Africana de Nações 2027 no Quênia, em Uganda e na Tanzânia (19 de junho a 18 de julho); depois 2028, 2031 e 2033, conforme o calendário divulgado pela CAF. As duas têm 24 seleções em 6 grupos de 4: os 2 primeiros e os 4 melhores terceiros vão às oitavas.<br>Eliminatórias da Copa de 2030 (no jogo as fases iniciais ficam de fora): Ásia, 18 seleções em 3 grupos de 6; os 2 primeiros vão à Copa, 3º e 4º jogam a 4ª fase (2 grupos de 3, o 1º vai à Copa) e os segundos da 4ª fase decidem quem vai à repescagem intercontinental. África, 9 grupos (Marrocos é sede e já está na Copa); os 1ºs vão à Copa (com Marrocos sede, o pior 1º colocado cai para o playoff) e os 4 melhores segundos jogam o playoff da repescagem. Oceania, 8 seleções em 2 grupos de 4, semifinal e final em março de 2029; o campeão vai à Copa e o vice à repescagem intercontinental. Em 2034 a Arábia Saudita é sede.</p>`}
