/* ===== 구간별 이벤트 장면: 고등학생 · 대학생 (12-events-hs-univ.js 가 사용) ===== */
const GOWN={hair:'#2b1d14',shirt:'#1a1a2e',pants:'#1a1a2e',skin:'#f3c9a0',long:false};
const GOWNF={hair:'#3b2a1e',shirt:'#1a1a2e',pants:'#1a1a2e',skin:'#f6d2b0',long:true};
const PROF={hair:'#8a8a8a',shirt:'#6a5a4a',pants:'#3a3a3a',skin:'#e8b88c',long:false};
const gap=(x,y,t)=>{R(x,y,10,2,'#1a1a2e');R(x+2,y-3,6,3,'#1a1a2e');R(x+8,y+2,1,4+Math.round(Math.sin(t*4)),'#ffe066')};
const petals=(t,n=18)=>{for(let i=0;i<n;i++)R(((i*43+t*14)%196)-2,((t*16+i*23)%104),2,2,i%2?'#ffc0d0':'#fff0f4')};
const board=(x,y,w,h)=>{R(x-2,y-2,w+4,h+4,'#8a6a3e');R(x,y,w,h,'#2f5a46')};

/* ---------- 고등학생 ---------- */
SC.nightstudy=t=>{R(0,0,W,108,'#1a2038');R(0,76,W,32,'#6a5a46');R(10,10,40,30,'#0e1428');for(let i=0;i<10;i++)R(12+(i*7)%36,12+(i*11)%26,1,1,'#fff');
  board(90,10,92,34);R(96,16,50,2,'#fff');R(96,22,36,2,'#fff');R(96,28,60,2,'#ffe066');
  for(let i=0;i<3;i++){R(14+i*60,80,40,4,'#a8784a');R(18+i*60,84,3,12,'#7a5a3a');R(50+i*60,84,3,12,'#7a5a3a')}
  cx.globalAlpha=.16;R(0,40,W,40,'#e8f0ff');cx.globalAlpha=1;
  char(34,98,{pose:'sit',t,l:FR[0]});char(95,98,{pose:'sit',t:t*.6,mood:-1});char(155,98,{pose:'sit',dir:-1,t:t+.5,l:FR[2]});zee(104,60);R(88,74,20,6,'#fff');wallClock(10,44,t*2)};
SC.mockexam=t=>{classBg(t);R(60,30,72,50,'#fffdf4');R(60,30,72,6,'#5a8de0');for(let i=0;i<5;i++){R(66,42+i*7,Math.round(30+Math.sin(i*3)*10),2,'#888');R(110,42+i*7,16,3,i%2?'#e24a4a':'#3f9b6a')}R(100,70,26,8,'#e24a4a');R(106,72,14,4,'#fff');
  char(40,100,{pose:'stand',t,mood:-1});char(150,100,{pose:'cheer',t:t*1.6,dir:-1,l:FR[1]});sweat(48,70,t);R(100,18,12,12,'#fff');R(103,21,6,6,'#e24a4a')};
SC.counsel=t=>{R(0,0,W,70,'#e8dcc0');R(0,70,W,38,'#9a7a5a');R(14,10,40,32,'#8a6a3e');R(16,12,36,28,'#9fd3f2');R(130,12,40,34,'#6a4a2a');for(let i=0;i<6;i++)R(133+i*6,16,5,26,['#c55','#5a8de0','#e0b24a','#6cc08b','#a378d8','#e06aa8'][i]);
  R(60,66,76,6,'#8a5a2b');R(66,72,4,24,'#6f4720');R(126,72,4,24,'#6f4720');R(84,58,20,8,'#fff');R(88,60,12,1,'#999');R(88,62,8,1,'#999');
  char(70,102,{pose:'sit',t,mood:1});char(128,102,{pose:'sit',dir:-1,t:t+.5,l:{hair:'#5a4a3a',shirt:'#7a6a9a',pants:'#3a3a3a',skin:'#f3c9a0',long:!S.male}});if(Math.sin(t*3)>0){R(96,40,10,10,'#ffe066');R(98,50,6,3,'#999')}};
