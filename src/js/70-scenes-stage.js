/* ===== 구간별 이벤트 장면: 중학생 · 군대 · 직장 (11-events-stage.js 의 ES 이벤트가 사용) ===== */
const BOSS={hair:'#2b2b2b',shirt:'#e8ecf4',pants:'#2d3148',skin:'#f3c9a0',tie:true,long:false};
const MOMS={hair:'#3b2a1e',shirt:'#e8a0b8',pants:'#3a4256',skin:'#f6d2b0',long:true};
const DADS={hair:'#2b2b2b',shirt:'#7a8aa8',pants:'#3a3a3a',skin:'#e8b88c',long:false};
const CIVL={me:true,hair:'#2b1d14',shirt:'#5a8de0',pants:'#3a4256',skin:'#f3c9a0',long:false};
const SUITL={me:true,hair:'#2b1d14',shirt:'#e8ecf4',pants:'#2d3148',skin:'#f3c9a0',tie:true,long:false};
const sweat=(x,y,t)=>R(x,y+Math.round((t*6)%4),1,2,'#8fd0f5');
const sun=(x,y,r,t)=>{R(x,y,r,r,'#ffe066');R(x+1,y+1,r-2,r-2,'#fff2a8');if(Math.sin(t*4)>0){R(x-3,y+r/2,2,1,'#ffe066');R(x+r+1,y+r/2,2,1,'#ffe066');R(x+r/2,y-3,1,2,'#ffe066');R(x+r/2,y+r+1,1,2,'#ffe066')}};
const wallClock=(x,y,t,c='#fff')=>{R(x,y,14,14,'#555');R(x+1,y+1,12,12,c);R(x+7,y+3,1,5,'#222');const a=t*.8;R(x+7+Math.round(Math.cos(a)*3),y+7+Math.round(Math.sin(a)*3),2,2,'#d33')};
const bunk=(x,y,c)=>{R(x,y,34,3,'#6a6a5a');R(x,y-18,34,2,'#6a6a5a');R(x,y-18,2,21,'#555');R(x+32,y-18,2,21,'#555');R(x+2,y-3,30,3,c);R(x+2,y-21,30,3,c)};
const steam=(x,y,t,n=3)=>{for(let i=0;i<n;i++)R(x+i*3+Math.round(Math.sin(t*4+i)*1),y-((t*8+i*3)%8),1,2,'rgba(255,255,255,.7)')};
const tray=(x,y,c='#9aa0a8')=>{R(x,y,20,10,c);R(x+2,y+2,7,6,'#e8d090');R(x+11,y+2,7,3,'#c98a5a');R(x+11,y+6,7,2,'#6cc08b')};
const confetti=(t,n=14)=>{for(let i=0;i<n;i++){const x=(i*37+Math.floor(t*30))%190,y=((t*28+i*13)%100);R(x,y,2,2,['#e24a4a','#ffe066','#4a8ae2','#6cc08b','#e06aa8'][i%5])}};
const exclaim=(x,y)=>{R(x,y,2,6,'#e24a4a');R(x,y+8,2,2,'#e24a4a')};

/* ---------- 중학생 ---------- */
SC.exam=t=>{classBg(t);wallClock(150,12,t);
  for(let i=0;i<3;i++){R(10+i*66,80,46,4,'#a8784a');R(14+i*66,84,3,12,'#7a5a3a');R(52+i*66,84,3,12,'#7a5a3a')}
  char(33,94,{pose:'sit',t,l:FR[0]});char(99,94,{pose:'sit',t:t*2,mood:-1});char(165,94,{pose:'sit',t:t+.4,dir:-1,l:FR[2]});
  R(88,72,22,8,'#fff');R(90,74,16,1,'#999');R(90,76,12,1,'#999');R(102+Math.round(Math.sin(t*9)),76,3,1,'#333');sweat(108,66,t);
  R(120,50,16,10,'#fff');R(122,53,12,1,'#d33');R(122,56,8,1,'#d33')};
