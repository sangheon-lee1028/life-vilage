/* ===== 세부 선택(알바 종류·함께 놀기·휴식)용 장면 (08-detail.js 가 사용) ===== */
const APRON={me:true,hair:'#2b1d14',shirt:'#3f9b6a',pants:'#2d3148',skin:'#f3c9a0',long:false};
const shelf=(x,y,w,rows,t)=>{for(let r=0;r<rows;r++){R(x,y+r*12,w,2,'#777');for(let i=0;i<Math.floor(w/6);i++)R(x+1+i*6,y+r*12-8,4,8,['#e06a6a','#e0b24a','#5a8de0','#6cc08b','#a378d8'][(i+r)%5])}};

SC.convstore=t=>{R(0,0,W,70,'#eaf4f0');R(0,70,W,38,'#c9c4b4');R(0,6,W,10,'#2d8f4a');R(0,10,W,2,'#fff');R(10,6,40,10,'#1a5fa8');
  shelf(14,34,60,3,t);shelf(118,34,56,3,t);R(70,72,60,16,'#7a5a3a');R(70,70,60,3,'#a67c4e');R(84,62,14,8,'#333');R(86,64,10,4,Math.sin(t*3)>0?'#7bd':'#9de');
  char(100,86,{pose:'stand',t,l:APRON});const x=((t*18)%230)-20;char(x,102,{pose:'walk',t,l:FR[Math.floor(t/9)%3]});R(150,70,14,16,'#ddd');R(152,72,10,4,'#4a8ae2')};
SC.cafejob=t=>{R(0,0,W,70,'#fbe6c8');R(0,70,W,38,'#b98a5c');R(14,10,50,30,'#6a8a5a');R(18,14,42,22,'#fff');R(22,18,34,3,'#8a5a2b');R(22,24,24,3,'#8a5a2b');
  R(40,72,112,16,'#7a5a3a');R(40,70,112,3,'#a67c4e');R(110,56,22,14,'#9a9a9a');R(114,50,14,6,'#555');steam(120,48,t,3);for(let i=0;i<3;i++){R(52+i*14,64,9,7,'#fff');R(53+i*14,63,7,2,'#8a5a2b')}
  char(80,88,{pose:'stand',t,l:APRON});char(144,104,{pose:'stand',dir:-1,t:t+.5,l:FR[1]});if(Math.sin(t*3)>0)heart(150,76,'#e85a7a')};
SC.serving=t=>{R(0,0,W,70,'#f6e0c0');R(0,70,W,38,'#a87a4a');R(10,8,60,16,'#c33');R(14,12,52,8,'#fff');R(120,10,50,30,'#8a6a3e');R(123,13,44,24,'#cfe6f5');
  for(let i=0;i<3;i++){R(14+i*56,76,40,4,'#a8784a');R(18+i*56,80,3,16,'#7a5a3a');R(50+i*56,80,3,16,'#7a5a3a');R(24+i*56,68,12,8,'#fff');R(26+i*56,66,8,3,'#e24a4a');steam(28+i*56,64,t,2)}
  const x=60+Math.sin(t*.8)*40;char(x,102,{pose:'walk',dir:Math.cos(t*.8)>0?1:-1,t:t*1.4,l:APRON});R(x+6,84,12,2,'#bbb');R(x+8,80,8,5,'#fff');char(34,100,{pose:'sit',t:t+.4,l:FR[0]});char(150,100,{pose:'sit',dir:-1,t:t+.8,l:FR[2]});sweat(x+2,76,t)};
SC.delivery=t=>{R(0,0,W,50,'#6a7a9a');for(let i=0;i<5;i++){R(i*44,10+(i%2)*6,36,40,'#4a5470');for(let j=0;j<4;j++)R(i*44+4+(j%2)*14,16+Math.floor(j/2)*14+(i%2)*6,8,8,Math.sin(i+j+Math.floor(t))>0?'#ffe9a0':'#2a3040')}
  R(0,50,W,58,'#4a4a52');R(0,50,W,5,'#8a8a92');for(let i=0;i<6;i++)R(((i*44-t*60)%264+264)%264-10,84,22,2,'#eee');rain(t,30);
  const x=((t*60)%260)-30;R(x,86,28,5,'#222');R(x+4,78,18,8,'#e24a4a');R(x+2,70,12,10,'#f2c94c');R(x+4,72,8,6,'#fff');char(x+12,84,{pose:'stand',t,mood:0,l:{me:true,shirt:'#2a5fa8',pants:'#222'}});R(x,90,6,6,'#222');R(x+22,90,6,6,'#222')};
