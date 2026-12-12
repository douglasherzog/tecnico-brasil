/* ---------- v0.5: competições internacionais ---------- */
const CN={BRA:['Brasil','🇧🇷'],ARG:['Argentina','🇦🇷'],URU:['Uruguai','🇺🇾'],PAR:['Paraguai','🇵🇾'],CHI:['Chile','🇨🇱'],COL:['Colômbia','🇨🇴'],EQU:['Equador','🇪🇨'],PER:['Peru','🇵🇪'],BOL:['Bolívia','🇧🇴'],VEN:['Venezuela','🇻🇪'],ESP:['Espanha','🇪🇸'],ENG:['Inglaterra','🏴󠁧󠁢󠁥󠁮󠁧󠁿'],GER:['Alemanha','🇩🇪'],FRA:['França','🇫🇷'],ITA:['Itália','🇮🇹'],POR:['Portugal','🇵🇹'],MEX:['México','🇲🇽'],USA:['Estados Unidos','🇺🇸'],EGI:['Egito','🇪🇬'],RSA:['África do Sul','🇿🇦'],TNS:['Tunísia','🇹🇳'],MAR:['Marrocos','🇲🇦'],SAU:['Arábia Saudita','🇸🇦'],JPN:['Japão','🇯🇵'],KOR:['Coreia do Sul','🇰🇷'],NZL:['Nova Zelândia','🇳🇿']};
const CONF={ARG:'S',URU:'S',PAR:'S',CHI:'S',COL:'S',EQU:'S',PER:'S',BOL:'S',VEN:'S',ESP:'E',ENG:'E',GER:'E',FRA:'E',ITA:'E',POR:'E',MEX:'N',USA:'N',EGI:'F',RSA:'F',TNS:'F',MAR:'F',SAU:'A',JPN:'A',KOR:'A',NZL:'O'};
const FCD=`RIV|River Plate|ARG|#ffffff|#d00000|76
BOC|Boca Juniors|ARG|#0a2a66|#f6c700|75
RAC|Racing|ARG|#4aa3df|#ffffff|74
EST|Estudiantes|ARG|#d00000|#ffffff|73
VEZ|Vélez Sarsfield|ARG|#ffffff|#0057b8|72
TAL|Talleres|ARG|#0a2a66|#ffffff|72
IND|Independiente|ARG|#d00000|#ffffff|71
LAN|Lanús|ARG|#7a1e3a|#ffffff|71
SLO|San Lorenzo|ARG|#0a2a66|#d00000|70
ARJ|Argentinos Juniors|ARG|#d00000|#ffffff|70
ROS|Rosario Central|ARG|#0a2a66|#f6c700|70
HUR|Huracán|ARG|#ffffff|#d00000|69
DYJ|Defensa y Justicia|ARG|#f6c700|#00843d|69
NOB|Newell's Old Boys|ARG|#d00000|#151515|68
PEN|Peñarol|URU|#f6c700|#151515|71
NCU|Nacional|URU|#ffffff|#0a2a66|70
DEF|Defensor Sporting|URU|#5b2d8e|#ffffff|65
LIU|Liverpool-URU|URU|#151515|#0057b8|65
BRV|Boston River|URU|#00843d|#ffffff|63
RCU|Racing-URU|URU|#00843d|#ffffff|62
WAN|Wanderers|URU|#151515|#ffffff|62
DAN|Danubio|URU|#ffffff|#151515|62
CER|Cerro|URU|#4aa3df|#ffffff|60
OLI|Olimpia|PAR|#ffffff|#151515|69
CPO|Cerro Porteño|PAR|#0057b8|#d00000|70
LBT|Libertad|PAR|#151515|#ffffff|70
GUP|Guaraní-PAR|PAR|#f6c700|#151515|64
NPY|Nacional-PAR|PAR|#0057b8|#ffffff|63
LUQ|Sportivo Luqueño|PAR|#f6c700|#0057b8|62
TRI|Trinidense|PAR|#d00000|#ffffff|61
DMA|2 de Mayo|PAR|#0057b8|#ffffff|61
AML|Sportivo Ameliano|PAR|#4aa3df|#ffffff|61
CCO|Colo-Colo|CHI|#ffffff|#151515|69
UCH|Universidad de Chile|CHI|#0057b8|#d00000|68
UCA|Universidad Católica|CHI|#ffffff|#0057b8|67
PLS|Palestino|CHI|#00843d|#d00000|64
CBS|Cobresal|CHI|#ff7a00|#ffffff|63
HUA|Huachipato|CHI|#0057b8|#151515|63
EVE|Everton-CHI|CHI|#0057b8|#f6c700|62
COQ|Coquimbo Unido|CHI|#f6c700|#151515|63
AUD|Audax Italiano|CHI|#00843d|#ffffff|61
ATN|Atlético Nacional|COL|#00843d|#ffffff|71
MIL|Millonarios|COL|#0057b8|#ffffff|69
AMC|América de Cali|COL|#d00000|#ffffff|68
JUN|Junior|COL|#d00000|#ffffff|68
DCA|Deportivo Cali|COL|#00843d|#ffffff|65
SFE|Independiente Santa Fe|COL|#d00000|#ffffff|66
DIM|Independiente Medellín|COL|#d00000|#0057b8|66
TOL|Deportes Tolima|COL|#7a1e3a|#f6c700|65
ONC|Once Caldas|COL|#ffffff|#151515|64
IDV|Independiente del Valle|EQU|#151515|#0057b8|72
LDU|LDU Quito|EQU|#ffffff|#d00000|71
BSC|Barcelona de Guayaquil|EQU|#f6c700|#151515|69
EME|Emelec|EQU|#0057b8|#ffffff|66
AUC|Aucas|EQU|#f6c700|#d00000|63
UCE|Universidad Católica-EQU|EQU|#4aa3df|#ffffff|63
CUE|Deportivo Cuenca|EQU|#d00000|#151515|61
ORE|Orense|EQU|#00843d|#ffffff|61
ENA|El Nacional|EQU|#d00000|#0057b8|60
UNI|Universitario|PER|#f2f2f2|#7a1e3a|68
ALI|Alianza Lima|PER|#0a2a66|#ffffff|67
SCL|Sporting Cristal|PER|#4aa3df|#ffffff|67
MEL|Melgar|PER|#d00000|#151515|63
CIE|Cienciano|PER|#d00000|#ffffff|62
CUS|Cusco FC|PER|#f6c700|#151515|61
SHU|Sport Huancayo|PER|#d00000|#ffffff|60
ADT|ADT Tarma|PER|#0057b8|#ffffff|59
GRA|Atlético Grau|PER|#f6c700|#151515|59
BOL|Bolívar|BOL|#4aa3df|#ffffff|67
STR|The Strongest|BOL|#f6c700|#151515|65
ALW|Always Ready|BOL|#d00000|#ffffff|63
WIL|Wilstermann|BOL|#d00000|#0057b8|61
BLO|Blooming|BOL|#4aa3df|#ffffff|60
ORP|Oriente Petrolero|BOL|#00843d|#ffffff|59
SAB|San Antonio Bulo Bulo|BOL|#0057b8|#f6c700|58
POS|Nacional Potosí|BOL|#d00000|#ffffff|58
RTO|Real Tomayapo|BOL|#d00000|#ffffff|57
CAR|Caracas|VEN|#d00000|#ffffff|63
DTA|Deportivo Táchira|VEN|#f6c700|#151515|62
CBO|Carabobo|VEN|#7a1e3a|#ffffff|61
MOG|Monagas|VEN|#0057b8|#ffffff|60
APC|Academia Puerto Cabello|VEN|#d00000|#0057b8|60
UCV|Universidad Central|VEN|#4aa3df|#ffffff|59
MET|Metropolitanos|VEN|#5b2d8e|#ffffff|59
RZU|Rayo Zuliano|VEN|#0057b8|#ffffff|58
DLG|Deportivo La Guaira|VEN|#ff7a00|#151515|59
RMA|Real Madrid|ESP|#ffffff|#c9a227|88
MCI|Manchester City|ENG|#6cabdd|#ffffff|87
PSG|Paris Saint-Germain|FRA|#0a2a66|#d00000|87
BAY|Bayern de Munique|GER|#d00000|#ffffff|86
LIV|Liverpool|ENG|#c8102e|#ffffff|86
FCB|Barcelona|ESP|#a50044|#004d98|86
ARS|Arsenal|ENG|#d00000|#ffffff|85
INM|Inter de Milão|ITA|#0057b8|#151515|84
CHE|Chelsea|ENG|#0057b8|#ffffff|83
JUE|Juventus|ITA|#151515|#ffffff|82
BVB|Borussia Dortmund|GER|#f6c700|#151515|81
BEN|Benfica|POR|#d00000|#ffffff|80
MTY|Monterrey|MEX|#0a2a66|#ffffff|71
AMX|Club América|MEX|#f6c700|#0a2a66|71
TLC|Toluca|MEX|#d00000|#ffffff|70
CAZ|Cruz Azul|MEX|#0057b8|#ffffff|70
SEA|Seattle Sounders|USA|#5d9732|#0057b8|68
AHL|Al Ahly|EGI|#d00000|#ffffff|69
MSU|Mamelodi Sundowns|RSA|#f6c700|#0057b8|69
ETU|Espérance de Tunis|TNS|#d00000|#f6c700|66
WAC|Wydad|MAR|#d00000|#ffffff|66
HIL|Al-Hilal|SAU|#0057b8|#ffffff|75
AAH|Al-Ahli|SAU|#00843d|#ffffff|73
URA|Urawa Reds|JPN|#d00000|#151515|68
ULS|Ulsan HD|KOR|#0057b8|#f6c700|67
AKL|Auckland City|NZL|#0057b8|#ffffff|55`;
const ESF='Juan Carlos Matías Santiago Facundo Nicolás Agustín Lautaro Franco Joaquín Tomás Ezequiel Gonzalo Diego Sebastián Martín Alejandro Andrés Felipe Cristian Miguel Luis Jorge Kevin Brian Rodrigo Emiliano Maximiliano Ignacio Federico Gastón Leonardo Darwin Jhon Yeferson Wilmer Edison Byron Alexis Erick Bryan Valentín Thiago Benjamín Mateo'.split(' ');
const ESL='González Rodríguez Gómez Fernández López Díaz Martínez Pérez García Sánchez Romero Sosa Torres Álvarez Ruiz Ramírez Flores Benítez Acosta Medina Herrera Suárez Aguirre Giménez Gutiérrez Molina Castro Ortiz Núñez Rojas Morales Vargas Cabrera Quintero Mosquera Valencia Caicedo Arboleda Mendoza Paredes Villalba Cáceres Espinoza Mena Palacios Cardozo Olivera Bustos Ledesma'.split(' ');
const INF='Lucas Hugo Théo Antoine Marco Luca Lorenzo Federico Jamal Leon Florian Kai Harry Jack Declan Phil Pedro Álvaro Rúben João Virgil Frenkie Josko Luka Dusan Erling Martin Kevin Jude Mason Dani Mikel Thomas Joshua Leroy Achraf Mohamed Sadio Victor Rafael Nuno Kenji Hiroki Min-jae Salem Yassine Percy Themba Liam Noah Elias'.split(' ');
const INL='Müller Schmidt Wagner Dubois Martin Bernard Moreau Rossi Bianchi Esposito Ricci Smith Jones Taylor Brown Walker Wright Hughes Navarro Ferreira Jansen Kovac Novak Horvat Nielsen Hansen Larsen Petrovic Kim Lee Park Sato Suzuki Tanaka Mensah Diallo Traoré Koné Haddad Hassan Salem Mahmoud Al-Dawsari Zulu Mokoena Ben Ali Bakker De Vries Costa'.split(' ');
const coOf=id=>(G.clubs[id]&&G.clubs[id].co)||'BRA';
const nmf=id=>C(id).n+(flag(id)?' '+flag(id):'');
const flag=id=>{const c=G.clubs[id];return c&&c.co&&CN[c.co]?CN[c.co][1]:''};
function nameFor(club){const c=club&&G&&G.clubs&&G.clubs[club],co=c&&c.co;if(!co)return pname();return(CONF[co]==='S'||co==='MEX'||co==='ESP'?pick(ESF)+' '+pick(ESL):pick(INF)+' '+pick(INL))}
function initForeign(){for(const l of FCD.split('\n')){const [id,n,co,c1,c2,r]=l.split('|');if(G.clubs[id])continue;G.clubs[id]={id,n,sh:id,uf:co,co,c1,c2,r:+r,base:+r};genSquad(id,+r)}}
const byConf=cf=>Object.keys(G.clubs).filter(i=>CONF[coOf(i)]===cf);
const topPick=ids=>ids.map(i=>[i,C(i).r+rnd(0,8)]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
/* regras 2026: Libertadores 47 clubes (28 direto nos grupos + 19 nas prévias), Sul-Americana 56, Recopa, Intercontinental anual, Mundial a cada 4 anos */
const CSP={
 LIB:{n:'Libertadores',st:{p1:{ko:2,lab:'Fase 1',t:K=>pairTies(K.e.p1).ties,pr:2.2e6},p2:{ko:2,lab:'Fase 2',t:K=>pairTies([...(K.S.p1||[]),...K.e.p2]).ties,pr:2.75e6},p3:{ko:2,lab:'Fase 3',t:K=>pairTies(K.S.p2||[]).ties,pr:3.3e6},
  g:{g:8,dbl:1,lab:'Fase de grupos',teams:K=>[...K.e.d,...(K.S.p3||[])],pr:16.5e6},r16:{ko:2,lab:'Oitavas',t:K=>wrTies(K),pr:6.9e6},qf:{ko:2,lab:'Quartas',t:K=>seqTies(K.S.r16||[]),pr:9.4e6},sf:{ko:2,lab:'Semifinal',t:K=>seqTies(K.S.qf||[]),pr:12.7e6},f:{ko:1,neutral:1,fin:1,lab:'Final',t:K=>seqTies(K.S.sf||[]),pr:38.5e6,win:88e6}}},
 SUL:{n:'Sul-Americana',st:{p1:{ko:1,lab:'1ª fase',t:K=>K.e.p1t,pr:1.4e6},g:{g:8,dbl:1,lab:'Fase de grupos',teams:K=>[...K.e.d,...(K.S.p1||[]),...((G.cont.LIB&&G.cont.LIB.Lo.p3)||[])],pr:5e6},
  po:{ko:2,lab:'Playoffs',t:K=>poTies(K),pr:2.75e6},r16:{ko:2,lab:'Oitavas',t:K=>wpTies(K),pr:3.3e6},qf:{ko:2,lab:'Quartas',t:K=>seqTies(K.S.r16||[]),pr:3.9e6},sf:{ko:2,lab:'Semifinal',t:K=>seqTies(K.S.qf||[]),pr:5.5e6},f:{ko:1,neutral:1,fin:1,lab:'Final',t:K=>seqTies(K.S.sf||[]),pr:13.8e6,win:22e6}}},
 REC:{n:'Recopa Sul-Americana',st:{f:{ko:2,fin:1,lab:'Final',t:K=>K.e.t,pr:4.7e6,win:4.3e6}}},
 MUN:{n:'Copa Intercontinental',st:{aap:{ko:1,neutral:1,lab:'Copa África-Ásia-Pacífico',t:K=>[{h:K.e.caf,a:K.e.afc}]},der:{ko:1,neutral:1,lab:'Dérbi das Américas',t:K=>G.cont.LIB&&G.cont.LIB.ch?[{h:G.cont.LIB.ch,a:K.e.cnc}]:[],pr:11e6},
  cha:{ko:1,neutral:1,lab:'Copa Challenger',t:K=>K.S.der&&K.S.aap?[{h:K.S.der[0],a:K.S.aap[0]}]:[],pr:5.5e6},fin:{ko:1,neutral:1,fin:1,lab:'Final',t:K=>K.S.cha?[{h:K.e.uefa,a:K.S.cha[0]}]:[],pr:5.5e6,win:22e6}}},
 CWC:{n:'Mundial de Clubes',st:{g:{g:8,dbl:0,lab:'Fase de grupos',teams:K=>K.e.all,pr:84e6},r16:{ko:1,neutral:1,lab:'Oitavas',t:K=>cwcTies(K),pr:41e6},qf:{ko:1,neutral:1,lab:'Quartas',t:K=>seqTies(K.S.r16||[]),pr:72e6},sf:{ko:1,neutral:1,lab:'Semifinal',t:K=>seqTies(K.S.qf||[]),pr:115e6},f:{ko:1,neutral:1,fin:1,lab:'Final',t:K=>seqTies(K.S.sf||[]),pr:60e6,win:160e6}}}};
Object.assign(CPN,{LIB:'Libertadores',SUL:'Sul-Americana',REC:'Recopa',MUN:'Intercontinental',CWC:'Mundial de Clubes'});CPO.splice(CPO.indexOf('X'),0,'LIB','SUL','REC','MUN','CWC');
function drawGroups(teams,ng){const s=teams.slice().sort((a,b)=>rk(b)-rk(a)),gs=Array.from({length:ng},()=>[]),per=Math.ceil(s.length/ng);
 for(let p=0;p<per;p++)for(const t of shuffle(s.slice(p*ng,p*ng+ng))){const open=shuffle(gs.filter(g=>g.length===p));(open.find(g=>!g.some(x=>coOf(x)===coOf(t)))||open[0]||gs.find(g=>g.length<per)).push(t)}
 return gs}
const gRank=K=>K.groups.map(g=>rank(K.tab,g));
function wrTies(K){const q=gRank(K),W=q.map(x=>x[0]);let Rn=q.map((x,i)=>[x[1],i]);for(let k=0;k<30;k++){Rn=shuffle(Rn);if(Rn.every(([,gi],i)=>gi!==i))break}return W.map((w,i)=>({h:w,a:Rn[i][0]}))}
function poTies(K){const sc=id=>{const t=K.tab[id]||G.cont.LIB.tab[id]||T0();return t.pts*100+t.gp-t.gc};const ru=gRank(K).map(x=>x[1]).sort((a,b)=>sc(a)-sc(b)),th=((G.cont.LIB&&G.cont.LIB.Th)||[]).slice().sort((a,b)=>sc(b)-sc(a));
 return th.length===ru.length?th.map((t,i)=>({h:t,a:ru[i]})):seqTies(ru)}
function wpTies(K){const W=gRank(K).map(x=>x[0]),P=shuffle(K.S.po||[]);return W.map((w,i)=>({h:w,a:P[i]})).filter(t=>t.a)}
function cwcTies(K){const q=gRank(K),t=[];for(let i=0;i<q.length;i+=2)t.push({h:q[i][0],a:q[i+1][1]});for(let i=0;i<q.length;i+=2)t.push({h:q[i+1][0],a:q[i][1]});return t}
function mkCont(Y){const cont={},taken=new Set(),hold=[G.libH,G.saH].filter((x,i,a)=>x&&G.clubs[x]&&a.indexOf(x)===i);hold.forEach(h=>taken.add(h));
 const take=(list,n)=>{const o=[];for(const id of list){if(o.length>=n)break;if(id&&G.clubs[id]&&!taken.has(id)){o.push(id);taken.add(id)}}return o};
 const q=G.cq||{d:[],p2:[],sa:[],order:topPick(G.lg.A)};const brD=take([...q.d,...q.order],5),brP=take([...q.p2,...q.order],2),brS=take([...q.sa,...q.order],6);
 const ord={};for(const co of Object.keys(CONF))if(CONF[co]==='S')ord[co]=topPick(Object.keys(G.clubs).filter(i=>G.clubs[i].co===co));
 const L={d:[...hold,...brD],p2:[...brP],p1:[]},S={d:[...brS],p1t:[]};
 for(const co in ord){const o=ord[co];if(co==='ARG'){L.d.push(...take(o,5));L.p2.push(...take(o,1));S.d.push(...take(o,6));continue}
  L.d.push(...take(o,2));if(co==='COL'||co==='PAR')L.p2.push(...take(o,2));else{L.p2.push(...take(o,1));L.p1.push(...take(o,1))}
  const s=take(o,4).sort((a,b)=>C(b).r-C(a).r);if(s.length===4)S.p1t.push({h:s[0],a:s[3]},{h:s[1],a:s[2]})}
 if(L.d.length<28)L.d.push(...take(topPick([...G.lg.A,...byConf('S')]),28-L.d.length));
 const K0=e=>({e,S:{},Lo:{},T:{},tab:{}});cont.LIB=K0(L);cont.SUL=K0(S);
 if(G.libH&&G.saH&&G.libH!==G.saH&&G.clubs[G.libH]&&G.clubs[G.saH])cont.REC=K0({t:[{h:G.libH,a:G.saH}]});
 const ch=cf=>topPick(byConf(cf))[0];cont.MUN=K0({uefa:ch('E'),cnc:ch('N'),caf:ch('F'),afc:ch('A')});
 if(Y%4===1){const h=G.libHist||{},sa=[];for(let y=Y-4;y<Y;y++)if(h[y]&&G.clubs[h[y]]&&!sa.includes(h[y]))sa.push(h[y]);
  const pool=[...G.lg.A,...byConf('S')].filter(i=>!sa.includes(i)).sort((a,b)=>rk(b)-rk(a));while(sa.length<6)sa.push(pool.shift());
  cont.CWC=K0({all:[...byConf('E').slice(0,12),...sa,...byConf('N').slice(0,5),...byConf('A').slice(0,4),...byConf('F').slice(0,4),...byConf('O').slice(0,1)]})}
 return cont}
function contSlots(Y,c){const K=G.cont||{},on=(m,d,w)=>onDow(dt(Y,m,d),w),T=2,W=3,Th=4,Sa=6;
 const add=(id,k,arr,w,two)=>{if(!K[id])return;arr.forEach(([m,d],i)=>c.push({c:'cont',id,k,leg:two?i%2+1:0,r:i,d:on(m,d,w)}))};
 add('REC','f',[[2,19],[2,26]],Th,1);
 add('LIB','p1',[[2,3],[2,10]],T,1);add('LIB','p2',[[2,17],[2,24]],T,1);add('LIB','p3',[[3,3],[3,10]],T,1);add('LIB','g',[[4,7],[4,21],[4,28],[5,12],[5,19],[5,26]],T);
 add('LIB','r16',[[8,11],[8,18]],T,1);add('LIB','qf',[[9,8],[9,15]],T,1);add('LIB','sf',[[10,20],[10,27]],T,1);add('LIB','f',[[11,28]],Sa);
 add('SUL','p1',[[3,5]],Th);add('SUL','g',[[4,9],[4,23],[4,30],[5,14],[5,21],[5,28]],Th);add('SUL','po',[[7,23],[7,30]],Th,1);add('SUL','r16',[[8,13],[8,20]],Th,1);add('SUL','qf',[[9,10],[9,17]],Th,1);add('SUL','sf',[[10,22],[10,29]],Th,1);add('SUL','f',[[11,21]],Sa);
 add('CWC','g',[[6,16]],T);add('CWC','g',[[6,20]],Sa);add('CWC','g',[[6,24]],W);c.filter(x=>x.id==='CWC'&&x.k==='g').forEach((x,i)=>x.r=i);
 add('CWC','r16',[[6,27]],Sa);add('CWC','qf',[[7,2]],Th);add('CWC','sf',[[7,7]],T);add('CWC','f',[[7,11]],Sa);
 add('MUN','aap',[[12,5]],Sa);add('MUN','der',[[12,9]],W);add('MUN','cha',[[12,12]],Sa);add('MUN','fin',[[12,16]],W)}
const emS=l=>{const x=l.toLowerCase();return/^(oitavas|quartas)/.test(x)?'nas '+x:/^playoffs/.test(x)?'nos '+x:/^dérbi/.test(x)?'no '+l:/^copa/.test(x)?'na '+l:'na '+x},dC=id=>id==='CWC'?'do':'da',nC=id=>id==='CWC'?'no':'na';
function contEnter(id,sp,teams){if(!teams.includes('USR')||!sp.pr)return;const n=CSP[id].n;G.cash+=sp.pr;news(`${n}: ${sp.lab}`,`Estamos ${emS(sp.lab)} ${dC(id)} ${n}. Cota: ${money(sp.pr)} (valor aproximado).`)}
H.cont={prep(s){const K=G.cont&&G.cont[s.id];if(!K)return[];const cs=CSP[s.id],sp=cs.st[s.k];K.last=s.k;
  if(sp.g){if(!K.groups){const tm=sp.teams(K).filter(Boolean);K.groups=drawGroups(tm,sp.g);K.rounds=K.groups.map(g=>rr(g,!!sp.dbl));contEnter(s.id,sp,tm);
    if(tm.includes('USR')){const g=K.groups.find(g=>g.includes('USR'));news(`Sorteio ${dC(s.id)} ${cs.n}`,`Nosso grupo: ${g.filter(i=>i!=='USR').map(i=>`${nmf(i)}`).join(', ')}.`)}}
   const fx=[];K.groups.forEach((g,gi)=>(K.rounds[gi][s.r]||[]).forEach(([h,a])=>fx.push({h,a,kind:'g',neutral:s.id==='CWC',lab:`${cs.n} · Grupo ${'ABCDEFGH'[gi]} (${s.r+1}ª rodada)`})));return fx}
  if(s.leg<=1&&!K.T[s.k]){const t=(sp.t(K)||[]).filter(x=>x&&x.h&&x.a);K.T[s.k]=t;contEnter(s.id,sp,t.flatMap(x=>[x.h,x.a]))}
  return koFx(K.T[s.k]||[],sp.ko===1?0:s.leg,`${cs.n} · ${sp.lab}`,!!sp.neutral)},
 post(s){const K=G.cont[s.id],cs=CSP[s.id],sp=cs.st[s.k];
  if(sp.g){for(const f of s.fx)addRes(K.tab,f.h,f.a,f.res.gh,f.res.ga);
   if(s.r===K.rounds[0].length-1){const q=gRank(K);if(s.id==='LIB')K.Th=q.map(x=>x[2]);const ug=q.find(x=>x.includes('USR'));
    if(ug){const p=ug.indexOf('USR')+1;news(`${cs.n}: fim da fase de grupos`,p<=2?`Terminamos em ${p}º no grupo e estamos ${s.id==='SUL'&&p===2?'nos playoffs':'nas oitavas'}!`:p===3&&s.id==='LIB'?'Ficamos em 3º no grupo: seguimos vivos nos playoffs da Sul-Americana.':`Terminamos em ${p}º e fomos eliminados.`)}}return}
  for(const f of s.fx){const w=koPost(K.T[s.k],f);if(!w)continue;const l=w===f.h?f.a:f.h;(K.S[s.k]=K.S[s.k]||[]).push(w);(K.Lo[s.k]=K.Lo[s.k]||[]).push(l);
   if(sp.fin){K.ch=w;K.vice=l;G.chH=G.chH||{};(G.chH[s.id]=G.chH[s.id]||{})[G.year]=w;if(s.id==='LIB'){G.libHist=G.libHist||{};G.libHist[G.year]=w}
    if(w==='USR'){C('USR').tit++;G.titles.push(`Campeão ${dC(s.id)} ${cs.n} ${G.year}`);G.cash+=sp.win||0;G.conf=clamp(G.conf+12,0,100);news(`CAMPEÕES ${dC(s.id).toUpperCase()} ${cs.n.toUpperCase()}!!!`,`Noite histórica: ${C('USR').n} campeão ${dC(s.id)} ${cs.n} ${G.year}${sp.win?`, com prêmio extra de ${money(sp.win)}`:''}.`)}
    else news(`${cs.n} decidida`,`${nmf(w)} é campeão ${dC(s.id)} ${cs.n} ${G.year}, em cima do ${nmf(l)}.`);continue}
   if(l==='USR')news(`Fim da linha ${nC(s.id)} ${cs.n}`,`Eliminados ${emS(sp.lab)} pelo ${nmf(w)}.${s.id==='LIB'&&s.k==='p3'?' Vamos para a fase de grupos da Sul-Americana.':''}`);
   else if(w==='USR')news(`Avançamos ${nC(s.id)} ${cs.n}!`,`Passamos pelo ${nmf(l)} ${emS(sp.lab)}.`)}}};
const CRULES={LIB:'47 clubes. As prévias (fases 1, 2 e 3) são em ida e volta; os 4 que passam da fase 3 vão aos grupos e os 4 que caem vão para a Sul-Americana. 32 clubes em 8 grupos de 4 (ida e volta): os 2 primeiros vão às oitavas e o 3º vai aos playoffs da Sul-Americana. Mata-mata em ida e volta, com pênaltis; final única em campo neutro. Vagas do Brasil: 1º ao 4º do Brasileirão e campeão da Copa do Brasil direto nos grupos; 5º lugar e vice da Copa do Brasil na fase 2. O campeão também vai à Recopa e à Copa Intercontinental.',
 SUL:'56 clubes. Na 1ª fase (jogo único) se enfrentam clubes do mesmo país, exceto Brasil e Argentina, que entram direto nos grupos com 6 clubes cada (no Brasil, os próximos do Brasileirão depois dos classificados para a Libertadores). 8 grupos de 4: o 1º vai às oitavas e o 2º joga os playoffs contra os terceiros da Libertadores. Mata-mata em ida e volta; final única em campo neutro.',
 REC:'Campeão da Libertadores contra o campeão da Sul-Americana do ano anterior, em ida e volta.',
 MUN:'Copa Intercontinental da FIFA, em dezembro e em jogos únicos: o campeão da Libertadores enfrenta o campeão da Concacaf no Dérbi das Américas; quem vence pega o vencedor da Copa África-Ásia-Pacífico na Copa Challenger; o vencedor decide o título contra o campeão da Champions League.',
 CWC:'Mundial de Clubes da FIFA a cada 4 anos (2029, 2033...): 32 clubes (12 da Europa, 6 da América do Sul, 5 da Concacaf, 4 da Ásia, 4 da África, 1 da Oceania) em 8 grupos de 4, os 2 primeiros vão às oitavas, tudo em jogo único. Vagas sul-americanas: campeões da Libertadores dos 4 anos anteriores e os melhores do ranking.'};
function contView(id){const K=G.cont&&G.cont[id];if(!K)return'<p class="mu">Fora do calendário neste ano.</p>';const cs=CSP[id],stg=K.last&&cs.st[K.last],cur=K.last&&K.T[K.last];let h='';
 if(K.ch)h+=`<p style="font-size:18px">🏆 Campeão ${G.year}: <b>${esc(C(K.ch).n)} ${flag(K.ch)}</b> · vice: ${esc(C(K.vice).n)} ${flag(K.vice)}</p>`;
 if(cur&&cur.length&&!(stg&&stg.g))h+=`<h3 class="cond" style="font-size:20px">${stg.lab}</h3><div class="bracket">${cur.slice().sort((a,b)=>(b.h==='USR'||b.a==='USR')-(a.h==='USR'||a.a==='USR')).map(tieTxt).join('')}</div>`;
 if(K.groups)h+=`<details ${stg&&stg.g?'open':''} style="margin-top:10px"><summary class="cond" style="font-size:20px;cursor:pointer">Fase de grupos</summary><div class="stg" style="margin-top:8px">${K.groups.map((g,i)=>`<div><h3 class="cond" style="font-size:18px">Grupo ${'ABCDEFGH'[i]}</h3>${tableHTML(K.tab,g,j=>j<(id==='SUL'?1:2)?' ✓':id!=='CWC'&&j===(id==='SUL'?1:2)?' ↪':'')}</div>`).join('')}</div></details>`;
 if(!K.last){const e=K.e,ids=[...(e.d||[]),...(e.p2||[]),...(e.p1||[]),...((e.p1t||[]).flatMap(t=>[t.h,t.a])),...((e.t||[]).flatMap(t=>[t.h,t.a])),...(e.all||[])];const br=ids.filter(i=>coOf(i)==='BRA');
  h+=`<p>${ids.includes('USR')?'<b class="ok">Estamos nessa!</b> ':''}${br.length?`Brasileiros: ${br.map(i=>esc(C(i).n)).join(', ')}.`:''}</p>`;if(id==='MUN')h+=`<p class="mu">Campeões das outras confederações: ${['uefa','cnc','caf','afc'].map(k=>e[k]?esc(C(e[k]).n)+' '+flag(e[k]):'').join(' · ')}</p>`}
 const ch=Object.entries((G.chH||{})[id]||{}).sort((x,y)=>y[0]-x[0]).slice(0,10);if(ch.length)h+=`<p class="mu" style="font-size:14px;margin-top:10px"><b>Campeões:</b> ${ch.map(([y,c])=>`${y} ${esc(nmf(c))}`).join(' · ')}</p>`;
 return h+`<p class="mu" style="font-size:14px">${CRULES[id]}</p>`}

function initHolders(){const o=topPick([...G.lg.A.filter(i=>i!=='USR'),...byConf('S')]);G.libH=o[ri(0,3)];G.saH=o.slice(6,16).filter(x=>x!==G.libH)[ri(0,8)];G.libHist={[G.year-1]:G.libH}}
function contMigrate(){initForeign();initHolders();updateAllR();G.cont={};
 if(G.day<dt(G.year,2,1)){G.cont=mkCont(G.year);const add=[];contSlots(G.year,add);const rest=G.cal.slice(G.ci).concat(add);rest.forEach((s,i)=>s.o=i);rest.sort((a,b)=>a.d-b.d||a.o-b.o);G.cal=G.cal.slice(0,G.ci).concat(rest)}}
function cqOf(ta){const cb=G.cdb||{},d=ta.slice(0,4),p2=[];const cw=cb.v4&&cb.champId;
 if(cw&&!d.includes(cw))d.push(cw);else if(cw&&cb.vice&&!d.includes(cb.vice))d.push(cb.vice);
 if(cb.v4&&cb.vice&&!d.includes(cb.vice))p2.push(cb.vice);return{d,p2,sa:[],order:ta}}
function contQualNews(){const K=G.cont||{},u='USR';const inL=K.LIB&&(K.LIB.e.d.includes(u)||K.LIB.e.p2.includes(u)),inS=K.SUL&&K.SUL.e.d.includes(u);
 if(inL)news('Vamos à Libertadores!',K.LIB.e.d.includes(u)?'Vaga direta na fase de grupos da Libertadores. A América do Sul nos espera.':'Vaga na fase 2 da Libertadores: duas prévias até a fase de grupos.');
 else if(inS)news('Vamos à Sul-Americana!','Vaga direta na fase de grupos da Copa Sul-Americana.');
 return inL?'Libertadores':inS?'Sul-Americana':''}
let svSeq=0;
function saveZ(s,my){new Response(new Blob([s]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer().then(b=>{if(my!==svSeq)return;const z='TBZ'+b64(new Uint8Array(b));try{localStorage.setItem(KEY,z);saveSz=z.length;rawSz=s.length}catch(e){if(!saveWarn++)toast('Não consegui salvar: o navegador está sem espaço. Copie o código do jogo na aba Clube.')}}).catch(()=>savePlain())}
let rawSz=0;
async function unZ(t){const u=Uint8Array.from(atob(t.slice(3)),c=>c.charCodeAt(0));return await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).text()}