SC.cafeteria=t=>{R(0,0,W,70,'#f6ecd0');R(0,70,W,38,'#c9b890');R(14,6,60,10,'#e24a4a');R(20,9,48,4,'#fff');
  R(10,52,170,4,'#b0b6be');R(10,56,170,12,'#8a8f98');for(let i=0;i<5;i++){R(18+i*30,46,14,6,'#e8d090');steam(20+i*30,44,t,2)}
  for(let i=0;i<3;i++)char(50+i*34+((t*6+i*5)%8),102,{pose:'stand',t:t+i,l:FR[i]});
  char(138+Math.round(Math.sin(t*2)*2),102,{pose:'stand',t});tray(146,84);char(166,102,{pose:'stand',dir:-1,t:t+.6,l:FR[1]});
  if(Math.sin(t*3)>.3)heart(150,66)};
SC.election=t=>{classBg(t);R(30,10,120,42,'#8a6a3e');R(33,13,114,36,'#2f5a46');
  R(40,18,30,2,'#fff');R(40,24,40,2,'#fff');for(let i=0;i<5;i++)R(46+i*4,32,1,8,'#fff');for(let i=0;i<4;i++)R(110+i*4,32,1,8,'#fff');R(40,32,2,8,'#ffe066');
  R(92,76,22,20,'#8a6a3e');R(94,78,18,3,'#a8784a');char(103,96,{pose:'cheer',t:t*.8});
  for(let i=0;i<4;i++)char(20+i*34+(i>1?60:0),104,{pose:i%2?'cheer':'stand',t:t+i*.3,l:FR[i%3],dir:i>1?-1:1});
  star(60,62);if(Math.sin(t*5)>0)star(138,58)};
SC.phone=t=>{R(0,0,W,108,'#1a1a2e');R(0,72,W,36,'#3a2a3a');R(14,10,36,28,'#2a3a5a');R(16,12,32,24,'#e8d890');R(30,12,2,24,'#8a6a3e');
  R(120,60,56,14,'#6a4a7a');R(120,56,18,8,'#8a6a9a');cx.globalAlpha=.18+Math.sin(t*6)*.05;R(60,50,70,40,'#9fd3f2');cx.globalAlpha=1;
  char(96,96,{pose:'sit',t,mood:1});R(104,76,6,10,'#222');R(105,77,4,8,Math.sin(t*5)>0?'#9fd3f2':'#e0f4ff');
  const icons=['#e24a4a','#6cc08b','#4a8ae2'];for(let i=0;i<3;i++){const y=60-((t*14+i*14)%36);R(112+i*7,y,5,4,icons[i])};zee(150,30)};
SC.festival=t=>{R(0,0,W,108,'#2a1a4a');R(0,74,W,34,'#6a4a2a');R(0,70,W,6,'#8a5a3a');
  for(let i=0;i<5;i++){const c=['#e24a4a','#ffe066','#4a8ae2','#6cc08b','#e06aa8'][i];cx.globalAlpha=.25;R(20+i*36,0,16,70,c);cx.globalAlpha=1;R(24+i*36,2,8,4,c)}
  for(let i=0;i<3;i++)R(10+i*60,6,50,2,'#fff');R(30,18,132,8,'#e24a4a');R(36,20,120,4,'#fff');
  char(66,96,{pose:'cheer',t:t*1.4,l:FR[0]});char(96,96,{pose:'cheer',t:t*1.4+.5});char(126,96,{pose:'cheer',t:t*1.4+1,l:FR[1]});
  for(let i=0;i<6;i++)char(10+i*30,106,{pose:'stand',t:t+i,l:FR[i%3],dir:i>2?-1:1});confetti(t)};
SC.crush=t=>{R(0,0,W,70,'#e6eef8');R(0,70,W,38,'#b8a888');R(0,70,W,2,'#8a7858');
  for(let i=0;i<5;i++){R(10+i*38,18,24,40,'#8a6a3e');R(12+i*38,20,20,36,'#9fd3f2')}for(let i=0;i<5;i++)R(14+i*38,76,16,22,'#7a8aa8');
  char(60,102,{pose:'stand',t,mood:1});const x=190-((t*14)%230);char(x,102,{pose:'walk',t,dir:-1,l:{hair:'#3b2a1e',shirt:'#f2f2f2',pants:'#26325a',skin:'#f6d2b0',long:!S.male}});
  const near=Math.abs(x-60)<50;if(near||Math.sin(t*2)>0){heart(66,60);heart(78,52,'#ff9ab0')}};
