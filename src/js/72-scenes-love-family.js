/* ===== 연애 · 결혼 · 육아 이벤트 장면 (13-events-love-family.js 가 사용) ===== */
const SPS=()=>({...PL,long:S.male});               /* 연인·배우자 모습 */
const kid=(x,y,t,i=0,pose='wave')=>kidSprite(x,y,t,(S.kidsList||[])[i]||null,pose);
const hearts=(x,y,t,n=3)=>{for(let i=0;i<n;i++)heart(x+i*7,y-((t*12+i*9)%26),i%2?'#ff9ab0':'#e85a7a')};
const cakeAt=(x,y,t)=>{R(x,y,22,8,'#fff');R(x,y+8,22,4,'#e8a0a0');R(x+4,y-3,3,3,'#e24a4a');R(x+10,y-3,3,3,'#ffe066');R(x+16,y-3,3,3,'#4a8ae2');for(let i=0;i<3;i++)if(Math.sin(t*8+i)>-.3)R(x+5+i*6,y-6,1,3,'#ffb02e')};
const rain=(t,n=34)=>{for(let i=0;i<n;i++){const x=(i*29)%W,y=((t*90+i*17)%H);R(x,y,1,4,'#8fa6c8')}};

/* ---------- 연애 ---------- */
SC.datecinema=t=>{R(0,0,W,108,'#1a1428');R(30,10,132,44,'#e8e4f0');R(32,12,128,40,Math.sin(t*2)>0?'#5a8de0':'#e0a85a');R(60,24,30,14,'#ffe9a0');R(110,20,20,24,'#2a1a1a');
  cx.globalAlpha=.2;R(0,60,W,48,'#5a8de0');cx.globalAlpha=1;for(let i=0;i<6;i++){R(14+i*30,72,22,14,'#6a2a3a');R(14+i*30,70,22,3,'#8a3a4a')}
  char(76,102,{pose:'sit',t,dir:1,mood:1});char(100,102,{pose:'sit',t:t+.5,dir:-1,mood:1,l:SPS()});R(84,78,10,6,'#fff');R(86,76,6,3,'#e24a4a');hearts(88,66,t,2)};
SC.datecafe=t=>{R(0,0,W,70,'#fbe6c8');R(0,70,W,38,'#b98a5c');R(14,10,50,36,'#8a6a3e');R(17,13,44,30,'#cfe6f5');R(110,14,64,10,'#6a8a5a');R(120,16,44,6,'#fff');
  R(50,74,92,4,'#a8784a');R(60,78,3,18,'#7a5a3a');R(130,78,3,18,'#7a5a3a');R(74,62,14,12,'#fff');R(76,60,10,3,'#8a5a2b');steam(78,58,t,3);R(104,62,14,12,'#fff');R(106,60,10,3,'#e8a0a0');steam(108,58,t,3);
  char(60,98,{pose:'sit',t,mood:1});char(134,98,{pose:'sit',dir:-1,t:t+.5,mood:1,l:SPS()});hearts(90,56,t,2)};
SC.dateriver=t=>{R(0,0,W,56,'#ff9a5a');R(0,28,W,14,'#ffc070');R(0,42,W,14,'#ffe0a0');sun(120,36,22,t);R(0,56,W,26,'#3a5a8a');for(let i=0;i<10;i++)R(((i*31+t*8)%190),60+(i*7)%18,10,1,'#9fd0f0');
  R(0,82,W,26,'#6a5a4a');R(0,82,W,3,'#8a7a5a');for(let i=0;i<6;i++){R(i*34,70,2,12,'#555');R(i*34-2,68,6,3,'#444')}
  const x=60+Math.sin(t*.4)*20;char(x,102,{pose:'walk',t:t*.5,mood:1});char(x+16,102,{pose:'walk',t:t*.5+.5,mood:1,l:SPS()});hearts(x+4,70,t,2)};