SC.skipclass=t=>{R(0,0,W,60,'#8fd0f5');R(0,30,W,14,'#bfe6fa');for(let i=0;i<3;i++){R(((i*60+t*6)%240)-30,10+i*10,34,8,'#fff');R(((i*60+t*6)%240)-20,6+i*10,22,6,'#fff')}
  R(0,60,W,48,'#9a9a9a');R(0,60,W,3,'#777');R(0,30,3,40,'#aaa');for(let i=0;i<30;i++)R(i*7,30,1,34,'#999');R(0,30,W,2,'#aaa');R(150,66,20,20,'#bbb');
  char(70,100,{pose:'stand',t,mood:0});R(60,70,2,10,'#fff');cx.globalAlpha=.3;R(0,0,W,108,'#ffe9a0');cx.globalAlpha=1;for(let i=0;i<4;i++)R(((i*47+t*22)%200),50+(i*13)%30,6,1,'#fff')};
SC.fieldtrip=t=>{R(0,0,W,58,'#8fd0f5');sun(150,8,14,t);tri(40,60,36,'#6a9a6a');tri(120,60,44,'#4f8a5a');tri(170,60,30,'#5a9a6a');R(0,58,W,50,'#5a8a5a');R(0,70,W,38,'#8a8a92');
  const x=((t*30)%260)-60;R(x,56,70,22,'#f2c94c');R(x+2,58,66,10,'#cfe6f5');for(let i=0;i<6;i++)R(x+4+i*10,60,6,6,i%2?'#9fd3f2':'#e8f4ff');R(x+8,76,10,6,'#222');R(x+48,76,10,6,'#222');R(x,70,70,2,'#c9962b');
  for(let i=0;i<3;i++)R(x+12+i*18,52-Math.round(Math.abs(Math.sin(t*5+i))*3),5,5,['#f3c9a0','#e8b88c','#f6d2b0'][i]);if(Math.sin(t*4)>0){R(x+30,44,4,4,'#e24a4a');R(x+34,40,4,4,'#ffe066')}};
SC.academy=t=>{R(0,0,W,108,'#10142a');for(let i=0;i<30;i++)R((i*37)%190,(i*13)%40,1,1,'#9ab');R(0,74,W,34,'#2a2a34');R(0,74,W,4,'#444');
  R(100,18,70,56,'#3a4466');for(let r=0;r<4;r++)for(let c=0;c<5;c++)R(106+c*12,24+r*12,8,8,Math.sin(r*5+c+Math.floor(t))>-.3?'#ffe9a0':'#3a4466');R(110,10,52,8,'#e24a4a');R(114,12,44,4,'#fff');
  R(40,40,2,34,'#555');R(34,38,14,3,'#ffe9a0');cx.globalAlpha=.15;R(30,40,24,34,'#ffe9a0');cx.globalAlpha=1;
  const x=((t*16)%220)-20;char(x,98,{pose:'walk',t,mood:-1});R(x+6,84,8,10,'#2a5fa8');for(let i=0;i<3;i++)char(110+i*20,102,{pose:'stand',t:t+i,l:FR[i],dir:-1})};
SC.record=t=>{R(0,0,W,70,'#f4f0e0');R(0,70,W,38,'#c9b890');R(30,16,132,50,'#fffdf4');R(30,16,132,6,'#5a8de0');for(let i=0;i<6;i++){R(38,28+i*6,Math.round(80+Math.sin(i*2)*20),2,'#999');R(140,28+i*6,16,3,'#6cc08b')}R(130,10,28,12,'#e24a4a');R(134,13,20,6,'#fff');
  R(50,74,90,4,'#a8784a');R(56,78,3,16,'#7a5a3a');R(132,78,3,16,'#7a5a3a');char(96,96,{pose:'sit',t,mood:1});R(106,68,10,10,'#fff');R(108,70,6,2,'#d33');if(Math.sin(t*3)>0)star(80,56)};