SC.clubroom=t=>{R(0,0,W,70,'#e8dcc0');R(0,70,W,38,'#9a7a5a');R(14,10,40,28,'#d8c8a0');R(18,14,12,10,'#e24a4a');R(34,14,14,10,'#4a8ae2');R(18,28,28,4,'#6cc08b');
  R(130,14,40,30,'#8a6a3e');R(133,17,34,24,'#2f5a46');R(138,22,24,2,'#fff');R(138,28,16,2,'#fff');
  R(60,76,70,4,'#a8784a');R(64,80,3,14,'#7a5a3a');R(124,80,3,14,'#7a5a3a');
  char(56,98,{pose:'sit',t,l:FR[0]});char(96,98,{pose:'sit',t:t+.5,mood:1});char(140,98,{pose:'sit',t:t+1,dir:-1,l:FR[2]});
  for(let i=0;i<3;i++)R(74+i*14,70-Math.round(Math.abs(Math.sin(t*3+i))*2),6,6,['#e24a4a','#ffe066','#4a8ae2'][i]);star(150,60)};
SC.sprint=t=>{fieldBg(t,'school');const k=(t*34)%210;
  for(let i=0;i<3;i++)char(k-30-i*22,100-i*3,{pose:'run',t:t+i*.3,l:FR[i%3]});char(k+10,102,{pose:'run',t,mood:1});
  R(150,86,2,16,'#fff');R(176,86,2,16,'#fff');R(150,86,28,2,'#e24a4a');if(k>150&&k<200){confetti(t,8)}};
SC.quarrel=t=>{R(0,0,W,70,'#e6d8c0');R(0,70,W,38,'#9a7a4a');R(16,12,40,30,'#8a6a3e');R(19,15,34,24,'#9fd3f2');R(130,34,34,40,'#6a4a2a');R(134,38,26,32,'#8a6a3e');R(156,54,3,3,'#ffe066');
  const sh=Math.round(Math.sin(t*18)*1);char(72+sh,102,{pose:'stand',t:t*2,l:MOMS,dir:1,mood:-1});char(112,102,{pose:'sad',t,dir:-1});
  R(88,56,2,6,'#e24a4a');R(86,64,6,2,'#e24a4a');R(98,50,2,4,'#e24a4a');if(Math.sin(t*6)>0){R(122,40,2,10,'#fff');R(126,44,6,2,'#fff')}};
SC.sneakers=t=>{R(0,0,W,70,'#f4f1ea');R(0,70,W,38,'#bfb3a0');R(10,16,172,4,'#8a6a3e');
  for(let i=0;i<5;i++){const x=16+i*34;R(x,26,26,34,'#e8e0d0');R(x+2,40,22,8,['#e24a4a','#4a8ae2','#fff','#6cc08b','#222'][i]);R(x+2,48,22,4,'#fff')}
  char(60,102,{pose:'stand',t,dir:1,l:FR[0]});char(92,102,{pose:'stand',t:t+.4,dir:1,l:FR[2]});char(140,102,{pose:'sad',t,dir:-1,mood:-1});R(120,40,14,10,'#fff');R(123,43,8,1,'#999');R(123,46,5,1,'#999')};

/* ---------- 군대 ---------- */
SC.bootcamp=t=>{fieldBg(t,'army');for(let r=0;r<2;r++)for(let i=0;i<6;i++)char(22+i*30,86+r*16,{pose:'stand',t:t+i*.2+r,l:i===2&&r===1?undefined:ARMYT[(i+r)%3]});
  R(166,56,2,28,'#ccc');R(168,58,10,6,'#c33');char(178,104,{pose:'stand',t,dir:-1,l:{...SOLDIER,hair:'#151517',shirt:'#3a4a2a'}})};