SC.handhold=t=>{R(0,0,W,62,'#c8e4f8');R(0,62,W,46,'#9a9a9a');R(0,62,W,4,'#bbb');R(10,14,60,48,'#e8dcc0');for(let i=0;i<4;i++)R(16+i*14,22,8,10,'#9fd3f2');R(130,10,2,52,'#777');R(122,8,18,6,'#2a5fa8');
  const x=60+((t*14)%90);char(x,102,{pose:'walk',t,mood:1,l:look()});char(x+14,102,{pose:'walk',t:t+.4,mood:1,l:{...SPS(),shirt:'#f2f2f2',pants:'#26325a'}});R(x+6,86,4,2,'#f3c9a0');heart(x+5,74,'#ff9ab0');for(let i=0;i<10;i++)R((i*37+t*12)%W,(t*14+i*19)%60,2,2,'#ffc0d0')};
SC.anniversary=t=>{R(0,0,W,70,'#ffe6ec');R(0,70,W,38,'#c98a7a');for(let i=0;i<8;i++)R(i*24,6+(i%2)*4,18,10,['#e24a4a','#ffe066','#4a8ae2','#6cc08b'][i%4]);R(0,8,W,1,'#fff');
  R(50,78,92,4,'#a8784a');R(58,82,3,14,'#7a5a3a');R(132,82,3,14,'#7a5a3a');cakeAt(84,66,t);R(64,68,10,10,'#e24a4a');R(66,66,6,3,'#fff');R(118,70,10,8,'#6cc08b');
  char(60,98,{pose:'sit',t,mood:1});char(134,98,{pose:'sit',dir:-1,t:t+.5,mood:1,l:SPS()});hearts(90,56,t,3);confetti(t,10)};
SC.couplefight=t=>{R(0,0,W,108,'#2a3040');R(0,72,W,36,'#3a3f52');rain(t,44);R(120,40,40,34,'#46546e');R(136,40,2,34,'#2a3040');
  const sh=Math.round(Math.sin(t*14)*1);char(60+sh,100,{pose:'stand',t,dir:1,mood:-1});char(130-sh,100,{pose:'stand',t:t+.3,dir:-1,mood:-1,l:SPS()});R(54,56,2,8,'#e24a4a');R(53,66,4,2,'#e24a4a');R(138,54,2,8,'#e24a4a');R(137,64,4,2,'#e24a4a');
  R(96,68,14,2,'#444');R(100,52,6,16,'#5a6a8a');R(94,50,18,4,'#5a6a8a');if(Math.sin(t*4)>.5){R(90,40,2,6,'#fff');R(86,44,10,2,'#fff')}};
SC.makeup=t=>{R(0,0,W,62,'#ffd6e0');R(0,62,W,46,'#6bb36b');R(0,88,W,10,'#e8d0a0');for(let i=0;i<12;i++)R((i*41+t*10)%W,(t*18+i*19)%70,2,2,'#ff9ab8');
  char(76,98,{pose:'stand',t,mood:1});char(116,98,{pose:'stand',dir:-1,t:t+1,mood:1,l:SPS()});R(86,84,3,10,'#3f8f4a');R(84,80,7,5,'#e84a6a');R(86,78,3,3,'#ffe066');hearts(92,60,t,2);R(122,62,1,4+Math.round(Math.sin(t*3)),'#8fd0f5')};
SC.proposal=t=>{R(0,0,W,108,'#1c1430');for(let i=0;i<26;i++)R((i*41)%190,(i*17)%40,1,1,Math.sin(t*2+i)>0?'#fff':'#9ab');R(0,74,W,34,'#4a2a3a');R(40,60,112,6,'#6a4a5a');
  for(let i=0;i<12;i++){R(20+i*14,30+(i%3)*4,3,3,Math.sin(t*4+i)>0?'#ffe9a0':'#ffb02e')}R(70,66,52,8,'#e8e0d0');R(78,56,4,10,'#fff');R(80,50-Math.round(Math.abs(Math.sin(t*6))*2),2,5,'#ffb02e');R(108,56,4,10,'#fff');R(110,50,2,5,Math.sin(t*5)>0?'#ffb02e':'#ff6a1a');
  char(82,104,{pose:'stand',t,mood:1,l:SUITL});R(86,92,5,4,'#222');R(87,90,3,3,'#e8e8ff');char(112,104,{pose:'stand',dir:-1,t:t+.5,mood:1,l:SPS()});star(98,40);hearts(92,58,t,3)};