SC.techlab=t=>{shopBg(t);R(60,70,80,6,'#8a8f98');R(66,76,4,20,'#555');R(130,76,4,20,'#555');R(80,60,24,10,'#444');R(84,56,16,4,'#e24a4a');
  for(let i=0;i<4;i++)R(112+i*6,66,3,4,['#e24a4a','#ffe066','#4a8ae2','#6cc08b'][i]);if(Math.sin(t*10)>0){R(92,52,2,2,'#ffe066');R(96,50,2,2,'#fff')}
  char(70,100,{pose:'type',t,l:{me:true,shirt:'#2a5fa8',pants:'#333'}});char(120,100,{pose:'stand',t:t+.4,dir:-1,l:BOSS})};
SC.sportstrain=t=>{R(0,0,W,50,'#f4b8a0');R(0,30,W,16,'#f8d0b0');sun(150,16,14,t);R(0,50,W,58,'#c8a468');R(0,70,W,1,'#fff');R(0,92,W,1,'#fff');for(let i=0;i<5;i++)R(i*44-((t*30)%44),99,22,1,'#fff');
  const k=(t*36)%230;for(let i=0;i<3;i++)char(k-i*26,96+i*4,{pose:'run',t:t+i*.3,l:{hair:'#2b1d14',shirt:'#d33',pants:'#222',skin:'#e8b88c',long:false}});char(k+16,100,{pose:'run',t,mood:0});R(10,58,2,20,'#ccc');R(12,58,10,6,'#ffe066');sweat(k+18,76,t)};
SC.labclass=t=>{labBg(t);R(60,72,80,5,'#e8f0f4');R(66,77,4,18,'#8a929a');R(130,77,4,18,'#8a929a');
  for(let i=0;i<3;i++){R(78+i*18,62,8,10,['#6cc08b','#e24a4a','#4a8ae2'][i]);R(79+i*18,58,6,4,'#cfe6f5');R(80+i*18,52-((t*8+i*3)%6),1,2,'#fff')}
  char(70,100,{pose:'stand',t,l:{me:true,shirt:'#ffffff',pants:'#2d3148'}});char(130,100,{pose:'stand',t:t+.5,dir:-1,mood:-1,l:{hair:'#2b2b2b',shirt:'#fff',pants:'#2d3148',skin:'#f3c9a0',long:false}});sweat(138,74,t)};
SC.csatday=t=>{R(0,0,W,56,'#a8d4ee');R(0,40,W,16,'#c9e4f2');R(20,12,100,44,'#e8dcc0');for(let i=0;i<5;i++)R(28+i*18,22,10,14,'#9fd3f2');R(60,38,20,18,'#4a2c1a');R(14,6,112,6,'#a85a4a');R(150,8,26,36,'#e24a4a');R(152,10,22,8,'#fff');R(154,22,18,2,'#fff');R(154,28,14,2,'#fff');
  R(0,56,W,52,'#b8a888');R(0,56,W,3,'#8a7858');for(let i=0;i<5;i++)char(18+i*16,102,{pose:'cheer',t:t*1.5+i*.3,l:FR[i%3]});R(84,58,2,12,'#ffe066');R(110,56,60,6,'#e24a4a');
  char(122,100,{pose:'walk',t:t*.5,mood:-1});for(let i=0;i<3;i++)heart(160+i*6,70-((t*10+i*4)%12),'#ff9ab0')};
SC.csatdone=t=>{R(0,0,W,50,'#ff9a5a');R(0,26,W,14,'#ffc070');R(0,40,W,14,'#ffe0a0');sun(100,34,24,t);R(0,54,W,54,'#4a4a5a');tri(30,54,24,'#2a2a3a');tri(166,54,28,'#2a2a3a');
  char(96,98,{pose:'cheer',t:t*1.2,mood:1});for(let i=0;i<4;i++)char(40+i*30+(i>1?40:0),104,{pose:'cheer',t:t*1.4+i*.3,l:FR[i%3]});confetti(t,10);star(60,40,'#fff2c0')};