SC.weeding=t=>{R(0,0,W,52,'#ffe9a0');sun(150,8,16,t);R(0,52,W,56,'#7aa84a');for(let i=0;i<40;i++)R((i*53)%190,56+((i*29)%46),2,4+(i%3),i%2?'#5a8a3a':'#8cc05a');
  for(let i=0;i<3;i++){char(30+i*50+Math.round(Math.sin(t*2+i)*2),96+(i%2)*6,{pose:'walk',t:t*.6+i,l:ARMYT[i]});sweat(32+i*50,74+(i%2)*6,t+i)}
  R(0,0,W,108,'rgba(255,200,80,0)');cx.globalAlpha=.08;R(0,0,W,108,'#ff9a00');cx.globalAlpha=1};
SC.snowwork=t=>{R(0,0,W,108,'#aeb8c8');R(0,60,W,48,'#eef2f8');tri(40,60,30,'#8fa0a8');tri(150,60,26,'#9fb0b8');R(10,28,76,34,'#8a9a8a');R(8,24,80,6,'#eef2f8');
  for(let i=0;i<40;i++)R(((i*47+t*20)%196)-2,((i*31+t*34)%104),2,2,'#fff');
  for(let i=0;i<3;i++){const s=Math.round(Math.sin(t*3+i)*2);char(70+i*38,100+(i%2)*2,{pose:'walk',t:t*.7+i,l:ARMYT[i]});R(76+i*38+s,86,8,2,'#bbb');R(82+i*38+s,80,2,8,'#7a5a3a')}
  for(let i=0;i<4;i++)R(14+i*40,100,20,6,'#fff')};
SC.ramyeon=t=>{R(0,0,W,70,'#c9c4a8');R(0,70,W,38,'#a89a78');R(10,16,36,32,'#8a9aa0');R(12,18,32,28,'#4a5a6a');R(150,16,28,34,'#7a8a6a');R(153,20,22,12,'#cfe6f5');
  bunk(12,70,'#5a6a4a');bunk(146,70,'#5a6a4a');R(70,82,52,3,'#8a6a3e');R(74,85,3,12,'#6f4720');R(116,85,3,12,'#6f4720');
  for(let i=0;i<3;i++){R(78+i*14,74,10,8,'#fff');R(79+i*14,72,8,3,'#e24a4a');steam(80+i*14,70,t,2)}
  char(70,98,{pose:'sit',t,l:ARMYT[0]});char(98,98,{pose:'sit',t:t+.5,mood:1});char(126,98,{pose:'sit',dir:-1,t:t+1,l:ARMYT[1]});if(Math.sin(t*3)>.5)star(98,50)};
SC.armyfair=t=>{fieldBg(t,'army');const k=(t*30)%220;char(k,98,{pose:'run',t,mood:1});char(k-26,102,{pose:'run',t:t+.5,l:ARMYT[1]});char(k-50,100,{pose:'run',t:t+1,l:ARMYT[2]});
  for(let i=0;i<5;i++)char(10+i*14,106,{pose:'cheer',t:t*1.4+i*.3,l:SOLDIER});R(150,70,2,26,'#fff');R(176,70,2,26,'#fff');R(150,70,28,2,'#ffe066');confetti(t,8)};
SC.visit=t=>{R(0,0,W,56,'#a8d4ee');R(0,40,W,16,'#c9e4f2');tri(30,56,28,'#5a7a5a');R(0,56,W,52,'#b89a6a');
  R(60,22,70,34,'#8a8a8a');R(64,26,62,10,'#c33');R(70,28,50,6,'#fff');R(90,38,12,18,'#3a3a3a');R(58,56,74,3,'#555');
  char(80,100,{pose:'stand',t,dir:1,l:SOLDIER});char(96,100,{pose:'stand',t:t+.4,dir:-1,l:{...MOMS,long:!S.male}});heart(84,56);heart(92,48,'#ff9ab0');heart(100,58);
  R(20,92,10,8,'#c98a5a');R(22,90,6,3,'#e8d090')};
SC.mess=t=>{R(0,0,W,70,'#dcd8c0');R(0,70,W,38,'#9a8a6a');R(14,12,36,28,'#8a9a8a');R(16,14,32,24,'#9fd3f2');R(110,12,60,8,'#6a6a5a');R(112,14,56,4,'#fff');
  for(let i=0;i<3;i++){R(20+i*56,78,46,4,'#a8a8a0');R(24+i*56,82,3,12,'#777');R(62+i*56,82,3,12,'#777');tray(32+i*56,68);steam(40+i*56,66,t,2)}
  char(54,98,{pose:'sit',t,l:SOLDIER});char(104,98,{pose:'sit',t:t+.4,mood:1});char(160,98,{pose:'sit',dir:-1,t:t+.8,l:ARMYT[2]});if(Math.sin(t*4)>.4)heart(104,50)};
