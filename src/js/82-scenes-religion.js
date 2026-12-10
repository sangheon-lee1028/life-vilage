/* ===== 종교 장면 (25-religion.js): 어느 종교도 높이거나 낮추지 않는 차분한 분위기 ===== */
const lantern=(x,y,c,t)=>{R(x+2,y-5,1,5,'#8a6a3e');R(x,y,6,7,c);R(x+1,y+1,4,5,'#fff6c8');R(x+2,y+7,2,3,'#c9962b')};
SC.church=t=>{R(0,0,W,108,'#e8dcc4');R(0,70,W,38,'#8a6a42');R(60,8,72,44,'#cfe0f2');R(88,12,16,36,'#fff');R(82,22,28,8,'#fff');cx.globalAlpha=.25;R(40,0,112,80,'#fff3b0');cx.globalAlpha=1;
  R(70,56,52,4,'#6a4a2a');R(78,52,36,5,'#c9a070');
  for(let r=0;r<3;r++){R(14,66+r*12,60,3,'#6a4a2a');R(118,66+r*12,60,3,'#6a4a2a')}
  for(let i=0;i<4;i++)char(24+i*14,86+(i%2)*2,{pose:'sit',t:t+i*.3,l:FR[i%3],dir:1});for(let i=0;i<3;i++)char(126+i*16,88,{pose:'sit',t:t+i*.5,l:FR[(i+1)%3],dir:-1});
  char(96,100,{pose:'sit',t,mood:1,dir:1});if(Math.sin(t*3)>0)star(96,30,'#fff2b0');for(let i=0;i<3;i++)R(30+i*60,20-((t*6+i*3)%6),1,2,'#fff')};
SC.temple=t=>{R(0,0,W,56,'#a8d4ee');R(120,8,14,14,'#ffe9b0');tri(30,56,34,'#5a7a5a');tri(160,56,30,'#4f6f4f');R(0,56,W,52,'#c8b898');for(let i=0;i<30;i++)R((i*29)%190,60+(i*17)%44,2,1,'#a89878');
  R(50,24,92,30,'#8a3a2a');R(44,20,104,6,'#4a4a52');R(40,16,112,5,'#3a3a42');R(58,30,76,22,'#b8503a');for(let i=0;i<4;i++)R(62+i*20,36,10,16,'#e8d8a8');R(88,38,16,16,'#4a2c1a');
  for(let i=0;i<6;i++)lantern(46+i*20,30+(i%2)*2,['#e24a4a','#ffd34d','#4a8ae2','#6cc08b','#e06aa8','#fff'][i],t);
  R(20,80,10,6,'#8a8a8a');R(22,74,6,6,'#9a9a9a');R(24,69,3,5,'#aaa');char(96,100,{pose:'stand',t:t*.4,mood:1});R(92,86,8,2,'#f3c9a0');if(Math.sin(t*3)>0)star(120,70,'#fff2c0')};
SC.cathedral=t=>{R(0,0,W,108,'#d8d0c8');R(0,72,W,36,'#8a7a6a');
  for(let i=0;i<4;i++){const x=24+i*40,c=['#e24a4a','#4a8ae2','#ffd34d','#6cc08b'][i];R(x,8,24,52,'#6a6a72');R(x+3,12,18,44,c);cx.globalAlpha=.3;R(x-4,56,32,24,c);cx.globalAlpha=1}
  R(70,60,52,6,'#8a6a3a');R(80,52,32,8,'#e8e0cc');for(let i=0;i<5;i++){R(76+i*9,46,2,6,'#fff');R(76+i*9,44,2,3,Math.sin(t*6+i)>0?'#ffb02e':'#ff7a1a')}
  for(let r=0;r<2;r++){R(10,78+r*12,64,3,'#5a4a3a');R(118,78+r*12,64,3,'#5a4a3a')}char(96,102,{pose:'sit',t,mood:1});for(let i=0;i<3;i++)char(24+i*18,96,{pose:'sit',t:t+i*.4,l:FR[i%3]});for(let i=0;i<3;i++)char(130+i*18,96,{pose:'sit',dir:-1,t:t+i*.6,l:FR[(i+1)%3]})};