SC.hsgrad=t=>{R(0,0,W,52,'#a8d4ee');R(30,10,132,44,'#e8dcc0');R(20,6,152,6,'#a85a4a');for(let i=0;i<6;i++)R(38+i*20,20,10,14,'#9fd3f2');R(0,52,W,56,'#b8a888');R(60,18,72,10,'#fff');R(66,21,60,4,'#e24a4a');
  for(let i=0;i<6;i++){const f=i%2;char(30+i*26,102,{pose:'cheer',t:t*1.2+i*.4,l:{hair:['#2b1d14','#3b2a1e','#151517'][i%3],shirt:'#f2f2f2',pants:'#26325a',skin:'#f3c9a0',long:f===1}});R(26+i*26,82,8,4,['#e24a4a','#ffe066','#e06aa8'][i%3])}
  char(96,100,{pose:'cheer',t:t*1.6,mood:1});R(88,78,16,6,'#e06aa8');confetti(t,16)};

/* ---------- 대학생 ---------- */
SC.orientation=t=>{SC.campus(t);R(40,60,112,8,'#e24a4a');R(44,62,104,4,'#fff');for(let i=0;i<5;i++){const c=['#e24a4a','#4a8ae2','#ffe066','#6cc08b','#e06aa8'][i];R(26+i*28,40-Math.round(Math.abs(Math.sin(t*2+i))*2),10,14,c)}
  for(let i=0;i<4;i++)char(44+i*28,102,{pose:'stand',t:t+i*.3,l:FR[i%3],dir:i>1?-1:1});char(96,106,{pose:'cheer',t:t*1.4,mood:1});for(let i=0;i<2;i++)R(58+i*70,76,12,6,'#fff')};
SC.lecture=t=>{R(0,0,W,70,'#e8e4d4');R(0,70,W,38,'#7a6a52');board(30,8,132,36);R(36,14,60,2,'#fff');R(36,20,80,2,'#ffe066');R(36,26,50,2,'#fff');R(120,16,30,20,'#fff');R(124,22,22,2,'#d33');
  char(96,38,{pose:'stand',t,l:PROF});for(let r=0;r<2;r++)for(let i=0;i<5;i++){R(14+i*34,70+r*18,26,3,'#a8784a');char(26+i*34,84+r*18,{pose:'sit',t:t+i*.5+r,l:i===2&&r===1?undefined:FR[(i+r)%3],mood:i===2&&r===1?-1:undefined})}zee(88,66)};
SC.cram=t=>{libBg(t);R(0,0,W,108,'rgba(10,16,40,0)');cx.globalAlpha=.4;R(0,0,W,108,'#101840');cx.globalAlpha=1;R(40,74,112,4,'#a8784a');R(46,78,3,18,'#7a5a3a');R(144,78,3,18,'#7a5a3a');
  for(let i=0;i<4;i++){R(56+i*24,64-i%2*2,16,10,['#fff','#e8d090','#9fd3f2','#fff'][i]);R(60+i*24,66,8,1,'#999')}R(100,52,12,12,'#ffe9a0');cx.globalAlpha=.2;R(80,40,52,40,'#ffe9a0');cx.globalAlpha=1;
  char(96,96,{pose:'sit',t,mood:-1});sweat(104,72,t);zee(120,50);wallClock(150,12,t*2)};
SC.campuscafe=t=>{R(0,0,W,70,'#fbe9c8');R(0,70,W,38,'#c98a5a');R(10,8,172,12,'#6a8a5a');R(40,10,112,8,'#fff');R(40,24,112,4,'#8a6a3e');
  for(let i=0;i<4;i++){R(18+i*40,50,26,6,'#b0b6be');tray(20+i*40,40,'#9aa0a8')}for(let i=0;i<5;i++)char(30+i*34+((t*4+i*6)%6),102,{pose:'stand',t:t+i*.4,l:i===2?undefined:FR[i%3]});steam(50,34,t,3);steam(130,34,t,3)};