SC.guardnight=t=>{R(0,0,W,108,'#0e1430');for(let i=0;i<26;i++)R((i*41)%190,(i*17)%52,1,1,Math.sin(t*2+i)>0?'#fff':'#9ab');R(150,12,12,12,'#f2f0c8');R(152,12,10,12,'#0e1430');
  tri(30,66,30,'#1a2a1a');tri(160,66,26,'#1a2a1a');R(0,66,W,42,'#2a3a22');R(70,40,36,26,'#4a4a3a');R(66,36,44,6,'#3a3a2a');R(72,42,32,10,'#1a1a1a');R(110,30,2,36,'#555');
  char(88,98,{pose:'stand',t,l:SOLDIER});const d=Math.max(0,Math.sin(t*.8));if(d>.2){const x=190-d*80;R(x,92,12,6,'#8a6a3a');R(x+10,88,4,6,'#8a6a3a');R(x+12,86,1,3,'#6a4a2a');R(x+2,98,2,4,'#6a4a2a');R(x+8,98,2,4,'#6a4a2a');exclaim(96,60)}
  cx.globalAlpha=.1;R(0,0,W,108,'#2040a0');cx.globalAlpha=1};
SC.armystudy=t=>{libBg(t);R(60,74,72,4,'#a8784a');R(64,78,3,14,'#7a5a3a');R(124,78,3,14,'#7a5a3a');R(80,68,16,6,'#fff');R(98,68,16,6,'#e8d090');R(108,64,6,4,'#c33');
  char(96,94,{pose:'sit',t,l:SOLDIER});R(104,62,12,2,'#fff');if(Math.sin(t*3)>0){R(92,56,2,6,'#ffe066');R(90,58,6,2,'#ffe066')}star(40,56);R(160,60,18,26,'#6a8a5a');R(162,62,14,4,'#fff')};
SC.dischargecal=t=>{R(0,0,W,70,'#c9c4a8');R(0,70,W,38,'#a89a78');R(40,8,112,56,'#f6f2e0');R(40,8,112,8,'#c33');
  for(let r=0;r<4;r++)for(let c=0;c<7;c++){const x=46+c*15,y=20+r*10;R(x,y,12,8,'#fff');if(r*7+c<23){R(x+1,y+1,10,1,'#d33');R(x+4,y+3,3,3,'#d33')}}R(46+4*15,20+3*10,12,8,'#ffe9a0');
  char(96,98,{pose:'sit',t,l:SOLDIER,mood:1});if(Math.sin(t*3)>0)heart(88,56);if(Math.sin(t*3+2)>0)star(120,70)};
SC.leave=t=>{R(0,0,W,50,'#a8dcf8');sun(150,8,14,t);R(0,50,W,58,'#8a8a92');R(0,50,W,6,'#aaaab2');R(18,16,70,34,'#6a6f80');for(let i=0;i<4;i++)R(24+i*16,24,10,14,'#cfe6f5');R(100,44,80,8,'#555');R(100,52,80,2,'#fff');
  const x=((t*26)%240)-20;char(x,98,{pose:'walk',t,l:CIVL,mood:1});R(x+8,86,8,12,'#4f5f3a');R(x+9,84,6,3,'#3f4d2e');if(Math.sin(t*4)>0)star(x,66)};

/* ---------- 직장 ---------- */
SC.firstday=t=>{R(0,0,W,70,'#e3e8ef');R(0,70,W,38,'#8a8fa0');R(60,14,72,16,'#2d4a8a');R(70,18,52,8,'#fff');
  R(14,34,34,30,'#cfe6f5');R(144,34,34,30,'#cfe6f5');R(0,60,W,10,'#6a6f80');
  char(96,100,{pose:'stand',t,l:SUITL,mood:1});R(92,78,8,5,'#fff');R(93,79,6,1,'#888');R(93,81,4,1,'#888');
  char(40,102,{pose:'stand',t:t+.4,l:FR[0]});char(150,102,{pose:'stand',t:t+.8,dir:-1,l:BOSS});if(Math.sin(t*3)>0)star(96,56)};