SC.lantern=t=>{R(0,0,W,108,'#14102a');for(let i=0;i<24;i++)R((i*41)%190,(i*17)%34,1,1,Math.sin(t*2+i)>0?'#9ab':'#567');R(0,76,W,32,'#2a2438');
  for(let r=0;r<3;r++){R(0,14+r*14,W,1,'#8a6a3e');for(let i=0;i<9;i++)lantern(6+i*21+(r%2)*10,16+r*14,['#e24a4a','#ffd34d','#e06aa8','#4a8ae2','#6cc08b','#a378d8'][(i+r)%6],t)}
  cx.globalAlpha=.18;R(0,10,W,70,'#ffcf70');cx.globalAlpha=1;for(let i=0;i<5;i++)char(20+i*34+((t*4+i*5)%6),102,{pose:'walk',t:t+i*.4,l:i===2?undefined:FR[i%3],mood:1});if((S.partner))char(76,102,{pose:'walk',t,l:{...PL,long:S.male},mood:1})};
SC.templestay=t=>{R(0,0,W,58,'#b8d0e8');R(0,30,W,16,'#d8e4f0');tri(30,58,40,'#6a8a7a');tri(100,58,56,'#5a7a6a');tri(170,58,44,'#6a8a7a');for(let i=0;i<4;i++){cx.globalAlpha=.4;R(((i*60+t*3)%240)-30,36+i*5,60,5,'#fff');cx.globalAlpha=1}
  R(0,58,W,50,'#7a8a6a');R(60,50,70,26,'#8a6a4a');R(56,46,78,6,'#5a4a3a');R(76,58,16,18,'#3a2a1a');R(104,60,14,10,'#cfe6f5');
  R(70,82,60,10,'#c9a070');R(74,80,52,3,'#e8d090');char(100,96,{pose:'sit',t:t*.3,mood:1});for(let i=0;i<3;i++)R(40+i*50,70-((t*4+i*5)%8),1,2,'#fff');R(150,70,6,14,'#7a5a3a');R(148,66,10,5,'#3f8f4a')};
SC.xmas=t=>{R(0,0,W,108,'#101a38');for(let i=0;i<26;i++)R((i*41)%190,(i*17)%44,1,1,Math.sin(t*2+i)>0?'#fff':'#9ab');for(let i=0;i<40;i++)R(((i*47+t*14)%196)-2,((i*31+t*30)%104),2,2,'#fff');
  R(0,80,W,28,'#e8eef8');R(80,30,34,52,'#2a6a3a');R(88,20,18,14,'#2a6a3a');R(94,10,6,12,'#2a6a3a');for(let i=0;i<10;i++)R(84+(i*7)%24,26+(i*11)%48,3,3,['#e24a4a','#ffd34d','#4a8ae2','#fff'][i%4]);star(97,8,Math.sin(t*4)>0?'#ffe066':'#fff');
  R(14,60,40,24,'#6a4a3a');R(18,54,32,8,'#c33');R(130,60,40,24,'#6a4a3a');R(134,54,32,8,'#c33');for(let i=0;i<8;i++)R(6+i*24,6+(i%2)*4,6,6,['#e24a4a','#ffd34d','#6cc08b'][i%3]);
  char(70,102,{pose:'cheer',t:t*1.2,mood:1});char(120,104,{pose:'cheer',dir:-1,t:t*1.2+.5,l:FR[0]});char(150,106,{pose:'stand',dir:-1,t:t+.8,l:FR[1]});if(S.partner)char(88,104,{pose:'cheer',t:t*1.2+.3,l:{...PL,long:S.male},mood:1})};
Object.assign(SNAME,{church:'⛪ 예배',temple:'🛕 산사',cathedral:'⛪ 미사',lantern:'🏮 연등',templestay:'🏕️ 고요한 하루',xmas:'🎄 성탄'});