/* ---------- 결혼 생활 ---------- */
SC.honeymoon=t=>{R(0,0,W,50,'#ff9a5a');R(0,26,W,14,'#ffc070');R(0,38,W,14,'#ffe0a0');sun(76,30,26,t);R(0,52,W,30,'#3a7aa8');for(let i=0;i<9;i++)R(((i*29+t*10)%190),56+(i*9)%24,12,1,'#a8e0f8');R(0,82,W,26,'#e8d8a8');R(110,62,2,22,'#7a5a3a');R(100,56,22,8,'#3f8f4a');R(104,52,14,6,'#5ab05a');
  char(60,100,{pose:'walk',t:t*.5,mood:1});char(76,100,{pose:'walk',t:t*.5+.5,mood:1,l:SPS()});hearts(62,74,t,3);for(let i=0;i<3;i++)R(150+i*10,86,6,2,'#fff')};
SC.newlyhome=t=>{R(0,0,W,72,'#f6ecd8');R(0,72,W,36,'#b88a5a');R(14,10,44,34,'#7a5a3a');R(17,13,38,28,'#bfe6f8');R(150,40,30,32,'#fff');R(152,42,26,6,'#6a8ab8');
  for(let i=0;i<4;i++){R(66+i*22,68-(i%2)*6,20,18+(i%2)*6,'#c9a070');R(66+i*22,68-(i%2)*6,20,3,'#a8804a');R(72+i*22,76-(i%2)*6,8,2,'#6a4a2a')}
  R(100,92,26,3,'#8a5a2b');R(104,76,18,10,'#fff');R(106,74,14,3,'#e24a4a');steam(108,72,t,3);char(80,102,{pose:'sit',t,mood:1});char(134,102,{pose:'sit',dir:-1,t:t+.5,mood:1,l:SPS()});hearts(100,62,t,2)};
SC.housework=t=>{R(0,0,W,70,'#f6ecd8');R(0,70,W,38,'#b88a5a');R(14,16,40,28,'#cfe6f5');R(100,20,70,36,'#e8e4dc');R(104,24,28,10,'#9aa0a8');R(138,24,28,10,'#9aa0a8');R(100,56,70,6,'#8a8f98');
  R(104,42,24,3,'#c8ccd4');steam(112,40,t,3);for(let i=0;i<3;i++)R(140+i*8,40-((t*8+i*3)%8),2,2,'rgba(160,220,255,.9)');
  char(70,100,{pose:'stand',t,mood:1});char(132,98,{pose:'stand',t:t+.5,dir:-1,mood:1,l:SPS()});R(80,86,10,10,'#e8a040');hearts(96,66,t,2)};
SC.budget=t=>{R(0,0,W,70,'#f0e6d4');R(0,70,W,38,'#9a7a5a');R(130,16,40,26,'#8a6a3e');R(133,19,34,20,'#cfe6f5');R(30,76,132,5,'#8a5a2b');R(40,81,4,15,'#6f4720');R(150,81,4,15,'#6f4720');
  R(60,64,30,12,'#fffdf4');for(let i=0;i<4;i++){R(63,66+i*2,Math.round(14+Math.sin(i*3)*6),1,'#888');R(82,66+i*2,6,1,i%2?'#3f9b6a':'#e24a4a')}R(100,66,18,10,'#2a2a2e');R(102,68,14,6,Math.sin(t*3)>0?'#7bd':'#9de');R(120,68,8,8,'#6cc08b');
  char(54,98,{pose:'sit',t,mood:0});char(130,98,{pose:'sit',dir:-1,t:t+.5,mood:0,l:SPS()});sweat(64,66,t);R(146,56,8,6,'#e0b24a')};