SC.teamdinner=t=>{R(0,0,W,70,'#4a2c1a');R(0,70,W,38,'#6a4220');R(10,10,40,10,'#e24a4a');R(16,13,28,4,'#ffd0d0');R(140,10,40,10,'#ffd34d');
  R(50,74,92,8,'#b89a6a');R(56,82,3,14,'#8a6a3e');R(132,82,3,14,'#8a6a3e');R(84,68,26,6,'#555');for(let i=0;i<4;i++)R(88+i*5,66-((t*7+i*2)%4),3,2,'#c33');steam(90,62,t,4);
  for(let i=0;i<3;i++)R(60+i*28,70,6,4,'#e8d090');
  char(46,100,{pose:'sit',t,l:BOSS});char(76,100,{pose:'sit',t:t+.4,l:FR[1]});char(116,100,{pose:'sit',dir:-1,t:t+.8,mood:1});char(146,100,{pose:'sit',dir:-1,t:t+1.2,l:FR[2]});
  if(Math.sin(t*3)>0){R(34,60,4,4,'#ffe066');R(38,56,4,4,'#ffe066');R(42,52,6,5,'#ffe066')}for(let i=0;i<3;i++)R(60+i*40,56+Math.round(Math.sin(t*3+i)*2),2,2,'#fff')};
SC.excel=t=>{R(0,0,W,70,'#e3e8ef');R(0,70,W,38,'#8a8fa0');R(34,10,96,60,'#2a2a2e');R(37,13,90,52,'#f6f8f2');R(37,13,90,6,'#217346');
  for(let r=0;r<6;r++)for(let c=0;c<6;c++){R(40+c*14,22+r*7,13,6,(r+c)%2?'#e8f0e8':'#fff');if(r===5&&Math.floor(t*3)%6>=c)R(41+c*14,28+r*7-6,11,4,'#8fd49a')}
  R(40,14,40,3,'#fff');if(Math.sin(t*4)>0){R(110,26,10,10,'#6cc08b');R(112,30,2,2,'#fff');R(114,32,4,2,'#fff')}
  R(60,70,48,3,'#8a5a2b');char(150,100,{pose:'type',t,dir:-1});char(176,102,{pose:'stand',t:t+.5,dir:-1,l:BOSS,mood:1});exclaim(168,62)};
SC.promotion=t=>{SC.office(t);R(60,16,72,18,'#e24a4a');R(64,20,64,10,'#ffe066');R(72,23,48,4,'#e24a4a');
  char(70,100,{pose:'stand',t,l:BOSS});char(100,100,{pose:'cheer',t:t*1.6,mood:1});R(80,80,10,14,'#fff');R(82,82,6,1,'#999');R(82,85,6,1,'#999');char(130,100,{pose:'cheer',dir:-1,t:t*1.6+.4,l:FR[0]});confetti(t,12);star(96,58)};
SC.overtime=t=>{R(0,0,W,108,'#161826');R(0,72,W,36,'#2a2c3a');R(10,10,60,38,'#0e1020');for(let i=0;i<6;i++)for(let j=0;j<3;j++)R(14+i*9,14+j*10,6,6,Math.sin(i*j+Math.floor(t/3))>.4?'#ffe9a0':'#161826');
  R(150,14,14,14,'#fff');wallClock(150,14,t*3,'#e8ecf4');R(70,80,70,3,'#6a4a2a');R(76,83,3,13,'#4a2c1a');R(132,83,3,13,'#4a2c1a');R(88,60,24,18,'#2a2a2e');R(90,62,20,12,Math.sin(t*3)>0?'#7bd':'#9de');
  cx.globalAlpha=.2;R(70,40,70,50,'#ffe9a0');cx.globalAlpha=1;char(100,100,{pose:'type',t,mood:-1});for(let i=0;i<3;i++)R(124+i*7,72,5,6,'#c98a5a');R(120,70,6,8,'#fff');sweat(108,70,t);zee(130,50)};