SC.mt=t=>{R(0,0,W,108,'#0e1430');for(let i=0;i<30;i++)R((i*41)%190,(i*17)%50,1,1,Math.sin(t*2+i)>0?'#fff':'#9ab');tri(30,70,34,'#1a2a1a');tri(160,70,30,'#1a2a1a');R(0,70,W,38,'#2a3a22');
  R(86,76,20,4,'#6a4a2a');for(let i=0;i<5;i++){const h=10+Math.round(Math.abs(Math.sin(t*6+i))*8);R(88+i*3,74-h,3,h,i%2?'#ffb02e':'#ff6a1a')}cx.globalAlpha=.25;R(56,44,80,40,'#ff9a30');cx.globalAlpha=1;
  for(let i=0;i<5;i++){const a=i/5*Math.PI*2;char(96+Math.cos(a)*40,92+Math.sin(a)*12,{pose:'sit',t:t+i*.5,l:i===0?undefined:FR[i%3],dir:Math.cos(a)>0?-1:1,mood:1})}
  for(let i=0;i<4;i++)R(90+((i*13+t*10)%16),50-((t*14+i*7)%34),1,1,'#ffb02e')};
SC.clubfair=t=>{SC.campus(t);for(let i=0;i<4;i++){const x=14+i*44;R(x,56,34,6,['#e24a4a','#4a8ae2','#6cc08b','#e0b24a'][i]);R(x+2,62,3,20,'#8a6a3e');R(x+28,62,3,20,'#8a6a3e');R(x+6,66,22,8,'#fff');R(x+9,68,16,1,'#999')}
  for(let i=0;i<3;i++)char(30+i*44,102,{pose:i===1?'cheer':'stand',t:t+i*.5,l:FR[i]});char(96,106,{pose:'walk',t:t*.6,mood:1});if(Math.sin(t*3)>0)star(96,70)};
SC.teamproject=t=>{R(0,0,W,70,'#f0e6d4');R(0,70,W,38,'#b08a5a');R(14,10,40,32,'#8a6a3e');R(16,12,36,28,'#cfe6f5');R(140,14,36,20,'#6a8a5a');R(150,18,16,10,'#fff');
  R(30,76,132,5,'#8a5a2b');R(40,81,4,15,'#6f4720');R(150,81,4,15,'#6f4720');for(let i=0;i<3;i++){R(46+i*40,64,24,12,'#2a2a2e');R(48+i*40,66,20,8,Math.sin(t*3+i)>0?'#7bd':'#9de')}R(120,70,8,6,'#fff');
  char(54,98,{pose:'type',t,l:FR[0]});char(96,98,{pose:'type',t:t*1.5,mood:-1});char(138,98,{pose:'sit',dir:-1,t:t+.4,l:FR[2],mood:0});sweat(104,66,t);exclaim(150,58)};
SC.daedongje=t=>{SC.campus(t);for(let i=0;i<8;i++)R(i*26,6,22,6,['#e24a4a','#ffe066','#4a8ae2','#6cc08b'][i%4]);R(0,8,W,1,'#fff');for(let i=0;i<3;i++){const x=16+i*60;R(x,56,44,8,['#e24a4a','#e0b24a','#4a8ae2'][i]);R(x+2,64,3,20,'#8a6a3e');R(x+38,64,3,20,'#8a6a3e');R(x+4,72,36,6,'#fff');steam(x+14,68,t,3)}
  for(let i=0;i<5;i++)char(20+i*36,104,{pose:i%2?'cheer':'stand',t:t*1.2+i*.4,l:FR[i%3]});char(96,108,{pose:'cheer',t:t*1.4,mood:1});confetti(t,12)};
SC.dorm=t=>{R(0,0,W,70,'#d8d0c0');R(0,70,W,38,'#9a8a6a');R(14,10,44,34,'#8a6a3e');R(17,13,38,28,'#ffe9a0');R(130,16,40,26,'#fff');R(134,20,32,18,'#cfe6f5');R(10,64,60,22,'#6a8ab8');R(10,60,60,6,'#8aaad8');
  R(100,60,50,3,'#8a5a2b');R(104,63,3,28,'#6f4720');R(144,63,3,28,'#6f4720');R(110,52,14,8,'#e8e0d0');R(130,46,14,14,'#e24a4a');R(133,44,8,3,'#fff');steam(132,44,t,2);
  char(120,98,{pose:'sit',t});if(Math.sin(t*3)>0)R(110,40,2,5,'#fff');R(160,76,14,20,'#6cc08b');R(162,72,10,6,'#3f8f4a')};
