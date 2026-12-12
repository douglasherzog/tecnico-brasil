/* ---------- v0.8: Europa ---------- */
const UEFA=['ESP','FRA','ENG','POR','HOL','GER','ITA','BEL','CRO','SUI','DIN','TUR','AUT','NOR','UKR','SRB','POL','SWE','CZE','SCO','HUN','GRE','WAL','GEO','IRL','SVK','SVN','ROU','ALB','BIH','ISR','NIR','ISL','FIN','MKD','KOS','MNE','BUL','ARM','BLR','KAZ','LUX','AZE','CYP','EST','LVA','LTU','FRO','MDA','MLT','AND','GIB','LIE','SMR'];
Object.assign(CN,{HOL:['Holanda','🇳🇱'],BEL:['Bélgica','🇧🇪'],CRO:['Croácia','🇭🇷'],SUI:['Suíça','🇨🇭'],DIN:['Dinamarca','🇩🇰'],TUR:['Turquia','🇹🇷'],AUT:['Áustria','🇦🇹'],NOR:['Noruega','🇳🇴'],UKR:['Ucrânia','🇺🇦'],SRB:['Sérvia','🇷🇸'],POL:['Polônia','🇵🇱'],SWE:['Suécia','🇸🇪'],CZE:['Tchéquia','🇨🇿'],SCO:['Escócia','🏴󠁧󠁢󠁳󠁣󠁴󠁿'],HUN:['Hungria','🇭🇺'],GRE:['Grécia','🇬🇷'],WAL:['País de Gales','🏴󠁧󠁢󠁷󠁬󠁳󠁿'],GEO:['Geórgia','🇬🇪'],IRL:['Irlanda','🇮🇪'],SVK:['Eslováquia','🇸🇰'],SVN:['Eslovênia','🇸🇮'],ROU:['Romênia','🇷🇴'],ALB:['Albânia','🇦🇱'],BIH:['Bósnia','🇧🇦'],ISR:['Israel','🇮🇱'],NIR:['Irlanda do Norte','🇬🇧'],ISL:['Islândia','🇮🇸'],FIN:['Finlândia','🇫🇮'],MKD:['Macedônia do Norte','🇲🇰'],KOS:['Kosovo','🇽🇰'],MNE:['Montenegro','🇲🇪'],BUL:['Bulgária','🇧🇬'],ARM:['Armênia','🇦🇲'],BLR:['Belarus','🇧🇾'],KAZ:['Cazaquistão','🇰🇿'],LUX:['Luxemburgo','🇱🇺'],AZE:['Azerbaijão','🇦🇿'],CYP:['Chipre','🇨🇾'],EST:['Estônia','🇪🇪'],LVA:['Letônia','🇱🇻'],LTU:['Lituânia','🇱🇹'],FRO:['Ilhas Faroé','🇫🇴'],MDA:['Moldávia','🇲🇩'],MLT:['Malta','🇲🇹'],AND:['Andorra','🇦🇩'],GIB:['Gibraltar','🇬🇮'],LIE:['Liechtenstein','🇱🇮'],SMR:['San Marino','🇸🇲']});
Object.assign(NTR,{TUR:77,AUT:77,UKR:74,SRB:74,POL:74,SWE:75,CZE:73,SCO:73,HUN:73,GRE:73,WAL:72,GEO:72,IRL:70,SVK:71,SVN:71,ROU:71,ALB:70,BIH:69,ISR:68,NIR:67,ISL:67,FIN:67,MKD:66,KOS:67,MNE:66,BUL:64,ARM:63,BLR:63,KAZ:63,LUX:63,AZE:61,CYP:60,EST:59,LVA:58,LTU:58,FRO:58,MDA:57,MLT:55,AND:52,GIB:50,LIE:50,SMR:45});
for(const co of UEFA)if(!CONF[co])CONF[co]='E';
const NMP={ENG:['Harry Jack Oliver George Charlie James Mason Callum Lewis Ben Jordan Reece Tom Ryan Danny Jamie Luke Kyle Connor Ollie','Smith Taylor Brown Walker Wright Hughes Robinson Clarke Cooper Ward Turner Hill Wood Jackson Mitchell Shaw Barnes Palmer Foster Bennett'],
 GER:['Leon Jonas Florian Niklas Lukas Kai Felix Julian Tim Maximilian Jan Moritz Luca Paul Timo Joshua Marc Kevin Leroy Robin','Müller Schmidt Wagner Weber Becker Hoffmann Schulz Koch Richter Wolf Neumann Schwarz Krüger Hartmann Brandt Werner Lange Kroos Gnabry Kimmich'],
 ITA:['Lorenzo Federico Marco Luca Alessandro Matteo Davide Nicolò Andrea Giacomo Gianluca Riccardo Simone Mattia Sandro Daniele Manuel Pietro Ciro Fabio','Rossi Bianchi Esposito Ricci Romano Colombo Gallo Conti Bruno Greco Barella Marino Ferri Mancini Lombardi Moretti Rinaldi Costa Galli Fabbri'],
 FRA:['Théo Hugo Antoine Lucas Kylian Ousmane Jules Aurélien Raphaël Adrien Mathis Rayan Enzo Bradley Warren Désiré Randal Maxence Benjamin Mattéo','Dubois Martin Bernard Moreau Laurent Lefebvre Girard Fournier Mercier Blanc Garnier Faure Rousseau Camara Koné Traoré Diaby Mendy Lacroix Barbier'],
 POR:['João Rúben Diogo Bernardo Pedro Gonçalo Rafael Nuno Vitinha Francisco Tiago André Ricardo Bruno Renato Rodrigo Tomás Hugo Fábio Luís','Silva Santos Ferreira Pereira Costa Oliveira Rodrigues Martins Sousa Fernandes Gomes Lopes Marques Almeida Ribeiro Pinto Carvalho Teixeira Neves Mendes'],
 HOL:['Virgil Frenkie Cody Memphis Denzel Matthijs Jurriën Teun Xavi Ryan Micky Steven Joey Wout Jeremie Tijjani Quinten Justin Sven Bart','de Jong van Dijk de Vries Bakker Jansen Visser Smit Meijer de Boer Mulder Bos Vos Peters Hendriks Dekker Brouwer Koopmeiners Timber Gakpo Simons'],
 BEL:['Kevin Romelu Youri Leandro Charles Arthur Amadou Jérémy Lois Thibaut Dodi Timothy Axel Zeno Hans Johan Maxim Wout Jan Koen','Peeters Janssens Maes Jacobs Mertens Willems Claes Goossens Wouters De Smet Lambert Dupont Vermeulen Hermans Lukaku Vanaken Castagne Openda Doku Raskin'],
 TUR:['Arda Hakan Kerem Kenan Orkun Barış Ferdi Mert Çağlar Abdülkerim Yunus Semih Oğuz İrfan Cenk Salih Emre Burak Okay Can','Yılmaz Kaya Demir Şahin Çelik Yıldız Aydın Öztürk Arslan Doğan Kılıç Aslan Çakır Koç Kurt Özdemir Güler Akgün Kahveci Çalhanoğlu'],
 SCO:['Andrew Scott John Callum Kieran Billy Lewis Ryan Stuart Craig Ross Lyndon Lawrence Che Kenny Grant Nathan Liam Jack Greg','McTominay Robertson McGinn Gilmour Tierney Adams Christie Dykes Shankland Ferguson McGregor Hanley Hendry Armstrong Campbell Stewart Murray Fraser Paterson Reid'],
 SUI:['Granit Manuel Xherdan Breel Denis Nico Remo Fabian Ricardo Silvan Michel Noah Ardon Gregor Yvon Dan Zeki Joël Fabio Cedric','Xhaka Akanji Elvedi Freuler Sommer Zakaria Embolo Rieder Widmer Okafor Vargas Kobel Aebischer Ndoye Mvogo Itten Amdouni Jashari Steffen Keller'],
 AUT:['David Marcel Konrad Christoph Marko Florian Nicolas Michael Kevin Stefan Patrick Alexander Philipp Romano Maximilian Xaver Leopold Paul Matthias Andreas','Alaba Sabitzer Laimer Baumgartner Arnautovic Grillitsch Seiwald Posch Danso Wöber Schlager Mwene Prass Querfeld Wimmer Lienhart Gregoritsch Kainz Pentz Huber']};