SC.warehouse=t=>{R(0,0,W,108,'#3a3a44');R(0,72,W,36,'#5a5a64');R(0,70,W,3,'#e0b24a');for(let i=0;i<4;i++){R(10+i*46,18,36,40,'#2a2a34');R(12+i*46,20,32,36,'#4a4a56')}
  for(let r=0;r<2;r++)for(let i=0;i<6;i++){R(16+i*30,30+r*14,22,12,'#c9a070');R(16+i*30,30+r*14,22,2,'#a8804a');R(24+i*30,34+r*14,6,3,'#fff')}
  R(0,84,W,8,'#2a2a30');for(let i=0;i<8;i++){const x=((i*30+t*30)%250)-20;R(x,76,16,10,'#c9a070');R(x,76,16,2,'#a8804a')}
  char(60,100,{pose:'walk',t:t*1.4,mood:-1});R(70,86,14,10,'#c9a070');char(130,102,{pose:'walk',dir:-1,t:t*1.2+.5,l:FR[1]});sweat(66,76,t);R(160,12,20,8,'#e24a4a');R(162,14,16,4,'#fff')};
SC.tutor=t=>{R(0,0,W,70,'#e8f0f4');R(0,70,W,38,'#9a8a6a');board(30,8,100,36);R(36,14,40,2,'#fff');R(36,20,60,2,'#ffe066');R(36,26,30,2,'#fff');R(100,18,20,16,'#fff');R(104,22,12,2,'#d33');
  R(60,74,70,4,'#a8784a');R(66,78,3,16,'#7a5a3a');R(124,78,3,16,'#7a5a3a');R(84,66,22,8,'#fff');R(88,68,14,1,'#999');R(88,70,10,1,'#999');
  char(70,98,{pose:'stand',t,mood:1,l:{me:true,shirt:'#e8ecf4',pants:'#2d3148'}});kid(116,98,t,null,'wave');if(Math.sin(t*3)>0){R(96,40,10,10,'#ffe066');R(98,50,6,3,'#999')}};
SC.pcjob=t=>{R(0,0,W,H,'#1d1a2e');R(0,72,W,36,'#2b2745');R(20,14,40,4,'#ff4fd8');R(20,22,26,3,'#4fd8ff');for(let i=0;i<4;i++){R(12+i*44,48,34,22,'#2a2a2e');R(14+i*44,50,30,16,['#7bd','#e8a','#9de','#fb7'][(i+Math.floor(t*2))%4])}
  R(40,78,70,14,'#5a4a6a');R(44,74,12,4,'#e24a4a');R(66,70,10,8,'#fff');steam(68,68,t,2);char(76,92,{pose:'stand',t,l:APRON});for(let i=0;i<2;i++)char(24+i*130,106,{pose:'sit',t:t+i,l:FR[i],dir:i?-1:1});zee(110,40)};
SC.pcroom=t=>{R(0,0,W,H,'#1d1a2e');R(0,76,W,32,'#2b2745');for(let i=0;i<4;i++){const x=10+i*44;R(x,36,34,24,'#2a2a2e');R(x+2,38,30,18,['#7bd','#e8a','#9de','#fb7'][(i+Math.floor(t*2))%4]);R(x+12,60,10,4,'#444');R(x+2,66,30,4,'#6a5a7a')}
  char(27,100,{pose:'type',t:t*1.5,l:FR[0]});char(71,100,{pose:'type',t:t*1.4,mood:1});char(115,100,{pose:'type',t:t*1.6,l:FR[1]});char(159,100,{pose:'type',t:t*1.3,l:FR[2]});
  R(120,70,8,6,'#fff');steam(122,68,t,2);R(150,18,30,8,'#ff4fd8');R(154,20,22,4,'#fff');if(Math.sin(t*5)>0)star(96,24,'#9ff')};
SC.bowling=t=>{R(0,0,W,108,'#1a1a3a');R(0,40,W,68,'#c8a468');R(30,40,132,6,'#8a6a3e');for(let i=0;i<4;i++){R(40+i*34,46,22,62,'#d8b87a');R(40+i*34,46,2,62,'#a88a50');R(60+i*34,46,2,62,'#a88a50')}
  const b=(t*60)%90;R(70+Math.round(Math.sin(t)*2),100-b,6,6,'#2a5fa8');for(let r=0;r<3;r++)for(let i=0;i<=r;i++)R(100-r*3+i*6+Math.round(Math.sin(t*3)*1),48+r*3,3,5,'#fff');
  char(24,104,{pose:'cheer',t:t*1.4,mood:1});char(160,104,{pose:'cheer',dir:-1,t:t*1.4+.5,l:FR[0]});char(176,104,{pose:'stand',dir:-1,t:t+.3,l:FR[2]});for(let i=0;i<10;i++)R(((i*47+t*20)%W),((t*18+i*13)%40),2,2,['#e24a4a','#ffe066','#4a8ae2'][i%3])};
SC.karaoke=t=>{R(0,0,W,108,'#2a0a3a');for(let i=0;i<5;i++){const c=['#e24a4a','#ffe066','#4a8ae2','#6cc08b','#e06aa8'][i];cx.globalAlpha=.22+Math.sin(t*4+i)*.1;R(10+i*38,0,18,80,c);cx.globalAlpha=1}
  R(30,14,132,28,'#101018');R(33,17,126,22,'#1a1a2e');R(40,22,Math.round(40+Math.sin(t*2)*30),3,'#ffe066');R(40,28,60,3,'#fff');R(40,33,40,3,'#9ff');R(0,84,W,24,'#4a2a4a');
  char(40,104,{pose:'cheer',t:t*1.6,mood:1});char(80,106,{pose:'cheer',t:t*1.6+.3,l:FR[0]});R(46,84,3,6,'#555');R(44,82,7,3,'#888');char(130,106,{pose:'stand',t:t+.5,dir:-1,l:FR[1]});char(160,104,{pose:'cheer',dir:-1,t:t*1.6+.7,l:FR[2]});for(let i=0;i<3;i++)R(60+i*12,64-((t*14+i*7)%22),4,4,'#ffe066')};