SC.scholar=t=>{R(0,0,W,70,'#e3e8ef');R(0,70,W,38,'#8a8fa0');R(50,12,92,40,'#f6f2e0');R(50,12,92,6,'#2d4a8a');R(66,24,60,3,'#c9962b');R(66,32,40,2,'#888');R(66,38,50,2,'#888');R(120,34,16,12,'#e24a4a');R(124,36,8,8,'#ffe066');
  char(78,100,{pose:'stand',t,l:PROF,dir:1});char(110,100,{pose:'cheer',t:t*1.6,dir:-1,mood:1});R(94,78,14,10,'#fff');R(96,80,10,2,'#c9962b');for(let i=0;i<4;i++){const x=70+((i*23+t*12)%60),y=50+((t*18+i*9)%36);R(x,y,4,2,'#e0b24a')}confetti(t,10)};
SC.intern=t=>{R(0,0,W,70,'#e3e8ef');R(0,70,W,38,'#8a8fa0');R(14,10,50,32,'#8a6a3e');R(16,12,46,28,'#8ec9ee');for(let i=0;i<6;i++)R(18+i*7,26-((i*4)%9),5,14+((i*4)%9),'#3a4a66');
  R(110,24,50,36,'#cfd6e4');R(114,28,18,10,'#fff');R(138,28,18,10,'#fff');R(114,44,42,2,'#888');
  char(80,100,{pose:'stand',t,l:SUITL,mood:1});R(76,76,10,7,'#fff');R(78,78,6,1,'#6cc08b');R(78,80,4,1,'#888');char(120,102,{pose:'stand',t:t+.5,dir:-1,l:BOSS});char(150,102,{pose:'type',t:t+.3,dir:-1,l:FR[1]});if(Math.sin(t*3)>0)star(80,58)};
SC.profoffice=t=>{R(0,0,W,70,'#d8c8a8');R(0,70,W,38,'#8a6a4a');for(let k=0;k<2;k++){const x=k?130:10;R(x,8,52,56,'#6f4a2a');for(let r=0;r<4;r++)for(let i=0;i<10;i++)R(x+3+i*4.4,12+r*13,3,10,['#c55','#5a8de0','#e0b24a','#6cc08b','#a378d8'][(i+r+k)%5])}
  R(70,64,52,6,'#8a5a2b');R(74,70,4,22,'#6f4720');R(116,70,4,22,'#6f4720');R(84,56,12,8,'#fff');R(100,54,8,10,'#6cc08b');
  char(82,100,{pose:'sit',t,mood:1});char(116,100,{pose:'sit',dir:-1,t:t+.5,l:PROF});if(Math.sin(t*3)>0){R(90,36,10,10,'#ffe066');R(92,46,6,3,'#999')}};
SC.tuition=t=>{R(0,0,W,70,'#e6e0d2');R(0,70,W,38,'#8a7a5a');R(14,10,40,30,'#8a6a3e');R(17,13,34,24,'#6a7a9a');R(60,30,60,36,'#fffdf4');R(60,30,60,6,'#c33');R(68,42,44,2,'#888');R(68,48,30,2,'#888');R(90,54,24,8,'#c33');
  R(100,74,70,4,'#a8784a');R(106,78,3,18,'#7a5a3a');R(164,78,3,18,'#7a5a3a');char(80,96,{pose:'sad',t,mood:-1});for(let i=0;i<3;i++){R(122+i*10,60-((t*10+i*6)%14),6,4,'#6cc08b');R(124+i*10,61-((t*10+i*6)%14),2,2,'#fff')}sweat(86,70,t)};