for(const k in NMP)NMP[k]=NMP[k].map(s=>s.split(' '));
const flLabel=k=>CN[LSP[k].co[0]][1]+' '+LSP[k].n;
/* ligas europeias: calendário agosto–maio (x:1) */
const EUR=(n,co,sz,o)=>Object.assign({n,co:[co],sz,x:1,reg:'E',ph:[{k:'lg',lab:n,t:'rr',r:'d',w:[[8,15],[12,23],[1,9],[5,23]],ch0:n}],rel:null},o||{});
Object.assign(LSP,{
 ENG1:EUR('Premier League','ENG',20,{dn:'ENG2',rl:3,txt:'20 clubes em turno e returno (38 rodadas), de agosto a maio. Caem os 3 últimos para a Championship.'}),
 ENG2:EUR('Championship','ENG',24,{up:'ENG1',pr:2,rl:3,ph:[{k:'lg',lab:'Championship',t:'rr',r:'d',w:[[8,8],[12,29],[1,1],[5,2]],ch0:'Championship'},{k:'po',lab:'Playoffs de acesso',t:'ko',from:'lg',off:2,n:4,legs:[2,0],m:[5,9],ch:'Playoffs da Championship',noT:1}],txt:'24 clubes, 46 rodadas. Sobem os 2 primeiros; do 3º ao 6º jogam os playoffs (semifinal em ida e volta e final única em Wembley). Caem 3 para a League One.'}),
 ESP1:EUR('LaLiga','ESP',20,{dn:'ESP2',rl:3,txt:'20 clubes em turno e returno (38 rodadas). Caem os 3 últimos para a LaLiga 2.'}),
 ESP2:EUR('LaLiga 2','ESP',22,{up:'ESP1',pr:2,rl:4,ph:[{k:'lg',lab:'LaLiga 2',t:'rr',r:'d',w:[[8,15],[12,21],[1,9],[5,30]],ch0:'LaLiga 2'},{k:'po',lab:'Playoffs de acesso',t:'ko',from:'lg',off:2,n:4,legs:[2,2],seed:1,m:[5,30],ch:'Playoffs da LaLiga 2',noT:1}],txt:'22 clubes, 42 rodadas. Sobem os 2 primeiros; do 3º ao 6º jogam playoffs em ida e volta (empate no agregado favorece o mais bem colocado). Caem 4 para a Primera Federación.'}),
 ITA1:EUR('Serie A','ITA',20,{dn:'ITA2',rl:3,txt:'20 clubes em turno e returno (38 rodadas). Caem os 3 últimos para a Serie B.'}),
 ITA2:EUR('Serie B','ITA',20,{up:'ITA1',pr:2,rl:3,pout:[15,16],ph:[{k:'lg',lab:'Serie B',t:'rr',r:'d',w:[[8,22],[12,27],[1,10],[5,8]],ch0:'Serie B'},{k:'po',lab:'Playoffs de acesso',t:'ko',from:'lg',off:2,n:6,legs:[0,2,2],seed:1,m:[5,12],ch:'Playoffs da Serie B',noT:1}],txt:'20 clubes, 38 rodadas. Sobem os 2 primeiros; do 3º ao 8º jogam playoffs (5º×8º e 6º×7º em jogo único, depois semifinais e final em ida e volta; empate favorece o mais bem colocado). Caem 3 direto e o perdedor do playout entre 16º e 17º.'}),
 GER1:EUR('Bundesliga','GER',18,{dn:'GER2',rl:2,rpo:15,txt:'18 clubes, 34 rodadas. Caem 2; o 16º faz a repescagem em ida e volta contra o 3º da 2. Bundesliga.'}),
 GER2:EUR('2. Bundesliga','GER',18,{up:'GER1',pr:2,rl:2,rpoR:[15],txt:'18 clubes, 34 rodadas. Sobem 2 e o 3º disputa a repescagem com o 16º da Bundesliga. Caem 2; o 16º joga a repescagem contra o 3º da 3. Liga.'}),
 FRA1:EUR('Ligue 1','FRA',18,{dn:'FRA2',rl:2,rpo:15,l2po:1,txt:'18 clubes, 34 rodadas. Caem 2; o 16º enfrenta o vencedor dos playoffs da Ligue 2 em ida e volta.'}),
 FRA2:EUR('Ligue 2','FRA',18,{up:'FRA1',pr:2,rl:2,rpoR:[15],txt:'18 clubes, 34 rodadas. Sobem 2; 4º×5º e depois o vencedor contra o 3º decidem quem desafia o 16º da Ligue 1. Caem 2 para a Ligue 3; o 16º joga repescagem.'}),
 POR1:EUR('Liga Portugal','POR',18,{rl:2,rpoR:[15],txt:'18 clubes, 34 rodadas. Caem 2; o 16º joga a repescagem contra o 3º da Liga Portugal 2.'}),
 HOL1:EUR('Eredivisie','HOL',18,{rl:1,rpoR:[15,16],txt:'18 clubes, 34 rodadas. Cai o último; 16º e 17º vão aos playoffs com clubes da Eerste Divisie.'}),
 BEL1:EUR('Pro League','BEL',18,{rl:2,txt:'18 clubes, 34 rodadas, sem playoffs a partir de 2026/27. Caem os 2 últimos.'}),
 TUR1:EUR('Süper Lig','TUR',18,{rl:3,txt:'18 clubes, 34 rodadas. Caem os 3 últimos.'}),
 SCO1:EUR('Premiership','SCO',12,{rl:1,rpoR:[10],ph:[{k:'lg',lab:'Fase de classificação',t:'rr',r:'t3',w:[[8,1],[12,30],[1,2],[4,11]]},{k:'sp',lab:'Divisão',t:'sp',from:'lg',g:[[0,6],[6,12]],gl:['Grupo do título','Grupo de baixo'],r:'s',m:[4,18],ch:'Premiership'}],txt:'12 clubes: 33 rodadas (cada um enfrenta os outros 3 vezes) e depois a divisão em seis de cima e seis de baixo, com mais 5 rodadas. Cai o último; o 11º joga a repescagem.'}),
 SUI1:EUR('Super League','SUI',12,{rl:1,rpoR:[10],ph:[{k:'lg',lab:'Fase de classificação',t:'rr',r:'t3',w:[[7,25],[12,13],[1,30],[5,2]]},{k:'sp',lab:'Divisão',t:'sp',from:'lg',g:[[0,6],[6,12]],gl:['Grupo do título','Grupo de rebaixamento'],r:'s',m:[5,9],ch:'Super League'}],txt:'12 clubes: 33 rodadas e depois grupo do título e grupo de rebaixamento com 6 clubes e 5 rodadas cada. Cai o último; o 11º joga a repescagem.'}),
 AUT1:EUR('Bundesliga','AUT',12,{rl:1,ph:[{k:'lg',lab:'Fase de classificação',t:'rr',r:'d',w:[[8,1],[12,13],[2,6],[3,14]]},{k:'sp',lab:'Divisão',t:'sp',from:'lg',g:[[0,6],[6,12]],gl:['Grupo do título','Grupo de rebaixamento'],r:'d',m:[3,28],ch:'Bundesliga austríaca'}],txt:'12 clubes: 22 rodadas e depois grupo do título e grupo de rebaixamento (6 clubes, ida e volta). Em 2026/27 os pontos não são divididos ao meio. Cai o último.'})});
