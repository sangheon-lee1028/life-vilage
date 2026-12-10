/* ===== 성직 루트 장면 (27-clergy.js): 목사·승려는 차분하게, 사이비는 서늘하게 ===== */
const ROBE={hair:'#f3c9a0',shirt:'#8a8a7a',pants:'#8a8a7a',skin:'#f3c9a0',long:false};
const CLERIC={hair:'#2b1d14',shirt:'#1e1e24',pants:'#1e1e24',skin:'#f3c9a0',long:false};
const WHITE={hair:'#2b1d14',shirt:'#f2f2f2',pants:'#f2f2f2',skin:'#f3c9a0',long:false};
SC.seminary=t=>{classBg(t);R(60,12,72,34,'#6a5a46');R(64,16,64,26,'#2f4a3a');R(92,18,8,18,'#fff');R(88,24,16,5,'#fff');R(70,40,52,2,'#fff6');
  for(let i=0;i<3;i++){R(14+i*60,80,44,4,'#a8784a');R(18+i*60,84,3,12,'#7a5a3a');R(54+i*60,84,3,12,'#7a5a3a');R(22+i*60,72,18,8,'#fff');R(24+i*60,74,14,1,'#999')}
  char(36,94,{pose:'sit',t,mood:1,l:{me:true,shirt:'#4a5a8a',pants:'#2d3148'}});char(96,94,{pose:'sit',t:t+.4,l:FR[0]});char(156,94,{pose:'sit',dir:-1,t:t+.8,l:FR[1]});char(96,60,{pose:'stand',t,l:{hair:'#8a8a8a',shirt:'#3a3a44',pants:'#2d3148',skin:'#e8b88c',long:false}})};
SC.pulpit=t=>{R(0,0,W,108,'#efe4cf');R(0,70,W,38,'#8a6a42');R(60,8,72,44,'#cfe0f2');R(88,12,16,36,'#fff');R(82,22,28,8,'#fff');cx.globalAlpha=.25;R(40,0,112,80,'#fff3b0');cx.globalAlpha=1;
  R(76,50,40,22,'#6a4a2a');R(72,48,48,5,'#8a5a3a');R(88,42,16,8,'#fff');char(96,54,{pose:'stand',t:t*.8,l:{me:true,shirt:'#1e1e24',pants:'#1e1e24'},mood:1});
  for(let r=0;r<3;r++)for(let i=0;i<4;i++)char(18+i*20+(i>1?40:0),84+r*8,{pose:'sit',t:t+i*.3+r,l:FR[(i+r)%3],dir:i>1?-1:1});if(Math.sin(t*3)>0)star(96,30,'#fff2b0')};
SC.ordination=t=>{R(0,0,W,108,'#e8dcc4');R(0,72,W,36,'#8a6a42');R(60,8,72,40,'#cfe0f2');R(88,12,16,32,'#fff');R(82,20,28,7,'#fff');cx.globalAlpha=.3;R(40,0,112,80,'#fff3b0');cx.globalAlpha=1;
  char(96,98,{pose:'sit',t:t*.3,mood:1,l:{me:true,shirt:'#1e1e24',pants:'#1e1e24'}});for(let i=0;i<4;i++)char(60+i*24,92,{pose:'stand',t:t+i*.3,l:{hair:i%2?'#d8d8d8':'#8a8a8a',shirt:'#1e1e24',pants:'#1e1e24',skin:'#e8b88c',long:false},dir:i<2?1:-1});
  for(let i=0;i<5;i++)char(14+i*40,104,{pose:'stand',t:t+i,l:FR[i%3]});heart(96,60-((t*8)%12),'#ffe9a0')};
SC.cultrecruit=t=>{R(0,0,W,56,'#a8d4ee');R(0,56,W,52,'#8a8a92');R(0,56,W,4,'#aaa');R(10,20,60,36,'#c8b8a0');for(let i=0;i<3;i++)R(16+i*18,28,10,12,'#9fd3f2');R(120,26,50,28,'#d8d0c0');
  char(70,100,{pose:'sad',t,mood:-1});for(let i=0;i<3;i++)char(100+i*20,102,{pose:'stand',dir:-1,t:t+i*.4,l:{...WHITE,hair:['#2b1d14','#3b2a1e','#5a3a22'][i],long:i===1},mood:1});
  for(let i=0;i<3;i++)heart(104+i*18,70-((t*8+i*5)%12),'#ffd0e0');R(150,40,22,26,'#fff');R(154,44,14,2,'#e0a02d');R(154,50,10,2,'#888');cx.globalAlpha=.12;R(0,0,W,108,'#6a4a8a');cx.globalAlpha=1};