SC.hangang=t=>{R(0,0,W,50,'#ff9a5a');R(0,26,W,12,'#ffc070');sun(130,24,18,t);R(0,50,W,24,'#3a5a8a');for(let i=0;i<9;i++)R(((i*31+t*8)%190),54+(i*7)%18,10,1,'#9fd0f0');R(0,74,W,34,'#6bb36b');
  for(let i=0;i<4;i++){R(20+i*40,70,2,8,'#777');R(18+i*40,66,6,4,'#555')}R(50,90,56,10,'#e24a4a');R(52,92,52,6,'#f4c0c0');R(60,84,12,6,'#e8a040');R(78,84,12,6,'#e8a040');R(96,86,8,6,'#fff');
  char(46,102,{pose:'sit',t,l:FR[0],mood:1});char(76,104,{pose:'sit',t:t+.4,mood:1});char(112,102,{pose:'sit',dir:-1,t:t+.8,l:FR[1]});char(140,104,{pose:'sit',dir:-1,t:t+1.2,l:FR[2]});steam(64,82,t,2)};
SC.photobooth=t=>{R(0,0,W,108,'#ffd6e8');R(0,76,W,32,'#e8b8d0');R(40,12,112,64,'#f6f0f8');R(40,12,112,6,'#e06aa8');for(let i=0;i<4;i++){R(50+i*25,26,20,28,'#fff');R(52+i*25,28,16,22,['#ffc0d0','#c0e0ff','#fff0a0','#c0ffd0'][i])}
  R(170,30,14,30,'#6a4a7a');if(Math.sin(t*6)>0){cx.globalAlpha=.7;R(0,0,W,108,'#fff');cx.globalAlpha=1}
  char(60,104,{pose:'cheer',t:t*1.4,mood:1});char(92,106,{pose:'cheer',t:t*1.4+.3,l:FR[0]});char(124,104,{pose:'cheer',t:t*1.4+.6,l:FR[1]});star(40,50,'#fff');star(150,60,'#ffe066');for(let i=0;i<4;i++)heart(20+i*40,40-((t*10+i*6)%20),'#ff9ab0')};
SC.parkwalk=t=>{R(0,0,W,52,'#a8dcf8');sun(20,10,14,t);for(let i=0;i<2;i++)R(((i*90+t*4)%240)-30,14+i*10,34,8,'#fff');tri(40,60,30,'#5a9a5a');tri(160,60,36,'#4f8a5a');R(0,56,W,52,'#7cc27c');R(0,84,W,10,'#d9c08c');
  for(let i=0;i<5;i++){const x=20+i*38;R(x+8,34,6,26,'#7a4e2b');R(x-4,16,30,22,'#3f8f4a')}R(120,76,30,3,'#8a5a2b');R(122,79,2,8,'#6f4720');R(146,79,2,8,'#6f4720');
  const x=((t*14)%230)-20;char(x,96,{pose:'walk',t,mood:1});R(x+6,86,3,3,'#2a2a2e');for(let i=0;i<3;i++)R(((i*61+t*10)%W),20+(i*17)%30,1,1,'#fff')};
SC.drama=t=>{R(0,0,W,H,'#161826');R(0,76,W,32,'#2a2c3a');R(40,18,112,50,'#0e1020');R(44,22,104,42,Math.sin(t*1.5)>0?'#7a5a8a':'#5a7a9a');R(60,30,28,24,'#f3c9a0');R(110,32,24,20,'#c8a090');R(60,54,70,3,'#ffe9a0');
  cx.globalAlpha=.18;R(30,50,130,50,'#9fb0ff');cx.globalAlpha=1;R(60,84,80,12,'#6a8ab8');char(100,94,{pose:'sit',t,mood:1});R(110,80,12,6,'#e24a4a');R(124,82,8,5,'#e8d090');if(Math.sin(t*2)>.4)R(96,64,2,6,'#8fd0f5');for(let i=0;i<3;i++)heart(80+i*20,60-((t*8+i*7)%14),'#ff9ab0')};

Object.assign(SNAME,{convstore:'🏪 편의점 알바',cafejob:'☕ 카페 알바',serving:'🍲 식당 서빙',delivery:'🛵 배달 알바',warehouse:'📦 택배 상하차',tutor:'📘 과외',pcjob:'🖥️ PC방 알바',pcroom:'🖥️ PC방',bowling:'🎳 볼링',karaoke:'🎤 노래방',hangang:'🍗 한강 치킨',photobooth:'📸 인생네컷',parkwalk:'🌳 산책',drama:'📺 드라마 정주행'});