for(const k in LSP)if(LSP[k].x){CPN[k]=LSP[k].n+' '+CN[LSP[k].co[0]][1];CPO.splice(CPO.indexOf('X'),0,k)}
const EUL=()=>Object.keys(LSP).filter(k=>LSP[k].x);
const nRounds=(n,r)=>r==='t3'?3*(n-1):r==='d'?2*(n-1):r==='m34'?34:n-1;
function initEU(){G.F=G.F||{};const add=[];G.EP=G.EP||[];
 for(const l of FED.split('\n')){const [id,n,co,c1,c2,r,lg]=l.split('|');if(!G.clubs[id]){G.clubs[id]={id,n,sh:id,uf:co,co,c1,c2,r:+r,base:+r,lt:1,tit:0,tn:null};add.push(id)}
  if(lg==='P'){if(!G.EP.includes(id))G.EP.push(id);continue}
  const k=lg.replace('R-','');if(!G.F[k]||G.F[k]._new){G.F[k]=G.F[k]||{ids:[],rsv:[],hist:{},_new:1};if(lg[0]==='R')G.F[k].rsv.push(id);else G.F[k].ids.push(id)}}
 for(const k of EUL())if(G.F[k])delete G.F[k]._new;
 for(const id of add){const c=G.clubs[id];c.tn=coachName(id);c.tr=clamp(reqRep(id)+ri(-8,8),1,99);c.ts=G.year}G.E8=1}
/* calendário */
function euPhSlots(k,p,Y,c){const S=(m,d)=>dt(Y,m,d);
 if(p.t==='rr'){const n=nRounds(LSP[k].sz,p.r),[a,b,e,f]=p.w,L1=dt(2001,b[0],b[1])-dt(2001,a[0],a[1]),L2=dt(2002,f[0],f[1])-dt(2002,e[0],e[1]),h=Math.round(n*L1/(L1+L2));
  for(let r=0;r<n;r++){const fh=r<h,d=fh?S(a[0],a[1])+Math.round(h>1?r*L1/(h-1):0):S(e[0],e[1])+Math.round(n-h>1?(r-h)*L2/(n-h-1):0);c.push({c:'fl',lg:k,k:p.k,r,d})}return}
 let d=S(p.m[0],p.m[1]);
 if(p.t==='sp'){const g=p.g[0][1]-p.g[0][0],n=p.r==='d'?2*(g-1):g-1;for(let r=0;r<n;r++){c.push({c:'fl',lg:k,k:p.k,r,d});d+=7}return}
 if(p.t==='ko'){const nr=Math.ceil(Math.log2(p.n));for(let r=0;r<nr;r++){const lg=Array.isArray(p.legs)?p.legs[r]:p.legs;
   if(lg===2){const d1=onDow(d,3),d2=onDow(d1+1,6);c.push({c:'fl',lg:k,k:p.k,r,leg:1,d:d1});c.push({c:'fl',lg:k,k:p.k,r,leg:2,d:d2});d=d2+2}else{const d0=onDow(d,0);c.push({c:'fl',lg:k,k:p.k,r,leg:0,d:d0});d=d0+3}}}}
function euSlots(Y,c){for(const k of EUL()){if(!G.F[k])continue;for(const p of LSP[k].ph)euPhSlots(k,p,Y,c)}c.push({c:'eue',d:dt(Y,6,25)})}
/* fim da temporada europeia (junho) */
function flOrder(k){const S=G.FS[k],F=G.F[k],sp=LSP[k].ph.find(p=>p.t==='sp'),B=sp&&S.ph[sp.k];if(B&&B.g)return B.g.flatMap(g=>rank(B.tab,g));return rank(S.ann,F.ids)}
function qTie(a,b,two,lab){/* repescagem rápida (ida e volta), a = time da divisão de cima */const s=(h,x)=>{const rh=C(h).r,rx=C(x).r,[l1,l2]=lam(rh+rnd(-2,2),rx+rnd(-2,2),false);return[poi(l1),poi(l2)]};
 let ga=0,gb=0;if(two){const[x1,y1]=s(b,a),[x2,y2]=s(a,b);ga=y1+x2;gb=x1+y2}else{const[x,y]=s(a,b);ga=x;gb=y}
 const w=ga>gb?a:ga<gb?b:(R()<.5+(C(a).r-C(b).r)*.02?a:b);if(a==='USR'||b==='USR')news(lab,`${nmf(a)} ${ga} × ${gb} ${nmf(b)}${ga===gb?' (decidido nos pênaltis)':''}. ${w==='USR'?'Vencemos!':'Perdemos.'}`);return w}
