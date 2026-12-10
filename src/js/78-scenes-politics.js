/* ===== 정치 루트 장면 (18-politics.js 가 사용). 가상의 정당·기호만 쓴다 ===== */
const flag=(x,y,c,t)=>{R(x,y,1,22,'#ccc');R(x+1,y+Math.round(Math.sin(t*3)*1),12,8,c);R(x+1,y+2+Math.round(Math.sin(t*3)*1),12,2,'#fff')};
const POLC=['#2d6ae0','#e0a02d','#3f9b6a'];
SC.campaign=t=>{R(0,0,W,52,'#a8dcf8');sun(150,8,14,t);R(0,52,W,56,'#8a8a92');R(0,52,W,4,'#aaa');R(10,16,70,36,'#c8b8a0');for(let i=0;i<3;i++)R(16+i*22,24,14,12,'#9fd3f2');
  R(110,22,70,22,POLC[0]);R(114,26,62,14,'#fff');R(120,29,22,8,POLC[0]);R(146,29,24,3,'#888');R(146,34,18,3,'#888');
  R(80,74,36,8,'#8a5a2b');R(84,82,3,16,'#6f4720');R(108,82,3,16,'#6f4720');char(98,74,{pose:'cheer',t:t*1.2,mood:1,l:{me:true,shirt:'#2d6ae0',pants:'#2d3148',tie:false}});R(96,58,6,2,'#555');R(100,55,1,5,'#555');
  for(let i=0;i<5;i++){const x=18+i*30+(i>2?30:0);char(x,104,{pose:i%2?'cheer':'stand',t:t*1.3+i*.3,l:FR[i%3]});flag(x+4,70,POLC[i%3],t+i)}for(let i=0;i<3;i++)heart(60+i*30,50-((t*8+i*7)%14),'#ff9ab0')};
SC.assembly=t=>{R(0,0,W,108,'#c9bda4');R(0,70,W,38,'#7a6a52');R(40,8,112,28,'#6a5a46');R(44,12,104,20,'#e8e0cc');R(86,16,20,12,'#2d4a8a');R(90,18,12,8,'#fff');
  for(let r=0;r<3;r++)for(let i=0;i<7;i++){R(18+i*22,50+r*10,16,6,'#8a5a2b');R(20+i*22,46+r*10,12,4,'#a8804a')}
  R(80,44,34,6,'#5a4a36');char(96,44,{pose:'stand',t,l:BOSS});for(let r=0;r<2;r++)for(let i=0;i<4;i++)char(30+i*40,88+r*14,{pose:'sit',t:t+i*.3+r,l:i===1&&r===1?{me:true,shirt:'#2d3148',pants:'#2d3148',tie:true}:[BOSS,FR[0],FR[1],FR[2]][(i+r)%4]});
  if(Math.sin(t*3)>0)star(96,38,'#ffe066')};
SC.debate=t=>{R(0,0,W,108,'#14182e');for(let i=0;i<6;i++){cx.globalAlpha=.2;R(10+i*32,0,14,62,['#2d6ae0','#e0a02d','#fff'][i%3]);cx.globalAlpha=1}R(0,72,W,36,'#2a2e48');R(40,14,112,34,'#2d4a8a');R(44,18,104,26,'#e8f0ff');R(60,24,30,3,'#d33');R(60,30,50,2,'#555');R(60,35,40,2,'#555');
  for(let i=0;i<2;i++){const x=44+i*74;R(x,66,38,26,'#6a4a2a');R(x,62,38,6,'#8a6a3a');R(x+14,58,10,4,'#222')}
  char(63,88,{pose:'stand',t,mood:1,l:{me:true,shirt:'#e8ecf4',pants:'#2d3148',tie:true}});char(137,88,{pose:'stand',dir:-1,t:t+.5,l:{...BOSS,hair:'#6a6a6a'}});R(30,40,10,18,'#222');R(32,34,6,6,'#d33');R(152,40,10,18,'#222');R(154,34,6,6,'#d33');if(Math.sin(t*5)>.4)exclaim(96,44)};
SC.electionnight=t=>{const win=S.lastElection==='win';R(0,0,W,108,'#101428');R(20,10,152,46,'#0a0e20');R(24,14,144,38,'#161c38');
  for(let i=0;i<3;i++){const c=POLC[i],w=Math.round((i===0?(win?100:46):(i===1?(win?58:96):30))*(0.9+Math.sin(t*2+i)*.04));R(30,20+i*11,w,7,c);R(130,20+i*11,2,7,'#fff')}
  R(0,76,W,32,'#2a2e48');for(let i=0;i<10;i++)R(((i*47+t*20)%W),((t*18+i*13)%70),2,2,win?['#ffe066','#ff6a8a','#6ad0ff'][i%3]:'#445');
  if(win){char(70,100,{pose:'cheer',t:t*1.6,mood:1});for(let i=0;i<4;i++)char(110+i*18,104,{pose:'cheer',t:t*1.5+i*.4,l:FR[i%3]});confetti(t,14)}
  else{char(80,100,{pose:'sad',t,mood:-1});char(124,102,{pose:'stand',t:t+.4,l:FR[0],mood:-1});char(146,102,{pose:'stand',t:t+.8,l:FR[1],mood:-1});if(Math.sin(t*4)>.5)R(84,76,1,5,'#8fd0f5')}};
SC.partyroom=t=>{R(0,0,W,70,'#e8e0d0');R(0,70,W,38,'#8a7a6a');R(30,10,132,24,POLC[0]);R(34,14,124,16,'#fff');R(40,18,26,8,POLC[0]);R(72,18,70,3,'#888');R(72,24,48,3,'#888');
  R(40,60,112,8,'#6a4a2a');R(46,68,5,24,'#4a2c1a');R(142,68,5,24,'#4a2c1a');for(let i=0;i<4;i++){R(56+i*22,54,16,8,'#fff');R(58+i*22,56,12,1,'#999')}
  char(60,92,{pose:'sit',t,l:{me:true,shirt:'#2d6ae0',pants:'#2d3148'},mood:1});for(let i=0;i<3;i++)char(92+i*24,92,{pose:'sit',t:t+i*.4,dir:-1,l:[BOSS,FR[0],FR[1]][i]});flag(20,60,POLC[0],t);flag(168,60,POLC[0],t+1);if(Math.sin(t*3)>0)star(60,52,'#ffe066')};
Object.assign(SNAME,{campaign:'📣 선거 유세',assembly:'🏛️ 의회',debate:'🎙️ 토론',electionnight:'🗳️ 개표 방송',partyroom:'🧾 당 사무실'});