SC.cultsermon=t=>{R(0,0,W,108,'#14101c');R(0,76,W,32,'#241c30');R(40,10,112,30,'#2a2238');R(44,14,104,22,'#f6f0e0');R(70,18,52,14,'#e0a02d');R(88,20,16,10,'#fff');cx.globalAlpha=.3;R(30,10,132,70,'#e0a02d');cx.globalAlpha=1;
  R(76,44,40,26,'#4a3a2a');R(72,42,48,5,'#6a5a3a');char(96,52,{pose:'cheer',t:t*.8,mood:-1,l:{...WHITE,me:true,shirt:'#f2f2f2',pants:'#f2f2f2'}});
  for(let r=0;r<3;r++)for(let i=0;i<7;i++)char(14+i*26,84+r*8,{pose:'sit',t:t+i*.3+r*.2,l:{...WHITE,hair:['#2b1d14','#3b2a1e','#151517'][(i+r)%3],long:(i+r)%3===1},dir:1});cx.globalAlpha=.22;R(0,0,W,108,'#0a0610');cx.globalAlpha=1};
SC.monkenter=t=>{R(0,0,W,56,'#a8d4ee');tri(30,58,38,'#5a7a5a');tri(160,58,32,'#4f6f4f');R(0,56,W,52,'#c8b898');R(50,22,92,32,'#8a3a2a');R(44,18,104,6,'#4a4a52');R(58,28,76,24,'#b8503a');R(88,34,16,20,'#4a2c1a');
  for(let i=0;i<5;i++){R(54+i*22,28,6,7,['#e24a4a','#ffd34d','#4a8ae2','#6cc08b','#e06aa8'][i]);R(56+i*22,35,2,3,'#c9962b')}
  char(96,98,{pose:'sit',t:t*.3,mood:1,l:{me:true,hair:'#f3c9a0',shirt:'#8a8a7a',pants:'#8a8a7a'}});char(66,100,{pose:'stand',t,l:{...ROBE,hair:'#e8b88c',skin:'#e8b88c'},dir:1});char(126,100,{pose:'stand',dir:-1,t:t+.4,l:{...ROBE,hair:'#e8b88c',skin:'#e8b88c'}});for(let i=0;i<3;i++)R(40+i*50,76-((t*4+i*5)%8),1,2,'#fff');if(Math.sin(t*3)>0)star(96,70,'#fff2c0')};
SC.zenhall=t=>{R(0,0,W,108,'#2a241c');R(0,70,W,38,'#6a5a46');R(20,12,152,50,'#3a3228');for(let i=0;i<5;i++)R(28+i*28,20,10,36,'#4a4036');R(80,8,32,16,'#c9a070');R(86,12,20,8,'#e8d8a8');
  for(let r=0;r<2;r++)for(let i=0;i<5;i++){const me=(r===1&&i===2);char(28+i*34,84+r*14,{pose:'sit',t:t*.2+i*.3,mood:me?1:0,l:me?{me:true,hair:'#f3c9a0',shirt:'#8a8a7a',pants:'#8a8a7a'}:{...ROBE,hair:'#e8b88c',skin:'#e8b88c'},dir:1})}
  cx.globalAlpha=.2;R(0,0,W,108,'#ffcf70');cx.globalAlpha=1;for(let i=0;i<3;i++)R(40+i*50,50-((t*3+i*5)%10),1,3,'rgba(255,255,255,.6)')};
Object.assign(SNAME,{seminary:'🎓 신학 강의',pulpit:'✝️ 강단',ordination:'🕊️ 안수식',cultrecruit:'🌑 낯선 초대',cultsermon:'🌑 새빛 구원회',monkenter:'🛕 출가',zenhall:'🧘 선방'});