/* ---------- 육아 ---------- */
SC.babycry=t=>{R(0,0,W,108,'#161826');R(0,72,W,36,'#2a2c3a');R(14,10,36,30,'#0e1020');R(150,12,12,12,'#f2f0c8');R(152,12,10,12,'#0e1020');for(let i=0;i<14;i++)R(16+(i*11)%32,12+(i*7)%26,1,1,'#fff');
  R(100,70,50,22,'#c9a070');R(104,74,42,14,'#e8d8c0');for(let i=0;i<8;i++)R(100+i*7,60,2,12,'#a8804a');kid(125,86,t,0,'wave');
  for(let i=0;i<3;i++)R(120+i*8,52-((t*10+i*5)%12),3,3,'#8fd0f5');cx.globalAlpha=.2;R(60,40,50,50,'#ffe9a0');cx.globalAlpha=1;
  char(70,104,{pose:'sad',t,mood:-1,dir:1});char(40,104,{pose:'stand',t:t+.5,l:SPS(),mood:-1});zee(80,48)};
SC.babyroom=t=>{R(0,0,W,70,'#fbe6ec');R(0,70,W,38,'#c9b08a');R(14,10,44,34,'#8a6a3e');R(17,13,38,28,'#ffe9a0');
  R(80,8,2,26,'#c9a070');for(let i=0;i<4;i++){const a=t*1.5+i*1.6;R(82+Math.round(Math.cos(a)*14),30+Math.round(Math.sin(a)*3),6,6,['#ffe066','#ff9ab8','#7ac0ff','#9be28a'][i]);R(82,28,Math.round(Math.cos(a)*14),1,'#ddd')}
  R(70,64,60,24,'#c9a070');R(74,68,52,16,'#f4e8d8');for(let i=0;i<9;i++)R(70+i*7,56,2,12,'#a8804a');kid(100,82,t,0,'wave');
  char(40,104,{pose:'stand',t,mood:1});char(160,104,{pose:'stand',dir:-1,t:t+.5,mood:1,l:SPS()});hearts(90,56,t,2);zee(110,48,'#cde')};
SC.hospital=t=>{R(0,0,W,70,'#f0f6fa');R(0,70,W,38,'#c8d8e0');R(14,10,50,30,'#dfe8ee');R(18,14,42,6,'#e24a4a');R(130,14,40,36,'#fff');R(146,18,8,20,'#e24a4a');R(138,26,24,6,'#e24a4a');
  R(60,60,70,24,'#e8f0f4');R(60,84,70,4,'#aab4bc');kid(96,84,t,0,'sad');R(88,56,16,3,'#fff');R(110,40,2,20,'#8a929a');R(106,38,10,6,'#cfe6f5');R(110,46+Math.round((t*6)%6),1,3,'#8fd0f5');
  char(40,104,{pose:'stand',t,mood:-1});char(150,104,{pose:'stand',dir:-1,t:t+.4,l:{hair:'#2b2b2b',shirt:'#fff',pants:'#e8f0f8',skin:'#f3c9a0',long:false}});sweat(48,78,t);exclaim(26,60)};
SC.daycare=t=>{R(0,0,W,52,'#a8d4ee');R(150,8,12,12,'#ffe066');R(20,16,110,40,'#f2c94c');R(20,12,110,5,'#e0a030');for(let i=0;i<5;i++)R(28+i*20,24,10,14,'#9fd3f2');R(60,38,24,18,'#e24a4a');R(40,6,70,8,'#6cc08b');R(44,8,62,4,'#fff');
  R(0,56,W,52,'#c8b88a');R(0,56,W,3,'#a89868');for(let i=0;i<4;i++)R(10+i*46,60,8,6,['#e24a4a','#ffe066','#4a8ae2','#6cc08b'][i]);
  char(56,100,{pose:'stand',t,mood:-1});kid(82,100,t,0,'wave');char(120,100,{pose:'stand',dir:-1,t:t+.4,l:{hair:'#3b2a1e',shirt:'#6cc08b',pants:'#3a4256',skin:'#f6d2b0',long:true}});for(let i=0;i<3;i++)kid(144+i*12,102,t+i,null,'wave');R(70,70,2,6,'#8fd0f5')};
