/* ===== 결정 버튼 장면: 휴학 · 폐업·확장 · 상담 · 봉사 · 면허·차·집 (16-decisions.js 가 사용) ===== */
const doc={hair:'#2b2b2b',shirt:'#ffffff',pants:'#e8f0f8',skin:'#f3c9a0',long:false};
const carAt=(x,y,c,t)=>{R(x,y,34,8,c);R(x+7,y-6,18,7,c);R(x+9,y-5,6,5,'#cfe6f5');R(x+17,y-5,6,5,'#cfe6f5');R(x+3,y+7,7,5,'#222');R(x+24,y+7,7,5,'#222');R(x+30,y+2,3,3,'#ffe066')};

SC.leaveform=t=>{R(0,0,W,70,'#e8e4d4');R(0,70,W,38,'#9a8a6a');R(14,10,50,36,'#8ec9ee');R(130,12,44,26,'#fff');R(134,16,36,3,'#3a6ac8');R(134,22,28,2,'#888');R(134,28,32,2,'#888');
  R(50,64,92,8,'#8a5a2b');R(56,72,5,24,'#6f4720');R(132,72,5,24,'#6f4720');R(82,54,26,10,'#fffdf4');R(86,56,18,1,'#888');R(86,59,14,1,'#888');R(110,52,6,12,'#2d4a8a');
  char(70,98,{pose:'stand',t,mood:0});char(122,98,{pose:'stand',dir:-1,t:t+.4,l:{hair:'#5a4a3a',shirt:'#7a6a9a',pants:'#3a3a3a',skin:'#f3c9a0',long:!S.male}});if(Math.sin(t*3)>0){R(92,42,10,10,'#ffe066');R(94,52,6,3,'#999')}};
SC.bizclose=t=>{R(0,0,W,70,'#d8d0c4');R(0,70,W,38,'#8a8078');R(20,10,70,16,'#c33');R(26,13,58,10,'#fff');R(30,30,60,40,'#9fd3f2');R(30,30,60,40,'#9fb8c8');R(100,24,60,46,'#6a6a72');R(110,44,40,26,'#4a4a52');
  const sw=Math.round(Math.sin(t*3)*1);R(116+sw,8,22,10,'#fffdf4');R(118+sw,10,18,2,'#d33');R(118+sw,14,12,1,'#888');
  char(60,100,{pose:'sad',t,mood:-1});R(78,84,16,12,'#c9a070');R(78,84,16,3,'#a8804a');R(82,80,6,5,'#3f8f4a');for(let i=0;i<3;i++)R(104+i*14,86,10,8,'#c9a070');if(Math.sin(t*5)>.4)R(66,70,1,5,'#8fd0f5')};
SC.bizopen=t=>{R(0,0,W,52,'#a8d4ee');R(20,16,70,38,'#e8dcc0');R(100,16,70,38,'#f2c94c');for(let i=0;i<2;i++){R(24+i*80,22,62,10,['#e24a4a','#2d8f4a'][i]);R(30+i*80,25,50,4,'#fff')}R(0,52,W,56,'#b8a888');
  R(40,6,112,6,'#e24a4a');R(60,2,72,10,'#ffe066');R(66,5,60,4,'#e24a4a');for(let i=0;i<6;i++){R(10+i*30,28+(i%2)*4,6,6,['#e24a4a','#ffe066','#4a8ae2'][i%3])}
  char(60,100,{pose:'cheer',t:t*1.4,mood:1});char(96,102,{pose:'cheer',t:t*1.4+.4,l:FR[0]});char(132,100,{pose:'cheer',dir:-1,t:t*1.4+.8,l:FR[1]});R(80,70,2,26,'#ccc');R(76,66,28,6,'#e24a4a');confetti(t,14)};
