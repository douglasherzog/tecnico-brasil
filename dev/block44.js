/* ---------- v4.4: saída de bola no meio-campo e intervalo no vestiário ---------- */
function lvKoLay(s){const lay={},sl=FORM[G.tac.f].s,os=FORM[M.of||'4-4-2'].s;
 sl.forEach(([pos,x,y],i)=>{if(M.xi[i]===null)return;lay['u'+i]={x:i?Math.min(x*.85,46):x,y,v:22}});
 os.forEach(([pos,x,y],i)=>{if(i>=M.oxi.length)return;lay['o'+i]={x:i?Math.max(100-x*.85,54):100-x,y:100-y,v:22}});
 for(const k in lay){const L=lay[k],dx=(L.x-50)*1.05,dy=(L.y-50)*.68,dm=Math.hypot(dx,dy)||1;if(dm<10.5){const f=10.5/dm;L.x=50+dx*f/1.05;L.y=50+dy*f/.68;L.x=k[0]==='u'?Math.min(L.x,49):Math.max(L.x,51)}}
 const kick=scOut(s).filter(x=>x.p.pos==='ATA'||x.p.pos==='MEI').sort((a,b)=>(a.p.pos==='ATA'?0:1)-(b.p.pos==='ATA'?0:1)).slice(0,2);
 if(kick[0])lay[scK(s,kick[0].i)]={x:s==='u'?49.3:50.7,y:50.4,v:22};if(kick[1])lay[scK(s,kick[1].i)]={x:s==='u'?48.2:51.8,y:44,v:22};return{lay,k1:kick[0],k2:kick[1]}}
function lvKickoff(s,txt){if(!M)return[];const{lay,k1,k2}=lvKoLay(s);if(!k1)return[];const kk=scK(s,k1.i),rc=k2||scPick(s,['VOL','MEI'],[k1]);
 const bs=[{x:50,y:50,jump:1,d:1.2,lay,s,txt:txt||null},{x:50,y:50,d:.7,wh:1,who:kk,s}];
 if(rc)bs.push({s,i:rc.i,pass:1,d:.55,by:kk,txt:`${lvN(k1)} dá a saída de bola para ${lvN(rc)}.`});bs.push({lay:null,d:.05});return bs}
function lvTunnel(){if(!M||!M.pp)return;const lay={};for(const k in M.pp)lay[k]={x:50+rnd(-3,3),y:-8-rnd(0,3),v:7+rnd(0,2)};M.q=[];M.icar=null;M.gate=null;
 M.q.push({x:50,y:50,d:9999,lay,refT:{x:50,y:-9},txt:'Fim do primeiro tempo. Os times vão para o vestiário.'})}
function lvSecond(){if(!M)return;M.hold=0;if(!M.pp)return;M.q=[];M.lay=null;M.refT=null;M.flip=1;lvQ(lvKickoff(M.ko1==='u'?'o':'u','Os times voltam do vestiário para o segundo tempo.'))}
function lvGoalOut(s,name,lines,fast){lvGoalOut2(s,name,lines,fast);if(!fast&&M.pp)lvQ(lvKickoff(scT(s)))}