SC.playground=t=>{R(0,0,W,50,'#9fd7f5');sun(150,8,14,t);R(0,50,W,58,'#6bb36b');R(0,82,W,26,'#e8d8b8');R(8,24,4,30,'#7a4e2b');R(0,10,22,22,'#3f8f4a');
  R(120,40,3,44,'#c33');R(150,40,3,44,'#c33');R(120,40,33,3,'#c33');const sw=Math.sin(t*3)*10;R(130+sw*.3,44,1,22,'#555');R(142+sw*.3,44,1,22,'#555');R(128+sw*.3,66,18,3,'#ffe066');kid(137+sw*.3,66,t,0,'wave');
  R(40,56,8,28,'#4a8ae2');for(let i=0;i<4;i++)R(40-i*3,60+i*7,22,3,'#e24a4a');
  char(80,102,{pose:'stand',t,mood:1});char(40,104,{pose:'stand',t:t+.5,l:SPS(),mood:1});hearts(90,70,t,2)};
SC.bedtime=t=>{R(0,0,W,108,'#2a2440');R(0,74,W,34,'#4a3a4a');R(14,10,40,30,'#1a1a3a');for(let i=0;i<8;i++)R(16+(i*13)%34,12+(i*7)%24,1,1,'#fff');R(150,12,12,12,'#f2f0c8');
  R(60,62,80,26,'#6a8ab8');R(60,58,80,6,'#8aaad8');R(64,52,20,10,'#fff');kid(76,60,t,0,'sad');R(96,62,40,22,'#6a8ab8');
  char(52,104,{pose:'sit',t:t*.5,mood:1});R(60,78,18,10,'#e8d090');R(62,80,14,6,'#e24a4a');cx.globalAlpha=.2;R(30,50,70,50,'#ffe9a0');cx.globalAlpha=1;zee(96,38);zee(106,30,'#cde')};
SC.birthday=t=>{R(0,0,W,70,'#fff0d8');R(0,70,W,38,'#c98a5a');for(let i=0;i<9;i++)R(i*22,4+(i%2)*5,16,10,['#e24a4a','#ffe066','#4a8ae2','#6cc08b','#e06aa8'][i%5]);R(0,8,W,1,'#fff');R(30,18,132,12,'#e24a4a');R(36,21,120,6,'#ffe066');
  R(50,78,92,4,'#a8784a');R(58,82,3,14,'#7a5a3a');R(132,82,3,14,'#7a5a3a');cakeAt(82,66,t);R(110,70,12,8,'#e06aa8');R(112,66,8,5,'#ffe066');
  kid(96,96,t,0,'wave');char(50,102,{pose:'cheer',t:t*1.4,mood:1});char(142,102,{pose:'cheer',dir:-1,t:t*1.4+.4,l:SPS(),mood:1});confetti(t,14)};
SC.recital=t=>{R(0,0,W,108,'#2a1a4a');R(0,74,W,34,'#6a4a2a');R(0,70,W,6,'#8a5a3a');for(let i=0;i<5;i++){const c=['#e24a4a','#ffe066','#4a8ae2','#6cc08b','#e06aa8'][i];cx.globalAlpha=.25;R(20+i*36,0,16,70,c);cx.globalAlpha=1}
  R(30,10,132,10,'#e24a4a');R(36,13,120,4,'#fff');R(60,40,72,28,'#cfe6f5');for(let i=0;i<4;i++)kid(70+i*16,72,t+i*.4,i?null:0,'wave');
  for(let i=0;i<5;i++)char(14+i*34,106,{pose:i===2?'cheer':'stand',t:t+i*.3,l:i===2?undefined:FR[i%3]});char(96,108,{pose:'cheer',t:t*1.5,mood:1});for(let i=0;i<3;i++)star(60+i*34,40-(i%2)*4)};