SC.lunch=t=>{R(0,0,W,70,'#fbe9c8');R(0,70,W,38,'#c98a5a');R(18,8,70,14,'#e24a4a');R(24,11,58,8,'#fff');R(100,10,36,26,'#8a6a3e');R(103,13,30,20,'#9fd3f2');
  R(50,78,92,4,'#a8784a');R(58,82,3,14,'#7a5a3a');R(132,82,3,14,'#7a5a3a');for(let i=0;i<3;i++){R(62+i*28,72,18,6,'#fff');R(64+i*28,70,14,3,['#e8a040','#c33','#6cc08b'][i]);steam(68+i*28,68,t,2)}
  char(54,98,{pose:'sit',t,l:FR[1]});char(96,98,{pose:'sit',t:t+.5,mood:1});char(138,98,{pose:'sit',dir:-1,t:t+1,l:FR[0]});if(Math.sin(t*3)>.3)heart(96,52)};
SC.meeting=t=>{R(0,0,W,70,'#e3e8ef');R(0,70,W,38,'#7a7f90');R(40,10,112,38,'#f6f8f2');R(40,10,112,3,'#888');R(50,18,40,2,'#3a6ac8');R(50,24,60,2,'#d33');R(50,30,30,2,'#3a6ac8');R(120,20,16,16,'#3a6ac8');
  R(20,74,152,6,'#6a4a2a');R(30,80,4,16,'#4a2c1a');R(158,80,4,16,'#4a2c1a');char(150,100,{pose:'stand',t,dir:-1,l:BOSS,mood:-1});R(138,56,2,2,'#222');
  char(34,98,{pose:'sit',t:t+.2,l:FR[0]});char(62,98,{pose:'sit',t:t+.5,l:FR[1]});char(100,98,{pose:'sad',t,mood:-1});exclaim(160,60);if(Math.sin(t*5)>0)R(108,70,2,6,'#8fd0f5')};
SC.subway=t=>{R(0,0,W,108,'#c8ccd4');R(0,64,W,44,'#8a8f9c');R(0,20,W,34,'#3a4a66');for(let i=0;i<4;i++){R(10+i*46,24,34,26,'#9fd3f2');R(10+i*46,24,34,2,'#555')}
  R(0,60,W,5,'#6a6f80');R(74,4,44,12,'#222');R(78,7,36,6,Math.sin(t*4)>0?'#e24a4a':'#ffe066');R(82,9,28,2,'#222');
  for(let i=0;i<5;i++){const x=16+i*36;R(x,56,3,16,'#aaa');R(x-2,54,7,3,'#aaa');R(x+2,70,2,10,'#aaa')}
  for(let i=0;i<4;i++)char(24+i*44,106,{pose:'stand',t:t+i*.4,l:[FR[0],FR[1],FR[2],BOSS][i],dir:i%2?-1:1});char(96,108,{pose:'stand',t,mood:-1});exclaim(104,58)};
SC.bonus=t=>{SC.office(t);R(70,40,50,32,'#fff');R(70,40,50,6,'#e0b24a');R(88,50,14,10,'#6cc08b');R(92,52,6,6,'#fff');for(let i=0;i<8;i++){const x=40+((i*29+t*16)%110),y=18+((t*22+i*17)%56);R(x,y,4,2,'#e0b24a');R(x+1,y+1,2,1,'#fff6c0')}char(96,100,{pose:'cheer',t:t*1.6,mood:1});star(60,44);star(136,36)};
SC.restday=t=>{R(0,0,W,70,'#fbe6c8');R(0,70,W,38,'#9a7a5a');R(14,10,50,40,'#8a6a3e');R(17,13,44,34,'#9fd3f2');sun(120,16,16,t);for(let i=0;i<3;i++)R(30+i*10,24-((t*5+i*3)%8),2,3,'rgba(255,255,255,.8)');
  R(54,70,86,16,'#6a8ab8');R(54,64,86,8,'#8aaad8');R(54,84,86,4,'#4a6a98');char(96,76,{pose:'sleep',t,mood:1});zee(110,44);zee(120,34,'#cde');R(150,60,20,26,'#6cc08b');R(152,56,16,6,'#3f8f4a')};