function euEnd(){const Y=G.year,res={},done=new Set(),u0=flOf('USR'),uEu=u0&&LSP[u0].x?u0:null;let uPos=0,uExp=0;
 if(uEu){const o=flOrder(uEu);uPos=o.indexOf('USR')+1;uExp=G.F[uEu].ids.slice().sort((a,b)=>C(b).r-C(a).r).indexOf('USR')+1}
 for(const k of EUL()){if(!G.FS[k]||!G.F[k])continue;const S=G.FS[k],F=G.F[k],o=flOrder(k);F.hist[Y]=S.chs.map(x=>x.slice());const ks=Object.keys(F.hist).sort();if(ks.length>12)delete F.hist[ks[0]];G.FQ[k]=o;res[k]={an:o,down:[],up:[],chs:S.chs}}
 for(const k of EUL()){const sp=LSP[k];if(!res[k]||sp.up||done.has(k))continue;const F=G.F[k],o=res[k].an;let down=o.slice(-sp.rl);
  if(sp.dn&&res[sp.dn]){const L=sp.dn,lp=LSP[L],FL=G.F[L],ol=res[L].an,SL=G.FS[L];let up=ol.slice(0,lp.pr);const po=SL.ph.po;if(po&&po.ch&&!up.includes(po.ch))up.push(po.ch);
   if(sp.rpo!=null){let ch=ol[2];if(sp.l2po){const w1=qTie(ol[3],ol[4],false,'Playoffs da Ligue 2');ch=qTie(ol[2],w1,false,'Playoffs da Ligue 2')}
    if(ch&&!up.includes(ch)){const a=o[sp.rpo],w=qTie(a,ch,true,`Repescagem: ${sp.n} × ${lp.n}`);if(w===ch){down.push(a);up.push(ch)}}}
   let dl=ol.filter(i=>!up.includes(i)).slice(-lp.rl);if(lp.pout){const a=ol[lp.pout[0]],b=ol[lp.pout[1]];if(!up.includes(a)&&!up.includes(b)&&!dl.includes(a)&&!dl.includes(b)){const w=qTie(a,b,true,`Playout da ${lp.n}`);dl.push(w===a?b:a)}}
   const rs=FL.rsv.map(i=>[i,C(i).r+rnd(0,6)]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);const upR=[];
   for(const pos of lp.rpoR||[]){const a=ol[pos],r=rs.find(x=>!upR.includes(x));if(!a||!r||up.includes(a)||dl.includes(a))continue;if(qTie(a,r,true,`Repescagem da ${lp.n}`)===r){dl.push(a);upR.push(r)}}
   for(const r of rs){if(upR.length>=dl.length)break;if(!upR.includes(r))upR.push(r)}
   F.ids=[...F.ids.filter(i=>!down.includes(i)),...up];FL.ids=[...FL.ids.filter(i=>!up.includes(i)&&!dl.includes(i)),...down,...upR];FL.rsv=[...FL.rsv.filter(i=>!upR.includes(i)),...dl];
   res[k].down=down;res[k].up=up;res[L].down=dl;res[L].up=upR;res[L].prom=up;done.add(L)}
  else{const rs=F.rsv.map(i=>[i,C(i).r+rnd(0,6)]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]),upR=[];
   for(const pos of sp.rpoR||[]){const a=o[pos],r=rs.find(x=>!upR.includes(x));if(!a||!r||down.includes(a))continue;if(qTie(a,r,true,`Repescagem da ${sp.n}`)===r){down.push(a);upR.push(r)}}
   for(const r of rs){if(upR.length>=down.length)break;if(!upR.includes(r))upR.push(r)}
   F.ids=[...F.ids.filter(i=>!down.includes(i)),...upR];F.rsv=[...F.rsv.filter(i=>!upR.includes(i)),...down];res[k].down=down;res[k].up=upR}done.add(k)}
 for(const k of EUL())for(const id of[...(G.F[k]||{ids:[]}).ids,...(G.F[k]||{rsv:[]}).rsv]){const c=C(id);if(c&&c.lt)c.r=Math.round(clamp(c.r+rnd(-1.6,1.6)+(c.base-c.r)*.3,40,90)*10)/10}
 for(const id of G.EP||[]){const c=C(id);if(c&&c.lt)c.r=Math.round(clamp(c.r+rnd(-1.6,1.6)+(c.base-c.r)*.3,40,90)*10)/10}
 G.euRes={y:Y,r:{}};for(const k in res)G.euRes.r[k]={an:res[k].an,chs:res[k].chs,down:res[k].down,up:res[k].up};
 if(uEu){const r=res[uEu],dn=r.down.includes('USR'),pro=(r.prom||[]).includes('USR')||(LSP[uEu].up&&G.F[LSP[uEu].up].ids.includes('USR'));const tt=r.chs.filter(([,w])=>w==='USR').map(([t])=>t);
  G.euR={y:Y,n:C('USR').n,k:uEu,pos:uPos,exp:uExp,t:tt,dn,pro};const dc=clamp((uExp-uPos)*2,-20,20)+(pro?15:0)-(dn?40:0);G.conf=clamp(G.conf+dc,0,100);
  news(`${LSP[uEu].n} ${Y-1}/${String(Y).slice(2)}: fim da temporada`,`Terminamos em ${uPos}º (a expectativa era ${uExp}º).${tt.length?' Títulos: '+tt.join(', ')+'.':''}${pro?' SUBIMOS DE DIVISÃO!':''}${dn?' O clube foi rebaixado.':''} Confiança da diretoria: ${Math.round(G.conf)}%.`);
  if((dn||G.conf<=8)&&!G.jobless&&!G.fireAt){G.fireAt=1;mail(presN(),'Desligamento','Professor, a temporada não terminou como precisávamos. A diretoria decidiu encerrar o seu trabalho.')}
  const u=userFL();if(u){const ex=u.exp;G.obj={est:`${LSP[u.k].n} ${Y}/${String(Y+1).slice(2)}: terminar entre os ${Math.max(1,ex+1)} primeiros`,lg:LSP[u.k].up?'Brigar pelo acesso':ex<=4?'Vaga na Champions League':'Fazer boa campanha'}}}
 else if(R()<.4){const big=['ENG1','ESP1','ITA1','GER1','FRA1'].map(k=>res[k]&&res[k].chs[0]?`${LSP[k].n}: ${nmf(res[k].chs[0][1])}`:'').filter(Boolean);if(big.length)news(`Europa: campeões de ${Y-1}/${String(Y).slice(2)}`,big.join(' · ')+'.')}
 for(const k of EUL())if(G.F[k])G.FS[k]=mkFL1(k);
 if(G.cont){const ne=mkEU(Y);Object.assign(G.cont,ne)}G.stopAdv=G.stopAdv||!!uEu}