SC.airport=t=>{R(0,0,W,60,'#a8dcf8');R(0,36,W,24,'#cfe9f8');R(0,60,W,48,'#c8ccd4');R(0,60,W,3,'#9a9ea8');R(10,10,172,50,'#aad0e8');for(let i=0;i<8;i++)R(14+i*22,14,2,46,'#8ab');
  const x=((t*24)%240)-30;R(x,26,40,6,'#fff');R(x+30,22,10,6,'#fff');R(x+4,20,14,6,'#d33');R(x+8,32,24,3,'#ccc');R(70,6,52,10,'#222');R(74,8,44,6,Math.sin(t*3)>0?'#ffe066':'#e24a4a');
  char(60,102,{pose:'stand',t,l:CIVL,mood:1});R(70,88,10,14,'#4a8ae2');R(72,86,6,3,'#2a5fa8');char(110,104,{pose:'stand',t:t+.4,dir:-1,l:{...MOMS,long:true}});char(132,104,{pose:'stand',t:t+.8,dir:-1,l:DADS});heart(112,76);heart(120,70,'#ff9ab0');R(160,84,12,16,'#e8a040')};
SC.gradecheck=t=>{R(0,0,W,70,'#d8d0c0');R(0,70,W,38,'#8a7a6a');R(34,8,110,60,'#2a2a2e');R(37,11,104,50,'#f6f8f2');R(37,11,104,7,'#2d4a8a');
  for(let r=0;r<5;r++){R(42,22+r*8,40,3,'#888');R(98,22+r*8,Math.round(8+(r*7)%10),3,['#3f9b6a','#3a6ac8','#3f9b6a','#e0b24a','#3a6ac8'][r]);R(120,22+r*8,10,3,'#222')}
  R(60,70,60,3,'#8a5a2b');char(150,100,{pose:'stand',t,dir:-1,mood:Math.sin(t*.7)>0?1:-1});if(Math.sin(t*3)>0)exclaim(160,58);R(124,18,14,10,'#6cc08b');R(127,20,8,6,'#fff')};
SC.campusdate=t=>{R(0,0,W,50,'#9fd7f5');R(150,8,12,12,'#ffe066');R(0,50,W,58,'#6bb36b');R(0,76,W,8,'#d9c08c');R(8,36,4,30,'#7a4e2b');R(0,20,22,22,'#3f8f4a');R(168,36,4,30,'#7a4e2b');R(158,20,24,22,'#3f8f4a');
  R(60,78,60,4,'#8a5a2b');R(64,82,3,14,'#6f4720');R(112,82,3,14,'#6f4720');R(70,68,22,10,'#e8d090');R(72,66,18,3,'#e24a4a');R(100,70,10,8,'#fff');
  char(70,100,{pose:'sit',t,mood:1});char(104,100,{pose:'sit',dir:-1,t:t+.5,mood:1,l:{...PL,long:S.male}});heart(80,56);heart(90,48,'#ff9ab0');heart(100,58)};
SC.cherry=t=>{R(0,0,W,52,'#c8e4f8');R(0,52,W,56,'#9ad08a');R(0,70,W,38,'#e8d8b8');for(let i=0;i<4;i++){const x=10+i*48;R(x+8,30,6,44,'#6a4a3a');R(x-8,10,38,28,'#ffc0d0');R(x-2,4,26,12,'#ffd8e4');R(x-12,20,22,14,'#ffb0c4')}
  petals(t,28);char(90+Math.sin(t*.6)*30,100,{pose:'walk',t:t*.8,dir:Math.cos(t*.6)>0?1:-1,mood:1});for(let i=0;i<2;i++)char(30+i*120,104,{pose:'stand',t:t+i,l:FR[i],dir:i?-1:1});star(100,50,'#fff')};