SC.sunsetwalk=t=>{R(0,0,W,50,'#ff9a5a');R(0,26,W,14,'#ffc070');R(0,40,W,14,'#ffe0a0');sun(80,36,22,t);R(0,54,W,54,'#3a3a4a');R(0,54,W,4,'#2a2a38');
  for(let i=0;i<4;i++){R(i*52,14,30,40,'#2a2a3a');for(let j=0;j<6;j++)R(i*52+4+(j%3)*9,18+Math.floor(j/3)*10,5,6,Math.sin(i*5+j)>0?'#ffd070':'#3a3a4a')}
  const x=((t*18)%240)-20;char(x,96,{pose:'walk',t,l:SUITL});R(x+6,80,8,6,'#8a5a2b');R(0,100,W,8,'#2a2a38');if(Math.sin(t*3)>0)star(x,64,'#fff2c0')};
SC.mentor=t=>{R(0,0,W,70,'#e3e8ef');R(0,70,W,38,'#8a8fa0');R(14,10,50,32,'#8a6a3e');R(16,12,46,28,'#8ec9ee');R(90,24,60,38,'#2a2a2e');R(93,27,54,32,'#f6f8f2');for(let i=0;i<4;i++)R(97,31+i*6,Math.round(20+Math.sin(t*2+i)*10)+10,3,['#3a6ac8','#e24a4a','#6cc08b','#e0b24a'][i]);
  R(80,72,80,4,'#8a5a2b');R(84,76,3,20,'#6f4720');R(152,76,3,20,'#6f4720');char(80,100,{pose:'stand',t,mood:1,l:SUITL});char(52,100,{pose:'stand',t:t+.4,dir:1,l:{hair:'#5a3a22',shirt:'#e8a0b8',pants:'#2d3148',skin:'#f6d2b0',tie:false,long:!S.male}});if(Math.sin(t*3)>0)star(66,66)};
SC.checkup=t=>{R(0,0,W,70,'#f0f6fa');R(0,70,W,38,'#c8d8e0');R(14,10,44,34,'#dfe8ee');R(18,14,36,6,'#6cc08b');R(18,24,36,2,'#8a9aa8');R(18,30,24,2,'#8a9aa8');
  R(130,40,34,6,'#aab4bc');R(136,46,3,24,'#8a929a');R(155,46,3,24,'#8a929a');R(70,64,40,6,'#8a929a');R(76,70,28,8,'#c8ccd4');R(80,62,20,3,'#222');R(84,58,12,6,'#fff');R(86,60,8,2,'#6cc08b');
  char(90,96,{pose:'stand',t,mood:-1});char(150,100,{pose:'stand',t:t+.4,dir:-1,l:{hair:'#2b2b2b',shirt:'#ffffff',pants:'#e8f0f8',skin:'#f3c9a0',long:false}});R(144,66,12,3,'#5a8de0')};

Object.assign(SNAME,{exam:'📝 시험',cafeteria:'🍱 급식실',election:'🗳️ 반장 선거',phone:'📱 스마트폰',festival:'🎉 학교 축제',crush:'💘 짝사랑',clubroom:'🎸 동아리',sprint:'🏃 달리기 1등',quarrel:'😠 부모님과 다툼',sneakers:'👟 속상한 마음',
 bootcamp:'🪖 훈련소',weeding:'☀️ 제초 작업',snowwork:'❄️ 제설 작업',ramyeon:'🍜 라면 파티',armyfair:'🏆 부대 체육대회',visit:'💕 면회',mess:'🍚 식당',guardnight:'🌙 야간 경계',armystudy:'📖 군 도서관',dischargecal:'📅 전역 D-day',leave:'🧳 휴가',
 firstday:'🪪 입사 첫 주',teamdinner:'🍻 회식',excel:'📊 칼퇴 비법',promotion:'🎉 승진!',overtime:'🌃 야근',lunch:'🍜 점심 맛집',meeting:'📋 회의',subway:'🚇 지하철',bonus:'💰 성과급',restday:'🛋️ 연차 휴식',sunsetwalk:'🌇 퇴근길',mentor:'🧑‍🏫 신입 교육',checkup:'🩺 건강검진'});