function mkFL1(k){const F=G.F[k],sp=LSP[k],S={ph:{},ann:{},chs:[]};for(const p of sp.ph)if(p.t==='rr')S.ph[p.k]={tab:{},R:rrRounds(F.ids,p.r)};return S}
H.eue={prep(){euEnd();return[]},post(){}};
/* copas europeias: fase de liga com 36 clubes (formato 2024+) */
const EUC=['UCL','UEL','UECL'];
const euSt=(n,m,p)=>({lp:{sw:m,lab:'Fase de liga',teams:K=>K.e.all,pr:p[0]},po:{ko:2,lab:'Playoffs',t:K=>swPO(K),pr:p[1]},r16:{ko:2,lab:'Oitavas',t:K=>swR16(K),pr:p[2]},qf:{ko:2,lab:'Quartas',t:K=>seqTies(K.S.r16||[]),pr:p[3]},sf:{ko:2,lab:'Semifinal',t:K=>seqTies(K.S.qf||[]),pr:p[4]},f:{ko:1,neutral:1,fin:1,lab:'Final',t:K=>seqTies(K.S.sf||[]),pr:p[5],win:p[6]}});
CSP.UCL={n:'Champions League',st:euSt('UCL',8,[110e6,6e6,65e6,75e6,90e6,110e6,40e6])};
CSP.UEL={n:'Europa League',st:euSt('UEL',8,[25e6,1.5e6,7e6,10e6,14e6,20e6,30e6])};
CSP.UECL={n:'Conference League',st:euSt('UECL',6,[18e6,1e6,3.5e6,6e6,11e6,17e6,20e6])};
Object.assign(CPN,{UCL:'Champions League',UEL:'Europa League',UECL:'Conference League'});CPO.splice(CPO.indexOf('X'),0,'UCL','UEL','UECL');
Object.assign(CRULES,{UCL:'36 clubes numa tabela única (fase de liga): cada um faz 8 jogos contra 8 adversários diferentes, 4 em casa e 4 fora. Os 8 primeiros vão direto às oitavas; do 9º ao 24º jogam os playoffs; do 25º em diante estão fora. Mata-mata em ida e volta e final única (2027: 5 de junho, Metropolitano, Madri). No jogo, as vagas das fases prévias vão para os clubes dos países presentes, e o sorteio não separa os potes.',
 UEL:'36 clubes na fase de liga (8 jogos cada, às quintas-feiras). 1º ao 8º direto às oitavas, 9º ao 24º nos playoffs. Mata-mata em ida e volta e final única (2027: 26 de maio, Frankfurt).',
 UECL:'36 clubes na fase de liga (6 jogos cada). 1º ao 8º direto às oitavas, 9º ao 24º nos playoffs. Mata-mata em ida e volta e final única (2027: 2 de junho, Istambul).'});
function swDraw(t,m){const s=shuffle(t.slice()),R=rr(s,false),n=R.length,step=Math.floor(n/m),o=[];for(let i=0;i<m;i++)o.push(R[(i*step+ri(0,step-1))%n]);return o}
function swPO(K){const o=K.ord||rank(K.tab,K.sw||[]);const t=[];for(let i=0;i<8;i++)if(o[8+i]&&o[23-i])t.push({h:o[8+i],a:o[23-i]});return t}
function swR16(K){const o=K.ord||rank(K.tab,K.sw||[]),W=K.S.po||[];return W.map((w,i)=>o[7-i]?{h:o[7-i],a:w}:null).filter(Boolean)}
function swPrep(K,s,cs,sp,id){if(!K.sw){K.sw=sp.teams(K).filter(Boolean);K.R=swDraw(K.sw,sp.sw);contEnter(id,sp,K.sw);if(K.sw.includes('USR'))news(`Sorteio da ${cs.n}`,`Nossos adversários na fase de liga: ${K.R.map(r=>{const x=r.find(p=>p.includes('USR'));return x?nmf(x[0]==='USR'?x[1]:x[0]):''}).filter(Boolean).join(', ')}.`)}
 return(K.R[s.r]||[]).map(([h,a])=>({h,a,kind:'g',lab:`${cs.n} · Fase de liga (${s.r+1}ª rodada)`}))}
function swPost(K,s,cs,sp){for(const f of s.fx)addRes(K.tab,f.h,f.a,f.res.gh,f.res.ga);
 if(s.r===sp.sw-1){K.ord=rank(K.tab,K.sw);const p=K.ord.indexOf('USR')+1;if(p)news(`${cs.n}: fim da fase de liga`,p<=8?`Terminamos em ${p}º e vamos direto às oitavas!`:p<=24?`Terminamos em ${p}º: vamos aos playoffs.`:`Terminamos em ${p}º e fomos eliminados.`)}}
const swTable=(K,id)=>K.sw?`<details ${K.last==='lp'?'open':''} style="margin-top:10px"><summary class="cond" style="font-size:20px;cursor:pointer">Fase de liga</summary>${tableHTML(K.tab,K.sw,j=>j<8?' ✓':j<24?' ↪':'')}</details>`:'';
function mkEU(Y){const top=['ENG1','ESP1','ITA1','GER1','FRA1','POR1','HOL1','BEL1','TUR1','SCO1','SUI1','AUT1'],taken=new Set();
 const ord=k=>(G.FQ&&G.FQ[k]&&G.FQ[k].filter(i=>G.clubs[i]&&G.F[k].ids.includes(i)).length?G.FQ[k].filter(i=>G.clubs[i]):topPick(G.F[k]?G.F[k].ids:[]));
 const q={UCL:[5,5,4,4,3,2,2,2,2,1,1,1],UEL:[2,2,2,2,2,2,2,1,1,1,1,1],UECL:[1,1,1,1,1,1,1,1,1,1,1,1]},o={},pool=topPick((G.EP||[]).filter(i=>G.clubs[i]));
 const hold=G.chH&&G.chH.UCL&&G.chH.UCL[Y];
 for(const id of EUC){const all=[];if(id==='UCL'&&hold&&G.clubs[hold]){all.push(hold);taken.add(hold)}
  top.forEach((k,i)=>{let n=q[id][i];for(const c of ord(k)){if(n<=0)break;if(taken.has(c))continue;all.push(c);taken.add(c);n--}});
  for(const c of pool){if(all.length>=36)break;if(!taken.has(c)){all.push(c);taken.add(c)}}
  o[id]={e:{all},S:{},Lo:{},T:{},tab:{},ed:`${Y}/${String(Y+1).slice(2)}`}}
 const u=EUC.find(id=>o[id].e.all.includes('USR'));if(u)news(`Vamos à ${CSP[u].n}!`,`O ${C('USR').n} está na fase de liga da ${CSP[u].n} ${Y}/${String(Y+1).slice(2)}.`);
 return o}