SC.counseling=t=>{R(0,0,W,70,'#f0e8dc');R(0,70,W,38,'#b8a080');R(14,12,40,32,'#cfe6f5');R(130,10,40,34,'#e8dcc8');R(134,14,32,26,'#6cc08b');R(142,18,16,18,'#3f8f4a');
  R(60,72,14,18,'#8a6a3e');R(120,72,14,18,'#8a6a3e');R(60,68,14,6,'#a8804a');R(120,68,14,6,'#a8804a');R(88,76,20,8,'#fff');R(90,78,16,1,'#999');R(96,70,8,6,'#cfe6f5');
  char(70,98,{pose:'sit',t,mood:-1});char(130,98,{pose:'sit',dir:-1,t:t+.5,l:{hair:'#5a4a3a',shirt:'#8a9ab8',pants:'#3a3a3a',skin:'#f3c9a0',long:true}});cx.globalAlpha=.2;R(40,30,110,60,'#ffe9a0');cx.globalAlpha=1;if(Math.sin(t*3)>0)heart(98,52,'#ff9ab0')};
SC.clinic=t=>{R(0,0,W,70,'#f0f6fa');R(0,70,W,38,'#c8d8e0');R(14,10,50,30,'#dfe8ee');R(18,14,42,6,'#6cc08b');R(130,12,40,34,'#fff');R(146,16,8,22,'#6cc08b');R(138,24,24,6,'#6cc08b');
  R(60,66,70,8,'#8a929a');R(66,74,4,22,'#6a727a');R(122,74,4,22,'#6a727a');R(84,56,22,10,'#fff');R(88,58,14,1,'#999');R(88,61,10,1,'#999');R(110,50,6,14,'#6cc08b');
  char(70,100,{pose:'sit',t,mood:-1});char(132,100,{pose:'sit',dir:-1,t:t+.4,l:doc});if(Math.sin(t*3)>.4){R(90,44,10,10,'#ffe066');R(92,54,6,3,'#999')}};
SC.heartfelt=t=>{R(0,0,W,72,'#f6ecd8');R(0,72,W,36,'#b88a5a');R(14,12,44,34,'#7a5a3a');R(17,15,38,28,'#ffe9a0');R(130,14,40,28,'#fff');R(134,18,32,3,'#e24a4a');
  R(50,76,92,5,'#a8784a');R(56,81,4,16,'#7a5a3a');R(132,81,4,16,'#7a5a3a');R(80,66,12,10,'#fff');R(82,64,8,3,'#e24a4a');steam(84,62,t,2);R(104,66,12,10,'#fff');R(106,64,8,3,'#8a5a2b');steam(108,62,t,2);
  char(66,98,{pose:'sit',t,mood:-1});char(124,98,{pose:'sit',dir:-1,t:t+.5,l:MOMS,mood:1});heart(92,50-((t*8)%10),'#ff9ab0');heart(100,46-((t*8+4)%10),'#e85a7a');if(Math.sin(t*4)>.5)R(70,74,1,4,'#8fd0f5')};
SC.volunteer=t=>{R(0,0,W,50,'#a8dcf8');sun(150,8,14,t);R(0,50,W,58,'#b8c8a0');R(20,28,80,30,'#e8dcc0');R(16,24,88,6,'#a85a4a');R(120,30,60,28,'#fff');R(124,34,52,6,'#6cc08b');
  R(30,76,100,4,'#a8784a');R(36,80,3,16,'#7a5a3a');R(122,80,3,16,'#7a5a3a');for(let i=0;i<5;i++){R(40+i*18,66,12,10,'#fff');R(42+i*18,64,8,3,['#e24a4a','#e8a040','#6cc08b'][i%3]);steam(44+i*18,62,t,1)}
  char(50,100,{pose:'stand',t,mood:1,l:{me:true,shirt:'#6cc08b',pants:'#3a4256'}});char(100,102,{pose:'stand',t:t+.4,l:{hair:'#d8d8d8',shirt:'#c9a070',pants:'#4a4a52',skin:'#e8b88c',long:true},mood:1});char(150,102,{pose:'stand',dir:-1,t:t+.8,l:{hair:'#cfcfcf',shirt:'#7a8aa8',pants:'#3a3a3a',skin:'#e8b88c',long:false},mood:1});heart(100,66,'#ff9ab0');heart(110,60,'#e85a7a')};