SC.lawnnap=t=>{R(0,0,W,50,'#9fd7f5');sun(140,10,16,t);for(let i=0;i<2;i++)R(((i*80+t*5)%240)-30,12+i*10,34,8,'#fff');R(0,50,W,58,'#6bb36b');for(let i=0;i<30;i++)R((i*37)%190,56+(i*19)%46,1,3,'#4a9a4a');R(8,24,4,30,'#7a4e2b');R(0,8,22,22,'#3f8f4a');
  R(60,84,60,3,'#e24a4a');char(90,90,{pose:'sleep',t,mood:1});R(122,80,10,8,'#2a2a2e');R(124,82,6,4,'#fff');zee(112,56);zee(120,46,'#cde');for(let i=0;i<3;i++)char(30+i*70,106,{pose:'walk',t:t+i,l:FR[i],dir:i%2?-1:1})};
SC.dormnight=t=>{R(0,0,W,108,'#161826');R(0,72,W,36,'#2a2c3a');R(10,10,40,30,'#0e1020');R(14,14,32,22,Math.sin(t*2)>0?'#1a2a4a':'#14203a');R(130,10,40,26,'#222a40');
  R(60,76,80,3,'#6a4a2a');R(66,79,3,17,'#4a2c1a');R(132,79,3,17,'#4a2c1a');R(86,52,32,22,'#2a2a2e');R(88,54,28,16,Math.sin(t*3)>0?'#7bd':'#9de');cx.globalAlpha=.22;R(60,40,80,50,'#ffe9a0');cx.globalAlpha=1;
  char(100,98,{pose:'type',t,mood:-1});for(let i=0;i<3;i++){R(124+i*7,66,5,8,'#c98a5a');steam(125+i*7,64,t,1)}R(30,60,22,22,'#4a5a8a');zee(110,40);sweat(108,70,t)};
SC.univgrad=t=>{R(0,0,W,50,'#a8d4ee');R(150,8,14,14,'#ffe066');R(20,16,110,42,'#b5503a');R(20,12,110,5,'#8a3a2a');for(let i=0;i<6;i++)R(28+i*17,24,8,10,'#cfe6f5');R(60,40,24,18,'#4a2c1a');R(130,6,34,10,'#fff');R(134,8,26,6,'#2d4a8a');
  R(0,58,W,50,'#6bb36b');R(54,58,60,50,'#d9c08c');for(let i=0;i<5;i++)char(30+i*30,100+(i%2)*4,{pose:'cheer',t:t*1.2+i*.4,l:i%2?GOWNF:GOWN});char(96,104,{pose:'cheer',t:t*1.6,l:{...GOWN,me:true},mood:1});
  for(let i=0;i<4;i++)gap(24+i*40+Math.round(Math.sin(t*3+i)*2),40-Math.round(Math.abs(Math.sin(t*3+i))*10),t);R(86,84,18,6,'#e06aa8');confetti(t,16)};

Object.assign(SNAME,{nightstudy:'🌙 야간자율학습',mockexam:'📑 모의고사',counsel:'🧑‍🏫 진로 상담',skipclass:'☁️ 옥상 바람',fieldtrip:'🚌 수학여행',academy:'🌃 학원 가는 길',record:'📋 생활기록부',techlab:'🔧 실습실',sportstrain:'🏃 체대 입시 훈련',labclass:'🔬 실험 수업',csatday:'✏️ 수능 날',csatdone:'🌇 수능이 끝난 날',hsgrad:'🎓 고교 졸업식',
 orientation:'🎊 새내기 OT',lecture:'📚 대형 강의',cram:'📖 시험기간',campuscafe:'🍽️ 학식',mt:'🔥 MT',clubfair:'🎪 동아리 박람회',teamproject:'💻 조별과제',daedongje:'🎉 대동제',dorm:'🏠 자취방',scholar:'🏅 장학금',intern:'🪪 인턴',profoffice:'🧑‍🏫 교수님 면담',tuition:'💸 등록금',airport:'✈️ 공항',gradecheck:'📊 학점 확인',campusdate:'💕 캠퍼스 데이트',cherry:'🌸 벚꽃',lawnnap:'😴 공강 낮잠',dormnight:'🌃 밤샘 과제',univgrad:'🎓 졸업식'});