function euCupSlots(Y,c){const W=(m,d,w)=>onDow(dt(Y,m,d),w),add=(id,k,ds,w,two)=>ds.forEach(([m,d],i)=>c.push({c:'cont',id,k,leg:two?i%2+1:0,r:two?i%2:i,d:W(m,d,w)}));
 const lp=(id,arr,w)=>arr.forEach(([r,m,d])=>c.push({c:'cont',id,k:'lp',leg:0,r,d:W(m,d,w)}));
 lp('UCL',[[6,1,19],[7,1,26],[0,9,8],[1,9,29],[2,10,20],[3,11,3],[4,11,24],[5,12,8]],2);lp('UEL',[[6,1,21],[7,1,28],[0,9,24],[1,10,1],[2,10,22],[3,11,5],[4,11,26],[5,12,10]],4);lp('UECL',[[0,10,1],[1,10,22],[2,11,5],[3,11,26],[4,12,10],[5,12,17]],4);
 for(const [id,w] of[['UCL',2],['UEL',4],['UECL',4]]){add(id,'po',[[2,16],[2,23]],w,1);add(id,'r16',[[3,9],[3,16]],w,1);add(id,'qf',[[4,6],[4,13]],w,1);add(id,'sf',[[4,27],[5,4]],w,1)}
 c.push({c:'cont',id:'UCL',k:'f',leg:0,r:0,d:Y===2027?dt(2027,6,5):W(5,29,6)});c.push({c:'cont',id:'UEL',k:'f',leg:0,r:0,d:Y===2027?dt(2027,5,26):W(5,20,3)});c.push({c:'cont',id:'UECL',k:'f',leg:0,r:0,d:Y===2027?dt(2027,6,2):W(5,27,3)})}
/* simulação rápida (temporada já em andamento quando a Europa entra no jogo) */
function fastRun(s){const h=H[s.c];if(!h)return;s.fx=h.prep(s)||[];for(const f of s.fx){f.lt=1;f.res=simFx(f)}h.post(s);s.fx=0;s.done=true}
function euBoot(mig){const Y=G.year;initEU();G.FQ=G.FQ||{};G.FS=G.FS||{};G.cont=G.cont||{};G.NTC=G.NTC||{};for(const k of EUL())if(G.F[k]&&!G.FS[k])G.FS[k]=mkFL1(k);
 if(G.cont){for(const id of EUC)delete G.cont[id];Object.assign(G.cont,mkEU(Y-1))}
 const pre=[];euSlots(Y-1,pre);euCupSlots(Y-1,pre);const a0=dt(Y-1,7,1);const run=pre.filter(s=>s.d>=a0&&s.c!=='eue').sort((a,b)=>a.d-b.d);for(const s of run)fastRun(s);
 const cur=[];euSlots(Y,cur);euCupSlots(Y,cur);cur.sort((a,b)=>a.d-b.d);const past=cur.filter(s=>s.d<G.day),fut=cur.filter(s=>s.d>=G.day);for(const s of past)fastRun(s);
 ueBoot();return mig?fut:[]}
/* ---------- seleções da UEFA ---------- */
const NL27={A1:['FRA','ITA','BEL','TUR'],A2:['HOL','GRE','GER','SRB'],A3:['ESP','ENG','CRO','CZE'],A4:['POR','DIN','WAL','NOR']};
const EHOST=['ENG','IRL','SCO','WAL'];
/* datas FIFA do jogo (k): 0-1 março, 2-3 junho, 4-5 setembro, 6-7 outubro, 8-9 novembro */
function ntRes(S,h,a,lab,neutral){const [gh,ga]=ntSim(h,a,!!neutral);addRes(S.tab,h,a,gh,ga);for(const co of[h,a])ntMatchNews(co,h,a,gh,ga,lab);return[gh,ga]}
function ntKO(h,a,lab,two){let gh,ga;if(two){const[x1,y1]=ntSim(a,h,false),[x2,y2]=ntSim(h,a,false);gh=y1+x2;ga=x1+y2;for(const co of[h,a]){ntMatchNews(co,a,h,x1,y1,lab+' (ida)');ntMatchNews(co,h,a,x2,y2,lab+' (volta)')}}else{[gh,ga]=ntSim(h,a,true);for(const co of[h,a])ntMatchNews(co,h,a,gh,ga,lab)}
 return gh>ga?h:gh<ga?a:(R()<.5+(ntR(h)-ntR(a))*.01?h:a)}
function nlGet(y0){/* Liga das Nações A: edição y0/y0+1 */const id='NL'+y0;if(G.NTC[id])return G.NTC[id];
 let g;if(y0===2026)g=Object.values(NL27);else{const prev=G.NTC['NL'+(y0-2)],seed=UEFA.slice().sort((a,b)=>ntR(b)-ntR(a)).slice(0,18);const t=prev&&prev.nextA?prev.nextA:seed;g=[[],[],[]];t.slice().sort((a,b)=>ntR(b)-ntR(a)).forEach((c,i)=>g[Math.floor(i/3)%2?2-(i%3):i%3].push(c))}
 const S=G.NTC[id]={id,n:'Liga das Nações',y0,g,R:g.map(x=>x.length===4?rr(x,true):swiss6(x)),tab:{},r:0};return S}