SC.newpath=t=>{R(0,0,W,52,'#ff9a5a');R(0,26,W,14,'#ffc070');R(0,40,W,12,'#ffe0a0');sun(86,34,26,t);tri(30,58,28,'#4a5a4a');tri(160,58,34,'#3a4a3a');R(0,52,W,56,'#6a6a5a');
  R(50,52,92,56,'#8a8a78');for(let i=0;i<6;i++)R(94+i*2,56+i*9,Math.max(2,10-i),4,'#d8d4c0');const x=96+Math.sin(t*.4)*4;char(x,98,{pose:'walk',t:t*.6,mood:1});
  for(let i=0;i<3;i++)R(((i*61+t*8)%W),14+(i*13)%20,1,1,'#fff');if(Math.sin(t*3)>0)star(88,44,'#fff2c0')};
SC.driving=t=>{R(0,0,W,52,'#a8dcf8');sun(160,10,14,t);R(0,52,W,56,'#8a8a92');for(let i=0;i<8;i++)R(i*28-((t*30)%28),80,16,2,'#fff');R(0,52,W,3,'#aaa');
  for(let i=0;i<4;i++){R(30+i*40,70,6,10,'#e24a4a');R(31+i*40,72,4,2,'#fff')}R(150,40,24,12,'#2d8f4a');R(152,43,20,4,'#fff');
  const x=((t*34)%260)-40;carAt(x,84,'#4a8ae2',t);R(x+14,76,3,3,'#f3c9a0');R(x+16,74,5,3,'#2b1d14');char(176,104,{pose:'stand',dir:-1,t,l:BOSS,mood:0});R(166,70,14,10,'#ffe066');R(168,72,10,2,'#333')};
SC.newcar=t=>{R(0,0,W,50,'#9fd7f5');sun(150,8,14,t);R(0,50,W,58,'#8a8a92');R(0,50,W,3,'#aaa');for(let i=0;i<6;i++)R(i*34-((t*20)%34),90,18,2,'#fff');tri(30,52,24,'#5a9a5a');
  carAt(64,80,'#e24a4a',t);R(70,72,4,2,'#2b1d14');char(60,106,{pose:'cheer',t:t*1.5,mood:1});char(130,104,{pose:'cheer',dir:-1,t:t*1.5+.4,l:FR[0]});char(150,106,{pose:'cheer',dir:-1,t:t*1.5+.8,l:FR[1]});
  R(106,80,2,12,'#ffe066');R(110,76,8,6,'#ffe066');star(70,56);for(let i=0;i<4;i++)heart(20+i*40,40-((t*10+i*5)%20),'#ff9ab0')};
SC.jeonse=t=>{R(0,0,W,50,'#a8d4ee');R(130,6,14,14,'#ffe066');R(14,16,80,34,'#b5a090');for(let i=0;i<5;i++)for(let j=0;j<2;j++)R(20+i*15,22+j*14,8,8,'#cfe6f5');R(100,16,70,34,'#c8b098');for(let i=0;i<4;i++)for(let j=0;j<2;j++)R(106+i*16,22+j*14,8,8,'#cfe6f5');
  R(0,50,W,58,'#b8b098');R(60,56,70,30,'#c9a070');R(64,60,24,26,'#6f4720');R(100,66,22,2,'#ffe066');R(70,50,50,6,'#c33');R(78,52,34,2,'#fff');
  char(76,104,{pose:'cheer',t:t*1.4,mood:1});R(82,88,5,3,'#e0b24a');R(84,87,2,1,'#ffe066');char(130,104,{pose:'stand',dir:-1,t:t+.5,l:MOMS,mood:1});char(150,104,{pose:'stand',dir:-1,t:t+.9,l:DADS,mood:1});heart(138,66-((t*10)%12),'#ff9ab0');if(Math.sin(t*5)>0)star(92,84,'#ffe066');confetti(t,8)};
Object.assign(SNAME,{leaveform:'⏸️ 휴학 신청',bizclose:'🔒 폐업',bizopen:'🏬 분점 오픈',counseling:'🩺 심리 상담',clinic:'🏥 진료',heartfelt:'🗣️ 털어놓기',volunteer:'🤲 봉사활동',newpath:'🕊️ 새로운 길',driving:'🪪 운전 연수',newcar:'🚗 내 차',jeonse:'🏢 내 집 마련'});
