/* ====== 운동 종류: 헬스·축구·야구·농구·수영·달리기 ====== */
const SPORTS={
 gym:{n:'헬스',ico:'🏋️',kw:/헬스|근력|웨이트|PT|벌크/,fx:{health:9,mental:2,happy:2,money:-30}},
 soccer:{n:'축구',ico:'⚽',kw:/축구|풋살/,fx:{health:6,social:5,happy:4,money:-5}},
 baseball:{n:'야구',ico:'⚾',kw:/야구|캐치볼/,fx:{health:5,social:4,happy:4,money:-10}},
 basketball:{n:'농구',ico:'🏀',kw:/농구/,fx:{health:6,social:4,happy:3}},
 swim:{n:'수영',ico:'🏊',kw:/수영|물놀이/,fx:{health:8,mental:3,happy:2,money:-10}},
 run:{n:'달리기',ico:'🏃',kw:/달리|조깅|러닝|구보/,fx:{health:7,mental:3,happy:2}}
};
function pickSport(){let s=S.nextSport;S.nextSport=null;if(!s)s=pick(S.stage==='army'?['soccer','soccer','basketball','basketball','run','gym','baseball']:['gym','gym','soccer','baseball','basketball','swim','run']);S.sport=s}
NARR.exercise=n=>{
  const T={
   gym:[`${ga(n)} 헬스장에서 쇳덩이를 들며 땀을 쏟았다. 🏋️ (헬스)`,`${eun(n)} PT를 받으며 스쿼트와 데드리프트에 도전했다. 🏋️ (헬스)`],
   soccer:[`${ga(n)} 친구들과 풋살장에서 땀나게 뛰었다. ⚽ (축구)`,`${eun(n)} 결승골을 넣고 두 팔을 번쩍 들었다. ⚽ (축구)`],
   baseball:[`${ga(n)} 배팅 연습으로 시원하게 공을 날렸다. ⚾ (야구)`,`${eun(n)} 친구들과 캐치볼을 하며 시간을 보냈다. ⚾ (야구)`],
   basketball:[`${ga(n)} 3점슛을 꽂아 넣었다! 🏀 (농구)`,`${eun(n)} 코트에서 2대2 농구에 푹 빠졌다. 🏀 (농구)`],
   swim:[`${ga(n)} 수영장에서 레인을 왕복했다. 🏊 (수영)`,`${eun(n)} 자유형과 접영을 연습하며 물살을 갈랐다. 🏊 (수영)`],
   run:[`${eun(n)} 땀을 흠뻑 흘리며 달렸다. 🏃 (달리기)`,`${ga(n)} 한강 변을 따라 조깅했다. 🏃 (달리기)`]
  };
  return pick(T[S.sport||'run']);
};
const ARMYT=[{hair:'#2b1d14',shirt:'#c33',pants:'#3f4d2e',skin:'#f3c9a0',long:false},{hair:'#151517',shirt:'#3a6ac8',pants:'#3f4d2e',skin:'#e8b88c',long:false},{hair:'#5a3a1e',shirt:'#c33',pants:'#3f4d2e',skin:'#f6d2b0',long:false}];
const TM=i=>S.stage==='army'?ARMYT[i%3]:FR[i%3];
const SPORT_SC={};
SPORT_SC.gym=t=>{
  R(0,0,W,108,'#2b2f3a');R(0,0,W,70,'#3a4050');R(0,70,W,38,'#23262e');R(0,70,W,2,'#f0c040');
  R(10,10,90,52,'#9ab4c8');R(12,12,86,48,'#b8d0e0');for(let i=0;i<5;i++)R(14+i*18,14,6,44,'#cfe2ee');
  R(112,12,28,36,'#e0b24a');R(116,16,20,12,'#c33');R(116,32,20,2,'#fff');R(116,37,14,2,'#fff');
  R(150,14,14,14,'#fff');R(156,16,1,6,'#333');R(156,21,5,1,'#333');
  R(138,62,44,5,'#444');for(let i=0;i<8;i++)R(140+((i*6+Math.floor(t*40))%40),63,3,2,'#777');R(178,40,3,24,'#555');R(166,38,16,4,'#666');
  char(156,63,{pose:'run',t:t*1.2,l:TM(2)});
  R(10,84,60,3,'#666');R(12,86,3,16,'#555');R(66,86,3,16,'#555');for(let i=0;i<6;i++){R(14+i*9,78,7,6,'#222');R(13+i*9,79,2,4,'#444');R(19+i*9,79,2,4,'#444')}
  const k=(Math.sin(t*2.2)+1)/2,cy=100+Math.round((1-k)*4);
  char(96,cy,{pose:'cheer',t:0});
  const by=cy-24-Math.round(k*3);
  R(62,by,68,2,'#ccc');R(58,by-6,6,14,'#222');R(128,by-6,6,14,'#222');R(54,by-4,4,10,'#444');R(134,by-4,4,10,'#444');
  R(176,88,6,10,'#3a8a4a');R(177,86,4,3,'#ddd');
  if(k>.92)star(96,52);
};
SPORT_SC.soccer=t=>{
  R(0,0,W,48,'#8fd0f5');R(0,30,W,18,'#bfe6fa');
  R(0,30,W,16,'#7a8aa0');for(let i=0;i<24;i++)R(i*8,34+(i%3)*3,5,5,['#e44','#fc4','#4af','#fff','#4c8'][i%5]);
  if(S.stage==='army'){R(0,30,W,16,'#5a6a46');R(8,20,70,22,'#6b7a4a');R(6,16,74,5,'#4a5a30');for(let i=0;i<6;i++)R(14+i*11,26,6,8,'#cfe6f5');R(150,8,2,36,'#ccc');R(152,10+Math.round(Math.sin(t*3)),16,9,'#c33');R(158,12,5,5,'#fff')}
  R(0,48,W,60,'#3f9a4a');for(let i=0;i<8;i++)R(0,48+i*8,W,4,'#47a653');
  R(60,76,72,1,'#fff');R(60,76,1,22,'#fff');R(131,76,1,22,'#fff');R(60,98,72,1,'#fff');R(95,76,1,22,'#fff');
  R(160,58,22,2,'#fff');R(160,58,2,26,'#fff');R(180,58,2,26,'#fff');for(let i=0;i<5;i++)R(162,60+i*5,18,1,'#ddd');for(let i=0;i<4;i++)R(164+i*5,60,1,24,'#ddd');
  const ph=(t%3)/3;
  char(170,86,{pose:ph>.55?'cheer':'stand',t,l:{hair:'#151517',shirt:'#e8c020',pants:'#222',skin:'#f3c9a0',long:false}});
  char(40,96,{pose:'run',t:t+.2,l:TM(0)});char(70,90,{pose:'run',t:t+.5,l:TM(2)});
  if(S.stage==='army'){char(122,92,{pose:'run',t:t+.8,l:ARMYT[1]});char(26,104,{pose:'run',t:t+1.1,l:ARMYT[1]});char(140,100,{pose:'run',t:t+1.4,l:ARMYT[0]})}
  char(100,98,{pose:'kick',t});
  const bx=ph<.5?108+ph*20:118+(ph-.5)*2*50,bh=ph<.5?0:Math.sin((ph-.5)*2*Math.PI/2)*22;
  R(bx,94-bh,5,5,'#fff');R(bx+1,95-bh,2,2,'#222');
  if(ph>.88)star(172,66);
};
SPORT_SC.baseball=t=>{
  R(0,0,W,44,'#8fd0f5');R(0,28,W,16,'#bfe6fa');
  R(0,40,W,12,'#2a6a3a');for(let i=0;i<8;i++)R(i*24+2,42,20,8,['#c33','#fc4','#4af','#fff'][i%4]);
  R(0,52,W,56,'#4a9a4a');for(let i=0;i<6;i++)R(0,52+i*9,W,4,'#52a652');
  R(40,70,112,38,'#c8a068');R(70,64,52,10,'#c8a068');
  R(92,66,8,6,'#fff');R(44,84,8,6,'#fff');R(140,84,8,6,'#fff');R(96,100,8,6,'#fff');
  R(88,82,16,8,'#b88850');R(94,84,4,2,'#fff');
  const ph=(t%2.4)/2.4;
  char(96,88,{pose:ph<.4?'stand':'cheer',t,l:{hair:'#151517',shirt:'#e24a4a',pants:'#ddd',skin:'#f3c9a0',long:false}});
  char(154,104,{pose:'sit',dir:-1,t,l:{hair:'#2b1d14',shirt:'#3a4a8a',pants:'#ddd',skin:'#f3c9a0',long:false}});
  char(128,106,{pose:'type',t:0,l:{...look(),shirt:'#2a5fa8',pants:'#eee'}});
  const sw=ph>.45&&ph<.62;R(sw?136:131,sw?90:80,sw?14:3,sw?3:16,'#c8903a');
  let bx,by;if(ph<.5){bx=100+ph/.5*32;by=82+ph/.5*10}else{const u=(ph-.5)/.5;bx=132-u*90;by=92-Math.sin(u*Math.PI)*50-u*30}
  R(bx,by,4,4,'#fff');R(bx+1,by+1,2,2,'#c33');
  if(ph>.5&&ph<.62)star(134,88);
};
SPORT_SC.basketball=t=>{
  R(0,0,W,108,'#3a3f52');R(0,0,W,46,'#2c3042');
  for(let i=0;i<24;i++){R(i*8,24+(i%2)*10,6,8,(S.stage==='army'?['#4f5f3a','#6a7a4a','#3f4d2e','#5a6a46']:['#e24a4a','#4a8ae2','#e8c020','#fff'])[i%4]);R(i*8+1,22+(i%2)*10,4,3,'#f3c9a0')}
  R(0,46,W,62,'#c98a4a');for(let i=0;i<9;i++)R(0,50+i*7,W,1,'#b87a3a');
  R(0,46,W,2,'#fff');R(120,60,60,1,'#fff');R(120,60,1,36,'#fff');R(179,60,1,36,'#fff');R(120,96,60,1,'#fff');R(100,60,2,38,'#fff');
  R(176,26,3,30,'#888');R(160,22,18,14,'#fff');R(164,26,10,6,'#e44');R(158,40,20,2,'#e44');for(let i=0;i<4;i++)R(159+i*5,42,1,8,'#fff');
  R(76,6,40,14,'#111');R(80,9,12,8,'#e44');R(96,9,12,8,'#4af');
  const ph=(t%2.6)/2.6;
  char(70,100,{pose:ph<.5?'walk':'cheer',t:t*1.4});
  char(112,98,{pose:'run',t:t+.3,l:TM(2)});char(40,92,{pose:'stand',t,l:TM(0)});
  if(S.stage==='army'){char(20,104,{pose:'run',t:t+.9,l:ARMYT[1]});char(142,100,{pose:'run',t:t+.6,l:ARMYT[1]})}
  let bx,by;if(ph<.5){bx=80;by=84+Math.round(Math.abs(Math.sin(t*9))*10)}else{const u=(ph-.5)/.5;bx=80+u*87;by=72+(42-72)*u-Math.sin(u*Math.PI)*30}
  R(bx,by,5,5,'#e07a2a');R(bx+2,by,1,5,'#7a3a10');
  if(ph>.93)star(166,40);
};
SPORT_SC.swim=t=>{
  R(0,0,W,30,'#dfe9f2');R(0,30,W,10,'#9ab8c8');for(let i=0;i<W;i+=8)R(i,30,1,10,'#bcd2de');
  R(0,40,W,68,'#38a8d8');for(let l=0;l<4;l++){const y=46+l*14;R(0,y,W,14,l%2?'#3ab0e0':'#32a0d0');R(0,y,W,2,l%2?'#e44':'#fff')}
  for(let i=0;i<34;i++)R(((i*23-t*20)%W+W)%W,50+(i%4)*12,8,1,'#bfe8f8');
  const sx=((t*24)%260)-30,sy=62+Math.round(Math.sin(t*3));
  R(sx,sy,16,5,'#f3c9a0');R(sx+14,sy-2,7,7,'#f3c9a0');R(sx+14,sy-3,7,3,look().hair);R(sx+18,sy,3,2,'#222');
  R(sx-4+Math.round(Math.sin(t*10)*3),sy-4,8,2,'#f3c9a0');R(sx+4,sy+3,10,3,'#e44');
  for(let i=0;i<5;i++)R(sx-6-i*3,sy+2+Math.round(Math.sin(t*12+i)*2),2,2,'#fff');
  R(0,100,W,8,'#c8d4dc');for(let i=0;i<4;i++)R(10+i*46,96,16,6,'#6a7a88');
  char(40,108,{pose:'stand',t,l:FR[1]});char(150,108,{pose:'stand',t:t+1,l:FR[0]});
  R(100,12,16,16,'#fff');R(107,14,1,6,'#333');R(107,19,5,1,'#333');
};
SPORT_SC.run=(t,p)=>_exercise2(t,p);
const _exercise2=SC.exercise;
SC.exercise=(t,p)=>{const f=SPORT_SC[S.sport];if(f&&S.sport!=='run')f(t,p);else _exercise2(t,p)};