function swiss6(g){const R=rr(g,false);return[...R,R[0].map(([a,b])=>[b,a])]}
function eqGet(){/* Eliminatórias da Euro 2028 (2027): 12 grupos, 5 de 5 e 7 de 4 */const id='EQ2028';if(G.NTC[id])return G.NTC[id];
 const nl=G.NTC.NL2026,qf=nl&&nl.qf?nl.qf.flat():[];const t=UEFA.slice().sort((a,b)=>ntR(b)-ntR(a)),g=Array.from({length:12},()=>[]);
 const four=[0,1,2,3,4,5,6],five=[7,8,9,10,11];let hi=0;
 for(const c of t){const pot=Math.min(4,Math.floor(t.indexOf(c)/12));let opts=(pot===4?five:[...four,...five]).filter(i=>g[i].length===pot);if(qf.includes(c))opts=opts.filter(i=>four.includes(i)).length?opts.filter(i=>four.includes(i)):opts;if(EHOST.includes(c))opts=opts.filter(i=>!g[i].some(x=>EHOST.includes(x))).length?opts.filter(i=>!g[i].some(x=>EHOST.includes(x))):opts;(g[pick(opts.length?opts:[g.findIndex(x=>x.length<5)])]||g[0]).push(c)}
 const R=g.map(x=>x.length===4?rr(shuffle(x),true):rr(shuffle(x),true));return G.NTC[id]={id,n:'Eliminatórias da Euro 2028',g,R,tab:{},r:0}}
function wqGet(w){/* Eliminatórias europeias da Copa (a partir de 2030): Liga 1 com 36 seleções em 3 grupos de 12 (6 jogos, formato suíço) */const id='WQ'+w;if(G.NTC[id])return G.NTC[id];
 const t=UEFA.slice().sort((a,b)=>ntR(b)-ntR(a)),top=t.slice(0,36),g=[[],[],[]];top.forEach((c,i)=>g[i%3].push(c));const R=g.map(x=>swDraw(x,6));
 return G.NTC[id]={id,n:`Eliminatórias europeias da Copa ${w}`,w,g,R,tab:{},r:0,host:w===2030?['ESP','POR']:[],l2:t.slice(36)}}
function ueRound(Y,k){/* devolve as seleções europeias que jogaram nesta data FIFA */if(!G.NTC)return null;const pl=new Set(),mark=(h,a)=>{pl.add(h);pl.add(a)};
 /* Liga das Nações: fase de liga set–nov dos anos pares; quartas em março e finais em junho do ano seguinte */
 if(Y%2===0&&Y>=2028&&k>=4){const S=nlGet(Y),r=k-4;S.R.forEach((R,gi)=>(R[r]||[]).forEach(([h,a])=>{ntRes(S,h,a,`Liga das Nações · Grupo A${gi+1}`);mark(h,a)}));S.r=r+1;
  if(k===9){const q=S.g.map(g=>rankNT(S.tab,g));const th=q.map(x=>x[2]).sort((a,b)=>{const x=S.tab[a],y=S.tab[b];return y.pts-x.pts||(y.gp-y.gc)-(x.gp-x.gc)}).slice(0,2);S.qf=[[q[0][0],th[1]],[q[1][0],th[0]],[q[2][0],q[0][1]],[q[1][1],q[2][1]]];S.nextA=[...q.flatMap(x=>x.slice(0,4)),...UEFA.filter(c=>!S.g.flat().includes(c)).sort((a,b)=>ntR(b)-ntR(a)).slice(0,6)].slice(0,18)}}
 if(Y%2===1&&k<=3){const S=G.NTC['NL'+(Y-1)];if(S&&S.qf){if(k===0&&!S.W){S.W=S.qf.map(([h,a])=>{mark(h,a);return ntKO(h,a,'Liga das Nações · Quartas',true)})}
  if(k===2&&S.W&&!S.fin){const [a,b,c,d]=S.W;const w1=ntKO(a,b,'Liga das Nações · Semifinal'),w2=ntKO(c,d,'Liga das Nações · Semifinal');[a,b,c,d].forEach(x=>pl.add(x));S.fin=[w1,w2]}
  if(k===3&&S.fin&&!S.ch){const[h,a]=S.fin;S.ch=ntKO(h,a,'Liga das Nações · Final');S.vice=S.ch===h?a:h;mark(h,a);news(`Liga das Nações ${Y-1}/${String(Y).slice(2)}`,`${ntName(S.ch)} ${CN[S.ch]?CN[S.ch][1]:''} é campeão!`);if(G.nt.me&&G.nt.co===S.ch){G.titles.push(`Campeão da Liga das Nações ${Y} com ${ntName(S.ch)}`);G.rep=clamp(G.rep+8,0,100)}}}}
 /* Eliminatórias da Euro 2028 em 2027 */
 if(Y===2027){const S=eqGet();S.g.forEach((g,gi)=>{const R=S.R[gi],rd=g.length===5?k:k-4;if(rd<0)return;(R[rd]||[]).forEach(([h,a])=>{ntRes(S,h,a,`Eliminatórias da Euro · Grupo ${'ABCDEFGHIJKL'[gi]}`);mark(h,a)})});S.r=k+1;if(k===9)eqEnd(S)}
 if(Y===2028&&k<=1){const S=G.NTC.EQ2028;if(S&&S.po){if(k===0)S.poW=S.po.map(p=>{p.forEach(x=>pl.add(x));return[ntKO(p[0],p[3],'Repescagem da Euro · Semifinal'),ntKO(p[1],p[2],'Repescagem da Euro · Semifinal')]});
  if(k===1&&S.poW&&!S.poF){S.poF=S.poW.map(([a,b])=>{mark(a,b);return ntKO(a,b,'Repescagem da Euro · Final')});S.q.push(...S.poF);news('Euro 2028: lista completa',`Classificados: ${S.q.map(ntName).join(', ')}.`)}}}
 /* Eliminatórias europeias da Copa: ano anterior à Copa (2029, 2033...), datas de março a novembro */
 const w=[2030,2034,2038,2042,2046].find(x=>x-1===Y);if(w&&k>=4){const S=wqGet(w),r=k-4;S.g.forEach((g,gi)=>(S.R[gi][r]||[]).forEach(([h,a])=>{ntRes(S,h,a,`Eliminatórias da Copa · Grupo ${'ABC'[gi]}`);mark(h,a)}));S.r=r+1;
  if(k===9){const q=S.g.map(g=>rankNT(S.tab,g));const dir=q.map(x=>x[0]);const rest=q.flatMap(x=>x.slice(1,6)).sort((a,b)=>{const x=S.tab[a],y=S.tab[b];return y.pts-x.pts||(y.gp-y.gc)-(x.gp-x.gc)});const nq=16-S.host.length;S.q=[...S.host,...dir.filter(c=>!S.host.includes(c))];for(const c of rest){if(S.q.length>=nq+S.host.length)break;if(!S.q.includes(c))S.q.push(c)}S.q=S.q.slice(0,16);
   news(`Eliminatórias europeias da Copa ${w}`,`Classificados: ${S.q.map(ntName).join(', ')}.`);if(G.nt.me&&UEFA.includes(G.nt.co)){if(S.q.includes(G.nt.co)){G.rep=clamp(G.rep+6,0,100);G.nt.cf=clamp(G.nt.cf+15,0,100)}else G.nt.cf=clamp(G.nt.cf-25,0,100)}}}
 return pl.size?pl:null}