SC.hangul=t=>{R(0,0,W,70,'#f6ecd8');R(0,70,W,38,'#b88a5a');R(14,10,44,34,'#7a5a3a');R(17,13,38,28,'#bfe6f8');R(130,12,40,30,'#fffdf4');R(134,16,32,3,'#e24a4a');R(134,22,24,3,'#4a8ae2');
  R(50,78,92,4,'#a8784a');R(58,82,3,14,'#7a5a3a');R(132,82,3,14,'#7a5a3a');R(78,70,28,8,'#fffdf4');R(82,72,20,1,'#333');R(82,75,14,1,'#333');for(let i=0;i<4;i++)R(112+i*5,74,3,4,['#e24a4a','#ffe066','#4a8ae2','#6cc08b'][i]);
  kid(94,96,t,0,'wave');char(136,102,{pose:'stand',dir:-1,t,mood:1});heart(108,56-((t*8)%8),'#ff9ab0');heart(116,52-((t*8+3)%8),'#e85a7a')};
SC.schoolbag=t=>{R(0,0,W,70,'#f4f1ea');R(0,70,W,38,'#bfb3a0');R(10,16,172,4,'#8a6a3e');for(let i=0;i<5;i++){const x=16+i*34;R(x,24,26,38,['#e24a4a','#4a8ae2','#6cc08b','#e0b24a','#a378d8'][i]);R(x+3,28,20,10,'rgba(255,255,255,.4)');R(x+9,42,8,6,'#fff')}
  kid(70,100,t,0,'wave');R(60,72,16,22,'#4a8ae2');R(62,74,12,6,'rgba(255,255,255,.5)');char(120,102,{pose:'stand',t,mood:1});char(150,102,{pose:'stand',dir:-1,t:t+.4,l:{hair:'#2b2b2b',shirt:'#6a8ab8',pants:'#3a3a3a',skin:'#f3c9a0',long:false}});if(Math.sin(t*3)>0)star(70,56)};
SC.entrance=t=>{R(0,0,W,52,'#a8d4ee');R(30,10,132,44,'#e8dcc0');R(20,6,152,6,'#a85a4a');for(let i=0;i<6;i++)R(38+i*20,20,10,14,'#9fd3f2');R(60,18,72,10,'#fff');R(66,21,60,4,'#2d4a8a');R(0,52,W,56,'#b8a888');R(86,56,20,26,'#4a2c1a');
  for(let i=0;i<6;i++){R(14+i*28,60-Math.round(Math.abs(Math.sin(t*2+i))*2),6,8,['#e24a4a','#ffe066','#4a8ae2','#6cc08b','#e06aa8','#ffb02e'][i]);R(16+i*28,68,1,14,'#ddd')}
  kid(96,100,t,0,'wave');R(86,82,14,14,'#4a8ae2');char(56,104,{pose:'stand',t,mood:1});char(138,104,{pose:'stand',dir:-1,t:t+.4,l:SPS(),mood:1});confetti(t,10)};
SC.sportsday=t=>{fieldBg(t,'school');const k=(t*28)%200;for(let i=0;i<3;i++)kid(k-i*18,100+i*2,t+i*.3,i?null:0,'wave');R(150,70,2,26,'#fff');R(176,70,2,26,'#fff');R(150,70,28,2,'#e24a4a');
  char(20,104,{pose:'cheer',t:t*1.6,mood:1});char(46,106,{pose:'cheer',t:t*1.6+.4,l:SPS(),mood:1});confetti(t,8)};

Object.assign(SNAME,{datecinema:'🎬 영화관 데이트',datecafe:'☕ 카페 데이트',dateriver:'🌇 강변 산책',handhold:'🤝 손잡고 하교',anniversary:'🎂 기념일',couplefight:'💢 다툼',makeup:'🌹 화해',proposal:'💍 프러포즈',
 honeymoon:'🏝️ 신혼여행',newlyhome:'🏠 신혼집',housework:'🍳 함께하는 집안일',budget:'📒 가계부',
 babycry:'🌙 새벽 육아',babyroom:'🍼 아기방',hospital:'🏥 병원',daycare:'🎒 어린이집',playground:'🛝 놀이터',bedtime:'📖 잠자리 동화',birthday:'🎂 아이 생일',recital:'🎭 발표회',hangul:'✏️ 삐뚤빼뚤 편지',schoolbag:'🎒 책가방',entrance:'🌸 입학식',sportsday:'🏃 아이 운동회'});