function eqEnd(S){const q=S.g.map(g=>rankNT(S.tab,g)),W=q.map(x=>x[0]),ru=q.map(x=>x[1]).sort((a,b)=>{const x=S.tab[a],y=S.tab[b];return(y.pts/y.j)-(x.pts/x.j)||((y.gp-y.gc)/y.j)-((x.gp-x.gc)/x.j)});
 S.q=[...W,...ru.slice(0,8)];const hosts=EHOST.filter(c=>!S.q.includes(c)).sort((a,b)=>{const x=S.tab[a],y=S.tab[b];return y.pts-x.pts}).slice(0,2);S.q.push(...hosts);
 const nPO=24-S.q.length,cand=[...ru.slice(8).filter(c=>!S.q.includes(c)),...UEFA.filter(c=>!S.q.includes(c)&&!ru.includes(c)).sort((a,b)=>ntR(b)-ntR(a))].slice(0,nPO*4);
 S.po=[];for(let i=0;i<nPO;i++){const p=cand.filter((c,j)=>j%nPO===i).slice(0,4);if(p.length===4)S.po.push(p)}
 news('Eliminatórias da Euro 2028 encerradas',`Classificados direto: ${S.q.map(ntName).join(', ')}. ${S.po.length} vaga(s) na repescagem de março.`);
 if(G.nt.me&&UEFA.includes(G.nt.co)){if(S.q.includes(G.nt.co)){G.rep=clamp(G.rep+5,0,100);G.nt.cf=clamp(G.nt.cf+12,0,100)}else if(!S.po.flat().includes(G.nt.co))G.nt.cf=clamp(G.nt.cf-20,0,100)}}
function ueBoot(){/* Liga das Nações 2026/27: fase de liga (set–nov 2026) já disputada quando o jogo começa */if(G.NTC.NL2026)return;const S=nlGet(2026);
 for(let r=0;r<6;r++)S.R.forEach(R=>(R[r]||[]).forEach(([h,a])=>{const[gh,ga]=ntSim(h,a,false);addRes(S.tab,h,a,gh,ga)}));S.r=6;
 const q=S.g.map(g=>rankNT(S.tab,g));S.qf=[[q[0][0],q[1][1]],[q[1][0],q[0][1]],[q[2][0],q[3][1]],[q[3][0],q[2][1]]];
 if(G.year>2027||G.day>dt(2027,3,31)){S.W=S.qf.map(([h,a])=>ntKO(h,a,'',true))}if(G.year>2027||G.day>dt(2027,6,13)){S.fin=[ntKO(S.W[0],S.W[1],''),ntKO(S.W[2],S.W[3],'')];S.ch=ntKO(S.fin[0],S.fin[1],'');S.vice=S.ch===S.fin[0]?S.fin[1]:S.fin[0]}}
/* Euro (24 seleções, 6 grupos de 4, oitavas com os 4 melhores terceiros) */
const euroOf=Y=>Y%4===0&&Y>=2028?{id:'EU'+Y,n:'Eurocopa',teams:(()=>{const S=G.NTC['EQ'+Y];if(S&&S.q&&S.q.length>=20)return S.q.concat(UEFA.filter(c=>!S.q.includes(c)).sort((a,b)=>ntR(b)-ntR(a))).slice(0,24);return UEFA.slice().sort((a,b)=>ntR(b)-ntR(a)).slice(0,24)})(),g:6,m:[6,9]}:null;
const ntToursOf=Y=>[euroOf(Y),ntTour(Y)].filter(Boolean);
/* telas */
function ueView(){const rk=k=>{const n=+k.replace(/\D/g,'');return/^NL/.test(k)?n+.8:/^EU/.test(k)?n+.5:/^EQ/.test(k)?n-1:n-.4};const ks=Object.keys(G.NTC||{}).filter(k=>/^(NL|EQ|WQ|EU)/.test(k)).sort((a,b)=>rk(b)-rk(a));let h='';
 for(const k of ks.slice(0,3)){const S=G.NTC[k];if(!S||!S.g)continue;const nm=/^NL/.test(k)?`Liga das Nações ${S.y0}/${String(S.y0+1).slice(2)} · Liga A`:/^EU/.test(k)?`${S.n||'Eurocopa'} ${k.slice(2)}`:S.n;const L='ABCDEFGHIJKL';
  h+=`<div class="card"><h3 style="font-size:22px">${esc(nm)}</h3>${S.ch?`<p style="font-size:18px">🏆 ${CN[S.ch]?CN[S.ch][1]:''} ${esc(ntName(S.ch))}${S.vice?' · vice: '+esc(ntName(S.vice)):''}</p>`:''}${S.q?`<p class="mu" style="font-size:14px">Classificados: ${S.q.map(ntName).join(', ')}.</p>`:''}
  <details ${G.nt.me&&S.g.flat().includes(G.nt.co)?'open':''}><summary class="cond" style="cursor:pointer;font-size:18px">Grupos</summary><div class="stg">${S.g.map((g,i)=>`<div><h3 class="cond" style="font-size:17px">${/^NL/.test(k)?'A'+(i+1):'Grupo '+L[i]}</h3>${ntTable(S.tab,g)}</div>`).join('')}</div></details></div>`}
 return h+`<p class="mu" style="font-size:14px">Liga das Nações 2026/27: Liga A com 16 seleções em 4 grupos (os grupos reais do sorteio); quartas em março e finais em junho de 2027. A partir de 2028/29 a Liga A tem 18 seleções em 3 grupos de 6. Eliminatórias da Euro 2028 (2027): 12 grupos, 5 de cinco e 7 de quatro; vão à Euro os 12 primeiros e os 8 melhores segundos, mais até 2 anfitriões (Inglaterra, Irlanda, Escócia e País de Gales) e a repescagem de março de 2028. Euro 2028: 9 de junho a 9 de julho, 24 seleções. Eliminatórias da Copa de 2030 na Europa (formato aprovado pela UEFA): Liga 1 com 36 seleções em 3 grupos de 12, 6 jogos cada; o 1º de cada grupo vai à Copa e as outras vagas saem de playoffs (no jogo, os mais bem colocados entre 2º e 6º). Espanha e Portugal são sedes e já estão na Copa. O sorteio é feito pelo jogo.</p>`}
